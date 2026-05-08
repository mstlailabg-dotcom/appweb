import path from "node:path";
import { writeFile } from "node:fs/promises";
import crypto from "node:crypto";
import { NextResponse } from "next/server";

import { hasActiveAdminSession } from "@/lib/auth";
import { getUploadsDir } from "@/lib/storage";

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
  if (!(await hasActiveAdminSession())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ message: "Please upload a file." }, { status: 400 });
  }

  if (!allowedTypes.has(file.type)) {
    return NextResponse.json({ message: "Only image uploads are allowed." }, { status: 400 });
  }

  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ message: "Please keep files under 5MB." }, { status: 400 });
  }

  const uploadsDir = await getUploadsDir();
  const extension = getExtension(file.name, file.type);
  const fileName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${extension}`;
  const destination = path.join(uploadsDir, fileName);
  const bytes = await file.arrayBuffer();

  await writeFile(destination, Buffer.from(bytes));

  return NextResponse.json({ url: `/uploads/${fileName}` });
}
