/**
 * Why: starting a campaign, as one small dialog: a picture (optional; it becomes the campaign's background) and a
 * name. Creating makes the user its GM and goes on to the campaign's first page, the invite link (CampaignStartPage).
 * Use in: the home roster's "Nowa kampania" card and the `/campaigns` page.
 * Keep out: the campaign itself; inviting (CampaignStartPage).
 */
import { campaignApi } from "@/campaign/campaignApi";
import { refreshCampaignList } from "@/campaign/campaignStore";
import { prepareCover } from "@/campaign/prepareCover";
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { Button, Group, IconButton, PlainButton, Text, TextInput } from "@/ui";
import { MAX_NAME } from "@wrpg/campaign";
import { Crown, ImagePlus, X } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import s from "./NewCampaignDialog.module.css";

/** The form inside, without the dialog and the request: for stories. */
export function NewCampaignForm({
  creating,
  error,
  onCancel,
  onCreate,
}: {
  creating: boolean;
  error: string | null;
  onCancel: () => void;
  onCreate: (name: string, cover: Blob | null) => void;
}) {
  const [name, setName] = useState("");
  const [cover, setCover] = useState<Blob | null>(null);
  const [coverError, setCoverError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!cover) return setPreview(null);
    const url = URL.createObjectURL(cover);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [cover]);

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setCoverError(null);
    const prepared = await prepareCover(file);
    if (prepared) setCover(prepared);
    else setCoverError("Nie udało się odczytać tego obrazu.");
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim() && !creating) onCreate(name.trim(), cover);
  };

  return (
    <form className={s.form} onSubmit={submit}>
      <div className={s.cover} data-filled={preview ? "" : undefined}>
        {preview ? <img className={s.coverImg} src={preview} alt="" /> : null}
        <PlainButton
          className={s.coverPick}
          onClick={() => fileInput.current?.click()}
          aria-label={preview ? "Zmień obraz kampanii" : "Dodaj obraz kampanii"}
        >
          {preview ? null : (
            <>
              <ImagePlus size={26} aria-hidden />
              <span className={s.coverLabel}>Dodaj obraz kampanii</span>
              <span className={s.coverHint}>
                Będzie tłem kampanii i zaproszenia (opcjonalnie)
              </span>
            </>
          )}
        </PlainButton>
        {preview ? (
          <IconButton
            className={s.coverRemove}
            variant="filled"
            tone="neutral"
            size="md"
            tooltip="Usuń obraz"
            onClick={() => setCover(null)}
          >
            <X size={14} />
          </IconButton>
        ) : null}
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          hidden
          onChange={(event) => {
            void pick(event.currentTarget.files?.[0]);
            event.currentTarget.value = "";
          }}
        />
      </div>
      {coverError ? (
        <Text size="sm" color="danger">
          {coverError}
        </Text>
      ) : null}
      <TextInput
        label="Nazwa kampanii"
        placeholder="np. Cienie Karazhanu"
        maxLength={MAX_NAME}
        value={name}
        autoFocus
        onChange={(event) => setName(event.currentTarget.value)}
      />
      <Text size="sm" color="muted">
        Zostaniesz jej mistrzem gry: zaprosisz graczy, poprowadzisz walkę i
        nadasz statusy.
      </Text>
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
          leftSection={<Crown size={16} />}
          loading={creating}
          disabled={!name.trim()}
        >
          Załóż kampanię
        </Button>
      </Group>
    </form>
  );
}

export function NewCampaignDialog({
  opened,
  onClose,
}: {
  opened: boolean;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (name: string, cover: Blob | null) => {
    setCreating(true);
    setError(null);
    let id: string;
    try {
      id = (await campaignApi.create(name)).id;
    } catch {
      setError("Nie udało się założyć kampanii. Spróbuj ponownie.");
      setCreating(false);
      return;
    }
    // The campaign exists either way; a picture that did not make it can be added later.
    if (cover) await campaignApi.setCover(id, cover).catch(() => {});
    void refreshCampaignList();
    setCreating(false);
    onClose();
    navigate(`/campaigns/${id}/start`);
  };

  return (
    <ResponsiveDialog
      size="sm"
      opened={opened}
      onClose={onClose}
      title="Nowa kampania"
    >
      {/* Keyed by opening: every time a clean form. */}
      {opened ? (
        <NewCampaignForm
          creating={creating}
          error={error}
          onCancel={onClose}
          onCreate={(name, cover) => void create(name, cover)}
        />
      ) : null}
    </ResponsiveDialog>
  );
}
