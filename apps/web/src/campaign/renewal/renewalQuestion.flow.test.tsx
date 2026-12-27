// @vitest-environment happy-dom
/** The question about what only the player knows and the "already added" hint, as the player uses them. */
import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  type CampaignState,
  type Participant,
  renewalRule,
} from "@wrpg/campaign";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  MOCK_CHARACTER_PARTICIPANT as ME,
  MOCK_CHARACTER_ID,
  MOCK_NPC,
  mockCampaign,
  mockRenewal,
} from "../mockCampaign";
import {
  ALREADY_ADDED_MS,
  AlreadyAdded,
  RAISE_SETTLE_MS,
  useAlreadyAdded,
} from "./AlreadyAdded";
import { RenewalQuestionView } from "./RenewalQuestion";
import { questionText } from "./ownRenewal";
import { questionNow } from "./useOwnRenewal";

const APPETITE = "ability:pandareni:wielki_apetyt";
const FORM = "ability:cien:forma_cienia";
const { state } = mockCampaign(MOCK_CHARACTER_ID);
afterEach(cleanup);

describe("the question", () => {
  const sheet = mockRenewal(APPETITE);
  const ask = (next: Partial<CampaignState>, me: Participant = ME) =>
    questionNow({ sheet, participant: me, state: { ...state, ...next } })?.id;

  it("comes only around a fight the character is in, until it is answered", () => {
    expect(ask({})).toBe(APPETITE);
    expect(ask({ combat: null, rolling: true })).toBe(APPETITE);
    expect(ask({ combat: null })).toBeUndefined();
    expect(ask({}, { ...ME, inCombat: false })).toBeUndefined();
    expect(
      ask({}, { ...ME, renewal: { answers: { [APPETITE]: false } } }),
    ).toBeUndefined();
  });

  it("comes in the turn only when the turn has something to give", () => {
    const priest = mockRenewal(FORM);
    const askPriest = (me: Participant) =>
      questionNow({ sheet: priest, participant: me, state })?.id;
    expect(askPriest(ME)).toBeUndefined();
    expect(askPriest({ ...ME, renewal: { owed: { [FORM]: 1 } } })).toBe(FORM);
  });

  it("says who asks and what each answer gives", async () => {
    const rule = renewalRule(FORM);
    if (!rule) throw new Error("Missing rule");
    const text = questionText(rule, mockRenewal(FORM), {
      renewal: { owed: { [FORM]: 1 } },
    });
    const onAnswer = vi.fn();
    render(
      <RenewalQuestionView text={text} onAnswer={onAnswer} onLater={vi.fn()} />,
    );
    const dialog = screen.getByRole("dialog", {
      name: "Czy jesteś w Formie Cienia?",
    });
    expect(within(dialog).getByText("Forma Cienia")).toBeTruthy();
    within(dialog).getByRole("button", { name: "Tak Bez zmian" });
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Nie Energia\u00a0+1" }),
    );
    expect(onAnswer).toHaveBeenCalledWith(false);
  });

  it("of the day says how long the answer works", () => {
    const rule = renewalRule(APPETITE);
    if (!rule) throw new Error("Missing rule");
    expect(questionText(rule, sheet, {})).toMatchObject({
      source: "Wielki apetyt",
      yes: "Energia +1 przez 4 tury",
      no: "Bez zmian",
    });
  });
});

describe("a point added by hand in the player's own turn", () => {
  const HINT = "Tura dodała już +1";
  function Bar({ me, now }: { me: Participant; now: CampaignState }) {
    const { added, onManual } = useAlreadyAdded(now, me);
    return (
      <>
        <button type="button" onClick={() => onManual("energy", 1)}>
          +1
        </button>
        <AlreadyAdded amount={added("energy")} />
      </>
    );
  }
  const renewed = { ...ME, renewal: { round: 3, gained: { energy: 1 } } };
  const raise = () => act(() => screen.getByRole("button").click());
  const settle = () => act(() => vi.advanceTimersByTime(RAISE_SETTLE_MS));
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("hears that the app has already added it, for a while", () => {
    render(<Bar me={renewed} now={state} />);
    expect(screen.queryByText(HINT)).toBeNull();
    raise();
    settle();
    expect(screen.getByText(HINT)).toBeTruthy();
    act(() => vi.advanceTimersByTime(ALREADY_ADDED_MS));
    expect(screen.queryByText(HINT)).toBeNull();
  });

  it("hears nothing when the app added nothing, or in somebody else's turn", () => {
    const { rerender } = render(<Bar me={ME} now={state} />);
    raise();
    settle();
    expect(screen.queryByText(HINT)).toBeNull();
    rerender(<Bar me={renewed} now={mockCampaign(MOCK_NPC.id).state} />);
    raise();
    settle();
    expect(screen.queryByText(HINT)).toBeNull();
  });

  it("loses the hint as soon as the turn passes on", () => {
    const { rerender } = render(<Bar me={renewed} now={state} />);
    raise();
    settle();
    expect(screen.getByText(HINT)).toBeTruthy();
    rerender(<Bar me={renewed} now={mockCampaign(MOCK_NPC.id).state} />);
    expect(screen.queryByText(HINT)).toBeNull();
  });

  it("speaks only of a raise by exactly what the turn gave", () => {
    const twice = { ...ME, renewal: { round: 3, gained: { energy: 2 } } };
    render(<Bar me={twice} now={state} />);
    raise();
    settle();
    expect(screen.queryByText(/Tura dodała/)).toBeNull();
    raise();
    settle();
    expect(screen.getByText("Tura dodała już +2")).toBeTruthy();
    // On the way to more, e.g. a healing: it was not the turn's point.
    raise();
    settle();
    expect(screen.queryByText(/Tura dodała/)).toBeNull();
  });
});

it("reopens the daily question and sends the corrected answer from the resource bar", async () => {
  const user = userEvent.setup();
  const onSend = vi.fn(async () => true);
  const { TurnReminders } = await import("./TurnReminders");
  const participant = { ...ME, renewal: { answers: { [APPETITE]: true } } };
  const timer = {
    kind: "hold" as const,
    abilityId: "ability:powietrze:furia_burzy",
    turns: 3,
  };
  render(
    <TurnReminders
      own={{ participant, sheet: mockRenewal(APPETITE), state, onSend }}
      options={[timer]}
    />,
  );
  await user.click(screen.getByRole("button", { name: "Odnowa" }));
  await user.click(await screen.findByText("Wstrzymaj odnowę Energii"));
  expect(onSend).toHaveBeenCalledWith({
    type: "setTurnTimer",
    participantId: ME.id,
    timer,
  });
  await user.click(screen.getByText("Zmień odpowiedź"));
  await user.click(
    await screen.findByRole("button", { name: /Nie Bez zmian/ }),
  );
  expect(onSend).toHaveBeenLastCalledWith({
    type: "answerRenewal",
    participantId: ME.id,
    ruleId: APPETITE,
    yes: false,
  });
});
