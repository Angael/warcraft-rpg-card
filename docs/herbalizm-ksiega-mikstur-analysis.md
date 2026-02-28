# Herbalizm / Księga Mikstur - analiza produktowa i techniczna

Status: proposal / research notes
Source of truth: `public/warcraft-rpg-9.2.0.txt` (sekcja "Księga Tajemnic Alchemicznych -> Prawa Mikstur", strony ~359-368 + tabela efektów niepożądanych str. 476 + kontekst Truciciela/Alchemika)

## 1. Co wynika z podręcznika (fakty do odwzorowania)

### 1.1 Reguły ogólne mikstur
- Warzenie mikstury (mając składniki): 10 min.
- Jeśli efekt zależy od cech: liczą się statystyki alchemika, nie pijącego.
- Wyjęcie i wypicie mikstury: 0,5 tury (jeśli nie jest głęboko schowana).
- Podanie mikstury innej osobie w walce: 0,5 tury + reakcja odbiorcy.
- Mikstury oznaczone `(T)` można rzucać: rzut `60 + poziom`, zasięg `5 + 1/20 STR`.
- Większość mikstur waży `0.25 j.`.
- Każda zebrana roślina waży `0.05 j.`.
- Bezpieczny limit: `3 mikstury/dzień`; kolejne uruchamiają tabelę efektów niepożądanych.
- Poznawanie receptur: standardowo za PU, ale możliwe też przez księgi/naukę od alchemika.

### 1.2 Herbalizm (pasywna)
- Szukanie roślin trwa 1h i kosztuje 1 Punkt Przygotowania.
- Wynik testu "pomyślność poszukiwań" determinuje gatunek i liczbę roślin.
- Gatunek: wynik `<= pospolitość` rośliny oznacza możliwość znalezienia.
- Na jedno poszukiwanie: 1 gatunek rośliny.
- Liczba sztuk: liczba stopni sukcesu względem progu pospolitości wybranej rośliny.

### 1.3 Zadania z tej księgi (Doświadczenie Polowe -> Zielarz)
- `Zielarz: Adept`: zużyj 10 PP w Herbalizmie -> rośliny o pospolitości o 5 niższej niż wynik + `+3 PER`.
- `Zielarz: Ekspert`: zużyj 20 PP -> próg niższy o 10 + `+1 Kondycji`.
- `Zielarz Mistrz`: zużyj 40 PP -> +1 dodatkowa roślina (poza Czarnym Lotosem).
- `Zielarz Legenda` (wym. poziom 15): zużyj 80 PP -> rzut z przewagą (2d100, lepszy) + `+3 PER`.

### 1.4 Koszty PU receptur mikstur
- Mikstury specyficzne: `[Brak kosztu PU]` (wymagają zdolności "Specyficzne Wywary").
- Mikstury poziomu 1: `0,5 PU`.
- Mikstury poziomu 2: `1 PU`.
- Mikstury poziomu 3: `1 PU`.

### 1.5 Rośliny i pozyskiwanie (co najmniej do UI "Ingredients to get")

#### Rośliny ogólne
- `Korzeń Ziemny`: pospolitość 60; częściej góry/wyżyny (+30).
- `Zioło Pokoju`: pospolitość 60; częściej łąki/polany (+30).
- `Korzeń Życiodajny`: pospolitość 50; okolice zbiorników wodnych (+40).
- `Dusichwast`: pospolitość 50; okolice zbiorników wodnych (+30).
- `Róg Wrzośca`: pospolitość 50; okolice lasów/wiosek Kolcobestii (+30).
- `Sine Ziele`: pospolitość 45; małe istoty mają +15.
- `Królewski Mago-kwiat`: pospolitość 40; brak specjalnych modyfikatorów.
- `Dziki Żelaznokwiat`: pospolitość 40; zerwanie wymaga testu Atletyka.
- `Płatki Marzeń`: pospolitość 40; spokojne lasy/legowiska dzikich zwierząt (+25).
- `Felwzrost`: pospolitość 30; tereny dawnych wojen z demonami (+30).
- `Krew Królów`: pospolitość 25; zielone tereny oddalone od miast (+15).
- `Słoneczna Trawa`: pospolitość 25; zerwanie wymaga testu Wyczucie Aury.
- `Lisi Kwiat`: pospolitość 25; ciepłe wyspy/okolice portów (+25).
- `Złoty Kolec`: pospolitość 20; zerwanie wymaga testu Rękodzielnictwo.
- `Czarny Lotos`: pospolitość 1; przy znalezieniu można użyć tego samego rzutu na drugi gatunek.

