/**
 * Copies a campaign's invite link. Use in: the campaign settings and the GM's empty campaign page.
 * Give it `key={code}`, so a new link starts as not copied.
 */
import { Button } from "@/ui";
import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";

export const inviteLink = (code: string) => `${location.origin}/join/${code}`;

export function CopyInviteButton({ code }: { code: string }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  // On a phone the link goes to the group chat, so its own share sheet is one step instead of three.
  if (
    typeof navigator.share === "function" &&
    matchMedia("(pointer: coarse)").matches
  )
    return (
      <Button
        variant="light"
        leftSection={<Share2 size={16} />}
        onClick={() =>
          // Closing the share sheet rejects too.
          navigator
            .share({ url: inviteLink(code) })
            .catch(() => {})
        }
      >
        Wyślij zaproszenie
      </Button>
    );
  return (
    <Button
      variant="light"
      leftSection={
        result === "copied" ? <Check size={16} /> : <Copy size={16} />
      }
      onClick={() =>
        navigator.clipboard.writeText(inviteLink(code)).then(
          () => setResult("copied"),
          () => setResult("failed"),
        )
      }
    >
      {result === "copied"
        ? "Skopiowano"
        : result === "failed"
          ? "Nie udało się skopiować"
          : "Kopiuj link"}
    </Button>
  );
}
