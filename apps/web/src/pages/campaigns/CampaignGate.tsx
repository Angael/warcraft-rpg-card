/**
 * Why: campaigns live on the server, so every campaign page first waits for sign-in to resolve and asks a
 * signed-out visitor to sign in. They come back to the same address, invite links included.
 * Use in: the campaign pages, around their content.
 */
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { type AuthUser, useAuthStore } from "@/store/useAuthStore";
import { Button, EmberwakeLoader, EmptyState } from "@/ui";
import { Users } from "lucide-react";
import type { ReactNode } from "react";
import s from "./campaigns.module.css";

export function CampaignGate({
  children,
}: { children: (user: AuthUser) => ReactNode }) {
  const { user, isAuthLoading, cloudEnabled, signInWithGoogle } =
    useAuthStore();
  if (isAuthLoading) return <EmberwakeLoader label="Wczytywanie…" />;
  if (user) return children(user);
  return (
    <main className={s.page}>
      <EmptyState
        framed
        icon={<Users size={30} />}
        title="Kampanie wymagają konta"
        action={
          cloudEnabled ? (
            <Button
              variant="default"
              leftSection={<GoogleIcon size={16} />}
              onClick={() => void signInWithGoogle()}
            >
              Zaloguj przez Google
            </Button>
          ) : null
        }
      >
        {cloudEnabled
          ? "Mistrz gry i gracze logują się tak samo. Mistrzem gry kampanii jest ten, kto ją założy."
          : "Serwer jest teraz nieosiągalny. Spróbuj ponownie za chwilę."}
      </EmptyState>
    </main>
  );
}
