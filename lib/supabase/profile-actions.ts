"use server";

import { createClient } from "./server";

export interface ProfileUpdate {
  full_name?: string;
  username?: string;
  avatar_url?: string;
  bio?: string;
  role?: string;
  location?: string;
  website?: string;
  skills?: string[];
}

export async function createProfile(userId: string, fullName: string) {
  console.log("=== CREATE PROFILE START ===");
  console.log("createProfile called with:", { userId, fullName });

  const supabase = await createClient();

  const profileData = {
    id: userId,
    full_name: fullName,
    username: fullName.toLowerCase().replace(/\s+/g, "_"),
    role: "Member",
    bio: "",
    location: "",
    website: "",
    skills: [],
  };

  console.log("Inserting profile:", profileData);

  const { error } = await supabase.from("profiles").insert(profileData);

  if (error) {
    console.error("Error creating profile:", error);
    console.log("=== CREATE PROFILE FAILED ===");
    return { error: error.message };
  }

  console.log("Profile created successfully");
  console.log("=== CREATE PROFILE END ===");
  return { success: true };
}

export async function getProfile(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) {
    return { error: error.message };
  }

  return { data };
}

export async function updateProfile(userId: string, updates: ProfileUpdate) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("profiles")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", userId);

  if (error) {
    return { error: error.message };
  }

  return { success: true };
}
