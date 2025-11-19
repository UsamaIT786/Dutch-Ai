"use server";

import {
  adjustAndPreviewVoice,
  type AdjustAndPreviewVoiceInput,
} from "@/ai/flows/dynamic-tone-adjustment";
import { cookies } from "next/headers";
import { users } from "@/lib/data";

export async function adjustAndPreviewVoiceAction(
  input: AdjustAndPreviewVoiceInput
) {
  try {
    const result = await adjustAndPreviewVoice(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, error: errorMessage };
  }
}

// Mock auth functions - in a real app, use a database
export async function signUpAction(email: string, pass: string) {
  if (users[email]) {
    return { success: false, error: "An account with this email already exists." };
  }
  users[email] = pass;
  return { success: true };
};

export async function signInAction(email: string, pass: string) {
  if (users[email] === pass) {
    cookies().set("user", email, { httpOnly: true });
    return { success: true };
  }
  return { success: false, error: "Invalid credentials" };
};

export async function logoutAction() {
    cookies().delete("user");
}
