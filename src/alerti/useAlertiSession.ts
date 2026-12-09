import { useCallback, useEffect, useState } from "react";

export type AlertiSession = {
  ok: true;
  workspace_id: string;
  expires_at: string;
  resumed: boolean;
};

type SessionState =
  | { status: "loading"; session: null; error: null }
  | { status: "ready"; session: AlertiSession; error: null }
  | { status: "error"; session: null; error: string };

let cachedSession: AlertiSession | null = null;
let sessionRequest: Promise<AlertiSession> | null = null;

async function requestSession(force = false): Promise<AlertiSession> {
  if (force) {
    cachedSession = null;
    sessionRequest = null;
  }
  if (cachedSession) return cachedSession;
  if (!sessionRequest) {
    sessionRequest = fetch("/api/alerti/session", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    })
      .then(async (response) => {
        const payload = await response.json().catch(() => ({}));
        if (!response.ok || payload?.ok !== true || typeof payload.workspace_id !== "string") {
          throw new Error(payload?.error || "Unable to open your Alerti workspace.");
        }
        cachedSession = payload as AlertiSession;
        return payload as AlertiSession;
      })
      .catch((error: unknown) => {
        sessionRequest = null;
        throw error;
      });
  }
  return sessionRequest!;
}

export function useAlertiSession() {
  const [state, setState] = useState<SessionState>({
    status: "loading",
    session: null,
    error: null,
  });

  const initialise = useCallback(async (force = false) => {
    setState({ status: "loading", session: null, error: null });
    try {
      const session = await requestSession(force);
      setState({ status: "ready", session, error: null });
    } catch (error) {
      setState({
        status: "error",
        session: null,
        error: error instanceof Error ? error.message : "Unable to open your Alerti workspace.",
      });
    }
  }, []);

  useEffect(() => {
    let active = true;
    requestSession()
      .then((session) => {
        if (active) setState({ status: "ready", session, error: null });
      })
      .catch((error: unknown) => {
        if (active) setState({
          status: "error",
          session: null,
          error: error instanceof Error ? error.message : "Unable to open your Alerti workspace.",
        });
      });
    return () => { active = false; };
  }, []);

  const retry = useCallback(() => initialise(true), [initialise]);
  return { ...state, retry };
}
