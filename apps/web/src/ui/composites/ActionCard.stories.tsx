import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ChevronRight,
  Crown,
  FlaskConical,
  Leaf,
  Sparkles,
} from "lucide-react";
import { IconMark, SimpleGrid, Text, type Tone } from "../primitives";
import { ActionCard } from "./ActionCard";

const NAV: { name: string; Icon: typeof Crown; tone: Tone; count: number }[] = [
  { name: "Klasy", Icon: Crown, tone: "accent", count: 12 },
  { name: "Zdolności", Icon: Sparkles, tone: "info", count: 214 },
  { name: "Receptury", Icon: FlaskConical, tone: "magic", count: 48 },
  { name: "Składniki", Icon: Leaf, tone: "success", count: 63 },
];

const meta = {
  title: "Shared/Composites/ActionCard",
  component: ActionCard,
  args: {
    title: "Zdolności",
    description: "Szkoły, zdolności klasowe i rasowe",
    leading: (
      <IconMark tone="info" size="sm">
        <Sparkles size={15} />
      </IconMark>
    ),
    trailing: (
      <Text as="span" size="sm" weight="bold" color="faint">
        214
      </Text>
    ),
    size: "md",
    active: false,
  },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof ActionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NavigationGrid: Story = {
  render: () => (
    <SimpleGrid minColWidth={220} keepEmptyColumns spacing="sm">
      {NAV.map(({ name, Icon, tone, count }) => (
        <ActionCard
          key={name}
          component="a"
          href="#"
          leading={
            <IconMark tone={tone} size="sm">
              <Icon size={15} />
            </IconMark>
          }
          title={name}
          trailing={
            <Text as="span" size="sm" weight="bold" color="faint">
              {count}
            </Text>
          }
        />
      ))}
    </SimpleGrid>
  ),
};

export const CompactLinks: Story = {
  render: () => (
    <SimpleGrid minColWidth={200} keepEmptyColumns spacing="xs">
      {["Mikstura leczenia", "Eliksir siły", "Wywar z ziela"].map((n, i) => (
        <ActionCard
          key={n}
          size="sm"
          active={i === 1}
          title={n}
          trailing={<ChevronRight size={14} />}
        />
      ))}
    </SimpleGrid>
  ),
};
