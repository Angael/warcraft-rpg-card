/**
 * Why: one tool in the helpers panel: its name on the left, its live result on the right, its fields below. The
 * result has a fixed place in the header, so the panel never changes height while you type.
 * Use from: the helper tools in this folder.
 */
import { Text } from "@/ui";
import type { ReactNode } from "react";
import s from "./Helpers.module.css";

type HelperSectionProps = {
  title: string;
  result?: ReactNode;
  children: ReactNode;
};

export function HelperSection({ title, result, children }: HelperSectionProps) {
  return (
    <section className={s.section} aria-label={title}>
      <div className={s.sectionHead}>
        <Text as="span" size="sm" weight="semibold" color="secondary">
          {title}
        </Text>
        {result ? <output className={s.result}>{result}</output> : null}
      </div>
      {children}
    </section>
  );
}
