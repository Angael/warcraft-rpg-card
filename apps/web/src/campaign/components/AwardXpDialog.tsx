/**
 * Why: the GM hands out session XP: one raw number for the chosen characters (all of them at first), with what each
 * one gets after its own INT coefficient and whether it reaches a new level, read from its downloaded save.
 * The API adds the XP to each save; the players see it in a full-screen moment (XpAward) and take it there.
 * The other tab, `GmPuForm`, sets how many PU the GM has given each character in all, so a mistake is corrected in the
 * same number. It goes the way of every resource edit (campaignStore › editCampaignResources).
 * Use in: the GM's campaign page header. `AwardXpForm` is the body without the dialog and the request, for stories.
 * Keep out: the XP maths (domain/character/pendingXp) and the request (campaignStore › awardCampaignXp).
 */
import {
  awardCampaignXp,
  editCampaignResources,
} from "@/campaign/campaignStore";
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { formatXp, xpGainOf } from "@/domain/character/pendingXp";
import { useSubmit } from "@/lib/useSubmit";
import type { Character } from "@/types/character";
import {
  Button,
  Group,
  NumberInput,
  NumberStepper,
  PlainButton,
  Segmented,
  Text,
  cx,
} from "@/ui";
import { MAX_EXTRA_PU, MAX_XP_AWARD, gmPuOf } from "@wrpg/campaign";
import { Check, Sparkles } from "lucide-react";
import { type FormEvent, useState } from "react";
import s from "./AwardXpDialog.module.css";
import { CharacterPortrait } from "./Portrait";

export interface XpHero {
  participantId: string;
  name: string;
  /** Absent until its save is downloaded: then there is no preview. */
  character?: Character;
}

const PRESETS = [10, 25, 50, 100];

function HeroRow({
  hero,
  xp,
  chosen,
  onToggle,
}: {
  hero: XpHero;
  xp: number;
  chosen: boolean;
  onToggle: () => void;
}) {
  const gain = hero.character && xp > 0 ? xpGainOf(hero.character, xp) : null;
  const levels = gain ? gain.toLevel - gain.fromLevel : 0;
  return (
    <li>
      <PlainButton
        className={cx(s.hero, chosen && s.chosen)}
        aria-pressed={chosen}
        onClick={onToggle}
      >
        <span className={s.tick} aria-hidden>
          {chosen ? <Check size={14} strokeWidth={3} /> : null}
        </span>
        <CharacterPortrait name={hero.name} character={hero.character} />
        <span className={s.who}>
          <span className={s.name}>{hero.name}</span>
          {hero.character ? (
            <span className={s.level}>
              Poziom {hero.character.experience.level}
            </span>
          ) : null}
        </span>
        {gain && chosen ? (
          <span className={s.gain}>
            <span className={s.gainXp}>+{formatXp(gain.gained)} PD</span>
            {levels > 0 ? (
              <span className={s.levelUp}>
                <Sparkles size={12} aria-hidden />
                poziom {gain.toLevel}
              </span>
            ) : (
              <span className={s.coefficient}>mnożnik {gain.coefficient}%</span>
            )}
          </span>
        ) : null}
      </PlainButton>
    </li>
  );
}

export function AwardXpForm({
  heroes,
  sending,
  error,
  onCancel,
  onAward,
}: {
  heroes: XpHero[];
  sending: boolean;
  error: string | null;
  onCancel: () => void;
  onAward: (xp: number, participantIds: string[]) => void;
}) {
  const [xp, setXp] = useState(0);
  const [left, setLeft] = useState<ReadonlySet<string>>(() => new Set());
  const chosen = heroes.filter(({ participantId }) => !left.has(participantId));
  const toggle = (id: string) => {
    const next = new Set(left);
    if (!next.delete(id)) next.add(id);
    setLeft(next);
  };
  const canSend = xp > 0 && chosen.length > 0 && !sending;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (canSend)
      onAward(
        xp,
        chosen.map(({ participantId }) => participantId),
      );
  };

  return (
    <form className={s.form} onSubmit={submit}>
      <div className={s.amount}>
        <NumberInput
          className={s.number}
          label="Surowe PD z sesji"
          value={xp}
          min={0}
          max={MAX_XP_AWARD}
          onChange={(value) => setXp(Math.max(0, Math.floor(value || 0)))}
          autoFocus
        />
        <div className={s.presets}>
          {PRESETS.map((preset) => (
            <PlainButton
              key={preset}
              className={s.preset}
              onClick={() => setXp(Math.min(MAX_XP_AWARD, xp + preset))}
            >
              +{preset}
            </PlainButton>
          ))}
        </div>
      </div>
      <Text size="sm" color="muted">
        Każda postać dostaje je po swoim mnożniku z INT. Gracze zobaczą to od
        razu i przyjmą na swojej karcie.
      </Text>
      <ul className={s.heroes} aria-label="Komu">
        {heroes.map((hero) => (
          <HeroRow
            key={hero.participantId}
            hero={hero}
            xp={xp}
            chosen={!left.has(hero.participantId)}
            onToggle={() => toggle(hero.participantId)}
          />
        ))}
      </ul>
      {error ? (
        <Text size="sm" color="danger">
          {error}
        </Text>
      ) : null}
      <Group justify="flex-end" gap="sm">
        <Button variant="default" onClick={onCancel}>
          Anuluj
        </Button>
        <Button
          type="submit"
          leftSection={<Sparkles size={16} />}
          loading={sending}
          disabled={!canSend}
        >
          {xp > 0 ? `Przyznaj ${xp} PD` : "Przyznaj PD"}
        </Button>
      </Group>
    </form>
  );
}

