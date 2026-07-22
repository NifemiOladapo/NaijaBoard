import { getGlobalTag, getIdTag } from "@/lib/dataCache";
import { updateTag } from "next/cache";

export function getUserNotificationSettingsGlobalTag() {
  return getGlobalTag("userNotificationSettings");
}

export function getUserNotificationSettingsIdTag(userId: string) {
  return getIdTag("userNotificationSettings", userId);
}

export function revalidateUserNotificationSettingsCache(userId: string) {
  updateTag(getUserNotificationSettingsGlobalTag());
  updateTag(getUserNotificationSettingsIdTag(userId));
}
