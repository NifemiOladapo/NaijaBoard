import {
  ExperienceLevel,
  JobListingType,
  LocationRequirement,
  WageInterval,
} from "@/drizzle/schema";

export function formatWageInterval(interval: WageInterval) {
  switch (interval) {
    case "hourly":
      return "Hour";
    case "yearly":
      return "Year";
    default:
      throw new Error(`Invalid wage interval: ${interval satisfies never}`);
  }
}

export function formatLocationRequirement(
  locationRequirement: LocationRequirement,
) {
  switch (locationRequirement) {
    case "hybrid":
      return "Hybrid";
    case "in-office":
      return "In Office";
    case "remote":
      return "Remote";
    default:
      throw new Error(
        `Invalid location Requirement: ${locationRequirement satisfies never}`,
      );
  }
}

export function formatJobType(jobType:JobListingType){
   switch (jobType) {
    case "full-time":
      return "Full Time";
    case "internship":
      return "Internship";
    case "part-time":
      return "Part Time";
     default:
      throw new Error(
        `Invalid Job Type: ${jobType satisfies never}`,
      );
  }
}

export function formatExperienceLevel(experienceLevel: ExperienceLevel) {
  switch (experienceLevel) {
    case "junior":
      return "Junior";
    case "mid-level":
      return "Mid Level";
    case "senior":
      return "Senior";
     default:
      throw new Error(
        `Invalid Experience Level: ${experienceLevel satisfies never}`,
      );
  }
}
