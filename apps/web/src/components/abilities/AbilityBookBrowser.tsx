import { AbilityRequirements } from "@/components/abilities/AbilityRequirements";
import { renderDamageTags } from "@/components/abilities/DamageTagText";
import { FormulaText } from "@/components/shared/FormulaText";
import { getAbilityIdentityKey } from "@/domain/abilities/editor";
import { Badge, Card, IconButton, Stack, Text } from "@/ui";
import { ScrollArea, Switch, Tabs, TextInput } from "@mantine/core";
import { X } from "lucide-react";
import { memo } from "react";

export interface AbilityBookCandidate {
  id?: string;
  sourceType: "race" | "class";
  sourceLabel: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number | null;
  krag: number | null;
  school: string | null;
  /** Purchase requirements, shown as a warning under the text. */
  requirements?: readonly string[];
}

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
    <Card
      surface="inset"
      padding="md"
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
        <Text weight="bold">{candidate.name}</Text>
        <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
          {candidate.description ? (
            <FormulaText
              text={candidate.description}
              renderText={renderDamageTags}
            />
          ) : (
            "Brak opisu."
          )}
        </Text>
        <AbilityRequirements requirements={candidate.requirements} />
        <Stack gap={6}>
          <Badge
            variant="light"
            tone={candidate.isPassive ? "info" : "success"}
          >
            {candidate.isPassive ? "Pasywna" : "Aktywna"}
          </Badge>
          <Badge variant="outline">{candidate.puCost ?? 0} PU</Badge>
          <Badge variant="light">{candidate.sourceLabel}</Badge>
          {isAlreadyAdded ? (
            <Badge variant="filled" tone="neutral">
              Już dodana
            </Badge>
          ) : null}
        </Stack>
      </Stack>
    </Card>
  );
});

const AbilityCircleBlock = memo(function AbilityCircleBlock({
  school,
  circleGroup,
  addedAbilityIdentitySet,
  hoveredBookKey,
  setHoveredBookKey,
  onSelectCandidate,
}: {
  school: string;
  circleGroup: AbilityCircleGroup;
  addedAbilityIdentitySet: Set<string>;
  hoveredBookKey: string | null;
  setHoveredBookKey: (key: string | null) => void;
  onSelectCandidate: (candidate: AbilityBookCandidate) => void;
}) {
  return (
    <Stack gap="xs">
      <Text size="sm" weight="semibold" color="muted">
        {circleGroup.circle}
      </Text>
      {circleGroup.candidates.map((candidate, index) => {
        const key = `${school}-${circleGroup.circle}-${candidate.sourceType}-${candidate.name}-${index}`;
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
  schoolTabNames: string[];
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
  schoolTabNames,
  bookTab,
  setBookTab,
  addedAbilityIdentitySet,
  hoveredBookKey,
  setHoveredBookKey,
  onSelectCandidate,
}: AbilityBookBrowserProps) {
  const raceBookCircles = groupCandidatesByCircle(filteredRaceBookCandidates);

  const classBookCirclesBySchool = Object.fromEntries(
    schoolTabNames.map((schoolName) => [
      schoolName,
      groupCandidatesByCircle(
        filteredClassBookCandidates.filter(
          (candidate) => candidate.school === schoolName,
        ),
      ),
    ]),
  ) as Record<string, AbilityCircleGroup[]>;

  return (
    <Card surface="inset" padding="sm">
      <Stack gap="sm">
        <Text weight="semibold">Księga zdolności</Text>
        <TextInput
          placeholder="Szukaj zdolności..."
          autoComplete="one-time-code"
          name="ability-book-search"
          value={bookQuery}
          onChange={(event) => setBookQuery(event.currentTarget.value)}
          rightSection={
            bookQuery ? (
              <IconButton
                tooltip="Wyczyść wyszukiwanie"
                size="sm"
                onClick={() => setBookQuery("")}
              >
                <X size={14} />
              </IconButton>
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
          <Text size="xs" color="muted">
            Brak wybranego pochodzenia w `/info`, więc lista zawiera zdolności
            wszystkich pochodzeń tej rasy.
          </Text>
        ) : null}
        <ScrollArea h={520} type="always" offsetScrollbars>
          {isBookSearchActive ? (
            <Stack style={{ paddingTop: "var(--sp-xs)" }} gap="sm">
              {flatBookSearchCandidates.length === 0 ? (
                <Text size="sm" color="muted">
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
                {schoolTabNames.map((schoolName) => (
                  <Tabs.Tab key={schoolName} value={schoolName}>
                    {schoolName}
                  </Tabs.Tab>
                ))}
              </Tabs.List>

              <Tabs.Panel value="race" pt="sm">
                <Stack gap="md">
                  {raceBookCircles.length === 0 ? (
                    <Text size="sm" color="muted">
                      Nie znaleziono zdolności rasowych dla wybranych filtrów.
                    </Text>
                  ) : (
                    raceBookCircles.map((circleGroup) => (
                      <AbilityCircleBlock
                        key={`race-${circleGroup.circle}`}
                        school="race"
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

              {schoolTabNames.map((schoolName) => (
                <Tabs.Panel key={schoolName} value={schoolName} pt="sm">
                  <Stack gap="md">
                    {(classBookCirclesBySchool[schoolName] ?? []).length ===
                    0 ? (
                      <Text size="sm" color="muted">
                        Brak zdolności w tej szkole dla wybranych filtrów.
                      </Text>
                    ) : (
                      (classBookCirclesBySchool[schoolName] ?? []).map(
                        (circleGroup) => (
                          <AbilityCircleBlock
                            key={`${schoolName}-${circleGroup.circle}`}
                            school={schoolName}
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
    </Card>
  );
});
