/**
 * Why: one dialog that is a centered Dialog on desktop and a bottom Sheet on tablets/phones, so callers write
 * the title, close handler and body once.
 * Use in: confirms and small editors with the same content on both layouts.
 * Keep out: dialogs whose body differs per layout (AbilityEditorModal) and any domain logic.
 */
import { useMediaQuery } from "@/lib/useMediaQuery";
import { Dialog, Sheet } from "@/ui";
import type { ComponentProps } from "react";

/** `size` applies to the desktop Dialog only; a Sheet always takes the full width. */
export function ResponsiveDialog({
  size,
  ...props
}: ComponentProps<typeof Dialog>) {
  const isMobile = useMediaQuery("(max-width: 992px)");
  return isMobile ? <Sheet {...props} /> : <Dialog size={size} {...props} />;
}
