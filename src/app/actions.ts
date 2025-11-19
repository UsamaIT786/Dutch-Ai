"use server";

import {
  adjustAndPreviewVoice,
  type AdjustAndPreviewVoiceInput,
} from "@/ai/flows/dynamic-tone-adjustment";
import { cookies } from "next/headers";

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

export async function setAuthCookie(email: string) {
    cookies().set("user", email, { httpOnly: true });
    return { success: true };
}


export async function logoutAction() {
    cookies().delete("user");
}
