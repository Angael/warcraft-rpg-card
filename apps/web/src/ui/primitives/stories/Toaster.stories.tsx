import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect } from "react";
import { Button, Group, Toaster, showToast } from "../index";
import { closeToast, getToasts } from "../toastStore";

const meta = {
  title: "Shared/Overlays/Toaster",
  component: Toaster,
} satisfies Meta<typeof Toaster>;
export default meta;
type Story = StoryObj<typeof meta>;

const showSticky = () =>
  showToast({
    id: "outdated",
    tone: "danger",
    title: "Odśwież stronę",
    message: "Zostaje, dopóki go nie zamkniesz; ten sam `id` nie dubluje się.",
    autoClose: false,
  });

function Demo() {
  useEffect(() => {
    showSticky();
    return () => {
      for (const { id } of getToasts()) closeToast(id);
    };
  }, []);
  return (
    <Group gap="sm">
      <Toaster />
      <Button onClick={showSticky}>Błąd na stałe</Button>
      <Button
        variant="light"
        onClick={() =>
          showToast({ tone: "success", title: "Zapisano", message: "5 sekund" })
        }
      >
        Krótka informacja
      </Button>
    </Group>
  );
}

export const Playground: Story = { render: () => <Demo /> };