#### Rośliny terenowe
- `Czubek Lodowy`: pospolitość 40; wymagany teren permanentnie zaśnieżony.
- `Ognik Kwiecisty`: pospolitość 40; wymagany teren pustynny.
- `Fioletowy Lotos`: pospolitość 40; Felwood lub inne miejsce mocno nasycone Fel.
- `Duchowy Grzyb`: pospolitość 40; wymagane jaskinie.

## 2. Katalog mikstur do wdrożenia (pełna lista z tej księgi)

### 2.1 Mikstury specyficzne (0 PU)
- `Mikstura Prawdziwego Spokoju` - 1x Czarny Lotos - trans 1 min, po przebudzeniu +1 PU (raz w życiu).
- `Mikstura Wewnętrznej Spójności` - 1x Płatki Marzeń, 1x Krew Królów - respec talentów, koszt 50 XP.
- `Mikstura Płonącej Bramy (T)` - 2x Fioletowy Lotos, 1x Felwzrost - portal do pustki i 1d4 pomniejsze demony.
- `Mikstura Niewidzialności` - Duchowy Grzyb + Zioło Pokoju + Ognik Kwiecisty + Róg Wrzośca - niewidzialność 10 min.
- `Mikstura Pustynnego Żaru (T)` - (receptura specyficzna; efekt: ogień, można też rzucić fiolkę).
- `Mikstura Zlodowacenia (T)` - 1x Czubek Lodowy, 1x Róg Wrzośca - wybuch mrozu, spętanie, trudny teren.
- `Mikstura Wewnętrznego Ciepła` - 1x Ognik Kwiecisty, 1x Zioło Pokoju - odporność na zimny klimat.
- `Chłodnik` - 1x Czubek Lodowy, 1x Zioło Pokoju - odporność na gorący klimat.

### 2.2 Mikstury poziomu 1 (0,5 PU)
- `Mniejsza Mikstura Lecząca` - 2x Korzeń Życiodajny.
- `Mniejsza Mikstura Energii` - 2x Korzeń Ziemny.
- `Mikstura Bańki Wodnej` - 2x Dusichwast.
- `Mikstura Mgły (T)` - 1x Sine Ziele, 1x Korzeń Ziemny.
- `Mikstura Stalowego Żołądka` - 1x Korzeń Ziemny, 1x Zioło Pokoju.
- `Mikstura Fotosyntezy` - 2x Korzeń Życiodajny.
- `Mikstura Lewitacji` - 1x Królewski Mago-Kwiat, 1x Zioło Pokoju.
- `Mikstura Eksplozji (T)` - 1x Królewski Mago-Kwiat, 1x Róg Wrzośca.
- `Mikstura Lepkiego Smaru (T)` - 1x Róg Wrzośca, 1x Korzeń Ziemny.
- `Mikstura Śliskiego Smaru (T)` - 1x Róg Wrzośca, 1x Dusichwast.
- `Środek Usypiający` - 2x Sine Ziele.
- `Prosta Trucizna` - 1x Róg Wrzośca, 1x Dziki Żelazno-kwiat.
- `Środek Przeczyszczający` - 1x Róg Wrzośca, 1x Sine Ziele.
- `Mikstura Magicznego Oczyszczenia (T)` - 1x Krew Królów, 1x Zioło Pokoju.
- `Butelka Magicznego Pyłu (T)` - 2x Królewski Mago-Kwiat.

