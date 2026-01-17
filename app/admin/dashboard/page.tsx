import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";


export default async function AdminDashboard() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Welcome, {user.email}
      </p>
    </div>
  );
}
