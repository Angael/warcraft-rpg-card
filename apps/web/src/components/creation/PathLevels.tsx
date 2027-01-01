/**
 * Why: what a class path brings, level by level in one look: every option's name (its card opens on
 * hover when it is more than a plain bonus) and, in small print, what it gives.
 * Use in: the wizard's path step. The picks themselves are made on the class tab of the finished sheet.
 */
import {
  repeatsName,
  splitAbilityText,
} from "@/components/abilities/abilityText";
import { AbilityName } from "@/components/tabs/classTab/OptionEffects";
import { describedBy } from "@/components/tabs/classTab/PathOptionCard";
import { grantSummaries } from "@/components/tabs/classTab/grantSummary";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { pathLevelsOf } from "@/domain/engine/progression";
import type { FormulaValues } from "@/lib/formula";
import { Text } from "@/ui";
import { Fragment } from "react";
import { DetailSection } from "./IdentityDetails";
import s from "./PathLevels.module.css";

function PathOption({
  id,
  values,
}: {
  id: string;
  values: FormulaValues | null;
}) {
  const shownId = describedBy(id);
  const entry = handbookAbility(shownId);
  const name = entry?.name ?? id;
  const { prose, stats } = splitAbilityText(entry?.description ?? "");
  const hasCard = Boolean(
    entry?.quest || stats.length || (prose && !repeatsName(prose, name)),
  );
  // "+4 STA" gives "+4 STA": said once.
  const gives = grantSummaries(shownId).filter(({ label }) => label !== name);
  return (
    <li>
      {hasCard ? (
        <AbilityName abilityId={shownId} values={values}>
          {name}
        </AbilityName>
      ) : (
        <span className={s.plain}>{name}</span>
      )}
      {gives.length ? (
        <span className={s.gives}>
          {gives.map(({ label, abilityId }, index) => (
            <Fragment key={label}>
              {index ? ", " : null}
              {abilityId ? (
                <AbilityName abilityId={abilityId} values={values}>
                  {label}
                </AbilityName>
              ) : (
                label
              )}
            </Fragment>
          ))}
        </span>
      ) : null}
    </li>
  );
}

export function PathLevels({
  pathId,
  values,
}: {
  pathId: string;
  values: FormulaValues | null;
}) {
  return (
    <DetailSection title="Co daje na kolejnych poziomach">
      <ol className={s.levels}>
        {pathLevelsOf(pathId).map(({ id, level, options, choose }) => (
          <li key={id}>
            <span className={s.level}>
              <span className={s.srOnly}>Poziom </span>
              {level}
            </span>
            <div>
              {choose ? (
                <Text size="xs" color="muted">
                  Wybierasz {choose} z {options.length}
                </Text>
              ) : null}
              <ul className={s.options}>
                {options.map((option) => (
                  <PathOption key={option} id={option} values={values} />
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <Text size="xs" color="muted">
        Wyborów dokonasz na karcie Klasa, po utworzeniu postaci.
      </Text>
    </DetailSection>
  );
}
