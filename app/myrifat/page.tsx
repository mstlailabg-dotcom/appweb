import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { AdminInstallView, AdminLoginView } from "@/components/admin/admin-auth";
import { hasActiveAdminSession, isInstalled } from "@/lib/auth";
import { getAdminConfig, getBlogs, getSiteContent, getWaitlist } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const installed = await isInstalled();

  return (
    <main className="page-shell min-h-screen px-4 py-10 sm:px-6">
      <div className="absolute inset-0 -z-10 bg-hero-glow" />
      {!installed ? (
        <AdminInstallView />
      ) : !(await hasActiveAdminSession()) ? (
        <AdminLoginView />
      ) : (
        <AdminDashboard
          adminEmail={(await getAdminConfig()).email}
          initialContent={await getSiteContent()}
          initialBlogs={await getBlogs()}
          initialWaitlist={await getWaitlist()}
        />
      )}
    </main>
  );
}
