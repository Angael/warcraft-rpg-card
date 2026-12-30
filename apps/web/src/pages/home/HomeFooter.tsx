/**
 * Why: the home page footer: a link to the app's public source code.
 * Use in: HomePage, below the content.
 * Keep out: navigation (AppMenu) and anything a player needs during a game.
 */
import { Github } from "lucide-react";
import classes from "./HomeFooter.module.css";

const REPO_URL = "https://github.com/Angael/warcraft-rpg-card";

export function HomeFooter() {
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
