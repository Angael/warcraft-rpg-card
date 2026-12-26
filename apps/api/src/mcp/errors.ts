/** Only explicit input errors are safe to send back to MCP clients. */
export class Invalid extends Error {}
export function check(
  condition: unknown,
  message = "Niedostępne",
): asserts condition {
  if (!condition) throw new Invalid(message);
}
