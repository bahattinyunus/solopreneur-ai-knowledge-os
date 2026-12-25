/**
 * Where accounts live. The github.io copy is plain files, so sign-in, the saved progress and the profile are
 * served by the main ZEHRA site; these are its public addresses and its public (publishable) key.
 */
export const ACCOUNT_SITE: string = (import.meta.env["VITE_ACCOUNT_SITE"] as string | undefined) || "https://zehra-study-compass.lovable.app";
export const ACCOUNT_AUTH_URL = "https://c--e6c572ce-6bf0-4c4a-a613-644f612ca0d1-prod.lovable.cloud";
export const ACCOUNT_PUBLIC_KEY = "sb_publishable_ySn6Up3uAm_UW31UgtGeSg_kw7-fN31";
