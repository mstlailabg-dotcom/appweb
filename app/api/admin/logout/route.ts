import { jsonError, jsonSuccess } from "@/lib/api";
import { clearAdminSession } from "@/lib/auth";

export async function POST() {
  try {
    await clearAdminSession();
    return jsonSuccess({ message: "Logged out." });
  } catch (error) {
    console.error("[/api/admin/logout] Failed to log out admin", error);
    return jsonError("Unable to log out right now.", 500);
  }
}
