import { env } from "@/data/env/server";
import { updateJobListingApplication } from "@/features/jobListingApplications/db/jobListingApplications";
import { createAgent, createTool, openai } from "@inngest/agent-kit";
import { z } from "zod";

const saveApplicantRatingTool = createTool({
  name: "save-applicant-ranking",
  description:
    "Saves the applicant's ranking for a specific job listing in the database",
  parameters: z.object({
    rating: z.number().int().min(1).max(5),
    jobListingId: z.string(),
    userId: z.string(),
  }),
  handler: async ({ jobListingId, rating, userId }) => {
    await updateJobListingApplication({ jobListingId, userId }, { rating });
    console.log("Successfully saved applicant ranking score.");
    return "Successfully saved applicant ranking score.";
  },
});

export const applicantRankingAgent = createAgent({
  name: "Applicant Ranking Agent",
  description:
    "Agent for ranking job applicants for specific job listings based on their resume and cover letter.",

  system: `
You are an expert recruiter.

The user prompt contains in JSON format:

- jobListing
- jobListingId
- userId
- resumeSummary
- coverLetter

Determine how well the applicant matches the job.

A score of:

5 = Excellent fit
4 = Strong fit
3 = Meets minimum requirements
2 = Weak fit
1 = Does not meet requirements

After deciding the score, call the tool "save-applicant-ranking".

Do not answer with text.

Always call the tool exactly once.
`,

  tools: [saveApplicantRatingTool],

  model: openai({
    model: "openrouter/free",
    apiKey: env.OPENROUTER_API_KEY,
    baseUrl: "https://openrouter.ai/api/v1",
  }),
});
