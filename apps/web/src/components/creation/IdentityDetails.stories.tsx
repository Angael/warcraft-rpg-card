import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { IdentityDetails, type IdentityProse } from "./IdentityDetails";

const ZANDALARI: IdentityProse = {
  text: "### Kraina Bogów\n\nZandalari są niezwykle potężnym podgatunkiem Trolli. Byli pierwszym plemieniem, jakie osiedliło się w Górach Zandalaru.\n\n### Miasto Złota\n\nUlice Zuldazaru są ponoć wybrukowane złotem.\n\nTrzeci akapit, widoczny po rozwinięciu.",
  fields: {
    Rozmiar: "średni [2,2-2,7 m]",
    Języki: "wspólny, zandali",
    Przynależność: "Neutralne lub Horda",
    "Cechy rasowe": "+2 AGY, +3 SPT",
  },
  images: [{ src: "/wiki/images/race/trolle_zandalari.avif" }],
};

function Demo({
  entryId,
  prose,
}: {
  entryId: string;
  prose: IdentityProse | undefined;
}) {
  const [picks, setPicks] = useState<Record<string, string>>({});
  return (
    <IdentityDetails
      entryId={entryId}
      prose={prose}
      picks={picks}
      onPick={(key, optionId) =>
        setPicks((prev) => ({ ...prev, [key]: optionId }))
      }
    />
  );
}

const meta = {
  title: "Creation/Steps/IdentityDetails",
  component: Demo,
  args: { entryId: "race:trolle_zandalari", prose: ZANDALARI },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A race whose ability asks for a pick (the Loa). */
export const ZandalariRace: Story = {};
/** A class with "+2 STA lub +2 CHA" and a starter ability pick. */
export const PaladinClass: Story = {
  args: {
    entryId: "class:paladyn",
    prose: {
      fields: { "Dostępny typ pancerza": "tkanina, skóra, lekki i płytowy" },
    },
  },
};
/** An id without handbook prose: name and effects only. */
export const WithoutProse: Story = { args: { prose: undefined } };
