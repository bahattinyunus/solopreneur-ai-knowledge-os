/**
 * The sign-in bridge. Google sign-in only returns to this site's own address, so the github.io copy shows this
 * site's /kopru page in a frame; the visitor signs in there and the page hands the new session to the copy.
 */

/** The only sites the bridge hands a session to. */
export const BRIDGE_PARENTS: readonly string[] = ["https://bahattinyunus.github.io"];
/** A local static build, accepted only while this site itself runs in development. */
const DEV_PARENT = "http://localhost:4173";

export const BRIDGE_MESSAGE = "zehra:oturum";

export type BridgeRequest = { origin: string; state: string };

/**
 * Who asked for a session and the one-time code they sent, or null when the request must be refused: the session
 * goes only to a known site, and the code lets that site tell its own request from one somebody else started.
 */
export function bridgeRequest(search: { kaynak?: string | undefined; durum?: string | undefined }, dev = false): BridgeRequest | null {
  const origin = search.kaynak ?? "";
  const state = search.durum ?? "";
  const known = BRIDGE_PARENTS.includes(origin) || (dev && origin === DEV_PARENT);
  if (!known || !/^[a-f0-9]{32}$/.test(state)) return null;
  return { origin, state };
}
