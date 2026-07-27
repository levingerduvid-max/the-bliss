"use client";

import type { Role } from "@/lib/supabase/types";

const roleOptions: { value: Role; label: string }[] = [
  { value: "editor", label: "Editor" },
  { value: "owner", label: "Owner" },
];

export function RoleSelect({
  action,
  defaultRole,
}: {
  action: (formData: FormData) => Promise<void>;
  defaultRole: Role;
}) {
  return (
    <form action={action}>
      <select
        name="role"
        defaultValue={defaultRole}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="focus-ring rounded-lg border border-line bg-white/[0.03] px-2 py-1.5 text-sm text-white"
      >
        {roleOptions.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-surface">
            {opt.label}
          </option>
        ))}
      </select>
    </form>
  );
}
