import { auth } from "@clerk/nextjs/server";

type UserPermission =
  | "org:job_listings:job_listings_create"
  | "org:job_listings:job_listings_update"
  | "org:job_listings:job_listings_delete"
  | "org:job_listings:job_listings_change_status"
  | "org:job_listing_applications:applicant_change_rating"
  | "org:job_listing_applications:applicant_change_stage";

export async function hasOrgUserPermission(permission: UserPermission) {
  // const { has } = await auth();

  // return has({ permission });

  return true;

  
}

