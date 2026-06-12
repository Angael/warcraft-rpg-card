import { ShortcutAwareText } from "@/components/ui/ShortcutAwareText";
import type {
  AbilityBookCandidate,
  AbilityBookSchoolTab,
} from "@/domain/abilities/book";
import { getAbilityIdentityKey } from "@/domain/abilities/editor";
import {
  Badge,
  CloseButton,
  Paper,
  ScrollArea,
  Stack,
  Switch,
  Tabs,
  Text,
  TextInput,
} from "@mantine/core";
import { memo } from "react";

export type { AbilityBookCandidate } from "@/domain/abilities/book";

interface AbilityCircleGroup {
  circle: string;
  candidates: AbilityBookCandidate[];
}

const AbilityBookItem = memo(function AbilityBookItem({
  candidate,
  isAlreadyAdded,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: {
  candidate: AbilityBookCandidate;
  isAlreadyAdded: boolean;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}) {
  return (
    <Paper
      withBorder
      p="md"
      style={{
        opacity: isAlreadyAdded ? 0.45 : 1,
        cursor: isAlreadyAdded ? "not-allowed" : "pointer",
        borderColor:
          isHovered && !isAlreadyAdded
            ? "var(--mantine-color-blue-5)"
            : undefined,
        boxShadow:
          isHovered && !isAlreadyAdded
            ? "0 0 0 1px var(--mantine-color-blue-5)"
            : undefined,
        transition:
          "border-color 140ms ease, box-shadow 140ms ease, opacity 140ms ease",
      }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={() => {
        if (isAlreadyAdded) return;
        onSelect();
      }}
    >
      <Stack gap={6}>
        <Text fw={700}>{candidate.name}</Text>
        <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
          {candidate.description ? (
            <ShortcutAwareText text={candidate.description} />
          ) : (
            "Brak opisu."
          )}
        </Text>
        <Stack gap={6}>
          <Badge variant="light" color={candidate.isPassive ? "blue" : "teal"}>
            {candidate.isPassive ? "Pasywna" : "Aktywna"}
          </Badge>
          <Badge variant="outline">{candidate.puCost ?? 0} PU</Badge>
          <Badge variant="light">{candidate.sourceLabel}</Badge>
          {isAlreadyAdded ? (
            <Badge variant="filled" color="gray">
              Już dodana
            </Badge>
          ) : null}
        </Stack>
      </Stack>
    </Paper>
  );
});

const AbilityCircleBlock = memo(function AbilityCircleBlock({
  schoolKey,
  circleGroup,
  addedAbilityIdentitySet,
  hoveredBookKey,
  setHoveredBookKey,
  onSelectCandidate,
}: {
  schoolKey: string;
  circleGroup: AbilityCircleGroup;
  addedAbilityIdentitySet: Set<string>;
  hoveredBookKey: string | null;
  setHoveredBookKey: (key: string | null) => void;
  onSelectCandidate: (candidate: AbilityBookCandidate) => void;
}) {
  return (
    <Stack gap="xs">
      <Text size="sm" fw={600} c="dimmed">
        {circleGroup.circle}
      </Text>
      {circleGroup.candidates.map((candidate, index) => {
        const key = `${schoolKey}-${circleGroup.circle}-${getAbilityIdentityKey(candidate.id ?? undefined, candidate.name)}-${index}`;
        const isAlreadyAdded = addedAbilityIdentitySet.has(
          getAbilityIdentityKey(candidate.id ?? undefined, candidate.name),
        );
        return (
          <AbilityBookItem
            key={key}
            candidate={candidate}
            isAlreadyAdded={isAlreadyAdded}
            isHovered={hoveredBookKey === key}
            onHoverStart={() => setHoveredBookKey(key)}
            onHoverEnd={() => setHoveredBookKey(null)}
            onSelect={() => onSelectCandidate(candidate)}
          />
        );
      })}
    </Stack>
  );
});

const groupCandidatesByCircle = (
  candidates: AbilityBookCandidate[],
): AbilityCircleGroup[] => {
  const circleMap = new Map<string, AbilityBookCandidate[]>();
  for (const candidate of candidates) {
    const circleKey = candidate.krag ? `Krąg ${candidate.krag}` : "Bez kręgu";
    if (!circleMap.has(circleKey)) {
      circleMap.set(circleKey, []);
    }
    circleMap.get(circleKey)?.push(candidate);
  }

  return Array.from(circleMap.entries())
    .map(([circle, entries]) => ({
      circle,
      candidates: entries,
    }))
    .sort((a, b) => {
      if (a.circle === "Bez kręgu") return 1;
      if (b.circle === "Bez kręgu") return -1;
      return a.circle.localeCompare(b.circle, "pl");
    });
};

interface AbilityBookBrowserProps {
  raceBookLabelVisible: boolean;
  selectedOriginMissing: boolean;
  bookQuery: string;
  setBookQuery: (value: string) => void;
  hideAddedBookAbilities: boolean;
  setHideAddedBookAbilities: (value: boolean) => void;
  isBookSearchActive: boolean;
  flatBookSearchCandidates: AbilityBookCandidate[];
  filteredRaceBookCandidates: AbilityBookCandidate[];
  filteredClassBookCandidates: AbilityBookCandidate[];
  schoolTabs: AbilityBookSchoolTab[];
  bookTab: string;
  setBookTab: (value: string) => void;
  addedAbilityIdentitySet: Set<string>;
  hoveredBookKey: string | null;
  setHoveredBookKey: (key: string | null) => void;
  onSelectCandidate: (candidate: AbilityBookCandidate) => void;
}

export const AbilityBookBrowser = memo(function AbilityBookBrowser({
  raceBookLabelVisible,
  selectedOriginMissing,
  bookQuery,
  setBookQuery,
  hideAddedBookAbilities,
  setHideAddedBookAbilities,
  isBookSearchActive,
  flatBookSearchCandidates,
  filteredRaceBookCandidates,
  filteredClassBookCandidates,
  schoolTabs,
  bookTab,
  setBookTab,
  addedAbilityIdentitySet,
  hoveredBookKey,
  setHoveredBookKey,
  onSelectCandidate,
}: AbilityBookBrowserProps) {
  const raceBookCircles = groupCandidatesByCircle(filteredRaceBookCandidates);

  const classBookCirclesBySchool = Object.fromEntries(
    schoolTabs.map((tab) => [
      tab.schoolId,
      groupCandidatesByCircle(
        filteredClassBookCandidates.filter(
          (candidate) => candidate.schoolId === tab.schoolId,
        ),
      ),
    ]),
  ) as Record<string, AbilityCircleGroup[]>;

  return (
    <Paper withBorder p="sm">
      <Stack gap="sm">
        <Text fw={600}>Księga zdolności</Text>
        <TextInput
          placeholder="Szukaj zdolności..."
          autoComplete="one-time-code"
          name="ability-book-search"
          value={bookQuery}
          onChange={(event) => setBookQuery(event.currentTarget.value)}
          rightSection={
            bookQuery ? (
              <CloseButton
                aria-label="Wyczyść wyszukiwanie"
                onClick={() => setBookQuery("")}
              />
            ) : null
          }
        />
        <Switch
          label="Ukryj dodane"
          checked={hideAddedBookAbilities}
          onChange={(event) =>
            setHideAddedBookAbilities(event.currentTarget.checked)
          }
        />
        {raceBookLabelVisible && selectedOriginMissing ? (
          <Text size="xs" c="dimmed">
            Brak wybranego pochodzenia w `/info`, więc lista zawiera zdolności
            wszystkich pochodzeń tej rasy.
          </Text>
        ) : null}
        <ScrollArea h={520} type="always" offsetScrollbars>
          {isBookSearchActive ? (
            <Stack gap="sm" pt="xs">
              {flatBookSearchCandidates.length === 0 ? (
                <Text size="sm" c="dimmed">
                  Brak zdolności pasujących do wyszukania.
                </Text>
              ) : (
                flatBookSearchCandidates.map((candidate, index) => {
                  const key = `search-${candidate.sourceType}-${candidate.id ?? candidate.name}-${index}`;
                  const isAlreadyAdded = addedAbilityIdentitySet.has(
                    getAbilityIdentityKey(
                      candidate.id ?? undefined,
                      candidate.name,
                    ),
                  );
                  return (
                    <AbilityBookItem
                      key={key}
                      candidate={candidate}
                      isAlreadyAdded={isAlreadyAdded}
                      isHovered={hoveredBookKey === key}
                      onHoverStart={() => setHoveredBookKey(key)}
                      onHoverEnd={() => setHoveredBookKey(null)}
                      onSelect={() => onSelectCandidate(candidate)}
                    />
                  );
                })
              )}
            </Stack>
          ) : (
            <Tabs
              value={bookTab}
              onChange={(value) => setBookTab(value || "race")}
            >
              <Tabs.List>
                <Tabs.Tab value="race">Rasowe</Tabs.Tab>
                {schoolTabs.map((tab) => (
                  <Tabs.Tab key={tab.schoolId} value={tab.schoolId}>
                    {tab.label}
                  </Tabs.Tab>
                ))}
              </Tabs.List>

              <Tabs.Panel value="race" pt="sm">
                <Stack gap="md">
                  {raceBookCircles.length === 0 ? (
                    <Text size="sm" c="dimmed">
                      Nie znaleziono zdolności rasowych dla wybranych filtrów.
                    </Text>
                  ) : (
                    raceBookCircles.map((circleGroup) => (
                      <AbilityCircleBlock
                        key={`race-${circleGroup.circle}`}
                        schoolKey="race"
                        circleGroup={circleGroup}
                        addedAbilityIdentitySet={addedAbilityIdentitySet}
                        hoveredBookKey={hoveredBookKey}
                        setHoveredBookKey={setHoveredBookKey}
                        onSelectCandidate={onSelectCandidate}
                      />
                    ))
                  )}
                </Stack>
              </Tabs.Panel>

              {schoolTabs.map((tab) => (
                <Tabs.Panel key={tab.schoolId} value={tab.schoolId} pt="sm">
                  <Stack gap="md">
                    {(classBookCirclesBySchool[tab.schoolId] ?? []).length ===
                    0 ? (
                      <Text size="sm" c="dimmed">
                        Brak zdolności w tej szkole dla wybranych filtrów.
                      </Text>
                    ) : (
                      (classBookCirclesBySchool[tab.schoolId] ?? []).map(
                        (circleGroup) => (
                          <AbilityCircleBlock
                            key={`${tab.schoolId}-${circleGroup.circle}`}
                            schoolKey={tab.schoolId}
                            circleGroup={circleGroup}
                            addedAbilityIdentitySet={addedAbilityIdentitySet}
                            hoveredBookKey={hoveredBookKey}
                            setHoveredBookKey={setHoveredBookKey}
                            onSelectCandidate={onSelectCandidate}
                          />
                        ),
                      )
                    )}
                  </Stack>
                </Tabs.Panel>
              ))}
            </Tabs>
          )}
        </ScrollArea>
      </Stack>
    </Paper>
  );
});