### 2.3 Mikstury poziomu 2 (1 PU)
- `Mikstura Lecząca` - Mniejsza Lecząca + Dziki Żelaznokwiat.
- `Mikstura Energii` - Mniejsza Energii + Królewski Mago-Kwiat.
- `Mikstura Silnych Rąk` - Dziki Żelazno-kwiat + Korzeń Życiodajny.
- `Mikstura Szybkich Nóg` - Lisi Kwiat + Korzeń Życiodajny.
- `Mikstura Wyostrzenia Wzroku` - Lisi Kwiat + Zioło Pokoju.
- `Butelka Feromonów (T)` - Płatki Marzeń + Krew Królów.
- `Piorun w Kolbie (T)` - Królewski Mago-Kwiat + Felwzrost.
- `Niestabilna Mikstura (T)` - 3x Felwzrost.
- `Mikstura Zmiany Aparycji` - Słoneczna Trawa + Płatki Marzeń.
- `Mikstura Zmiany Rozmiaru` - Płatki Marzeń + Duchowy Grzyb.
- `Butelka Skrystalizowanej Magii (T)` - 2x Słoneczna Trawa, 2x Krew Królów, 2x Królewski Mago-Kwiat.

### 2.4 Mikstury poziomu 3 (1 PU)
- `Większa Mikstura Leczenia` - Mikstura Leczenia + Krew Królów.
- `Większa Mikstura Energii` - Mikstura Energii + Słoneczna Trawa.
- `Mikstura Kwasu Spaczenia (T)` - Mniejsza Energii + Słoneczna Trawa + Królewski Mago-Kwiat + 2x Felwzrost + Sine Ziele.
- `Mikstura Promienia (T)` - 2x Królewski Mago-Kwiat + 1x Złoty Kolec.
- `Mikstura Brutalnej Siły` - Mikstura Silnych Rąk + Krew Królów.
- `Mikstura Ekstremalnej Gibkości` - Mikstura Szybkich Nóg + Krew Królów.
- `Mikstura Sokolego Oka` - Mikstura Wyostrzonego Wzroku + Krew Królów.
- `Silna Trucizna` - 2x Złoty Kolec.

## 3. Luki w aktualnej implementacji
- `SCHOOL_PRAWA_MIKSTUR` zawiera tylko 3 zdolności (Herbalizm, Specyficzne Wywary, Doświadczenie Polowe), bez katalogu wszystkich mikstur.
- Brak strukturalnego modelu roślin, receptur i questów alchemicznych.
- Brak dedykowanego trackera questów z księgi (są tylko ogólne notatki postaci).
- Brak reprezentacji stanu "znam recepturę" poza ręcznym dodawaniem zdolności.
- Frakcyjne PU są ryzykowne: `normalizeOptionalNonNegativeNumber` w store robi `Math.floor`, więc `0.5` może zostać ucięte do `0` przy normalizacji danych.
- Ekwipunek: są `items[]` + `inventoryNotes`, ale brak semantyki "ingredient vs potion vs crafted batch" i brak operacji "zużyj składnik podczas warzenia".

## 4. Proponowany model danych

