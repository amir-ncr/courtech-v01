"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createProfile } from "@/lib/supabase/profile-actions";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { error } = await supabase.auth.signInWithPassword(data);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  redirect("/feed");
}

export async function signup(formData: FormData) {
  const supabase = await createClient();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    options: {
      data: {
        full_name: formData.get("name") as string,
      },
    },
  };

  console.log("=== SIGNUP START ===");
  console.log("Signup data:", data);

  const { data: authData, error } = await supabase.auth.signUp(data);

  console.log("Auth response:", { authData, error });

  if (error) {
    console.log("Auth error:", error.message);
    return { error: error.message };
  }

  console.log("AuthData user:", authData?.user);

  if (authData?.user) {
    console.log("Creating profile for user ID:", authData.user.id);
    const result = await createProfile(
      authData.user.id,
      formData.get("name") as string,
    );
    console.log("Profile creation result:", result);
  } else {
    console.log("No user in authData - checking session");
    const {
      data: { user },
    } = await supabase.auth.getUser();
    console.log("Session user:", user);
  }

  console.log("=== SIGNUP END ===");

  revalidatePath("/", "layout");
  redirect("/feed");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
