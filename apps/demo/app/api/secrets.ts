const DEFAULT_AVATAR_ID = "dd73ea75-1218-4ef3-92ce-606d5f7fbc0a";
const DEFAULT_VOICE_ID = "c2527536-6d1f-4412-a643-53a3497dada9";
const DEFAULT_CONTEXT_ID = "5b9dba8a-aa31-11f0-a6ee-066a7fa2e369";

const readEnv = (key: string, fallback = "") => process.env[key] ?? fallback;
const isUnset = (value: string) =>
  !value || value.startsWith("YOUR_") || value === "REPLACE_ME";

export const API_KEY = readEnv("LIVEAVATAR_API_KEY");
export const API_URL = readEnv("LIVEAVATAR_API_URL", "https://api.liveavatar.com");
export const AVATAR_ID = readEnv("LIVEAVATAR_AVATAR_ID", DEFAULT_AVATAR_ID);

// When true, we will call everything in Sandbox mode.
// Useful for integration and development.
export const IS_SANDBOX = readEnv("LIVEAVATAR_IS_SANDBOX", "true") !== "false";

// FULL MODE customizations
export const VOICE_ID = readEnv("LIVEAVATAR_VOICE_ID", DEFAULT_VOICE_ID);
export const CONTEXT_ID = readEnv("LIVEAVATAR_CONTEXT_ID", DEFAULT_CONTEXT_ID);
export const LANGUAGE = readEnv("LIVEAVATAR_LANGUAGE", "en");

// LITE MODE customizations
export const ELEVENLABS_API_KEY = readEnv("ELEVENLABS_API_KEY");
export const OPENAI_API_KEY = readEnv("OPENAI_API_KEY");

export const hasLiveAvatarApiKey = !isUnset(API_KEY);
export const hasOpenAiApiKey = !isUnset(OPENAI_API_KEY);
export const hasElevenLabsApiKey = !isUnset(ELEVENLABS_API_KEY);
