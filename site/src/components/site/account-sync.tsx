import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { readSyncMeta, setSyncStatus, writeSyncMeta } from "@/lib/account-sync";
import { takeReturnPath, useAuth } from "@/lib/auth";
import { onProgressChange, readProgress, replaceProgress } from "@/lib/progress";
import { onReviewChange, readReview, replaceReview } from "@/lib/review";
import { getStudyState, saveStudyState } from "@/lib/study-state.functions";
import { EMPTY_STUDY, reconcile, type StudyState } from "@/lib/study-sync";

/** How long after the last change the account copy is updated. */
const SAVE_DELAY = 1500;

/**
 * Keeps the signed-in visitor's progress in their account: loads it on sign-in, saves every change,
 * and takes the account's copy off the device on sign-out. Renders nothing.
 */
export function AccountSync() {
  const { user, ready } = useAuth();
  const userId = user?.id ?? null;
  const router = useRouter();
  const fetchState = useServerFn(getStudyState);
  const saveState = useServerFn(saveStudyState);

  useEffect(() => {
    if (!userId) return;
    const path = takeReturnPath();
    if (path && path !== router.state.location.pathname) router.history.push(path);
  }, [userId, router]);

  useEffect(() => {
    if (!ready) return;
    let applying = false;
    const apply = (state: StudyState) => {
      applying = true;
      replaceProgress(state.progress);
      replaceReview(state.review);
      applying = false;
    };

    if (!userId) {
      if (readSyncMeta().owner) {
        apply(EMPTY_STUDY);
        writeSyncMeta({ owner: null, dirty: false });
      }
      setSyncStatus("off");
      return;
    }

    // Never show an earlier account's private working copy while this account is loading.
    const earlierOwner = readSyncMeta().owner;
    if (earlierOwner !== null && earlierOwner !== userId) apply(EMPTY_STUDY);

    let cancelled = false;
    let loaded = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const push = async () => {
      setSyncStatus("saving");
      try {
        const saved = await saveState({ data: { progress: readProgress(), review: readReview() } });
        if (cancelled) return;
        writeSyncMeta({ owner: userId, dirty: false });
        setSyncStatus("saved", saved.updatedAt);
      } catch (error) {
        console.error("study sync save failed", error);
        if (!cancelled) setSyncStatus("error");
      }
    };

    const onChange = () => {
      if (applying) return;
      const meta = readSyncMeta();
      // Before the account's copy has arrived the device keeps its earlier owner, so reconcile still sees it.
      writeSyncMeta({ owner: loaded ? userId : meta.owner, dirty: true });
      if (!loaded) return;
      clearTimeout(timer);
      timer = setTimeout(() => void push(), SAVE_DELAY);
    };
    const offProgress = onProgressChange(onChange);
    const offReview = onReviewChange(onChange);

    void (async () => {
      setSyncStatus("loading");
      try {
        const remote = await fetchState();
        if (cancelled) return;
        const local = { progress: readProgress(), review: readReview() };
        const result = reconcile(local, remote, readSyncMeta(), userId);
        apply(result.state);
        writeSyncMeta({ owner: userId, dirty: result.push });
        loaded = true;
        if (result.push) await push();
        else setSyncStatus("saved", remote?.updatedAt ?? null);
      } catch (error) {
        console.error("study sync load failed", error);
        if (!cancelled) setSyncStatus("error");
      }
    })();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      offProgress();
      offReview();
    };
  }, [ready, userId, fetchState, saveState]);

  return null;
}
