/**
 * Why: the home roster's account status. Signed out, it is a prominent Google sign-in call to action
 * (cloud saves); signed in, it shows who you are and that characters sync to the cloud.
 * Use in: CharacterRoster (home page). Presentational; the roster passes auth state in.
 */
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { Cloud, CloudCheck, LogOut } from "lucide-react";
import classes from "./AccountBanner.module.css";

type Props =
  | { status: "signedOut"; onSignIn: () => void }
  | {
      status: "signedIn";
      name: string | null;
      email: string;
      picture: string | null;
      onSignOut: () => void;
      /** The pending cloud save is sent before signing out. */
      signingOut?: boolean;
    };

export function AccountBanner(props: Props) {
  if (props.status === "signedOut") {
    return (
      <div className={`${classes.banner} ${classes.signedOut}`}>
        <span className={classes.mark} aria-hidden="true">
          <Cloud size={20} />
        </span>
        <div className={classes.body}>
          <strong className={classes.title}>Nie jesteś zalogowany</strong>
          <span className={classes.text}>
            Postacie zapisują się tylko w tej przeglądarce. Zaloguj się, by
            trzymać je w chmurze i otwierać na każdym urządzeniu.
          </span>
        </div>
        <button
          type="button"
          className={classes.google}
          onClick={props.onSignIn}
        >
          <GoogleIcon size={18} />
          <span>Zaloguj przez Google</span>
        </button>
      </div>
    );
  }
  const label = props.name ?? props.email;
  return (
    <div className={`${classes.banner} ${classes.signedIn}`}>
      <span className={classes.avatar}>
        {props.picture ? (
          <img src={props.picture} alt="" referrerPolicy="no-referrer" />
        ) : (
          <span className={classes.initial}>{label[0]?.toUpperCase()}</span>
        )}
        <span className={classes.badge}>
          <GoogleIcon size={11} />
        </span>
      </span>
      <div className={classes.body}>
        <strong className={classes.title}>Zalogowano jako {label}</strong>
        <span className={`${classes.text} ${classes.synced}`}>
          <CloudCheck size={14} />
          <span>Postacie zapisują się w chmurze</span>
        </span>
      </div>
      <button
        type="button"
        className={classes.signOut}
        aria-label="Wyloguj"
        aria-busy={props.signingOut || undefined}
        disabled={props.signingOut}
        onClick={props.onSignOut}
      >
        <LogOut size={14} />
        <span>{props.signingOut ? "Zapisywanie…" : "Wyloguj"}</span>
      </button>
    </div>
  );
}
