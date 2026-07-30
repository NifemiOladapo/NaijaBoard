import { db } from "@/drizzle/db";
import { inngest } from "../client";
import { eq } from "drizzle-orm";
import { UserResumeTable } from "@/drizzle/schema";
import { env } from "@/data/env/server";
import { updateUserResume } from "@/features/users/db/userResumes";
import OpenAI from "openai";
import pdf from "pdf-parse";

export const openrouter = new OpenAI({
  apiKey: env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  // defaultHeaders: {
  //   "HTTP-Referer": "http://localhost:3000", // your website URL
  //   "X-Title": "My Resume App",
  // },
});

export const createAiSummaryOfUploadedResume = inngest.createFunction(
  {
    id: "create-ai-summary-of-uploaded-resume",
    name: "Create AI Summary of Uploaded Resume",
    triggers: {
      event: "app/resume.uploaded",
    },
  },

  async ({ step, event }:any) => {
    const { id: userId } = event.user;

    const userResume = await step.run("get-user-resume", async () => {
      return await db.query.UserResumeTable.findFirst({
        where: eq(UserResumeTable.userId, userId),
        columns: { resumeFileUrl: true },
      });
    });

    if (userResume == null) return;

    const response = await fetch(userResume.resumeFileUrl);
    const buffer = Buffer.from(await response.arrayBuffer());

    const parsed = await pdf(buffer);

    const resumeText = parsed.text;

    const result = await step.run("create-ai-summary", async () => {
      const completion = await openrouter.chat.completions.create({
        model: "google/gemma-4-31b-it", // or any model on OpenRouter
        messages: [
          {
            role: "user",
            content: `Summarize this resume and extract all key skills, experience, and qualifications.

Resume:
${resumeText}`,
          },
        ],
        temperature: 0,
      });

      return completion;
    });

    await step.run("save-ai-summary", async () => {
      const summary = result.choices[0].message.content;

      if (!summary) return;

      await updateUserResume(userId, {
        aiSummary: summary,
      });
    });
  },
);
