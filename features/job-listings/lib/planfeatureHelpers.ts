import { getCurrentOrganization } from "@/services/clerk/lib/getCurrentAuth";

export async function hasReachedMaxPublishedJobListings() {
  const { orgId } = await getCurrentOrganization();
  if (orgId == null) return true;
  return false;
  //   const count = await getPublishedJobListingsCount(orgId)

  //   const canPost = await Promise.all([
  //     hasPlanFeature("post_1_job_listing").then(has => has && count < 1),
  //     hasPlanFeature("post_3_job_listings").then(has => has && count < 3),
  //     hasPlanFeature("post_15_job_listings").then(has => has && count < 15),
  //   ])

  //   return !canPost.some(Boolean)
}

export async function hasReachedMaxFeaturedJobListings() {
  const { orgId } = await getCurrentOrganization();
  if (orgId == null) return true;
  return false;
}