```ts
// src/types/alchemy.ts
export interface AlchemyIngredientDefinition {
  id: string; // np. ingredient:krew_krolow
  name: string;
  commonness: number;
  whereToFind: string[]; // z modyfikatorami i wymaganiami terenu
  sourceExcerpt: string; // pełny opis z księgi (UI "all that there is")
  harvestChecks?: string[];
}

export interface AlchemyRecipeDefinition {
  id: string; // np. recipe:poziom_1:mniejsza_mikstura_energii
  name: string;
  circle: 0 | 1 | 2 | 3; // 0 = specyficzne
  puCost: number; // 0 / 0.5 / 1
  throwable: boolean;
  ingredients: Array<{ ingredientId: string; amount: number }>;
  effect: string;
  sourcePageHint?: string;
}

export interface AlchemyQuestDefinition {
  id: string; // alchemy:quest:zielarz_adept
  name: string;
  requirementText: string;
  rewardText: string;
  rewardGrantBundle?: UnifiedGrantBundle;
}

export interface CharacterAlchemyState {
  knownRecipeIds: string[]; // nauka za PU/za grant/za inne źródło
  completedQuestIds: string[];
  questNotesById: Record<string, string>;
  ingredientStockById: Record<string, number>;
  brewedPotionStockByRecipeId: Record<string, number>;
  herbalismPrepSpentTotal: number; // pod questy Zielarza
  safePotionsLimitBonus: number; // np. z talentów/klasy
}
```

## 5. Granty i questy

### 5.1 Dlaczego granty
- Questy Zielarza dają trwałe bonusy statystyk/perków i powinny być odwracalne/spójne z istniejącym ledgerem.
- Obecna architektura grantów już obsługuje staty, zasoby, punkty i zdolności.

### 5.2 Przykład bundle dla questa

```ts
const QUEST_ZIELARZ_ADEPT: UnifiedGrantBundle = {
  sourceId: "alchemy:quest:zielarz_adept",
  effects: {
    statBonuses: { PER: 3 },
  },
};
```

### 5.3 Rewardy bez prostego odpowiednika liczbowego
- "Próg pospolitości niższy o 5/10", "dodatkowa roślina", "rzut z przewagą" to reguły domenowe, nie czyste staty.
- Propozycja: dodać w `CharacterAlchemyState` flagi/perki i liczyć je w serwisie `alchemyResolver`.

## 6. Frakcyjne PU - rozwiązanie

### Problem
- Dane i UI dopuszczają `number`, ale normalizacja w store ucina do int (`Math.floor`).

### Propozycja
- Wprowadzić helper:

```ts
const normalizeOptionalNonNegativePuCost = (
  value: unknown,
): number | undefined => {
  if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
  const normalized = Math.max(0, Math.round(value * 2) / 2); // krok 0.5
  return normalized;
};
```

- Użyć go zamiast integer-normalizera dla `ability.puCost`.
- W `AbilitiesTable` ustawić `NumberInput` z `step={0.5}` i walidacją do `0/0.5/1/1.5/...`.
- Dodać test: import/eksport + reload zachowuje `0.5`.

## 7. Ekwipunek i zużywanie składników/mikstur

### Minimalny etap
- Trzymać stan alchemii w `CharacterAlchemyState` (`ingredientStockById`, `brewedPotionStockByRecipeId`).
- Dodać operacje store:
  - `addIngredientStock(ingredientId, amount)`
  - `brewRecipe(recipeId, quantity)` -> waliduje składniki i odejmuje stock
  - `consumeBrewedPotion(recipeId, quantity)`
- Opcjonalnie synchronizować z `equipment.items` tylko do widoku zbiorczego (nie odwrotnie).

### Dlaczego nie tylko `inventoryNotes`
- Nie da się bezpiecznie policzyć kosztu warzenia i zużycia składników.
- Brak atomowych operacji (łatwo o niespójność).

## 8. UX - gdzie to umieścić (Truciciel-only na start)

## Opcja A - nowy tab `Alchemia` (gating po zdolności Herbalizm)
Plusy:
- Najczystsza IA; pełny workflow w jednym miejscu (składniki, receptury, warzenie, questy, notatki).
- Skalowalne, gdy Alchemik też dostanie ten system.
- Najmniej przeciąża istniejące taby.
Minusy:
- Największy koszt wdrożenia (nowy tab routing + dużo UI).
- Dla postaci bez alchemii dodatkowy koncept (trzeba dobrze ukrywać).

