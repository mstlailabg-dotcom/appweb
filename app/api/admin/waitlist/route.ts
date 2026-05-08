import { getErrorMessage, jsonError, jsonSuccess } from "@/lib/api";
import { hasActiveAdminSession } from "@/lib/auth";
import { getWaitlist } from "@/lib/storage";

export async function GET() {
  try {
    if (!(await hasActiveAdminSession())) {
      return jsonError("Unauthorized", 401);
    }

    const waitlist = await getWaitlist();
    return jsonSuccess({ waitlist });
  } catch (error) {
    console.error("[/api/admin/waitlist] Failed to load waitlist", error);
    return jsonError(getErrorMessage(error, "Unable to load the waitlist."), 500);
  }
}
