import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#0f1715] text-white px-4 py-3 rounded-xl shadow-xl border border-[#2c423b] flex items-center gap-2.5 text-sm font-medium"
      role="status"
      aria-live="polite"
    >
      <Check className="w-4 h-4 text-[#34d399] shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
