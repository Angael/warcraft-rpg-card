/**
 * Why: the parts of a campaign a table may not need, each turned on by its GM: the calendar, the hour and the weather. Off means
 * gone for everybody, and back as it was when turned on again.
 * Use in: CampaignSettingsPage, for the GM. Keep out: setting the date, the hour and the weather (WorldStrip and the calendar).
 */
import { Stack, Switch, Text } from "@/ui";
import {
  type CampaignWorld,
  WORLD_FEATURES,
  type WorldFeature,
  hasFeature,
} from "@wrpg/campaign";
import { Link } from "react-router";
import { calendarPath } from "../calendarPath";
import { fullDate } from "../worldText";
import s from "./FeatureSwitches.module.css";

const ABOUT: Record<WorldFeature, { name: string; text: string }> = {
  calendar: {
    name: "Kalendarz",
    text: "Dzisiejsza data w Azeroth, wspólne wydarzenia i notatki przypięte do dni.",
  },
  time: {
    name: "Pora dnia",
    text: "Godzina nad stołem. Przesuwa ją upływ czasu.",
  },
  weather: {
    name: "Pogoda",
    text: "Ustawiasz ją nad stołem: gotową albo własną, także z opisem skutków dla graczy.",
  },
};

export function FeatureSwitches({
  campaignId,
  world,
  onChange,
}: {
  campaignId: string;
  world: CampaignWorld | undefined;
  onChange: (feature: WorldFeature, on: boolean) => void;
}) {
  return (
    <ul className={s.list}>
      {WORLD_FEATURES.map((feature) => {
        const isOn = hasFeature(world, feature);
        const { name, text } = ABOUT[feature];
        return (
          <li key={feature} className={s.item}>
            <Stack gap={4}>
              <Switch
                label={name}
                checked={isOn}
                onChange={({ currentTarget }) =>
                  onChange(feature, currentTarget.checked)
                }
              />
              <Text size="sm" color="muted" className={s.text}>
                {text}
                {feature === "calendar" && isOn && world ? (
                  <>
                    {" "}
                    Dziś jest {fullDate(world.day)}.{" "}
                    <Link to={calendarPath(campaignId)}>
                      Zmień w kalendarzu
                    </Link>
                  </>
                ) : null}
              </Text>
            </Stack>
          </li>
        );
      })}
    </ul>
  );
}
