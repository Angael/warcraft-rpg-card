/**
 * Why: the campaign's picture with its name on it, as an invited player sees them, and for the GM the place to change both: the name
 * is written right on the picture ("Zapisz" comes when it differs, Escape brings the old one back), the picture has its own buttons.
 * Use in: CampaignSettingsPage. Keep out: the requests (the page passes them) and everything else about the campaign.
 */
import { campaignArt } from "@/campaign/campaignArt";
import { prepareCover } from "@/campaign/prepareCover";
import { Button, ConfirmTip, IconButton } from "@/ui";
import { MAX_NAME } from "@wrpg/campaign";
import { ImagePlus, PencilLine, Trash2 } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import s from "./CampaignBanner.module.css";

function BannerName({
  name,
  onRename,
}: { name: string; onRename: (name: string) => Promise<unknown> }) {
  /** Null while it is the saved name. */
  const [draft, setDraft] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const next = (draft ?? name).trim();
  const isChanged = next !== name;
  const save = async () => {
    if (!next || !isChanged || saving) return;
    setSaving(true);
    // A name that was not saved stays in the field, to try again.
    if (await onRename(next)) {
      setDraft(null);
      field.current?.blur();
    }
    setSaving(false);
  };
  return (
    <form
      className={s.nameForm}
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <label className={s.nameField}>
        {/* A text area only so that a long name wraps; it holds one line of text. */}
        <textarea
          ref={field}
          className={s.name}
          aria-label="Nazwa kampanii"
          rows={1}
          maxLength={MAX_NAME}
          enterKeyHint="done"
          spellCheck={false}
          value={draft ?? name}
          onChange={(event) =>
            setDraft(event.currentTarget.value.replace(/\n/g, " "))
          }
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              void save();
            } else if (event.key === "Escape") {
              setDraft(null);
              event.currentTarget.blur();
            }
          }}
        />
        {isChanged ? null : (
          <PencilLine size={20} className={s.pencil} aria-hidden />
        )}
      </label>
      {isChanged ? (
        <Button type="submit" size="md" loading={saving} disabled={!next}>
          Zapisz
        </Button>
      ) : null}
    </form>
  );
}

export function CampaignBanner({
  name,
  coverUrl,
  about,
  leading,
  onRename,
  onCover,
}: {
  name: string;
  coverUrl?: string;
  /** One line over the name. */
  about: ReactNode;
  /** In the corner: the way back. */
  leading?: ReactNode;
  /** GM only; true when it was saved. */
  onRename?: (name: string) => Promise<boolean>;
  /** GM only; null takes the picture away. */
  onCover?: (picture: Blob | null) => Promise<boolean>;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [sending, setSending] = useState(false);
  const [unreadable, setUnreadable] = useState(false);

  const pick = async (file: File | undefined) => {
    if (!file || !onCover) return;
    setSending(true);
    const picture = await prepareCover(file);
    setUnreadable(!picture);
    if (picture) await onCover(picture);
    setSending(false);
  };

  const art = coverUrl ?? campaignArt(name);
  return (
    <header className={s.banner}>
      {coverUrl ? null : <img className={s.glow} src={art} alt="" />}
      <img
        className={s.art}
        data-handbook={!coverUrl || undefined}
        src={art}
        alt=""
      />
      <div className={s.scrim} />
      {leading ? <div className={s.leading}>{leading}</div> : null}
      {onCover ? (
        <div className={s.cover}>
          <Button
            className={s.onArt}
            variant="default"
            leftSection={<ImagePlus size={16} />}
            loading={sending}
            onClick={() => fileInput.current?.click()}
          >
            {coverUrl ? "Zmień obraz" : "Dodaj własny obraz"}
          </Button>
          {coverUrl ? (
            <ConfirmTip
              placement="bottom-end"
              question="Usunąć obraz kampanii?"
              confirm="Usuń"
              onConfirm={() => void onCover(null)}
              trigger={
                <IconButton
                  className={s.onArt}
                  variant="default"
                  size={36}
                  tooltip={null}
                  aria-label="Usuń obraz"
                >
                  <Trash2 size={16} />
                </IconButton>
              }
            />
          ) : null}
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            aria-label="Plik z obrazem kampanii"
            hidden
            onChange={(event) => {
              void pick(event.currentTarget.files?.[0]);
              event.currentTarget.value = "";
            }}
          />
        </div>
      ) : null}
      <div className={s.text}>
        {unreadable ? (
          <p role="alert" className={s.error}>
            Nie udało się odczytać tego obrazu. Wybierz inny plik.
          </p>
        ) : null}
        <p className={s.about}>{about}</p>
        {onRename ? (
          <>
            <h1 className={s.srOnly}>Ustawienia kampanii</h1>
            <BannerName name={name} onRename={onRename} />
          </>
        ) : (
          <h1 className={s.name}>{name}</h1>
        )}
      </div>
    </header>
  );
}
