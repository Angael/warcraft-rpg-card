/**
 * Why: the list of toasts on screen, kept outside React so stores and sync code can report something too.
 * Use in: `showToast` anywhere; the `Toaster` component draws the list and times them out.
 */
import type { ReactNode } from "react";
import type { Tone } from "./styleProps";

type ToastAction = { label: string; onClick: () => void };

export type ToastOptions = {
  /** Showing a toast with an id already on screen replaces it. */
  id?: string;
  title: string;
  message?: ReactNode;
  tone?: Tone;
  /** Milliseconds on screen; `false` stays until the player closes it. */
  autoClose?: number | false;
  /** One button on the toast ("Cofnij"); pressing it runs `onClick` and closes the toast. */
  action?: ToastAction;
  /** Buttons grouped under the message. Each runs its callback and closes the toast. */
  actions?: readonly ToastAction[];
};

export type Toast = Required<Pick<ToastOptions, "id" | "autoClose" | "tone">> &
  Pick<ToastOptions, "title" | "message" | "action" | "actions">;

let toasts: readonly Toast[] = [];
let nextId = 0;
const listeners = new Set<() => void>();

const set = (next: readonly Toast[]) => {
  toasts = next;
  for (const listener of listeners) listener();
};

export const getToasts = () => toasts;

export const subscribeToToasts = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function showToast({
  id = `toast-${nextId++}`,
  tone = "neutral",
  autoClose = 5000,
  ...content
}: ToastOptions) {
  const toast: Toast = { id, tone, autoClose, ...content };
  set(
    toasts.some((shown) => shown.id === id)
      ? toasts.map((shown) => (shown.id === id ? toast : shown))
      : [...toasts, toast],
  );
}

export const closeToast = (id: string) =>
  set(toasts.filter((toast) => toast.id !== id));
