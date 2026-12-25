import { useCallback, useEffect, useRef, useState } from "react";

type State<T> = { data: T | undefined; failed: boolean; loading: boolean };

/** Runs one backend operation for a screen and keeps its loading, failed and loaded states. */
export function useOp<T>(run: () => Promise<T>, key: string) {
  const [state, setState] = useState<State<T>>({ data: undefined, failed: false, loading: true });
  const [attempt, setAttempt] = useState(0);
  const runRef = useRef(run);
  runRef.current = run;

  useEffect(() => {
    let live = true;
    setState((s) => ({ data: s.data, failed: false, loading: true }));
    runRef.current().then(
      (data) => live && setState({ data, failed: false, loading: false }),
      () => live && setState({ data: undefined, failed: true, loading: false }),
    );
    return () => {
      live = false;
    };
  }, [key, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}
