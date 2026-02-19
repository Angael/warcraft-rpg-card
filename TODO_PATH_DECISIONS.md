# Path Decisions — Audit vs warcraft-rpg-9.2.0.txt

Only 3 out of 86 class paths have decision definitions implemented.
Comparing `src/data/paths/{class}/{path}.ts` against source document.

---

## Gladiator (Wojownik) — source lines 3541–3606

### Level 1: Wybierz 1 (3 options)

- [x] Zawodowiec — STR +4, Parada (2) — OK
- [x] Niewolnik — STA +4, Wytrzymałość (2) — OK
- [x] Awanturnik — CHA +6, Sztuki Walki (2) — OK

### Level 4: Wybierz 1 (4 options)

- [x] Specjalizacja: Miecze — ability — OK
- [x] Specjalizacja: Młoty — ability — OK
- [x] Specjalizacja: Topory — ability — OK
- [x] Specjalizacja: Broń Drzewcowa — ability — OK

### Level 7: Wybierz 1 (4 options)

- [x] Specjalizacja: Tarcze — ability — OK
- [x] Specjalizacja: Bliźniacze Ostrza — ability — OK
- [x] Specjalizacja: Wielkie Ostrze — ability — OK
- [x] Ulubieniec Tłumu — ability — OK

### Level 11: Wybierz 2 (4 options)

- [x] +2 do wybranej Cechy — selectedCharacteristicBonuses — OK
- [x] Dodatkowy punkt Gniewu na start walki — ability — OK
- [x] -1 Życia, +5 wybranej Cechy — resourceMaxBonuses + selectedCharacteristicBonuses — OK
- [x] +4 CHA — statBonuses — OK

### Level 16: Otrzymujesz (1 option, no choice)

- [x] Mistrz Areny + STR +2, CHA +2 — ability + statBonuses — OK

### Level 22: Wybierz 1 (2 options)

- [x] Ostrze Gniewu — ability — OK
- [x] Rozdzierające Uderzenia — ability — OK

**Status: OK**

---

## Truciciel (Łotr) — source lines 5728–5797

### Level 1: Otrzymujesz (1 option, no choice)

- [x] Stats: AGY +3, INT +4 — OK
- [x] Ability school unlock: prawa_mikstur — OK
- [x] Abilities: Herbalizm, Trucizny na Bronie, Trwałe Trucizny — OK
- [x] Leave 2 free skills: `specyficzne_wywary` and `doswiadczenie_polowe`

### Level 4: Otrzymujesz (1 option, no choice)

- [x] Zestaw Małego Alchemika — ability — OK
- [x] +2 mikstury pierwszego poziomu — encoded as dodatkowe_mikstury_1 ability — OK

### Level 9: Wybierz 1 (2 options)

- [x] Długotrwałe Trucizny — ability — OK
- [x] Wytrwały Zielarz — INT +3 + ability — OK

### Level 13: Wybierz 1 (2 options)

- [x] Lepsze Trucizny — ability — OK
- [x] Prawdziwy Alchemik — ability — OK

### Level 16: Otrzymujesz (1 option, no choice)

- [x] Zatruta Precyzja — ability — OK
- [x] +2 do trzech wybranych Cech — 3x selectedCharacteristicBonuses — OK
- [x] +mikstury — encoded as dodatkowe_mikstury_2_3 ability — OK

### Level 21: Wybierz 1 (2 options)

- [x] Przygotowany Truciciel — ability — OK
- [x] Niesamowity Konsument — ability — OK

**Status: FIXED** — removed specyficzne_wywary and doswiadczenie_polowe from level 1 grants

---

## Druid Kła (Druid) — source lines 8531–8612

### Level 1: Otrzymujesz (1 option, no choice)

- [x] Stats: INT +5, AGY +2, SPT -2 — OK
- [x] Wężowe Formy — ability — OK
- [x] Moc Natury — ability — OK

### Level 4: Wybierz 1 (2 options)

- [x] Plączące węże — ability — OK
- [x] Grom z jasnego nieba — ability — OK

### Level 9: Wybierz 1 (2 options)

- [x] Druidyczny Sen — ability — OK
- [x] Dusiciel — ability — OK

### Level 12: Wybierz 1 (2 options)

- [x] Węże, to muszą być węże — ability — OK
- [x] Zwinne wicie — ability — OK

### Level 17: Wybierz 1 (2 options)

- [x] Paraliż — ability — OK
- [x] Gruczoły Jadowe — ability — OK

### Level 22: Wybierz 1 (2 options)

- [x] Objęcia Koszmaru — ability — OK
- [x] Oczyszczony Druid Kła — ability — OK

**Status: OK**

---

## Summary

| Path      | Class    | Status                                  |
| --------- | -------- | --------------------------------------- |
| Gladiator | Wojownik | OK                                      |
| Truciciel | Łotr     | FIXED — removed wrong level 1 abilities |
| Druid Kła | Druid    | OK                                      |

### Unimplemented paths (83 of 86)

No decision data exists yet for any other class path.
