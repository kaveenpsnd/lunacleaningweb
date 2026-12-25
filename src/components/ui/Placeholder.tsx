import type { BusinessField } from "@/config/business";

/** Lilac, dashed-outline placeholder for client content that hasn't arrived yet. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-placeholder text-ink outline-placeholder-edge rounded-[3px] [box-decoration-break:clone] px-1 [overflow-wrap:anywhere] outline-1 -outline-offset-1 outline-dashed">
      [{children}]
    </span>
  );
}

/** Shows a business detail, highlighted when it is still a placeholder. */
export function FieldText({ field }: { field: BusinessField }) {
  return field.placeholder ? <Placeholder>{field.value}</Placeholder> : <>{field.value}</>;
}
