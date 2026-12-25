/**
 * One mount or summoned creature that is with the character: its Życie, what it can do and, for a mount, what
 * riding it changes. In a fight (`battle`) the saddlebags, barding and editing are left out.
 * Used by CompanionsTile and BattleCompanionsTile. The stat block comes from domain/companions.
 */
import { BagLoad } from "@/components/equipment/BagLoad";
import { PackDialog } from "@/components/equipment/PackDialog";
import {
  FormulaBreakdown,
  FormulaText,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import type { Bag } from "@/domain/companions/bags";
import { type Boost, boostTotal } from "@/domain/companions/companionBonuses";
import {
  type CompanionView,
  companionView,
  raisedStat,
  statNumber,
  statSegments,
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
import type { Companion, CompanionStatKey } from "@/types/companions";
import { CHARACTERISTICS, type Size } from "@/types/enums";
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
  TextPad,
  Title,
  Tooltip,
} from "@/ui";
import { entryHref } from "@/wiki/lib/kinds";
import {
  BookOpen,
  ChevronDown,
  Copy,
  Ellipsis,
  Heart,
  ListChecks,
  Moon,
  PawPrint,
  Pencil,
  Shield,
  Trash2,
} from "lucide-react";
import { Fragment, type ReactNode, useId, useState } from "react";
import { useNavigate } from "react-router";
import { Boosted, BoostedValue, useBoostSegment } from "./BoostedValue";
import { CompanionBonuses } from "./CompanionBonuses";
import s from "./CompanionCard.module.css";
import { useBags } from "./useCompanions";

/** Portrait, or a paw for a creature of the player's own. */
export function CompanionPortrait({
  image,
  className,
}: { image?: string; className?: string }) {
  return (
    <span className={[s.portrait, className].filter(Boolean).join(" ")}>
      {image ? (
        <img src={image} alt="" loading="lazy" />
      ) : (
        <PawPrint size={22} aria-hidden />
      )}
    </span>
  );
}

const kindLine = ({ kindName, block, creature }: CompanionView) =>
  [
    kindName,
    creature?.mount?.role ?? (block.type || creature?.group),
    block.size && `rozmiar: ${block.size.toLocaleLowerCase("pl")}`,
  ]
    .filter(Boolean)
    .join(" · ");

const REACTIONS: readonly [
  Exclude<CompanionStatKey, "attack" | "heaviestArmor">,
  string,
][] = [
  ["dodge", "Unik"],
  ["parry", "Parada"],
  ["endurance", "Wytrzymałość"],
  ["focus", "Koncentracja"],
  ["perception", "Spostrzegawczość"],
  ["stealth", "Ukrycie"],
];

/** Label and value lines, like a ledger; absent values are left out. */
function Figures({
  items,
  className,
}: { items: readonly [string, ReactNode][]; className?: string }) {
  return (
    <dl className={[s.figures, className].filter(Boolean).join(" ")}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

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
  const boost = view.boosts.armor;
  const value = view.armor ? <FormulaText text={view.armor} standalone /> : "0";
  return (
    <Popover
      title="Zbroja wierzchowca"
      trigger={
        <PlainButton
          className={s.edited}
          aria-label={`Zbroja: ${view.barding?.label ?? "brak"}, pancerz ${view.armor ?? 0}`}
        >
          {boost ? (
            <span
              className={s.boosted}
              data-down={boostTotal(boost) < 0 || undefined}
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
  const [open, setOpen] = useState(false);
  const abilitiesId = useId();

  const bag = useBags().find(({ companionId }) => companionId === companion.id);
  const bonuses = useCharacterStore(
    (state) => state.character.companionBonuses,
  );
  const view = companionView(companion, bonuses);
  const { block, boosts, name } = view;
  const boostSegment = useBoostSegment();
  const { stats } = block;
  const isMount = companion.kind === "mount";
  const maxHealth = statNumber(stats.health, values);
  const boosted = (value: string, boost: Boost | undefined) => (
    <BoostedValue value={value} boost={boost} />
  );
  /** Riding is one more part of a number that already has bonuses. */
  const inSaddle = (boost: Boost | undefined, amount: number) =>
    boost && ridden && amount
      ? {
          ...boost,
          parts: [...boost.parts, { label: "W siodle", amount: `+${amount}` }],
        }
      : boost;
  /** Both kinds of bonuses to the attack by their source. */
  const attackBoosts = [
    ...(boosts.attackDamage?.parts ?? []).map(
      ({ label, amount }) => `${label}: obrażenia ${amount}`,
    ),
    ...(boosts.attackChance?.parts ?? []).map(
      ({ label, amount }) => `${label}: szansa ${amount}`,
    ),
  ].map((line) => line.replace(/ -(?=\d)/, " −"));
  const attackBase = (boosts.attackDamage ?? boosts.attackChance)?.base;
  const courage = raisedStat(
    stats.courage,
    ridden ? riding.mountCourage : 0,
    values,
  );
  const stamina = raisedStat(
    stats.stamina,
    ridden ? riding.mountStamina : 0,
    values,
  );

  const facts: [string, ReactNode][] = [];
  if (stats.move)
    facts.push([
      stats.run || stats.charge ? "Ruch / szarża / bieg" : "Ruch",
      [stats.move, stats.charge, stats.run]
        .slice(0, stats.run ? 3 : stats.charge ? 2 : 1)
        .map((value, index) => {
          const key = (["move", "charge", "run"] as const)[index]!;
          return (
            <Fragment key={key}>
              {index ? " / " : null}
              {value ? boosted(value, boosts[key]) : "–"}
            </Fragment>
          );
        }),
    ]);
  if (!battle && isMount && wearableBardings(block).length)
    facts.push([
      "Pancerz",
      <ArmorFigure key="armor" companion={companion} view={view} />,
    ]);
  else if (view.armor)
    facts.push(["Pancerz", boosted(view.armor, boosts.armor)]);
  if (courage)
    facts.push([
      "Odwaga",
      boosted(courage, inSaddle(boosts.courage, riding.mountCourage)),
    ]);
  if (stats.reactions)
    facts.push(["Reakcje", boosted(stats.reactions, boosts.reactions)]);
  if (stamina)
    facts.push([
      "Kondycja",
      boosted(stamina, inSaddle(boosts.stamina, riding.mountStamina)),
    ]);

  const reactions = REACTIONS.flatMap(([key, label]): [string, ReactNode][] => {
    const value = stats[key];
    return value ? [[label, boosted(value, boosts[key])]] : [];
  });
  const characteristics = CHARACTERISTICS.flatMap(
    (stat): [string, ReactNode][] => {
      const value = block.characteristics[stat];
      return value ? [[stat, boosted(value, boosts[stat])]] : [];
    },
  );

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
          <Title order={4}>{name}</Title>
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
        {battle ? null : (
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
              leftSection={<Pencil size={15} />}
              onSelect={() => onEdit?.()}
            >
              Edytuj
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
            {view.creature ? (
              <MenuItem
                leftSection={<BookOpen size={15} />}
                onSelect={() => navigate(entryHref(view.creature?.id ?? ""))}
              >
                Otwórz w podręczniku
              </MenuItem>
            ) : null}
            <MenuDivider />
            <MenuItem
              tone="danger"
              leftSection={<Trash2 size={15} />}
              onSelect={() => removeCompanion(companion.id)}
            >
              Usuń
            </MenuItem>
          </Menu>
        )}
      </header>

      {maxHealth === null ? null : (
        <NudgeSlider
          name={`Życie: ${name}`}
          label={
            <Text size="xs" weight="semibold" color="muted">
              Życie
              {boosts.health && stats.health ? (
                <>
                  {" "}
                  <Boosted
                    up={boostTotal(boosts.health) >= 0}
                    tooltip={
                      <FormulaBreakdown
                        segment={boostSegment(stats.health, boosts.health)}
                      />
                    }
                  >
                    {`${boostTotal(boosts.health) < 0 ? "−" : "+"}${Math.abs(boostTotal(boosts.health))}`}
                  </Boosted>
                </>
              ) : null}
            </Text>
          }
          value={Math.min(companion.health ?? maxHealth, maxHealth)}
          max={maxHealth}
          tone="danger"
          icon={<Heart size={16} strokeWidth={2.25} />}
          onChange={(health) =>
            updateCompanion(companion.id, {
              health: health >= maxHealth ? null : health,
            })
          }
        />
      )}

      {ridden ? (
        <RidingNotes companion={companion} view={view} riding={riding} />
      ) : null}

      {facts.length ? <Figures items={facts} className={s.facts} /> : null}
      {stats.attack ? (
        <p className={s.attack}>
          <small>Atak podstawowy</small>
          <span>
            {attackBase ? (
              <Boosted
                up={!attackBoosts.every((line) => line.includes("−"))}
                tooltip={
                  <div className={s.attackSources}>
                    <span>
                      Bez premii: <FormulaText text={attackBase} />
                    </span>
                    {attackBoosts.map((line, index) => (
                      <span key={index}>{line}</span>
                    ))}
                  </div>
                }
              >
                {statSegments(stats.attack, values).map((part) =>
                  part.type === "formula" ? part.result : part.text,
                )}
              </Boosted>
            ) : (
              <FormulaText text={stats.attack} />
            )}
          </span>
        </p>
      ) : null}
      {reactions.length ? <Figures items={reactions} /> : null}
      {characteristics.length && (!battle || open) ? (
        <Figures items={characteristics} className={s.characteristics} />
      ) : null}

      <CompanionBonuses companion={companion} name={name} />

      {block.abilities.length ? (
        <div className={s.abilities}>
          <PlainButton
            className={s.abilitiesToggle}
            aria-expanded={open}
            aria-controls={abilitiesId}
            onClick={() => setOpen(!open)}
          >
            <span>
              <b>Cechy i zdolności</b>
              {open ? null : (
                <small>
                  {block.abilities
                    .map((ability) => ability.name)
                    .filter(Boolean)
                    .join(", ")}
                </small>
              )}
            </span>
            <ChevronDown size={16} aria-hidden />
          </PlainButton>
          <ul id={abilitiesId} hidden={!open}>
            {block.abilities.map((ability, index) => (
              <li key={`${index}:${ability.name}`}>
                {ability.name ? <b>{ability.name}. </b> : null}
                <FormulaText text={ability.text} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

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
    </Card>
  );
}
