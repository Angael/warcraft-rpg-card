/**
 * Why: the app's dropdown picker, also for filters that outgrew a Segmented. A styled native <select>: free keyboard and screen-reader support and the OS picker on phones.
 * Options may carry a `group` (rendered as <optgroup>) and a `count` (shown after the label).
 * `variant="chip"` is a small value inside a line of text that opens the same list (the level an ability was bought at).
 * Use in: list filters ("Kategoria", "Grupuj"), form fields with a closed set of values.
 * Keep out: searchable/async pickers (that needs a combobox, not a native select).
 */
import { ChevronDown } from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { Field } from "./Field";
import s from "./Select.module.css";
import { cx } from "./styleProps";

export type SelectOption = {
  value: string;
  label: string;
  /** Shown as "label (count)". */
  count?: number;
  /** Options sharing a group render under one <optgroup>. */
  group?: string;
  disabled?: boolean;
};

export type SelectProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "size" | "value" | "onChange" | "children" | "prefix"
> & {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  label?: ReactNode;
  /** Inline label inside the field, before the value (e.g. "Kategoria:"). Compact filters use this. */
  leftSection?: ReactNode;
  size?: "sm" | "md";
  variant?: "field" | "chip";
  /** A chip whose value is missing. */
  tone?: "warning";
  /** Tint the field as "filter applied" (e.g. value differs from the "all" option). */
  active?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Select({
  options,
  value,
  onChange,
  label,
  leftSection,
  size = "md",
  variant = "field",
  tone,
  active,
  id,
  className,
  style,
  ...rest
}: SelectProps) {
  // Ungrouped options stay in place; grouped ones gather under one <optgroup> at the group's first position.
  const segments: { group?: string; options: SelectOption[] }[] = [];
  const byGroup = new Map<string, SelectOption[]>();
  for (const o of options) {
    if (!o.group) {
      segments.push({ options: [o] });
      continue;
    }
    const list = byGroup.get(o.group);
    if (list) list.push(o);
    else {
      const fresh = [o];
      byGroup.set(o.group, fresh);
      segments.push({ group: o.group, options: fresh });
    }
  }
  const renderOption = (o: SelectOption) => (
    <option key={o.value} value={o.value} disabled={o.disabled}>
      {o.count === undefined ? o.label : `${o.label} (${o.count})`}
    </option>
  );
  return (
    <Field
      id={id}
      label={label}
      className={cx(variant === "chip" && s.chipRoot, className)}
      style={style}
    >
      {(fieldId) => (
        <div
          className={cx(
            s.wrap,
            variant === "chip" ? s.chip : s[`size-${size}`],
            active && s.active,
          )}
          data-tone={tone}
        >
          {leftSection ? (
            <span className={s.prefix} aria-hidden>
              {leftSection}
            </span>
          ) : null}
          <select
            {...rest}
            id={fieldId}
            value={value}
            onChange={(e) => onChange(e.currentTarget.value)}
            className={s.field}
          >
            {segments.map((seg) =>
              seg.group ? (
                <optgroup key={`g:${seg.group}`} label={seg.group}>
                  {seg.options.map(renderOption)}
                </optgroup>
              ) : (
                renderOption(seg.options[0]!)
              ),
            )}
          </select>
          <ChevronDown
            size={variant === "chip" ? 11 : 14}
            className={s.chevron}
            aria-hidden
          />
        </div>
      )}
    </Field>
  );
}
