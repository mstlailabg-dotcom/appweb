import path from "node:path";
import crypto from "node:crypto";

import { getErrorMessage, jsonError, jsonSuccess } from "@/lib/api";
import { hasActiveAdminSession } from "@/lib/auth";
import { getSupabaseAdminClient, SUPABASE_UPLOADS_BUCKET } from "@/lib/supabase";

const allowedTypes = new Set(["image/png", "image/jpeg", "image/jpg", "image/webp", "image/svg+xml"]);

function getExtension(fileName: string, mimeType: string) {
  const provided = path.extname(fileName);
  if (provided) {
    return provided.toLowerCase();
  }

  switch (mimeType) {
    case "image/png":
      return ".png";
    case "image/jpeg":
    case "image/jpg":
      return ".jpg";
    case "image/webp":
      return ".webp";
    case "image/svg+xml":
      return ".svg";
    default:
      return ".bin";
  }
}

export async function POST(request: Request) {
  try {
    if (!(await hasActiveAdminSession())) {
      return jsonError("Unauthorized", 401);
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return jsonError("Please upload a file.", 400);
    }

    if (!allowedTypes.has(file.type)) {
      return jsonError("Only image uploads are allowed.", 400);
    }

    if (file.size > 5 * 1024 * 1024) {
      return jsonError("Please keep files under 5MB.", 400);
    }

    const extension = getExtension(file.name, file.type);
    const fileName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${extension}`;
    const storagePath = path.posix.join("admin", new Date().toISOString().slice(0, 10), fileName);
    const bytes = await file.arrayBuffer();
    const supabase = getSupabaseAdminClient();

    const uploadResult = await supabase.storage.from(SUPABASE_UPLOADS_BUCKET).upload(storagePath, Buffer.from(bytes), {
      contentType: file.type,
      upsert: false,
    });

    if (uploadResult.error) {
      throw new Error(uploadResult.error.message);
    }

    const { data } = supabase.storage.from(SUPABASE_UPLOADS_BUCKET).getPublicUrl(storagePath);

    return jsonSuccess({ message: "Upload complete.", url: data.publicUrl });
  } catch (error) {
    console.error("[/api/admin/upload] Failed to upload admin asset", error);
    return jsonError(getErrorMessage(error, "Unable to upload the image."), 500);
  }
}
