import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { errorText } from '../lib/util';

export function Toggle({
  checked,
  onChange,
  label,
  tone = 'lock',
  disabled,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  tone?: 'lock' | 'go';
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`toggle${tone === 'go' ? ' go' : ''}`}
      disabled={disabled}
      onClick={() => onChange(!checked)}
    />
  );
}

type Toast = { kind: 'ok' | 'bad'; text: string } | null;
const ToastCtx = createContext<{ say: (kind: 'ok' | 'bad', text: string) => void }>({ say: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast>(null);
  const timer = useRef<number>();
  const say = useCallback((kind: 'ok' | 'bad', text: string) => {
    setToast({ kind, text });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), kind === 'bad' ? 6000 : 2600);
  }, []);
  return (
    <ToastCtx.Provider value={{ say }}>
      {children}
      {toast && (
        <div className={`toast notice ${toast.kind}`} role="status">
          {toast.text}
        </div>
      )}
    </ToastCtx.Provider>
  );
}

/** Runs a write and reports the outcome in a toast. Returns true on success. */
export function useAction() {
  const { say } = useContext(ToastCtx);
  const [busy, setBusy] = useState(false);
  const run = useCallback(
    async (work: () => Promise<unknown>, okText?: string) => {
      setBusy(true);
      try {
        await work();
        if (okText) say('ok', okText);
        return true;
      } catch (e) {
        say('bad', errorText(e));
        return false;
      } finally {
        setBusy(false);
      }
    },
    [say],
  );
  return { run, busy, say };
}

export function Loading({ what = 'Loading' }: { what?: string }) {
  return <div className="empty">{what}…</div>;
}

export function ErrorNote({ error }: { error: string | null }) {
  if (!error) return null;
  return <div className="notice bad">{errorText(error)}</div>;
}
