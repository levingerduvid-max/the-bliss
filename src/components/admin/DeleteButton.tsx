"use client";

import { Trash2 } from "lucide-react";

export function DeleteButton({
  action,
  confirmText = "Are you sure? This can't be undone.",
  label,
}: {
  action: () => Promise<void>;
  confirmText?: string;
  label?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(confirmText)) {
          e.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="focus-ring flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-white/50 transition-colors hover:bg-orange/10 hover:text-orange"
      >
        <Trash2 size={15} />
        {label}
      </button>
    </form>
  );
}
