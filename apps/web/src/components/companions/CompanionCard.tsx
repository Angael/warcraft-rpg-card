/**
 * One mount or summoned creature that is with the character: its Życie, what it can do and, for a mount, what
 * riding it changes. In a fight (`battle`) the saddlebags, barding and rarer changes are left out.
 * Used by CompanionBoard and BattleCompanions. The stat block comes from domain/companions.
 */
import type { CompanionRecipient } from "@/campaign/companionOffers";
import { BagLoad } from "@/components/equipment/BagLoad";
import { PackDialog } from "@/components/equipment/PackDialog";
import { useFormulaValues } from "@/components/shared/FormulaText";
import type { Bag } from "@/domain/companions/bags";
import {
  type EditedStat,
  editAbilities,
  missingStats,
} from "@/domain/companions/companionEdits";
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
import { CHARACTERISTIC_NAMES, type Size } from "@/types/enums";
import {
  Avatar,
  Button,
  Card,
  ChoiceList,
  IconButton,
  Menu,
  MenuDivider,
  MenuItem,
  MenuLabel,
  MenuSub,
  NudgeSlider,
  PlainButton,
  Popover,
  Text,
  TextPad,
  Title,
  Tooltip,
} from "@/ui";
import { entryHref } from "@/wiki/lib/kinds";
import {
  BookOpen,
  Copy,
  Ellipsis,
  EyeOff,
  HandHeart,
  Heart,
  ListChecks,
  PawPrint,
  Pencil,
  Plus,
  RotateCcw,
  Shield,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { AddStatDialog } from "./AddStatDialog";
import { BoostedValue } from "./BoostedValue";
import { CompanionAbilitiesDialog } from "./CompanionAbilitiesDialog";
import s from "./CompanionCard.module.css";
import {
  CompanionDetails,
  CompanionPortrait,
  type EditValue,
  kindLine,
} from "./CompanionDetails";
import { IdentityFields } from "./IdentityFields";
import { StatEditor } from "./StatEditor";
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

/** The barding a mount wears, beside the plain field for its Pancerz. */
function BardingChoice({
  companion,
  view,
}: { companion: Companion; view: CompanionView }) {
  const updateCompanion = useCharacterStore((state) => state.updateCompanion);
  return (
    <ChoiceList
      aria-label="Zbroja wierzchowca"
      value={view.barding?.id ?? "none"}
      onChange={(id) =>
        updateCompanion(companion.id, {
          armorId: id === "none" ? undefined : id,
        })
      }
      options={[
        { value: "none", label: "Bez zbroi" },
        ...wearableBardings(view.block).map(({ id, label, armor }) => ({
          value: id,
          label,
          description: `Pancerz ${String(armor).replace(".", ",")}`,
        })),
      ]}
    />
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

/** Set at the right edge of their column. */
const CHANCES: ReadonlySet<EditedStat> = new Set([
  "dodge",
  "parry",
  "endurance",
  "focus",
  "perception",
  "stealth",
]);

export interface CompanionCardProps {
  companion: Companion;
  battle?: boolean;
  onDuplicate?: () => void;
  /** Characters it can be handed to; none outside a campaign. */
  recipients?: readonly CompanionRecipient[];
  onGive?: (toId: string) => void;
  /** Handed to another player who has not taken it yet. */
  offer?: { toName: string; onCancel: () => void };
}

/** The name, with its editor beside it; empty goes back to the handbook's. */
function NameEditor({
  companion,
  view,
}: { companion: Companion; view: CompanionView }) {
  const updateCompanion = useCharacterStore((state) => state.updateCompanion);
  return (
    <Popover
      title="Towarzysz"
      // The name grows while it is typed; its left edge stays.
      placement="bottom-start"
      focusField
      trigger={
        <PlainButton className={s.name} aria-label={`Zmień imię: ${view.name}`}>
          <Title order={4}>{view.name}</Title>
          <Pencil size={13} aria-hidden />
        </PlainButton>
      }
    >
      {(close) => (
        <IdentityFields
          companion={companion}
          onChange={(change) => updateCompanion(companion.id, change)}
          onEnter={close}
        />
      )}
    </Popover>
  );
}

export function CompanionCard({
  companion,
  battle = false,
  onDuplicate,
  recipients = [],
  onGive,
  offer,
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
  const [editing, setEditing] = useState<"stat" | "abilities" | null>(null);
  const save = (change: Partial<Companion>) => {
    updateCompanion(companion.id, change);
    setEditing(null);
  };
  const bag = useBags().find(({ companionId }) => companionId === companion.id);

  const { modifications } = companion;
  const companions = useCharacterStore((state) => state.character.companions);
  const view = companionView(companion, companions);
  const { block, name } = view;
  const isMount = companion.kind === "mount";
  const health = companionHealth(companion, view, values);
  const missing = missingStats(companion, view);
  const edit: EditValue = (stat, label, value) => {
    const wearsBarding =
      stat === "armor" &&
      !battle &&
      isMount &&
      wearableBardings(block).length > 0;
    return (
      <StatEditor
        companion={companion}
        boosts={view.boosts}
        stat={stat}
        label={label}
        placement={
          CHANCES.has(stat)
            ? "bottom-end"
            : stat in CHARACTERISTIC_NAMES
              ? "bottom"
              : "bottom-start"
        }
        value={(quiet) =>
          wearsBarding ? (
            <>
              {value(quiet)} <Shield size={13} aria-hidden />
            </>
          ) : (
            value(quiet)
          )
        }
      >
        {wearsBarding ? (
          <BardingChoice companion={companion} view={view} />
        ) : null}
      </StatEditor>
    );
  };

  return (
    <Card
      component="article"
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
          <span />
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
          {battle ? null : (
            <>
              {missing.length ? (
                <MenuItem
                  leftSection={<Plus size={15} />}
                  onSelect={() => setEditing("stat")}
                >
                  Dodaj wartość
                </MenuItem>
              ) : null}
              <MenuItem
                leftSection={<Copy size={15} />}
                onSelect={() => onDuplicate?.()}
              >
                Duplikuj
              </MenuItem>
              {recipients.length && !offer ? (
                <MenuSub
                  label="Przekaż graczowi"
                  leftSection={<HandHeart size={15} />}
                >
                  {recipients.map((recipient) => (
                    <MenuItem
                      key={recipient.id}
                      leftSection={
                        <Avatar
                          name={recipient.name}
                          src={recipient.image}
                          size={26}
                        />
                      }
                      onSelect={() => onGive?.(recipient.id)}
                    >
                      {recipient.name}
                    </MenuItem>
                  ))}
                  {bag?.items.length ? (
                    <MenuLabel>Juki wrócą do plecaka</MenuLabel>
                  ) : null}
                </MenuSub>
              ) : null}
              {isMount || ridden ? null : (
                <MenuItem
                  leftSection={<PawPrint size={15} />}
                  onSelect={() => rideCompanion(companion.id)}
                >
                  Dosiądź
                </MenuItem>
              )}
            </>
          )}
          <MenuItem
            leftSection={<EyeOff size={15} />}
            onSelect={() => updateCompanion(companion.id, { active: false })}
          >
            Ukryj
          </MenuItem>
          {view.creature ? (
            <MenuItem
              leftSection={<BookOpen size={15} />}
              onSelect={() => navigate(entryHref(view.creature?.id ?? ""))}
            >
              Otwórz w podręczniku
            </MenuItem>
          ) : null}
          {!battle && view.creature && (modifications || companion.block) ? (
            <MenuItem
              leftSection={<RotateCcw size={15} />}
              onSelect={() =>
                updateCompanion(companion.id, {
                  modifications: undefined,
                  block: undefined,
                })
              }
            >
              Przywróć wartości z podręcznika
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

      {offer ? (
        <div className={s.offer}>
          <Text size="sm">
            Czeka, aż przyjmie: <b>{offer.toName}</b>
          </Text>
          <Button size="compact-sm" variant="subtle" onClick={offer.onCancel}>
            Cofnij
          </Button>
        </div>
      ) : null}

      {health ? (
        <NudgeSlider
          name={`Życie: ${name}`}
          label={
            <Text size="xs" weight="semibold" color="muted">
              Życie, maks.{" "}
              {edit("health", "Maks. Życie", (quiet) => (
                <BoostedValue
                  quiet={quiet}
                  value={block.stats.health ?? ""}
                  boost={view.boosts.health}
                  values={values}
                  focusable={false}
                />
              ))}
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
        battle={battle}
        edit={edit}
        onEditAbilities={battle ? undefined : () => setEditing("abilities")}
      />

      {!battle && bag ? <Saddlebags bag={bag} /> : null}
      {battle ? null : (
        <TextPad
          label={`Notatki: ${name}`}
          hideLabel
          minRows={1}
          placeholder="Notatki"
          value={companion.note}
          onChange={(note) => updateCompanion(companion.id, { note })}
        />
      )}
      {editing === "stat" && missing.length ? (
        <AddStatDialog
          companion={companion}
          stats={missing}
          name={name}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      ) : null}
      {editing === "abilities" ? (
        <CompanionAbilitiesDialog
          abilities={block.abilities}
          name={name}
          onClose={() => setEditing(null)}
          onSave={(abilities) => save(editAbilities(companion, abilities))}
        />
      ) : null}
    </Card>
  );
}
