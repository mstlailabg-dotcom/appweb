import { getErrorMessage, jsonError, jsonSuccess } from "@/lib/api";
import { createAdminSession, isInstalled, verifyAdmin } from "@/lib/auth";
import { assertRateLimit, getClientIp } from "@/lib/security";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const ip = await getClientIp();
    if (!assertRateLimit(`login:${ip}`, 12, 1000 * 60 * 30)) {
      return jsonError("Too many login attempts. Please wait a bit.", 429);
    }

    if (!(await isInstalled())) {
      return jsonError("Admin setup has not been completed yet.", 400);
    }

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Please provide a valid email and password.", 400);
    }

    const valid = await verifyAdmin(parsed.data.email, parsed.data.password);
    if (!valid) {
      return jsonError("Invalid credentials.", 401);
    }

    await createAdminSession();

    return jsonSuccess({ message: "Logged in." });
  } catch (error) {
    console.error("[/api/admin/login] Failed to log in admin", error);
    return jsonError(getErrorMessage(error, "Unable to sign in."), 500);
  }
}
