export const PREFERRED_NAME_STORAGE_KEY = "myraa.preferredName";
const PREFERRED_NAME_SETUP_KEY = "myraa.preferredNameSetupComplete.v1";

export function loadPreferredName(): string {
  try {
    return window.localStorage.getItem(PREFERRED_NAME_STORAGE_KEY)?.trim() || "";
  } catch {
    return "";
  }
}

export function hasCompletedPreferredNameSetup(): boolean {
  try {
    return (
      Boolean(window.localStorage.getItem(PREFERRED_NAME_STORAGE_KEY)?.trim()) &&
      window.localStorage.getItem(PREFERRED_NAME_SETUP_KEY) === "true"
    );
  } catch {
    return false;
  }
}

export function savePreferredName(name: string): void {
  window.localStorage.setItem(PREFERRED_NAME_STORAGE_KEY, name);
  window.localStorage.setItem(PREFERRED_NAME_SETUP_KEY, "true");
}
