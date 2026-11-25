/**
 * Why: the table-side calculators (poziomy sukcesu, szybkie sumowanie, notatki) on their own page, so they
 * work without opening — or even having — a character.
 * Use in: App route `/narzedzia`.
 * Keep out: calculator logic (lives in the helper components, shared with FloatingHelpers).
 */
import { QuickSumHelper } from "@/components/QuickSumHelper";
import { ScratchNotesHelper } from "@/components/ScratchNotesHelper";
import { SuccessLevelsHelper } from "@/components/SuccessLevelsHelper";
import { UiTile } from "@/components/UiTile";
import { useCharacterStore } from "@/store/characterStore";
import { Button, Text, Title } from "@mantine/core";
import { Dices, NotebookPen, Plus, Table2 } from "lucide-react";
import { Link } from "react-router";
import classes from "./ToolsPage.module.css";

export function ToolsPage() {
  const isCreated = useCharacterStore((state) => state.character.isCreated);
  const characterName = useCharacterStore((state) => state.character.name);

  return (
    <div className={classes.page}>
      <header className={classes.header}>
        <div className={classes.overline}>Narzędzia</div>
        <Title order={1}>Przy stole</Title>
        <Text c="dimmed" mt={4}>
          Szybkie obliczenia podczas sesji — działają bez otwierania karty
          postaci.
        </Text>
      </header>

      <div className={classes.grid}>
        <UiTile
          title="Poziomy sukcesu"
          titleIcon={<Dices size={18} />}
          description="Rzut k100 przeciw wartości testu."
          collapsible={false}
        >
          <SuccessLevelsHelper />
        </UiTile>

        <UiTile
          title="Szybkie sumowanie"
          titleIcon={<Plus size={18} />}
          description="Dodawanie i odejmowanie modyfikatorów."
          collapsible={false}
        >
          <QuickSumHelper />
        </UiTile>

        <UiTile
          title="Krótkotrwałe notatki"
          titleIcon={<NotebookPen size={18} />}
          description={
            isCreated
              ? `Zapisują się w postaci ${characterName || "bez imienia"}.`
              : "Notatki zapisują się w aktywnej postaci."
          }
          collapsible={false}
        >
          {isCreated ? (
            <ScratchNotesHelper />
          ) : (
            <Text size="sm" c="dimmed">
              Stwórz postać, aby korzystać z notatek.{" "}
              <Link to="/create">Przejdź do kreatora</Link>.
            </Text>
          )}
        </UiTile>

        <UiTile
          title="Tabele z podręcznika"
          titleIcon={<Table2 size={18} />}
          description="Pancerze, broń, szaleństwo, wierzchowce i inne."
          collapsible={false}
        >
          <Button component={Link} to="/wiki/tabele" variant="light" fullWidth>
            Otwórz tabele
          </Button>
        </UiTile>
      </div>
    </div>
  );
}
