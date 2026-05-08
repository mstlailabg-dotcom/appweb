import { revalidatePath } from "next/cache";

import { getErrorMessage, jsonError, jsonSuccess } from "@/lib/api";
import { hasActiveAdminSession } from "@/lib/auth";
import { getSiteContent, saveSiteContent } from "@/lib/storage";
import { contentSchema } from "@/lib/validators";

export async function GET() {
  try {
    if (!(await hasActiveAdminSession())) {
      return jsonError("Unauthorized", 401);
    }

    const content = await getSiteContent();
    return jsonSuccess({ content });
  } catch (error) {
    console.error("[/api/admin/content] Failed to load content", error);
    return jsonError(getErrorMessage(error, "Unable to load content."), 500);
  }
}

export async function PUT(request: Request) {
  try {
    if (!(await hasActiveAdminSession())) {
      return jsonError("Unauthorized", 401);
    }

    const body = await request.json();
    const parsed = contentSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Content validation failed.", 400);
    }

    await saveSiteContent(parsed.data);
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/myrifat");

    return jsonSuccess({ message: "Content saved." });
  } catch (error) {
    console.error("[/api/admin/content] Failed to save content", error);
    return jsonError(getErrorMessage(error, "Unable to save content."), 500);
  }
}
