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
      <Button
        variant="light"
        tone="neutral"
        onClick={() =>
          showToast({
            title: "Użyto „Kula Ognia”",
            message: "−3 Energii · 0,5 tury",
            action: {
              label: "Cofnij",
              onClick: () => showToast({ tone: "success", title: "Cofnięto" }),
            },
          })
        }
      >
        Z akcją
      </Button>
    </Group>
  );
}

export const Playground: Story = { render: () => <Demo /> };

function WithActionDemo({ multiple = false }: { multiple?: boolean }) {
  useEffect(() => {
    showToast({
      id: "used",
      title: "Użyto „Kula Ognia”",
      message: "−3 Energii · 0,5 tury",
      autoClose: false,
      ...(multiple
        ? {
            actions: ["Cofnij", "Nieudane", "Trafienie"].map((label) => ({
              label,
              onClick: () => {},
            })),
          }
        : {
            action: { label: "Cofnij", onClick: () => {} },
          }),
    });
    return () => closeToast("used");
  }, [multiple]);
  return <Toaster />;
}

/** One action button between the text and ✕; pressing it also closes the toast. */
export const WithAction: Story = { render: () => <WithActionDemo /> };

export const WithActions: Story = { render: () => <WithActionDemo multiple /> };
