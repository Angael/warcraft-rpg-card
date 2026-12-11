/**
 * Why: what the race, the origin or the class gave the character at creation, as a card headed by
 * that identity's artwork: characteristic bonuses as large numbers, skill ranks and abilities as text
 * (abilities show their card on hover), and the entry's open or changeable choices below.
 * Use in: the class tab's "Bonusy startowe" drawer, one per race, origin and class.
 * Keep out: grant reading (the caller passes the totals) and choice rules (StartingChoices).
 */
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import { CHARACTERISTIC_NAMES, type Characteristic } from "@/types/enums";
import { MarkerList, Text, Tooltip } from "@/ui";
import type { ReactNode } from "react";
import { AbilityTooltip } from "./OptionEffects";
import s from "./StartingBonusCard.module.css";

export interface StartingBonusCardProps {
  /** "Rasa" / "Pochodzenie" / "Klasa". */
  kicker: string;
  name: string;
  art?: string;
  stats: Partial<Record<string, number>>;
  skills: { skillKey: string; rank: number }[];
  abilities: { id: string; name: string }[];
  /** Extra lines under the effects (free points, choices). */
  children?: ReactNode;
}

export function StartingBonusCard({
  kicker,
  name,
  art,
  stats,
  skills,
  abilities,
  children,
}: StartingBonusCardProps) {
  const statEntries = Object.entries(stats).filter(([, n]) => n);
  const empty =
    statEntries.length === 0 &&
    skills.length === 0 &&
    abilities.length === 0 &&
    !children;
  return (
    <article className={s.card}>
      <header className={s.art}>
        {art ? <img src={art} alt="" loading="lazy" decoding="async" /> : null}
        <div className={s.caption}>
          <span className={s.kicker}>{kicker}</span>
          <h3 className={s.name}>{name}</h3>
        </div>
      </header>
      <div className={s.body}>
        {statEntries.length > 0 ? (
          <div className={s.stats}>
            {statEntries.map(([stat, amount = 0]) => (
              <Tooltip
                key={stat}
                label={CHARACTERISTIC_NAMES[stat as Characteristic] ?? stat}
              >
                <span className={s.stat}>
                  <span className={s.amount}>
                    {amount > 0 ? "+" : "−"}
                    {Math.abs(amount)}
                  </span>
                  <span className={s.statKey}>{stat}</span>
                </span>
              </Tooltip>
            ))}
          </div>
        ) : null}
        {skills.length > 0 ? (
          <section className={s.group}>
            <span className={s.groupLabel}>Umiejętności</span>
            <MarkerList>
              {skills.map((skill) => (
                <span key={skill.skillKey}>
                  {getSkillNameByKey(skill.skillKey)}{" "}
                  <Text as="span" color="muted">
                    · ranga {skill.rank}
                  </Text>
                </span>
              ))}
            </MarkerList>
          </section>
        ) : null}
        {abilities.length > 0 ? (
          <section className={s.group}>
            <span className={s.groupLabel}>Zdolności</span>
            <MarkerList tone="magic">
              {abilities.map((ability) => (
                <AbilityTooltip key={ability.id} abilityId={ability.id}>
                  {/* biome-ignore lint/a11y/noNoninteractiveTabindex: focus opens the ability card */}
                  <span className={s.ability} tabIndex={0}>
                    {ability.name}
                  </span>
                </AbilityTooltip>
              ))}
            </MarkerList>
          </section>
        ) : null}
        {children}
        {empty ? (
          <Text size="sm" color="muted">
            Bez premii startowych.
          </Text>
        ) : null}
      </div>
    </article>
  );
}
