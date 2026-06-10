import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AccountClient from "./AccountClient";

export default async function AccountPage() {
  const supabase = await createClient();

  // Get current user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Get profile from database
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  // Combine auth user + profile data
  const userData = {
    id: user.id,
    email: user.email || "",
    name: profile?.full_name || user.user_metadata?.full_name || "User",
    username: profile?.username || `@user_${user.id.slice(0, 8)}`,
    role: profile?.role || "Member",
    bio: profile?.bio || "",
    location: profile?.location || "",
    website: profile?.website || "",
    avatar:
      profile?.avatar_url ||
      "https://ui-avatars.com/api/?name=" +
        (profile?.full_name || "User") +
        "&background=682793&color=fff&size=200",
    skills: profile?.skills || [],
    joinDate: profile?.created_at
      ? new Date(profile.created_at).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })
      : "Recently",
  };

  return <AccountClient userData={userData} />;
}