export function GmPuForm({
  heroes,
  sending,
  error,
  onCancel,
  onSave,
}: {
  heroes: XpHero[];
  sending: boolean;
  error: string | null;
  onCancel: () => void;
  /** The new totals, only of the characters whose number changed. */
  onSave: (totals: [participantId: string, pu: number][]) => void;
}) {
  const [draft, setDraft] = useState<ReadonlyMap<string, number>>(
    () => new Map(),
  );
  const changed = heroes.flatMap(
    ({ participantId, character }): [string, number][] => {
      const pu = draft.get(participantId);
      return character && pu !== undefined && pu !== gmPuOf(character.extraPu)
        ? [[participantId, pu]]
        : [];
    },
  );
  return (
    <form
      className={s.form}
      onSubmit={(event) => {
        event.preventDefault();
        if (changed.length && !sending) onSave(changed);
      }}
    >
      <Text size="sm" color="muted">
        Ile PU łącznie postać ma od ciebie. Zmniejsz liczbę, żeby je cofnąć.
      </Text>
      <ul className={s.heroes} aria-label="PU od MG">
        {heroes.map(({ participantId, name, character }) => (
          <li key={participantId} className={s.puHero}>
            <CharacterPortrait name={name} character={character} />
            <span className={cx(s.who, s.name)}>{name}</span>
            {character ? (
              <NumberStepper
                label={`PU od MG: ${name}`}
                value={draft.get(participantId) ?? gmPuOf(character.extraPu)}
                min={0}
                max={MAX_EXTRA_PU}
                onChange={(pu) =>
                  setDraft(new Map(draft).set(participantId, pu))
                }
              />
            ) : null}
          </li>
        ))}
      </ul>
      {error ? (
        <Text size="sm" color="danger">
          {error}
        </Text>
      ) : null}
      <Group justify="flex-end" gap="sm">
        <Button variant="default" onClick={onCancel}>
          Anuluj
        </Button>
        <Button type="submit" loading={sending} disabled={!changed.length}>
          Zapisz PU
        </Button>
      </Group>
    </form>
  );
}

export function AwardXpDialog({
  campaignId,
  heroes,
  opened,
  onClose,
}: {
  campaignId: string;
  heroes: XpHero[];
  opened: boolean;
  onClose: () => void;
}) {
  const { sending, error, submit } = useSubmit();
  const [kind, setKind] = useState<"xp" | "pu">("xp");
  const givePu = async (totals: [string, number][]) => {
    const isSaved = await submit(async () => {
      const saved = await Promise.all(
        totals.map(([id, gmPu]) =>
          editCampaignResources(campaignId, id, { gmPu }),
        ),
      );
      if (saved.includes(false)) throw new Error("PU not saved");
    }, "Nie udało się zapisać PU. Spróbuj ponownie.");
    if (isSaved) onClose();
  };
  const award = async (xp: number, participantIds: string[]) => {
    const isAwarded = await submit(
      () => awardCampaignXp(campaignId, { xp, participantIds }),
      "Nie udało się przyznać PD. Spróbuj ponownie.",
    );
    if (isAwarded) onClose();
  };
  return (
    <ResponsiveDialog
      size="sm"
      opened={opened}
      onClose={onClose}
      title="Przyznaj PD lub PU"
    >
      {opened ? (
        <div className={s.form}>
          <Segmented
            aria-label="Co przyznajesz"
            fullWidth
            value={kind}
            onChange={setKind}
            options={[
              { value: "xp", label: "Doświadczenie" },
              { value: "pu", label: "Punkty umiejętności" },
            ]}
          />
          {kind === "xp" ? (
            <AwardXpForm
              heroes={heroes}
              sending={sending}
              error={error}
              onCancel={onClose}
              onAward={(xp, ids) => void award(xp, ids)}
            />
          ) : (
            <GmPuForm
              heroes={heroes}
              sending={sending}
              error={error}
              onCancel={onClose}
              onSave={(totals) => void givePu(totals)}
            />
          )}
        </div>
      ) : null}
    </ResponsiveDialog>
  );
}
