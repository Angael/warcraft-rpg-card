import type { Meta, StoryObj } from "@storybook/react-vite";
import { Box, Card, Group, Stack, Text } from "../primitives";
import { Carousel, CarouselArrows, useCarousel } from "./Carousel";

const meta = {
  title: "Shared/Composites/Carousel",
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ count }: { count: number }) {
  const carousel = useCarousel();
  return (
    <Stack gap="sm">
      <Group justify="space-between">
        <Text weight="bold">Przeciągnij myszką, palcem albo touchpadem</Text>
        <CarouselArrows carousel={carousel} />
      </Group>
      <Carousel carousel={carousel}>
        {Array.from({ length: count }, (_, i) => (
          <li key={`slide-${i + 1}`}>
            <Box style={{ paddingRight: 12 }}>
              <Card style={{ width: 180 }}>
                <Text>Karta {i + 1}</Text>
              </Card>
            </Box>
          </li>
        ))}
      </Carousel>
    </Stack>
  );
}

export const More: Story = { render: () => <Demo count={20} /> };

/** Everything fits: no arrows, no fading edge, nothing to drag. */
export const Fits: Story = { render: () => <Demo count={3} /> };
