/**
 * Why: what a class path brings: level 1 in full, because its bonuses matter when the characteristics
 * are split a step later, and the names of what waits on the later levels.
 * Use in: the wizard's path step. The level 1 pick itself is made on the class tab of the finished sheet.
 */
import { OptionEffects } from "@/components/tabs/classTab/OptionEffects";
import { pathOptionName } from "@/components/tabs/classTab/PathOptionCard";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { handbookGrantsFor } from "@/domain/engine/handbookGrants";
import { pathLevelsOf } from "@/domain/engine/progression";
import type { FormulaValues } from "@/lib/formula";
import { Text } from "@/ui";
import { DetailSection } from "./IdentityDetails";
import s from "./PathLevels.module.css";

export function PathLevels({
  pathId,
  values,
}: {
  pathId: string;
  values: FormulaValues | null;
}) {
  const levels = pathLevelsOf(pathId);
  const first = levels.find(({ level }) => level === 1);
  const later = levels.filter(({ level }) => level > 1);
  return (
    <>
      <DetailSection title="Na 1 poziomie">
        {first ? (
          <>
            {first.choose ? (
              <Text size="sm" color="muted">
                Wybierzesz {first.choose} z {first.options.length} na karcie
                Klasa, już po utworzeniu postaci.
              </Text>
            ) : null}
            <ul className={s.options}>
              {first.options.map((id) => {
                const name = pathOptionName(id);
                const text = handbookAbility(id)?.description ?? "";
                return (
                  <li key={id}>
                    <Text size="sm" weight="semibold">
                      {name}
                    </Text>
                    {handbookGrantsFor(id).length ? (
                      <OptionEffects entryId={id} values={values} />
                    ) : text && text !== name ? (
                      <Text size="sm" color="muted" lineClamp={3}>
                        {text}
                      </Text>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <Text size="sm" color="muted">
            Ta ścieżka zaczyna dawać bonusy dopiero od{" "}
            {later[0]?.level ?? "wyższego"} poziomu.
          </Text>
        )}
      </DetailSection>
      {later.length ? (
        <DetailSection title="Później">
          <ol className={s.later}>
            {later.map(({ id, level, options, choose }) => (
              <li key={id}>
                <span className={s.level}>{level}</span>
                <span>
                  {options.map(pathOptionName).join(choose ? " lub " : ", ")}
                </span>
              </li>
            ))}
          </ol>
        </DetailSection>
      ) : null}
    </>
  );
}
