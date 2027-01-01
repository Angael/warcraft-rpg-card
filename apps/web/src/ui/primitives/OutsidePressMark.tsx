/**
 * Why: floating-ui ignores a press on a layer "injected" after a tooltip or popover opened. It knows our own layers by
 * the elements the focus manager marks as outside the box; a modal or popover alone in its portal has none, so a tooltip
 * opened from it stayed open wherever you tapped. This empty element is there for the focus manager to mark.
 * Use in: every layer with a FloatingFocusManager that can hold tooltips, in its FloatingPortal, beside the box.
 * Keep out: layers without a focus manager (Tooltip).
 */
export const OutsidePressMark = () => <span hidden />;
