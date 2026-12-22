// @vitest-environment happy-dom
/** The Regeneracja dialog, the question before a fight and the "already added" hint, as the player uses them. */
import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type {
  CampaignAction,
  CampaignState,
  Participant,
} from "@wrpg/campaign";
import { afterEach, describe, expect, it, vi } from "vitest";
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
  useAlreadyAdded,
} from "./AlreadyAdded";
import { RenewalDialogView } from "./RenewalDialog";
import { RenewalQuestionView } from "./RenewalQuestion";
import { questionNow } from "./useOwnRenewal";

const APPETITE = "ability:pandareni:wielki_apetyt";
const WEB = "ability:cien:siec_mysli";
const { state } = mockCampaign(MOCK_CHARACTER_ID);
afterEach(cleanup);

const open = (
  participant: Participant | null,
  ids: string[] = [],
  sheet = mockRenewal(...ids),
) => {
  const sent: CampaignAction[] = [];
  render(
    <RenewalDialogView
      sheet={sheet}
      participant={participant}
      state={participant ? state : null}
      onSend={async (action) => {
        sent.push(action);
        return true;
      }}
      onClose={() => {}}
    />,
  );
  return { sent, user: userEvent.setup({ delay: null }) };
};

describe("RenewalDialog", () => {
  it("explains the sum and what stops it, and switches an effect", async () => {
    const { sent, user } = open({ ...ME, renewal: { on: [{ id: WEB }] } }, [
      WEB,
    ]);
    expect(screen.getByText("wstrzymuje")).toBeTruthy();
    const own = screen.getByRole("switch", { name: "Sieć Myśli" });
    expect((own as HTMLInputElement).checked).toBe(true);
    await user.click(own);
    expect(sent).toEqual([
      {
        type: "setRenewalEffect",
        participantId: ME.id,
        effectId: WEB,
        on: false,
      },
    ]);
  });

  it("takes the player's own number and goes back to counting", async () => {
    const first = open(ME);
    await first.user.click(
      screen.getByRole("button", { name: "Wpisz własną liczbę" }),
    );
    // Starts from what the app has counted.
    expect(first.sent).toEqual([
      { type: "setTurnRenewal", participantId: ME.id, amount: 1 },
    ]);
  });

  it("goes back from the player's number to counting", async () => {
    const { sent, user } = open({ ...ME, turnRenewal: 3 });
    expect(screen.getByText("Własna liczba")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Licz z zasad" }));
    expect(sent).toEqual([
      { type: "setTurnRenewal", participantId: ME.id, amount: null },
    ]);
  });

  it("keeps an answer that can be changed", async () => {
    const { sent, user } = open(
      { ...ME, renewal: { answers: { [APPETITE]: true } } },
      [APPETITE],
    );
    await user.click(screen.getByRole("radio", { name: "Nie, głodna" }));
    expect(sent).toEqual([
      {
        type: "answerRenewal",
        participantId: ME.id,
        ruleId: APPETITE,
        yes: false,
      },
    ]);
  });

  it("without a campaign explains the rules and switches nothing", () => {
    open(null, [WEB], { ...mockRenewal(WEB), missingPools: ["Gniew"] });
    expect(screen.queryByRole("switch")).toBeNull();
    expect(screen.getByText(/masz też: Gniew\. Dodaj ten zasób/)).toBeTruthy();
  });
});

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

  it("takes an answer or waits", async () => {
    const onAnswer = vi.fn();
    const onLater = vi.fn();
    render(
      <RenewalQuestionView
        ruleId={APPETITE}
        onAnswer={onAnswer}
        onLater={onLater}
      />,
    );
    const user = userEvent.setup({ delay: null });
    const dialog = screen.getByRole("dialog", {
      name: "Czy twoja postać jest teraz najedzona?",
    });
    await user.click(
      within(dialog).getByRole("button", { name: "Tak, najedzona" }),
    );
    expect(onAnswer).toHaveBeenCalledWith(true);
    await user.click(within(dialog).getByRole("button", { name: "Później" }));
    expect(onLater).toHaveBeenCalledOnce();
  });
});

describe("a point added by hand in the player's own turn", () => {
  const HINT = "Tura dodała już +1";
  function Bar({ me, now }: { me: Participant; now: CampaignState }) {
    const { added, onRaise } = useAlreadyAdded(now, me);
    return (
      <>
        <button type="button" onClick={() => onRaise("energy")}>
          +1
        </button>
        <AlreadyAdded amount={added("energy")} />
      </>
    );
  }
  const renewed = { ...ME, renewal: { round: 3, gained: { energy: 1 } } };
  const raise = () => act(() => screen.getByRole("button").click());
  afterEach(() => {
    vi.useRealTimers();
  });

  it("hears that the app has already added it, for a while", () => {
    vi.useFakeTimers();
    render(<Bar me={renewed} now={state} />);
    expect(screen.queryByText(HINT)).toBeNull();
    raise();
    expect(screen.getByText(HINT)).toBeTruthy();
    act(() => vi.advanceTimersByTime(ALREADY_ADDED_MS));
    expect(screen.queryByText(HINT)).toBeNull();
  });

  it("hears nothing when the app added nothing, or in somebody else's turn", () => {
    const { rerender } = render(<Bar me={ME} now={state} />);
    raise();
    expect(screen.queryByText(HINT)).toBeNull();
    rerender(<Bar me={renewed} now={mockCampaign(MOCK_NPC.id).state} />);
    raise();
    expect(screen.queryByText(HINT)).toBeNull();
  });

  it("loses the hint as soon as the turn passes on", () => {
    const { rerender } = render(<Bar me={renewed} now={state} />);
    raise();
    expect(screen.getByText(HINT)).toBeTruthy();
    rerender(<Bar me={renewed} now={mockCampaign(MOCK_NPC.id).state} />);
    expect(screen.queryByText(HINT)).toBeNull();
  });
});
