/**
 * Why: one "pick by picture" step of the wizard: the gallery and what the picked option is. Beside the
 * gallery on a wide screen; on tablets and phones a tap opens the details in a sheet, where "Dalej"
 * waits under the thumb.
 * Use in: the race, origin, class and path steps. Keep out: wizard state.
 */
import { useMediaQuery } from "@/lib/useMediaQuery";
import { Button, Card, Sheet, Text } from "@/ui";
import { ArrowRight } from "lucide-react";
import { type ReactNode, useState } from "react";
import { OptionGallery } from "./OptionGallery";
import s from "./OptionStep.module.css";

type GalleryProps = React.ComponentProps<typeof OptionGallery>;

interface OptionStepProps extends GalleryProps {
  /** Details of the picked option; null when nothing is picked. */
  details: ReactNode;
  /** Shown in place of the details before the first pick. */
  invitation: string;
  /** Still missing before the next step ("Wybierz Loa"). */
  missing: string | null;
  onNext: () => void;
}

export function OptionStep({
  details,
  invitation,
  missing,
  onNext,
  ...gallery
}: OptionStepProps) {
  const narrow = useMediaQuery("(max-width: 992px)");
  const [open, setOpen] = useState(false);
  const name = gallery.options.find(({ id }) => id === gallery.value)?.name;
  const pick = (id: string) => {
    gallery.onChange(id);
    setOpen(true);
  };

  if (narrow)
    return (
      <>
        <OptionGallery {...gallery} onChange={pick} />
        <Sheet
          opened={open && Boolean(details)}
          onClose={() => setOpen(false)}
          title={name}
          footer={
            <>
              {missing ? (
                <Text size="sm" color="muted" style={{ marginRight: "auto" }}>
                  {missing}
                </Text>
              ) : null}
              <Button
                size="md"
                disabled={Boolean(missing)}
                rightSection={<ArrowRight size={16} />}
                onClick={onNext}
              >
                Dalej
              </Button>
            </>
          }
        >
          {details}
        </Sheet>
      </>
    );
  return (
    <div className={s.layout}>
      <OptionGallery {...gallery} />
      <Card
        padding={0}
        className={s.details}
        data-empty={!details || undefined}
      >
        {details ?? (
          <Text color="muted" align="center" className={s.invitation}>
            {invitation}
          </Text>
        )}
      </Card>
    </div>
  );
}
