/**
 * Copies a campaign's invite link. Use in: the campaign settings and the GM's empty campaign page.
 * Give it `key={code}`, so a new link starts as not copied.
 */
import { Button } from "@/ui";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export const inviteLink = (code: string) => `${location.origin}/join/${code}`;

export function CopyInviteButton({ code }: { code: string }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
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