## Opcja B - panel pomocniczy przy zdolności `Herbalizm` / `Doświadczenie Polowe`
Plusy:
- Mały koszt i szybki delivery.
- Kontekstowo: gracz klika zdolność i widzi składniki/questy/receptury.
Minusy:
- Słaby dla operacji magazynowych (warzenie/zużycie stocku to nie jest "tooltip").
- Trudniej rozbudować o długie listy i filtrację.

## Opcja C - sekcja `Alchemia` wewnątrz `Ekwipunek`
Plusy:
- Naturalne miejsce dla stocków (to inventory domain).
- Najprościej spiąć z wagą i itemami.
Minusy:
- Questy/receptury to bardziej system klasowo-zdolnościowy niż inventory-only.
- `Ekwipunek` może stać się przeładowany.

## Rekomendacja
- `Phase 1`: Opcja B + lekki magazyn (szybki value dla Truciciela).
- `Phase 2`: migracja do Opcji A (docelowy, pełny moduł Alchemii) z reuse tych samych typów/stanu.

## 9. Kierunek UI (frontend-design)

Koncepcja: `Field Grimoire` (notes + laboratory ledger)
- Estetyka: pergaminowe tło sekcji, kontrastowe atramentowe nagłówki, akcent "miedziany" dla metryk.
- Layout:
  - Lewa kolumna: `Składniki do zdobycia` (filtry po biomie, pospolitości, wymaganych testach).
  - Środek: `Receptury` (kręgi, koszt PU, składniki, toggle "znam/nie znam", przycisk "uwarz").
  - Prawa kolumna: `Zadania Księgi` (checkbox completion + notatka tekstowa + podgląd nagrody/grantu).
- Mikrointerakcje:
  - Oznaczanie questa jako ukończony pokazuje diff bonusu (np. `PER +3`) przed zatwierdzeniem.
  - Warzenie pokazuje "consumed ingredients" i nowy stan stocku.

## 10. Jak ograniczyć do Truciciela teraz
- Feature gate 1: postać ma zdolność `school:prawa_mikstur:herbalizm`.
- Feature gate 2 (opcjonalnie, bardziej restrykcyjne): `classId === lotr` i `pathId === lotr_truciciel`.
- Polecam gate po zdolności, bo jest bardziej domenowe i przyszłościowe (Alchemik też ją ma).

## 11. Proponowana struktura plików
- `src/types/alchemy.ts`
- `src/data/alchemy/ingredients.ts`
- `src/data/alchemy/recipes.ts`
- `src/data/alchemy/quests.ts`
- `src/lib/alchemy/engine.ts` (walidacja warzenia, zużycie, helpery)
- `src/components/alchemy/AlchemyPanel.tsx`
- `src/components/alchemy/AlchemyQuestList.tsx`
- `src/components/alchemy/AlchemyRecipeList.tsx`
- `src/components/alchemy/AlchemyIngredientBoard.tsx`

## 12. Etapy wdrożenia
1. Dodać model + dane (`ingredients/recipes/quests`) i test integralności ID.
2. Naprawić PU 0.5 (normalizacja, inputy, test regresji).
3. Dodać `CharacterAlchemyState` + akcje store dla stocku/quest notes/completion.
4. Dodać UI (na start: panel helper przy Herbalizmie albo sekcja w Ekwipunku).
5. Podpiąć quest completion do grantów (`applyGrantBundle` / rollback).
6. Dodać testy end-to-end dla Truciciela (nauka receptury, warzenie, quest completion, reload save).

## 13. Dodatkowe uwagi
- W księdze są też efekty niepożądane po przekroczeniu limitu dziennego; warto uwzględnić w helperze trackera "ile wypito dziś".
- Warto przechować pełny cytowany opis roślin/mikstur jako `sourceExcerpt` w danych, żeby spełnić wymaganie "pokaż wszystko z księgi" bez ponownego parsowania runtime.
- W klasie Truciciel i Alchemik istnieją dodatkowe talenty/questy modyfikujące bezpieczeństwo i skuteczność mikstur; roadmapa powinna przewidzieć ich podpięcie do tego samego modułu.
