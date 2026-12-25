/**
 * Why: the companions of another player's character with everything they can do; the GM changes their Życie here too.
 * Use in: PartySheetDialog.
 * Keep out: every other change. The owner makes those on their own sheet (CompanionCard).
 */
import {
  CompanionDetails,
  CompanionPortrait,
  kindLine,
} from "@/components/companions/CompanionDetails";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import { describeModifications } from "@/domain/companions/companionModifications";
import {
  companionHealth,
  companionView,
} from "@/domain/companions/companionStats";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { Character } from "@/types/character";
import { Card, Group, Stack, Text, Title } from "@/ui";
import { type ResourceValues, companionField } from "@wrpg/campaign";
import { COMPANION_HEALTH } from "../characterResources";
import { companionsAlong } from "./CompanionRows";
import { ResourceValue } from "./ResourceValue";

export function PartyCompanions({
  character,
  onEdit,
}: { character: Character; onEdit?: (values: ResourceValues) => void }) {
  const values = formulaValuesOf(character);
  const { riding } = deriveCharacter(character);
  return (
    <Stack gap="sm">
      {companionsAlong(character).map((companion) => {
        const view = companionView(companion);
        const health = companionHealth(companion, view, values);
        const ridden = character.riddenCompanionId === companion.id;
        return (
          <Card
            key={companion.id}
            component="article"
            surface="inset"
            padding="sm"
            aria-label={view.name}
          >
            <Stack gap="sm">
              <Group gap="sm" wrap="nowrap">
                <CompanionPortrait image={view.image} />
                <div style={{ minWidth: 0 }}>
                  <Title order={4}>{view.name}</Title>
                  <Text size="xs" color="muted">
                    {[kindLine(view), ridden && "w siodle"]
                      .filter(Boolean)
                      .join(" · ")}
                  </Text>
                </div>
              </Group>
              {health ? (
                <ResourceValue
                  face={COMPANION_HEALTH}
                  numbers={health}
                  owner={view.name}
                  named
                  onEdit={
                    onEdit &&
                    ((next) =>
                      next &&
                      onEdit({
                        [companionField(companion.id)]: next.current,
                      }))
                  }
                />
              ) : null}
              <CompanionDetails
                view={view}
                values={values}
                saddle={ridden ? riding : null}
              >
                {companion.modifications ? (
                  <Text size="sm">
                    <Text as="span" color="muted">
                      Modyfikacje:{" "}
                    </Text>
                    {describeModifications(companion.modifications).join(" · ")}
                  </Text>
                ) : null}
              </CompanionDetails>
            </Stack>
          </Card>
        );
      })}
    </Stack>
  );
}
