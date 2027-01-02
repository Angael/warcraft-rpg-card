/**
 * Why: what can be added to the picked day, always first beside the calendar: an event, and for the GM a new note or one found
 * among those already written.
 * Use in: CampaignCalendarPage. Keep out: what the day holds (DayPanel) and the editors (EventDialog, FindNoteDialog).
 */
import { Button, SplitButton } from "@/ui";
import { CalendarPlus, NotebookPen, Search } from "lucide-react";
import s from "./DayActions.module.css";

export function DayActions({
  onAddEvent,
  notes,
}: {
  onAddEvent: () => void;
  /** Only the GM's. */
  notes?: { onAdd: () => void; onFind: () => void };
}) {
  return (
    <div className={s.actions}>
      <Button
        fullWidth
        leftSection={<CalendarPlus size={16} />}
        onClick={onAddEvent}
      >
        Dodaj wydarzenie
      </Button>
      {notes ? (
        <SplitButton
          quiet
          className={s.notes}
          actions={[
            {
              label: "Dodaj notatkę",
              icon: <NotebookPen size={16} />,
              onClick: notes.onAdd,
            },
            {
              label: "Znajdź notatkę i przypnij do tego dnia",
              icon: <Search size={16} />,
              iconOnly: true,
              onClick: notes.onFind,
            },
          ]}
        />
      ) : null}
    </div>
  );
}
