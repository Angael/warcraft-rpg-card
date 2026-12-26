/**
 * Why: choosing a mount is comparing mounts, so all of them stand in one table with the same numbers in the same columns.
 * A header sorts by its column (once more: the other way, a third time: back to the book's order with its groups).
 * Use in: the wiki's mount supplement (names link to entries) and the sheet's mount picker (names pick one).
 */
import {
  CATALOG_MOUNTS,
  type CatalogMount,
  HEAVIEST_ARMORS,
  sizeRank,
} from "@/domain/companions/creatureCatalog";
import type { CompanionStatKey } from "@/types/companions";
import { PlainButton, Table } from "@/ui";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Fragment, type ReactNode, useState } from "react";
import s from "./MountTable.module.css";

/** "odp. typowi wierzch. +5" (a bone mount builds on the mount it was) as "baza +5". */
const shorten = (value: string) =>
  value
    .replace(/szansa odpowiadająca typowi wierzchowca/i, "baza")
    .replace(/odp\. typowi wierzch\./, "baza")
    .replace(/\s*\[fizyczne\]/, "")
    .replace(/(\d)\s*j\.$/, "$1");

const stat = (mount: CatalogMount, key: CompanionStatKey) => {
  const value = mount.block.stats[key];
  return value ? shorten(value) : "–";
};
const leadingNumber = (value: string | undefined) => {
  const match = /^-?\d+/.exec(value ?? "");
  return match ? Number(match[0]) : null;
};
const numberOf = (key: CompanionStatKey) => (mount: CatalogMount) =>
  leadingNumber(mount.block.stats[key]);

/** Silver, for sorting: the book prices in both coins. */
const priceInSilver = ({ mount }: CatalogMount) => {
  const [, amount, coin] =
    /^([\d,]+)\s*(\p{L}+)/u.exec(mount.price ?? "") ?? [];
  if (!amount) return null;
  return Number(amount.replace(",", ".")) * (coin === "srebra" ? 1 : 100);
};
const averageDamage = (mount: CatalogMount) => {
  const [, count, die, bonus] =
    /^(\d+)d(\d+)(?:\+(\d+))?/.exec(mount.block.stats.attack ?? "") ?? [];
  return count
    ? (Number(count) * (Number(die) + 1)) / 2 + Number(bonus ?? 0)
    : null;
};

type Column = {
  key: string;
  label: string;
  /** Spoken and shown on hover when the label is shortened. */
  title?: string;
  render: (mount: CatalogMount) => ReactNode;
  sort: (mount: CatalogMount) => number | null;
};

const statColumn = (
  key: CompanionStatKey,
  label: string,
  title?: string,
): Column => ({
  key,
  label,
  ...(title ? { title } : {}),
  render: (mount) => stat(mount, key),
  sort: numberOf(key),
});

const COLUMNS: readonly Column[] = [
  {
    key: "size",
    label: "Rozmiar",
    render: ({ block }) => block.size || "–",
    sort: ({ block }) => sizeRank(block.size) ?? null,
  },
  {
    key: "price",
    label: "Cena",
    render: ({ mount }) => mount.price ?? "–",
    sort: priceInSilver,
  },
  statColumn("health", "Życie"),
  {
    key: "move",
    label: "Ruch",
    title: "Ruch / szarża / bieg",
    render: ({ block: { stats } }) =>
      stats.run
        ? [stats.move, stats.charge ?? "–", stats.run].join(" / ")
        : shorten(stats.move ?? "–"),
    sort: numberOf("run"),
  },
  {
    key: "attack",
    label: "Atak",
    render: (mount) => stat(mount, "attack"),
    sort: averageDamage,
  },
  statColumn("dodge", "Unik"),
  statColumn("parry", "Parada"),
  statColumn("endurance", "Wytrz.", "Wytrzymałość"),
  statColumn("courage", "Odwaga"),
  statColumn("capacity", "Udźwig", "Udźwig w jednostkach"),
  {
    key: "heaviestArmor",
    label: "Pancerz",
    title: "Najcięższy pancerz",
    render: (mount) => stat(mount, "heaviestArmor"),
    sort: ({ block }) => {
      const rank = HEAVIEST_ARMORS.findIndex(
        (armor) => armor === block.stats.heaviestArmor,
      );
      return rank < 0 ? null : rank;
    },
  },
];

type Sorting = { key: string; descending: boolean } | null;

const sortMounts = (sorting: Sorting): readonly CatalogMount[] => {
  const column = COLUMNS.find(({ key }) => key === sorting?.key);
  if (!sorting || !column) return CATALOG_MOUNTS;
  return [...CATALOG_MOUNTS].sort((a, b) => {
    const [left, right] = [column.sort(a), column.sort(b)];
    // Mounts without the value stay last either way.
    if (left === null || right === null)
      return Number(left === null) - Number(right === null);
    return sorting.descending ? right - left : left - right;
  });
};

export function MountTable({
  renderName,
}: {
  /** Wraps the portrait and name: a link in the wiki, a button in the picker. */
  renderName: (mount: CatalogMount, content: ReactNode) => ReactNode;
}) {
  const [sorting, setSorting] = useState<Sorting>(null);
  const mounts = sortMounts(sorting);
  const toggle = (key: string) =>
    setSorting((current) => {
      if (current?.key !== key) return { key, descending: true };
      return current.descending ? { key, descending: false } : null;
    });

  return (
    <Table density="compact" striped={false} className={s.table}>
      <thead>
        <tr>
          <th className={s.name}>Wierzchowiec</th>
          {COLUMNS.map(({ key, label, title }) => {
            const active = sorting?.key === key ? sorting : null;
            const Arrow = active?.descending ? ArrowDown : ArrowUp;
            return (
              <th
                key={key}
                aria-sort={
                  active
                    ? active.descending
                      ? "descending"
                      : "ascending"
                    : "none"
                }
              >
                <PlainButton
                  className={s.sort}
                  data-active={active ? "" : undefined}
                  aria-label={`Sortuj: ${title ?? label}`}
                  onClick={() => toggle(key)}
                >
                  {label}
                  <Arrow size={12} aria-hidden />
                </PlainButton>
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {mounts.map((mount, index) => {
          const { group, role } = mount.mount;
          const startsGroup =
            !sorting && mounts[index - 1]?.mount.group !== group;
          return (
            <Fragment key={mount.id}>
              {startsGroup ? (
                <tr className={s.group}>
                  <th colSpan={COLUMNS.length + 1} scope="rowgroup">
                    <span>{group}</span>
                  </th>
                </tr>
              ) : null}
              <tr>
                <th scope="row" className={s.name}>
                  {renderName(
                    mount,
                    <>
                      <img src={mount.image} alt="" loading="lazy" />
                      <span className={s.label}>
                        <b>{mount.name}</b>
                        <small>{role}</small>
                      </span>
                    </>,
                  )}
                </th>
                {COLUMNS.map(({ key, render }) => (
                  <td key={key}>{render(mount)}</td>
                ))}
              </tr>
            </Fragment>
          );
        })}
      </tbody>
    </Table>
  );
}
