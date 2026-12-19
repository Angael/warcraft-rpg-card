import { ResourceStrip } from "@/components/shell/ResourceStrip";
/**
 * The renewal moment on the real resource panels (sidebar and the phone's top bar strip), replayed on demand:
 * a gain (time passing), a turn's +1, a drop (Gniew going out at a fight's end) and the still version.
 * Each stays settled until the page is touched (a click, a key, the wheel, the pointer moved ~40 px), then 8 s more.
 */
import { SidebarResourcesPanel } from "@/components/sidebar/SidebarResourcesPanel";
import { useCharacterStore } from "@/store/characterStore";
import { seedMockCharacter } from "@/storybook/mockCharacter";
import { Button, Card, Group, Stack, Text } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { withResourceValues } from "../resourceValues";
import { RenewalOverlay } from "./RenewalOverlay";
import { resourceSnapshotOf, withTimePassed } from "./localTime";
import { type RenewalReason, renewalOf } from "./renewal";
import { announceRenewal, clearRenewal } from "./renewalStore";

type Replay = "time" | "night" | "turn" | "rage" | "still";

const setPools = (
  values: Parameters<typeof withResourceValues>[1],
  rage = false,
) => {
  const { character } = useCharacterStore.getState();
  useCharacterStore.setState({
    character: withResourceValues(
      {
        ...character,
        resources: {
          ...character.resources,
          energyName: rage ? "Gniew" : "Energia",
        },
      },
      values,
    ),
  });
};

/** Puts the "before" on screen, then (a moment later, as a live save would) the "after" with its moment. */
const replay = (kind: Replay) => {
  clearRenewal();
  const rage = kind === "rage";
  setPools(
    rage
      ? { energy: 4 }
      : { health: 9, energy: 2, stamina: 5, preparationPoints: 0 },
    rage,
  );
  window.setTimeout(() => {
    const before = useCharacterStore.getState().character;
    let after = before;
    let reason: RenewalReason;
    if (kind === "turn") {
      after = withResourceValues(before, {
        energy: before.resources.energy.current + 1,
      });
      reason = { kind: "turn" };
    } else if (rage) {
      after = withResourceValues(before, { energy: 0 });
      reason = { kind: "fightEnd" };
    } else {
      const elapsed =
        kind === "night"
          ? { minutes: 480, newDay: true }
          : { minutes: 10, newDay: false };
      after = withTimePassed(before, elapsed);
      reason = { kind: "time", ...elapsed };
    }
    const renewal = renewalOf(
      resourceSnapshotOf(before),
      resourceSnapshotOf(after),
      [reason],
    );
    useCharacterStore.setState({ character: after });
    if (renewal) announceRenewal(renewal, { still: kind === "still" });
  }, 450);
};

function Stage() {
  return (
    <Stack gap="lg" style={{ padding: 24 }}>
      <Group gap="sm">
        <Button onClick={() => replay("time")}>Minęło 10 min</Button>
        <Button onClick={() => replay("night")}>Noc, nowy dzień</Button>
        <Button variant="default" onClick={() => replay("turn")}>
          Twoja tura (+1)
        </Button>
        <Button variant="default" onClick={() => replay("rage")}>
          Gniew gaśnie
        </Button>
        <Button variant="default" onClick={() => replay("still")}>
          Bez ruchu
        </Button>
      </Group>
      <Group gap="xl" align="flex-start">
        <Card padding="md" style={{ width: 300 }}>
          <SidebarResourcesPanel />
        </Card>
        <Stack gap="xs" style={{ width: 380 }}>
          <Text size="xs" color="muted">
            Telefon: pasek pod górnym menu
          </Text>
          <Card padding="sm">
            <ResourceStrip />
          </Card>
        </Stack>
      </Group>
      <RenewalOverlay />
    </Stack>
  );
}

const meta = {
  title: "App shell/Sidebar/Renewal moment",
  component: Stage,
  parameters: { layout: "fullscreen" },
  beforeEach: () => {
    seedMockCharacter();
    clearRenewal();
  },
} satisfies Meta<typeof Stage>;
export default meta;

export const Replay: StoryObj<typeof meta> = {};

/**
 * Right after a renewal, settled and waiting for the player: the marks and the light stay until the page is touched.
 * Do not move the pointer to keep it; the still version, so the screenshot is the same each time.
 */
export const WaitingForPlayer: StoryObj<typeof meta> = {
  play: async () => {
    replay("still");
  },
};

/** The same with motion: the pour, then the settled light that waits. */
export const WaitingAfterPour: StoryObj<typeof meta> = {
  play: async () => {
    replay("time");
  },
};
