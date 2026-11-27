/**
 * Why: legacy Mantine theme, shared by App and Storybook while Mantine is phased out.
 * Do not extend: new styling goes in src/styles/tokens.css and src/components/ui/primitives.
 */
import { createTheme } from "@mantine/core";

export const theme = createTheme({
  fontFamily:
    '"Space Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontFamilyMonospace:
    '"Space Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  primaryColor: "orange",
  primaryShade: 6,
  defaultRadius: "md",
  cursorType: "pointer",
  fontSmoothing: true,
  focusRing: "auto",
  autoContrast: false,
  headings: {
    fontFamily:
      '"Space Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontWeight: "700",
    textWrap: "balance",
    sizes: {
      h1: { fontSize: "2rem", lineHeight: "1.2" },
      h2: { fontSize: "1.6rem", lineHeight: "1.25" },
      h3: { fontSize: "1.2rem", lineHeight: "1.3" },
      h4: { fontSize: "1.05rem", lineHeight: "1.35" },
      h5: { fontSize: "0.95rem", lineHeight: "1.4" },
      h6: { fontSize: "0.85rem", lineHeight: "1.45" },
    },
  },
  components: {
    Button: {
      defaultProps: {
        radius: "md",
      },
    },
    Paper: {
      defaultProps: {
        radius: "md",
      },
    },
  },
});
