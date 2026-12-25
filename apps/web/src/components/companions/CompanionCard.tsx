/**
 * One mount or summoned creature that is with the character: its Życie, what it can do and, for a mount, what
 * riding it changes. In a fight (`battle`) the saddlebags, barding and editing are left out.
 * Used by CompanionsTile and BattleCompanionsTile. The stat block comes from domain/companions.
 */
import { BagLoad } from "@/components/equipment/BagLoad";
import { PackDialog } from "@/components/equipment/PackDialog";
import { FormulaText, useFormulaValues } from "@/components/shared/FormulaText";
import type { Bag } from "@/domain/companions/bags";
import { describeModifications } from "@/domain/companions/companionModifications";
import {
  type CompanionView,
  companionHealth,
  companionView,
  savedHealth,
  wearableBardings,
} from "@/domain/companions/companionStats";
import { riderSizeRank, sizeRank } from "@/domain/companions/creatureCatalog";
import {
  type DerivedRiding,
  RIDING_RANKS,
  RIDING_SKILL_ID,
} from "@/domain/engine/riding";
import { ruleName, ruleText } from "@/lib/handbookRules";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import type { Companion } from "@/types/companions";
import type { Size } from "@/types/enums";
import {
  Button,
  Card,
  ChoiceList,
  IconButton,
  Menu,
  MenuDivider,
  MenuItem,
  NudgeSlider,
  PlainButton,
  Popover,
  Text,
  TextInput,
  TextPad,
  Title,
  Tooltip,
} from "@/ui";
import { entryHref } from "@/wiki/lib/kinds";
import {
  BookOpen,
  Copy,
  Ellipsis,
  Heart,
  ListChecks,
  Moon,
  PawPrint,
  Pencil,
  Shield,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { BoostedValue, isLowered } from "./BoostedValue";
import s from "./CompanionCard.module.css";
import {
  CompanionDetails,
  CompanionPortrait,
  kindLine,
} from "./CompanionDetails";
import details from "./CompanionDetails.module.css";
import { CompanionModificationsDialog } from "./CompanionModificationsDialog";
import { useBags } from "./useCompanions";

/** What the player must know in the saddle, and why they may not be able to ride at all. */
function RidingNotes({
  companion,
  view,
  riding,
}: { companion: Companion; view: CompanionView; riding: DerivedRiding }) {
  const riderSize = useCharacterStore(
    (state) => state.character.physicalAttributes.size,
  );
  const rider = riderSizeRank[riderSize as Size] ?? riderSizeRank.Średni;
  const mount = sizeRank(view.block.size);
  const tooSmall =
    mount !== undefined &&
    mount <= rider &&
    !(rider === riderSizeRank.Duży && mount === rider);
  const pet = companion.kind === "summon";
  const warnings = [
    riding.rank < RIDING_RANKS.ride
      ? `Bez umiejętności ${ruleName(RIDING_SKILL_ID)} (1) postać nie dosiądzie go skutecznie.`
      : riding.rank < RIDING_RANKS.fight
        ? `${ruleName(RIDING_SKILL_ID)} (1) pozwala jeździć, ale nie walczyć w siodle.`
        : "",
    tooSmall
      ? pet && mount === rider
        ? "Towarzysz jest twojego rozmiaru: jazda wymaga zgody mistrza gry."
        : "Wierzchowiec musi być większy od jeźdźca."
      : "",
  ].filter(Boolean);
  const facts: [string, string][] = [
    [
      `Unik ${riding.dodge}`.replace("-", "−"),
      ruleText("rule:jezdziec_celem_akcji_ofensywnej"),
    ],
    ...(riding.actions
      ? ([
          [
            `akcje w walce ${riding.actions}`.replace("-", "−"),
            `${ruleName(RIDING_SKILL_ID)} (2). Ranga 3 znosi tę karę.`,
          ],
        ] as [string, string][])
      : []),
    ...(riding.courage
      ? ([
          [
            `Odwaga +${riding.courage}`,
            ruleText("ability:ksiega_manewrow_jezdzieckich:wiernosc"),
          ],
        ] as [string, string][])
      : []),
    pet
      ? [
          "towarzysz działa w swojej turze",
          ruleText("rule:wydawanie_polecen_zwierzecemu_towarzyszowi"),
        ]
      : [
          "polecenie: 0,5 tury, raz na turę",
          ruleText("rule:wydawanie_polecen_wierzchowcowi"),
        ],
    ...(pet
      ? []
      : ([
          [
            "gdy on atakuje, twoje akcje ofensywne −30",
            ruleText("rule:ataki_wierzchowca"),
          ],
        ] as [string, string][])),
  ];
  return (
    <div className={s.riding}>
      <Text size="sm" weight="bold">
        W siodle
      </Text>
      <ul>
        {facts.map(([label, rule]) => (
          <li key={label}>
            <Tooltip label={rule} width={420}>
              {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the rule from the keyboard */}
              <span className={s.hinted} tabIndex={0}>
                {label}
              </span>
            </Tooltip>
          </li>
        ))}
      </ul>
      {warnings.map((warning) => (
        <Text key={warning} size="sm" weight="semibold" color="warning">
          {warning}
        </Text>
      ))}
    </div>
  );
}

function ArmorFigure({
  companion,
  view,
}: { companion: Companion; view: CompanionView }) {
  const updateCompanion = useCharacterStore((state) => state.updateCompanion);
  const bardings = wearableBardings(view.block);
  const { armor = "0" } = view.block.stats;
  const boost = view.boosts.armor;
  const value = <FormulaText text={armor} standalone />;
  return (
    <Popover
      title="Zbroja wierzchowca"
      trigger={
        <PlainButton
          className={s.edited}
          aria-label={`Zbroja: ${view.barding?.label ?? "brak"}, pancerz ${armor}`}
        >
          {boost ? (
            <span
              className={details.boosted}
              data-down={isLowered(armor, boost, null) || undefined}
            >
              {value}
            </span>
          ) : (
            value
          )}
          <Shield size={13} aria-hidden />
        </PlainButton>
      }
    >
      {(close) => (
        <ChoiceList
          aria-label="Zbroja wierzchowca"
          value={view.barding?.id ?? "none"}
          onChange={(id) => {
            updateCompanion(companion.id, {
              armorId: id === "none" ? undefined : id,
            });
            close();
          }}
          options={[
            { value: "none", label: "Bez zbroi" },
            ...bardings.map(({ id, label, armor }) => ({
              value: id,
              label,
              description: `Pancerz ${String(armor).replace(".", ",")}`,
            })),
          ]}
        />
      )}
    </Popover>
  );
}

/** What the mount carries, by name. Items are edited in the backpack; here they are only packed. */
function Saddlebags({ bag }: { bag: Bag }) {
  const [packing, setPacking] = useState(false);
  return (
    <section className={s.bags} aria-label={`Juki: ${bag.name}`}>
      <div className={s.sectionHead}>
        <Text as="span" size="xs" weight="semibold" color="muted">
          Juki
        </Text>
        <BagLoad bag={bag} />
        <Button
          size="compact-sm"
          variant="light"
          leftSection={<ListChecks size={14} />}
          onClick={() => setPacking(true)}
        >
          Spakuj
        </Button>
      </div>
      <Text size="sm" color={bag.items.length ? undefined : "muted"}>
        {bag.items.length
          ? bag.items
              .map(
                ({ name, count }) =>
                  `${name.trim() || "Przedmiot bez nazwy"}${count === 1 ? "" : ` ×${count}`}`,
              )
              .join(" · ")
          : "Puste"}
      </Text>
      {packing ? (
        <PackDialog bag={bag} onClose={() => setPacking(false)} />
      ) : null}
    </section>
  );
}

export interface CompanionCardProps {
  companion: Companion;
  battle?: boolean;
  onEdit?: () => void;
  onDuplicate?: () => void;
}

/** The name, with its editor beside it; empty goes back to the handbook's. */
function NameEditor({
  companion,
  view,
}: { companion: Companion; view: CompanionView }) {
  const updateCompanion = useCharacterStore((state) => state.updateCompanion);
  return (
    <Popover
      title="Imię"
      focusField
      trigger={
        <PlainButton className={s.name} aria-label={`Zmień imię: ${view.name}`}>
          <Title order={4}>{view.name}</Title>
          <Pencil size={13} aria-hidden />
        </PlainButton>
      }
    >
      {(close) => (
        <TextInput
          aria-label="Imię"
          placeholder={view.creature?.name ?? "Np. Zgryz"}
          value={companion.name}
          onChange={(event) =>
            updateCompanion(companion.id, { name: event.currentTarget.value })
          }
          onKeyDown={(event) => {
            if (event.key === "Enter") close();
          }}
        />
      )}
    </Popover>
  );
}

export function CompanionCard({
  companion,
  battle = false,
  onEdit,
  onDuplicate,
}: CompanionCardProps) {
  const updateCompanion = useCharacterStore((state) => state.updateCompanion);
  const removeCompanion = useCharacterStore((state) => state.removeCompanion);
  const rideCompanion = useCharacterStore((state) => state.rideCompanion);
  const ridden = useCharacterStore(
    (state) => state.character.riddenCompanionId === companion.id,
  );
  const { riding } = useDerivedCharacter();
  const values = useFormulaValues();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [modifying, setModifying] = useState(false);
  const bag = useBags().find(({ companionId }) => companionId === companion.id);

  const { modifications } = companion;
  const view = companionView(companion);
  const { block, name } = view;
  const isMount = companion.kind === "mount";
  const health = companionHealth(companion, view, values);
  const healthBoost = view.boosts.health;

  return (
    <Card
      component="article"
      surface="inset"
      padding="sm"
      className={s.card}
      data-ridden={ridden || undefined}
      aria-label={name}
    >
      <header className={s.header}>
        <CompanionPortrait image={view.image} />
        <div className={s.heading}>
          {battle ? (
            <Title order={4}>{name}</Title>
          ) : (
            <NameEditor companion={companion} view={view} />
          )}
          <Text size="xs" color="muted">
            {kindLine(view)}
          </Text>
        </div>
        {isMount || ridden ? (
          <Button
            size="compact-sm"
            variant={ridden ? "filled" : "light"}
            aria-pressed={ridden}
            onClick={() => rideCompanion(ridden ? null : companion.id)}
          >
            {ridden ? "Zsiądź" : "Dosiądź"}
          </Button>
        ) : (
          <Button
            size="compact-sm"
            variant="light"
            onClick={() => updateCompanion(companion.id, { active: false })}
          >
            Odwołaj
          </Button>
        )}
        <Menu
          opened={menuOpen}
          onChange={setMenuOpen}
          placement="bottom-end"
          trigger={
            <IconButton tooltip={null} aria-label={`Więcej: ${name}`}>
              <Ellipsis size={18} />
            </IconButton>
          }
        >
          <MenuItem
            leftSection={<SlidersHorizontal size={15} />}
            onSelect={() => setModifying(true)}
          >
            Modyfikacje
          </MenuItem>
          {battle ? null : (
            <>
              <MenuItem
                leftSection={<Pencil size={15} />}
                onSelect={() => onEdit?.()}
              >
                Edytuj statystyki
              </MenuItem>
              <MenuItem
                leftSection={<Copy size={15} />}
                onSelect={() => onDuplicate?.()}
              >
                Dodaj drugiego takiego
              </MenuItem>
              {isMount ? (
                <MenuItem
                  leftSection={<Moon size={15} />}
                  onSelect={() =>
                    updateCompanion(companion.id, { active: false })
                  }
                >
                  Zostaw w stajni
                </MenuItem>
              ) : ridden ? null : (
                <MenuItem
                  leftSection={<PawPrint size={15} />}
                  onSelect={() => rideCompanion(companion.id)}
                >
                  Dosiądź
                </MenuItem>
              )}
            </>
          )}
          {view.creature ? (
            <MenuItem
              leftSection={<BookOpen size={15} />}
              onSelect={() => navigate(entryHref(view.creature?.id ?? ""))}
            >
              Otwórz w podręczniku
            </MenuItem>
          ) : null}
          {battle ? null : (
            <>
              <MenuDivider />
              <MenuItem
                tone="danger"
                leftSection={<Trash2 size={15} />}
                onSelect={() => removeCompanion(companion.id)}
              >
                Usuń
              </MenuItem>
            </>
          )}
        </Menu>
      </header>

      {health ? (
        <NudgeSlider
          name={`Życie: ${name}`}
          label={
            <Text size="xs" weight="semibold" color="muted">
              Życie
              {healthBoost ? (
                <>
                  , maks.{" "}
                  <BoostedValue
                    value={block.stats.health ?? ""}
                    boost={healthBoost}
                    values={values}
                  />
                </>
              ) : null}
            </Text>
          }
          value={health.current}
          max={health.max}
          tone="danger"
          icon={<Heart size={16} strokeWidth={2.25} />}
          onChange={(current) =>
            updateCompanion(companion.id, {
              health: savedHealth(current, health.max),
            })
          }
        />
      ) : null}

      {ridden ? (
        <RidingNotes companion={companion} view={view} riding={riding} />
      ) : null}

      <CompanionDetails
        view={view}
        values={values}
        saddle={ridden ? riding : null}
        compact={battle}
        armor={
          !battle && isMount && wearableBardings(block).length ? (
            <ArmorFigure companion={companion} view={view} />
          ) : undefined
        }
      >
        {modifications ? (
          <PlainButton
            className={s.modifications}
            aria-label={`Zmień modyfikacje: ${name}`}
            onClick={() => setModifying(true)}
          >
            <span>
              <small>Modyfikacje</small>
              {describeModifications(modifications).join(" · ")}
            </span>
            <Pencil size={13} aria-hidden />
          </PlainButton>
        ) : null}
      </CompanionDetails>

      {!battle && bag ? <Saddlebags bag={bag} /> : null}
      {battle ? null : (
        <TextPad
          label={`Notatki: ${name}`}
          hideLabel
          minRows={1}
          placeholder="Notatki: rozkazy, czas trwania, zwyczaje…"
          value={companion.note}
          onChange={(note) => updateCompanion(companion.id, { note })}
        />
      )}
      {modifying ? (
        <CompanionModificationsDialog
          modifications={modifications}
          kind={companion.kind}
          name={name}
          onClose={() => setModifying(false)}
          onSave={(next) => {
            updateCompanion(companion.id, { modifications: next });
            setModifying(false);
          }}
        />
      ) : null}
    </Card>
  );
}
