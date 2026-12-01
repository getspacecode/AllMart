import { NotificationPrefs } from "../types/notificationTypes";

const STORAGE_KEY = "notification-settings";

export function getNotificationPrefs(): NotificationPrefs {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function setNotificationPref(
  key: string,
  value: "yes" | "no",
): NotificationPrefs {
  const current = getNotificationPrefs();
  const updated = { ...current, [key]: value };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("notification-settings-changed"));
  return updated;
}
