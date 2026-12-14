import { useEffect, useState } from "react";
import { api, BACKEND_DOWN } from "./client";

export function useApi(path, { enabled = true } = {}) {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(enabled && path));
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!enabled || !path) return undefined;

    const controller = new AbortController();
    setLoading(true);
    setError("");

    api(path, { signal: controller.signal })
      .then((payload) => setResult(payload))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message || BACKEND_DOWN);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [path, enabled, tick]);

  return {
    result,
    data: result?.data,
    error,
    loading,
    reload: () => setTick((value) => value + 1),
  };
}
