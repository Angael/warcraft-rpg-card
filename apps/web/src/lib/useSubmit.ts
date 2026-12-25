/**
 * Why: one request the user waits for (idle, sending or failed), as one state so it is never sending and failed at once.
 * Use in: dialogs and forms that send something and show a busy button and an error.
 */
import { useCallback, useState } from "react";

type SubmitState = { sending: boolean; error: string | null };
const IDLE: SubmitState = { sending: false, error: null };

export function useSubmit() {
  const [state, setState] = useState(IDLE);
  /** True when it went through. It failed when it throws or answers `false`. */
  const submit = useCallback(
    async (
      request: () => unknown,
      failure: string | ((reason: unknown) => string),
    ): Promise<boolean> => {
      const fail = (reason?: unknown) => {
        const error = typeof failure === "string" ? failure : failure(reason);
        setState({ sending: false, error });
        return false;
      };
      setState({ sending: true, error: null });
      try {
        if ((await request()) === false) return fail();
      } catch (reason) {
        return fail(reason);
      }
      setState(IDLE);
      return true;
    },
    [],
  );
  const reset = useCallback(() => setState(IDLE), []);
  return { ...state, submit, reset };
}
