import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import type { Upload } from "../uploads";
import { UploadDockView } from "./UploadDock";

const REFUSED = "Można dodać obrazy, filmy (MP4, WebM), pliki PDF i tekst.";
const file = (i: number, extra: Partial<Upload> = {}): Upload => ({
  id: `file-${i}`,
  campaignId: "mock",
  parentId: null,
  title: `mapa ${i}`,
  fileName: `wniosek-dzwony-wybijają-godzinę-${i}.webp`,
  size: 400_000 + ((i * 7919) % 13) * 300_000,
  status: "waiting",
  progress: 0,
  ...extra,
});
const failed = (i: number, fileName: string, extra: Partial<Upload> = {}) =>
  file(i, { fileName, status: "failed", error: REFUSED, ...extra });

const START = [
  failed(1, "manifest.json"),
  ...Array.from({ length: 24 }, (_, i) => file(i + 2)),
];

/** Sends made-up files, a few at a time. */
function Demo({ start, isLive }: { start: Upload[]; isLive?: boolean }) {
  const [uploads, setUploads] = useState(start);
  useEffect(() => {
    if (!isLive) return;
    const timer = setInterval(
      () =>
        setUploads((all) => {
          const at = all.findIndex(({ status }) =>
            ["sending", "waiting"].includes(status),
          );
          return all.map((one, i) => {
            if (i !== at) return one;
            const progress = one.progress + 0.3;
            return progress < 1
              ? { ...one, status: "sending", progress }
              : { ...one, status: "done", progress: 1, doneAt: Date.now() };
          });
        }),
      110,
    );
    return () => clearInterval(timer);
  }, [isLive]);
  if (!uploads.length) return <p>Nic się nie wysyła.</p>;
  return (
    <div style={{ width: 370 }}>
      <UploadDockView
        uploads={uploads}
        onRetry={() => {}}
        onDismiss={(ids) =>
          setUploads((all) => all.filter(({ id }) => !ids.includes(id)))
        }
      />
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/UploadDock",
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Live: Story = { args: { start: START, isLive: true } };

export const Sending: Story = {
  args: {
    start: START.map((one, i) =>
      i === 1 ? { ...one, status: "sending", progress: 0.4 } : one,
    ),
  },
};

export const Refused: Story = {
  args: {
    start: [
      file(0, { status: "done", progress: 1, doneAt: 1 }),
      failed(1, "manifest.json"),
      failed(2, "Sanktuarium-v2.docx"),
      failed(3, "Upadla-Kometa-DM-Guide.docx"),
      failed(4, "wieża.png", {
        error: "Nie udało się wysłać.",
        canRetry: true,
      }),
    ],
  },
};
