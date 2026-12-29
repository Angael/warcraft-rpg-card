/**
 * Why: the page footer: a link to the app's public source code.
 * Use in: App.tsx, once, below every route.
 * Keep out: navigation (AppMenu) and anything a player needs during a game.
 */
import { Github } from "lucide-react";
import classes from "./AppFooter.module.css";

const REPO_URL = "https://github.com/Angael/warcraft-rpg-card";

export function AppFooter() {
  return (
    <footer className={classes.footer}>
      <a
        className={classes.link}
        href={REPO_URL}
        target="_blank"
        rel="noreferrer noopener"
      >
        <Github size={16} aria-hidden />
        Kod aplikacji na GitHubie
      </a>
    </footer>
  );
}
