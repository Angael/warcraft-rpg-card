/**
 * Why: the pools, reactions and movement the character starts with, as a ruled list. With `compared` it
 * also shows what the player's split of characteristics changes against the recommended one.
 * Use in: the wizard's characteristics and summary steps.
 */
import type { StartingNumber } from "@/domain/character/startingNumbers";
import { signed } from "@/lib/signed";
import { Text } from "@/ui";
import s from "./StartingNumbers.module.css";

export function StartingNumbers({
  numbers,
  compared,
}: {
  numbers: readonly StartingNumber[];
  compared?: readonly StartingNumber[];
}) {
  return (
    <dl className={s.list}>
      {numbers.map(({ label, value, unit }) => {
        const base = compared?.find((it) => it.label === label)?.value;
        const change = base === undefined ? 0 : value - base;
        return (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {change ? (
                <Text
                  as="span"
                  size="sm"
                  weight="semibold"
                  color={change > 0 ? "success" : "danger"}
                >
                  {signed(change)}
                </Text>
              ) : null}
              <span className={s.value}>
                {value}
                {unit ? <small>{unit === "%" ? "%" : ` ${unit}`}</small> : null}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
