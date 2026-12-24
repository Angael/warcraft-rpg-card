import { Invitation } from "@/campaign/components/Invitation";
import { Button } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { JoinCandidate } from "../joinCandidates";
import { JoinCharacterPicker } from "./JoinCharacterPicker";

const candidates: JoinCandidate[] = [
  {
    slug: "sali",
    name: "Sali",
    raceId: "race:sethrakowie",
    classId: "class:lowca",
    source: "cloud",
  },
  {
    slug: "grom",
    name: "Grommash Piekłokrzyk",
    raceId: "race:orkowie",
    classId: "class:wojownik",
    source: "cloud",
  },
  {
    slug: "zha",
    name: "Zhaara",
    raceId: "race:trolle",
    source: "cloud",
    campaign: { id: "other", name: "Cienie Karazhanu" },
  },
];

function Demo() {
  const [picked, setPicked] = useState("sali");
  const seated = candidates.find((c) => c.slug === picked);
  return (
    <Invitation
      invite={{
        id: "1",
        name: "Mroczny Portal",
        gmName: "Marek",
        characters: [{ name: "Thrall", raceId: "race:orkowie" }],
      }}
      seated={seated}
      picker={
        <JoinCharacterPicker
          candidates={candidates}
          pickedSlug={picked}
          canPick={(c) => !c.campaign}
          onPick={(c) => setPicked(c.slug)}
          onCreate={() => {}}
        />
      }
    >
      <Button size="lg">Dołącz jako {seated?.name}</Button>
    </Invitation>
  );
}

const meta = {
  title: "Composites/Campaign/JoinCharacterPicker",
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const OnInvitation: Story = { render: () => <Demo /> };
