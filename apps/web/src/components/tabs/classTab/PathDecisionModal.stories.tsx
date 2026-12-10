import { createMockCharacter } from "@/storybook/mockCharacter";
import type { ClassId } from "@/types/enums";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  PathDecisionModal,
  type PathDecisionModalProps,
} from "./PathDecisionModal";

/** A level 20 character of the path with the dialog's picks; talents count when selected. */
const draft =
  (pathId: string): PathDecisionModalProps["draftCharacter"] =>
  (selected, picks) => {
    const character = createMockCharacter();
    return {
      ...character,
      classId: `class:${pathId.split(":")[1]}` as ClassId,
      pathId,
      experience: { ...character.experience, level: 20 },
      pathOptionIds: selected.filter((id) => id.startsWith("pathOption:")),
      talentIds: selected.filter((id) => id.startsWith("talent:")),
      grantChoices: { ...picks },
    };
  };

const meta = {
  title: "Sheet/Class/PathDecisionModal",
  component: PathDecisionModal,
  args: {
    title: "Gladiator · poziom 4",
    optionIds: [
      "pathOption:wojownik:gladiator:4:specjalizacja_topory",
      "pathOption:wojownik:gladiator:4:specjalizacja_miecze",
    ],
    choose: 1,
    draftCharacter: draft("classPath:wojownik:gladiator"),
    onClose: () => {},
    onSubmit: () => {},
  },
} satisfies Meta<typeof PathDecisionModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ChooseOne: Story = {};

/** A quest, an active ability (stats on hover) and plain bonuses. */
export const QuestAndAbility: Story = {
  args: {
    title: "Talent 5 lvl",
    optionIds: [
      "talent:lotr:5:treningi_sprawnosciowe",
      "talent:lotr:5:czesty_konsument",
      "talent:lotr:5:dziedzictwo_zlodzieja",
      "talent:lotr:5:patroszacy_strzal",
    ],
  },
};

/** Options that are only another class's talents show those talents' text. */
export const OtherClassTalents: Story = {
  args: {
    title: "Kapłan Tytanów · poziom 7",
    optionIds: [
      "pathOption:kaplan:kaplan_tytanow:7:tajemny_intelekt_pasywna",
      "pathOption:kaplan:kaplan_tytanow:7:mobilnosc_pasywna",
      "pathOption:kaplan:kaplan_tytanow:7:niewidzialnosc_aktywna",
    ],
  },
};

export const CharacteristicPicks: Story = {
  args: {
    title: "Truciciel · poziom 16",
    draftCharacter: draft("classPath:lotr:truciciel"),
    optionIds: ["pathOption:lotr:truciciel:16:2_do_trzech_wybranych_cech"],
    initialSelected: [
      "pathOption:lotr:truciciel:16:2_do_trzech_wybranych_cech",
    ],
  },
};

export const TalentAlternative: Story = {
  args: {
    title: "Talent 10 lvl",
    talentLevel: true,
    optionIds: [
      "talent:kaplan:10:zawierzenie_swiatlu",
      "pathOption:kaplan:mentalista:1:naginanie_woli",
    ],
  },
};

export const AutomaticPathTalentChoice: Story = {
  args: {
    title: "Łowca Demonów · poziom 12",
    draftCharacter: draft("classPath:czarnoksieznik:lowca_demonow"),
    fixedOptions: true,
    optionIds: ["pathOption:czarnoksieznik:lowca_demonow:12:wyrzeczenia"],
    initialSelected: ["pathOption:czarnoksieznik:lowca_demonow:12:wyrzeczenia"],
  },
};
