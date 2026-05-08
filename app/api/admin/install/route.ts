import { getErrorMessage, jsonError, jsonSuccess } from "@/lib/api";
import { createAdminSession, installAdmin, isInstalled } from "@/lib/auth";
import { assertRateLimit, getClientIp } from "@/lib/security";
import { installSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const ip = await getClientIp();
    if (!assertRateLimit(`install:${ip}`, 5, 1000 * 60 * 60)) {
      return jsonError("Too many attempts. Please try again later.", 429);
    }

    if (await isInstalled()) {
      return jsonError("Admin is already configured.", 400);
    }

    const body = await request.json();
    const parsed = installSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Please provide a valid email and password.", 400);
    }

    await installAdmin(parsed.data.email, parsed.data.password);
    await createAdminSession();

    return jsonSuccess({ message: "Installed." });
  } catch (error) {
    console.error("[/api/admin/install] Failed to install admin", error);
    return jsonError(getErrorMessage(error, "Unable to complete setup."), 500);
  }
}
