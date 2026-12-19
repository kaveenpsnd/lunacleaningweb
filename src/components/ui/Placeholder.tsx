import type { BusinessField } from "@/config/business";

/** Yellow-highlighted placeholder for client content that hasn't arrived yet. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-placeholder text-ink rounded-[3px] [box-decoration-break:clone] px-1">
      [{children}]
    </span>
  );
}

/** Shows a business detail, highlighted when it is still a placeholder. */
export function FieldText({ field }: { field: BusinessField }) {
  return field.placeholder ? <Placeholder>{field.value}</Placeholder> : <>{field.value}</>;
}
