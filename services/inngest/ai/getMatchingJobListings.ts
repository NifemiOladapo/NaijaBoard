import { env } from "@/data/env/server";
import {
  experienceLevels,
  jobListingTypes,
  locationRequirements,
  wageIntervals,
} from "@/drizzle/schema";
import { createAgent, openai } from "@inngest/agent-kit";
import { z } from "zod";
import { getLastOutputMessage } from "./getLastOutputMessage";

const listingSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  wage: z.number().nullable(),
  wageInterval: z.enum(wageIntervals).nullable(),
  stateAbbreviation: z.string().nullable(),
  city: z.string().nullable(),
  experienceLevel: z.enum(experienceLevels),
  type: z.enum(jobListingTypes),
  locationRequirement: z.enum(locationRequirements),
});

export async function getMatchingJobListings(
  prompt: string,
  jobListings: z.infer<typeof listingSchema>[],
  { maxNumberOfJobs }: { maxNumberOfJobs?: number } = {},
) {
  const NO_JOBS = "NO_JOBS";

  // Normalize listings before sending them to the model
  const normalizedJobListings = jobListings.map((listing) =>
    listingSchema
      .transform((listing) => ({
        ...listing,
        wage: listing.wage ?? undefined,
        wageInterval: listing.wageInterval ?? undefined,
        city: listing.city ?? undefined,
        stateAbbreviation: listing.stateAbbreviation ?? undefined,
        locationRequirement: listing.locationRequirement ?? undefined,
      }))
      .parse(listing),
  );

  const agent = createAgent({
    name: "Job Matching Agent",

    description:
      "Matches users with the most relevant job listings based on their experience, preferences, and requirements.",

    system: `
You are an expert recruiter.

You will receive:

1. A user's job search request.
2. A JSON array of available job listings.

Your task is to identify the jobs that best match the user's request.

Rules:

- Compare the user's experience, skills, preferences, location requirements, and any other relevant information against the provided job listings.
- ${
      maxNumberOfJobs
        ? `Return at most ${maxNumberOfJobs} matching jobs.`
        : `Return every matching job.`
    }
- Return ONLY a comma-separated list of job IDs.
- Do NOT include explanations.
- Do NOT include markdown.
- Do NOT include bullet points.
- Do NOT include extra text.
- If no jobs match, return exactly "${NO_JOBS}".
`,

    model: openai({
      model: "openrouter/free",
      apiKey: env.OPENROUTER_API_KEY,
      baseUrl: "https://openrouter.ai/api/v1",
    }),
  });
  const result = await agent.run(`
User request:

${prompt}

Available job listings (JSON):

${JSON.stringify(normalizedJobListings, null, 2)}
`);

  const lastMessage = getLastOutputMessage(result)?.trim();

  if (lastMessage == null || lastMessage === "" || lastMessage === NO_JOBS) {
    return [];
  }

  return lastMessage
    .split(",")
    .map((jobId) => jobId.trim())
    .filter(Boolean);
}
