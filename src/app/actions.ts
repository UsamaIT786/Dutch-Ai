// This file is empty because the user's instructions specified to not generate any backend code.
// The AI flow is provided but the action to call it is part of the "backend" logic which is out of scope.
// When connecting to a real backend, this file would contain the server action to call `adjustAndPreviewVoice`.

"use server";

import {
  adjustAndPreviewVoice,
  type AdjustAndPreviewVoiceInput,
} from "@/ai/flows/dynamic-tone-adjustment";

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
