/**
 * Why: choosing the picture and the colour of an event or of the GM's own weather, all of them in sight.
 * Use in: EventDialog (in a popover) and WeatherForm. Keep out: the lists themselves (packages/campaign › world.ts).
 */
import { cx } from "@/ui";
import { MARK_COLORS, type Mark, type MarkIcon } from "@wrpg/campaign";
import { useId } from "react";
import { MARK_COLOR_NAMES, MARK_ICON_NAMES } from "../worldText";
import s from "./MarkPicker.module.css";
import { MARK_TONES, MarkPicture } from "./WorldIcons";

export function MarkPicker({
  mark,
  icons,
  onChange,
}: {
  mark: Mark;
  icons: readonly MarkIcon[];
  onChange: (mark: Mark) => void;
}) {
  const name = useId();
  return (
    <div
      className={s.picker}
      style={{ "--mark": MARK_TONES[mark.color] } as React.CSSProperties}
    >
      <div className={s.colors} role="radiogroup" aria-label="Kolor">
        {MARK_COLORS.map((color) => (
          <label
            key={color}
            className={cx(s.part, s.color)}
            style={{ "--mark": MARK_TONES[color] } as React.CSSProperties}
          >
            <input
              type="radio"
              name={`${name}-color`}
              aria-label={MARK_COLOR_NAMES[color]}
              checked={mark.color === color}
              onChange={() => onChange({ ...mark, color })}
            />
          </label>
        ))}
      </div>
      <div className={s.icons} role="radiogroup" aria-label="Ikona">
        {icons.map((icon) => (
          <label key={icon} className={cx(s.part, s.icon)}>
            <input
              type="radio"
              name={`${name}-icon`}
              aria-label={MARK_ICON_NAMES[icon]}
              checked={mark.icon === icon}
              onChange={() => onChange({ ...mark, icon })}
            />
            <MarkPicture icon={icon} size={20} />
          </label>
        ))}
      </div>
    </div>
  );
}
