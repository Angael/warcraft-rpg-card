# CLASS_STARTING_DATA — Audit vs warcraft-rpg-9.2.0.txt

Comparing `src/data/starting/classStartingData.ts` against source doc lines 3215–3463.

## Wojownik (lines 3215–3237)
- [x] Stats: +2 WS, +2 STR, +2 STA lub +2 CHA — OK
- [x] Basic: Atletyka (1 i 2), Zastraszanie & Przesłuchiwanie (1), +3 PU — OK
- [x] Combat: Parada (1), Wytrzymałość (1), Sztuki Walki (1) — OK
- [x] Advanced: MBB (1 i 2) — OK
- [x] Abilities: „Gniew" + „Heroiczny Cios" + „Triumf" always granted — OK
- **Status: OK**

## Paladyn (lines 3239–3262)
- [x] Stats: +2 WS, +2 SPT, +2 STA lub +2 CHA — OK
- [x] Basic: Przekonywanie & Dyplomacja (1), Jeździectwo (1), Pierwsza Pomoc & Medycyna (1), +3 PU — OK
- [x] Combat: Wytrzymałość (1), Wyczucie Aury (1), Parada (1) — OK
- [x] Advanced: MBB (1), SM (1) — OK
- [x] Abilities: choice „Święte Światło" lub „Cios Krzyżowca" — FIXED (was wrongly including Słowo Mocy: Tarcza and Uzdrowienie)
- **Status: FIXED (previous session)**

## Łowca (lines 3266–3289)
- [x] Stats: +2 AGY, +2 PER, +2 CHA — OK
- [x] Basic: Sztuka Przetrwania (1 i 2), Akrobatyka (1), Pierwsza Pomoc (1), Pływanie (1), +2 PU — OK
- [x] Combat: Unik (1), Spostrzegawczość (1) — OK
- [x] Advanced: MBB (1 i 2) lub MBS (1 i 2) — OK
- [x] Abilities: „Zwierzęcy Towarzysz" always + choice „Duchowy Strzał" lub „Cios Mangusty" — OK
- **Status: OK**

## Łotr (lines 3291–3312)
- [x] Stats: +2 AGY, +2 PER, +2 SPT — OK
- [x] Basic: Przeszukiwanie (1), Otwieranie Zamków (1), Kuglarstwo (1), +5 PU — OK
- [x] Combat: Ukrycie (1), Spostrzegawczość (1), Unik (1), Parada (1) — OK
- [x] Advanced: MBB (1) lub MBS (1) lub SM (1) — OK
- [x] Abilities: brak — OK (no startingAbilities)
- **Status: OK**

## Kapłan (lines 3316–3339)
- [x] Stats: +4 SPT, +2 CHA — OK
- [x] Basic: Przekonywanie & Dyplomacja (1), Mistycyzm (1), Pierwsza Pomoc & Medycyna (1), +3 PU — OK
- [x] Combat: Wyczucie Aury (1), Koncentracja (1) — OK
- [x] Advanced: SM (1 i 2) — OK
- [x] Abilities: always „Słowo Mocy: Tarcza", choice „Uzdrowienie" lub „Uderzenie Umysłu" — FIXED (removed erroneous „Święte Światło" from choiceGroup)
- **Status: FIXED**

## Mnich (lines 3341–3364)
- [x] Stats: +3 AGY, +3 SPT — OK
- [x] Basic: Atletyka (1), Pierwsza Pomoc & Medycyna (1), Akrobatyka (1), +2 PU — OK
- [x] Combat: Wyczucie Aury (1), Koncentracja (1), Wytrzymałość (1), Sztuki Walki (1) — OK
- [x] Advanced: MBB (1), SM (1) — OK
- [x] Abilities: choice „Cios Gasimy Światło" lub „Detoks" lub „Ognista Pięść" — OK
- **Status: OK**

## Druid (lines 3368–3389)
- [x] Stats: +2 AGY, +2 SPT, +2 STA — OK
- [x] Basic: Sztuka Przetrwania (1), Wiedza o Świecie (1), Zastraszanie (1), +3 PU — OK
- [x] Combat: Ukrycie (1), Wytrzymałość (1), Unik (1) — OK
- [x] Advanced: MBB (1), SM (1) — OK
- [x] Abilities: „Orzeźwienie" always — OK
- **Status: OK**

## Szaman (lines 3391–3412)
- [x] Stats: +2 WS, +2 INT, +2 SPT — OK
- [x] Basic: Wiedza o Świecie (1), Sztuka Przetrwania (1), Mistycyzm (1), +3 PU — OK
- [x] Combat: Unik (1), Parada (1), Wyczucie Aury (1) — OK
- [x] Advanced: MBB (1), SM (1) — OK
- [x] Abilities: „Pocisk Błyskawic" + „Moc Duchów" always — OK
- **Status: OK**

## Czarnoksiężnik (lines 3416–3439)
- [x] Stats: +2 INT, +2 SPT, +2 STA lub +2 CHA — OK
- [x] Basic: Mistycyzm (1), Wiedza o Świecie (1), Blefowanie (1), +3 PU — OK
- [x] Combat: Wyczucie Aury (1), Wytrzymałość (1), Ukrycie (1) — OK
- [x] Advanced: SM (1 i 2) — OK
- [x] Abilities: choice „Pocisk Chaosu" lub „Demoniczny Pocisk" — OK
- **Status: OK**

## Mag (lines 3441–3463)
- [x] Stats: +3 INT, +3 SPT — OK
- [x] Basic: Mistycyzm (1), Przekonywanie & Dyplomacja (1), Wiedza o Świecie (1), Zbieranie Informacji (1), +2 PU — OK
- [x] Combat: Wyczucie Aury (1), Koncentracja (1) — OK
- [x] Advanced: SM (1 i 2) — OK
- [x] Abilities: „Błysk" always + choice „Kula Ognia" lub „Lodowy Pocisk" — OK
- **Status: OK**

---

## Summary

| Class | Status |
|---|---|
| Wojownik | OK |
| Paladyn | FIXED (previous session) |
| Łowca | OK |
| Łotr | OK |
| Kapłan | FIXED |
| Mnich | OK |
| Druid | OK |
| Szaman | OK |
| Czarnoksiężnik | OK |
| Mag | OK |
