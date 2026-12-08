import {
  CLASS_BUM_FORMULA_BY_CLASS_ID,
  calculateClassBUM,
  calculateUM,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { isClassId } from "@/types/enums";
import {
  Badge,
  Group,
  NumberStepper,
  Readout,
  Stack,
  Text,
  Tooltip,
  UiTile,
} from "@/ui";
import { WandSparkles } from "lucide-react";
import { memo } from "react";

export const MagicSkillsPanel = memo(function MagicSkillsPanel() {
  const classId = useCharacterStore((state) => state.character.classId);
  const skills = useDerivedCharacter().skillRanks;
  const bumBonusFromEquipment = useCharacterStore(
    (state) => state.character.abilities.bumBonusFromEquipment,
  );
  const updateBumBonusFromEquipment = useCharacterStore(
    (state) => state.updateBumBonusFromEquipment,
  );
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const spt = getCharacteristicTotal("SPT");
  const cha = getCharacteristicTotal("CHA");
  const sta = getCharacteristicTotal("STA");
  const intValue = getCharacteristicTotal("INT");
  const smRank = getSkillRankByKey(skills, "skill:sztuka_magiczna");
  const smFromRank = smRank * 10;

  const knownClassId = isClassId(classId) ? classId : null;
  const baseBUM = knownClassId
    ? calculateClassBUM(knownClassId, spt, cha, sta, intValue)
    : 0;
  const umValue = calculateUM(baseBUM, smRank, bumBonusFromEquipment || 0);
  const bumFormula = knownClassId
    ? CLASS_BUM_FORMULA_BY_CLASS_ID[knownClassId]
    : "Brak wzoru dla tej klasy";

  return (
    <UiTile
      title="Umiejętności Magiczne"
      titleIcon={<WandSparkles size={18} />}
      defaultExpanded={false}
      rightSection={
        <Readout
          label="Umiejętności magiczne"
          value={`${umValue}%`}
          tone="magic"
          align="end"
        />
      }
    >
      <Stack gap="xs">
        <Group gap="sm" wrap="nowrap" justify="space-between">
          <Text size="sm" color="muted" style={{ whiteSpace: "nowrap" }}>
            Bazowe Umiejętności Magiczne
          </Text>
          <Badge
            variant="light"
            tone="neutral"
            size="lg"
            style={{ minWidth: 72 }}
          >
            {baseBUM}%
          </Badge>
        </Group>

        <Group gap="sm" wrap="nowrap" justify="space-between">
          <Tooltip label={`Ranga SM: ${smRank} × 10`}>
            <Text
              size="sm"
              color="muted"
              style={{ whiteSpace: "nowrap", cursor: "help" }}
            >
              Sztuka Magiczna
            </Text>
          </Tooltip>
          <Badge
            variant="light"
            tone="neutral"
            size="lg"
            style={{ minWidth: 72 }}
          >
            {smFromRank}%
          </Badge>
        </Group>

        <Group gap="sm" wrap="nowrap" justify="space-between">
          <Text size="sm" color="muted" style={{ whiteSpace: "nowrap" }}>
            Bonus z ekwipunku
          </Text>
          <NumberStepper
            label="Bonus UM z ekwipunku"
            min={0}
            value={bumBonusFromEquipment}
            onChange={updateBumBonusFromEquipment}
          />
        </Group>

        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "var(--sp-xs)",
            marginTop: 2,
          }}
        >
          <Group gap="sm" wrap="nowrap" justify="space-between">
            <Tooltip label={GAME_TOOLTIPS.um} width={300}>
              <Text
                size="sm"
                weight="bold"
                style={{ whiteSpace: "nowrap", cursor: "help" }}
              >
                Umiejętności Magiczne
              </Text>
            </Tooltip>
            <Text weight="black" style={{ minWidth: 80 }}>
              {umValue}%
            </Text>
          </Group>
        </div>

        <Text size="xs" color="muted" style={{ lineHeight: 1.3 }}>
          BUM: {bumFormula}
        </Text>
      </Stack>
    </UiTile>
  );
});
