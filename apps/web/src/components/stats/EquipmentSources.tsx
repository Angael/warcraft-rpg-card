/** Group active effects by their source for the characteristic and magic skill popovers. */
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import type { Characteristic } from "@/types/enums";
import ed from "./statEditor.module.css";
const signed = (n: number) => (n > 0 ? `+${n}` : String(n));
export function EquipmentSources({ stat }: { stat: Characteristic | "UM" }) {
  const { equipmentEffects } = useDerivedCharacter();
  const groups = new Map<string, string[]>();
  let total = 0;
  for (const { target, label, amount } of equipmentEffects) {
    if (
      target.kind === "characteristic"
        ? target.stat !== stat
        : target.kind !== "um" || stat !== "UM"
    )
      continue;
    total += amount;
    groups.set(label, [...(groups.get(label) ?? []), signed(amount)]);
  }
  return (
    <div className={ed.sources}>
      <div>
        <b>Ekwipunek</b>
        <b aria-label={`${stat} ekwipunek`} className={ed.fixed}>
          {signed(total)}
        </b>
      </div>
      {[...groups].map(([name, amounts]) => (
        <div key={name}>
          <span>{name}</span>
          <span>{amounts.join(", ")}</span>
        </div>
      ))}
    </div>
  );
}
