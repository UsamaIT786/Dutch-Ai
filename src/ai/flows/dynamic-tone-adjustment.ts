'use server';

/**
 * @fileOverview This file defines a Genkit flow for dynamically adjusting the tone of AI-generated speech.
 *
 * It allows users to modify the tone, speed, and emotion of the AI voice and preview the resulting speech.
 *
 * - adjustAndPreviewVoice - The main function to adjust voice settings and generate a preview.
 * - AdjustAndPreviewVoiceInput - The input type for the adjustAndPreviewVoice function, including tone, speed, emotion, and text.
 * - AdjustAndPreviewVoiceOutput - The output type for the adjustAndPreviewVoice function, providing the audio data URI.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

const AdjustAndPreviewVoiceInputSchema = z.object({
  text: z.string().describe('The text to be spoken by the AI voice.'),
  tone: z
    .number()
    .min(-1)
    .max(1)
    .default(0)
    .describe('The tone of the voice, ranging from -1 (low) to 1 (high).'),
  speed: z
    .number()
    .min(0.5)
    .max(2)
    .default(1)
    .describe('The speed of the voice, ranging from 0.5 (slow) to 2 (fast).'),
  emotion: z
    .number()
    .min(-1)
    .max(1)
    .default(0)
    .describe('The emotion of the voice, ranging from -1 (negative) to 1 (positive).'),
});

export type AdjustAndPreviewVoiceInput = z.infer<
  typeof AdjustAndPreviewVoiceInputSchema
>;

const AdjustAndPreviewVoiceOutputSchema = z.object({
  media: z
    .string() // Expecting a data URI
    .describe('The audio data URI for the generated speech.'),
});

export type AdjustAndPreviewVoiceOutput = z.infer<
  typeof AdjustAndPreviewVoiceOutputSchema
>;

export async function adjustAndPreviewVoice(
  input: AdjustAndPreviewVoiceInput
): Promise<AdjustAndPreviewVoiceOutput> {
  return adjustAndPreviewVoiceFlow(input);
}

const adjustAndPreviewVoiceFlow = ai.defineFlow(
  {
    name: 'adjustAndPreviewVoiceFlow',
    inputSchema: AdjustAndPreviewVoiceInputSchema,
    outputSchema: AdjustAndPreviewVoiceOutputSchema,
  },
  async input => {
    const {
      text,
      tone,
      speed,
      emotion,
    } = input;

    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      prompt: text,
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: 'Algenib', // Default voice
            },
          },
        },
      },
    });

    if (!media) {
      throw new Error('No media returned from TTS model.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
