/**
 * Why: allocate ability costs across overlapping PU grants.
 * Use in: sheet spending and prospective purchase pricing.
 */
import type { HandbookSchoolId } from "@/domain/abilities/handbookAbilities";

export interface AbilityPuItem {
  key: string;
  abilityId?: string;
  schoolId?: HandbookSchoolId;
  circle?: number;
  active: boolean;
  cost: number;
}

export interface AbilityPuPool {
  amount: number;
  schoolIds?: readonly string[];
  maxCircle?: number;
  activeOnly?: boolean;
  exceptAbilityIds?: readonly string[];
}

export const abilityPuPoolMatches = (
  pool: AbilityPuPool,
  item: AbilityPuItem,
): boolean =>
  !(item.abilityId && pool.exceptAbilityIds?.includes(item.abilityId)) &&
  (!pool.schoolIds ||
    (item.schoolId !== undefined && pool.schoolIds.includes(item.schoolId))) &&
  (pool.maxCircle === undefined ||
    (item.circle !== undefined && item.circle <= pool.maxCircle)) &&
  (!pool.activeOnly || item.active);

type Edge = { to: number; remaining: number; reverse: number };

const restrictions = (pool: AbilityPuPool) =>
  Number(pool.schoolIds !== undefined) +
  Number(pool.maxCircle !== undefined) +
  Number(Boolean(pool.activeOnly)) +
  Number(Boolean(pool.exceptAbilityIds));

export const assignAbilityPuPools = (
  items: readonly AbilityPuItem[],
  pools: readonly AbilityPuPool[],
): { spentByPool: number[]; coveredByItem: Map<string, number> } => {
  const source = 0;
  const firstItem = 1 + pools.length;
  const sink = firstItem + items.length;
  const edges: Edge[][] = Array.from({ length: sink + 1 }, () => []);
  const connect = (from: number, to: number, capacity: number): Edge => {
    const forward: Edge = {
      to,
      remaining: capacity,
      reverse: edges[to].length,
    };
    const reverse: Edge = {
      to: from,
      remaining: 0,
      reverse: edges[from].length,
    };
    edges[from].push(forward);
    edges[to].push(reverse);
    return forward;
  };

  // Fewest books first: a gift for one book is spent before a pool that opens many.
  const orderedPools = pools
    .map((pool, index) => ({ pool, index }))
    .sort(
      ({ pool: first }, { pool: second }) =>
        (first.schoolIds?.length ?? Number.MAX_SAFE_INTEGER) -
          (second.schoolIds?.length ?? Number.MAX_SAFE_INTEGER) ||
        restrictions(second) - restrictions(first) ||
        (first.maxCircle ?? Number.MAX_SAFE_INTEGER) -
          (second.maxCircle ?? Number.MAX_SAFE_INTEGER),
    );
  const poolEdges: Edge[] = [];
  for (const { pool, index } of orderedPools) {
    const poolNode = 1 + index;
    poolEdges[index] = connect(source, poolNode, Math.max(0, pool.amount));
    items.forEach((item, itemIndex) => {
      if (item.cost > 0 && abilityPuPoolMatches(pool, item))
        connect(poolNode, firstItem + itemIndex, item.cost);
    });
  }
  const itemEdges = items.map((item, index) =>
    connect(firstItem + index, sink, Math.max(0, item.cost)),
  );

  // Explore pools in preference order. Reverse edges let later pools take
  // over existing payments so a restricted pool can cover a different item.
  const visited = new Uint8Array(edges.length);
  const augment = (node: number, capacity: number): number => {
    if (node === sink) return capacity;
    visited[node] = 1;
    for (const edge of edges[node]) {
      if (edge.remaining <= 0 || visited[edge.to]) continue;
      const amount = augment(edge.to, Math.min(capacity, edge.remaining));
      if (amount > 0) {
        edge.remaining -= amount;
        edges[edge.to][edge.reverse].remaining += amount;
        return amount;
      }
    }
    return 0;
  };
  while (augment(source, Number.POSITIVE_INFINITY) > 0) visited.fill(0);

  return {
    spentByPool: poolEdges.map(
      (edge) => edges[edge.to][edge.reverse].remaining,
    ),
    coveredByItem: new Map(
      items.map((item, index) => [
        item.key,
        edges[sink][itemEdges[index].reverse].remaining,
      ]),
    ),
  };
};
