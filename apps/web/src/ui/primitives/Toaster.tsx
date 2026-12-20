/**
 * Why: draws the toasts from `showToast` in the top right corner, above everything else. The timer stops while the
 * pointer or focus is on a toast, so it can be read to the end. A toast may carry actions such as "Cofnij".
 * Use in: mounted once in App. To report something call `showToast`.
 */
import { X } from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { Button, IconButton } from "./Surface";
import s from "./Toaster.module.css";
import { toneVar } from "./styleProps";
import {
  type Toast,
  closeToast,
  getToasts,
  subscribeToToasts,
} from "./toastStore";

function ToastCard({ toast }: { toast: Toast }) {
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || toast.autoClose === false) return;
    const timer = setTimeout(() => closeToast(toast.id), toast.autoClose);
    return () => clearTimeout(timer);
  }, [held, toast]);

  return (
    <div
      className={s.toast}
      style={{ "--tone": toneVar(toast.tone) } as CSSProperties}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className={s.text}>
        <strong className={s.title}>{toast.title}</strong>
        {toast.message ? (
          <div className={s.message}>{toast.message}</div>
        ) : null}
        {toast.actions?.length ? (
          <div className={s.actions}>
            {toast.actions.map(({ label, onClick }) => (
              <Button
                key={label}
                variant="light"
                size="xs"
                onClick={() => {
                  closeToast(toast.id);
                  onClick();
                }}
              >
                {label}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
      {toast.action ? (
        <Button
          variant="light"
          size="xs"
          className={s.action}
          onClick={() => {
            closeToast(toast.id);
            toast.action?.onClick();
          }}
        >
          {toast.action.label}
        </Button>
      ) : null}
      <IconButton
        tooltip={null}
        aria-label="Zamknij powiadomienie"
        onClick={() => closeToast(toast.id)}
      >
        <X size={16} />
      </IconButton>
    </div>
  );
}

export function Toaster() {
  const toasts = useSyncExternalStore(subscribeToToasts, getToasts, getToasts);
  return (
    // Always in the page and live, so screen readers announce toasts, also over an open modal.
    <div className={s.region} aria-live="polite">
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
