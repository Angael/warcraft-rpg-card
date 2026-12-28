# Rozliczenie przy stole

Eksperyment do #86. Działa na decyzjach zapisanych w testach. Nie zapisuje postaci ani nie wystawia akcji API.

## Przebieg do sprawdzenia z graczami

1. Karta pokazuje wszystkie warianty i pełną cenę każdego. Przy wielu celach wybiera się liczbę celów i od razu widać sumę. Nieznany koszt zostaje do rozliczenia ręcznego.
2. Przy wyniku pewnym lub identycznym rozliczeniu pomijamy pytanie. W innych przypadkach proponujemy wybór wyniku na tej samej karcie. Przy „W słaby punkt” rozróżniamy brak obrażeń, obrażenia i krytyk z obrażeniami. Sam wynik trafienia nie przesądza, czy reakcja celu zniwelowała obrażenia.
3. Nie powtarzamy rzutu ze stołu. Zmiana wyniku lub usunięcie czynności powoduje ponowne przeliczenie od początku zapisanej sekwencji. Jeśli gracz wydał już cofnięte ładunki, trzeba wskazać zależną czynność przed zatwierdzeniem korekty.
4. Czas można poprawić osobno. Poza kampanią gracz sam wyznacza granice tur. W kampanii granice wyznacza kolejność stołu. Oba źródła mają dostarczać tę samą sekwencję decyzji.

## Jak sprawdzić

- `node --test packages/handbook/scripts/turn-trial.test.ts` sprawdza rachunek na wpisach podręcznika.
- `node packages/handbook/scripts/turn-audit.ts` wypisuje TSV wszystkich zdolności, talentów i opcji ścieżek. Kolumna `base_attempt` mówi tylko o dostępności ceny, czasu i rozpoznanego limitu dla podstawowego wariantu. `review_tags` pomaga znaleźć możliwe skutki. Każdy wpis wymaga jeszcze przeglądu, także gdy nie ma tagów.

## Otwarte przed udostępnieniem

- Zweryfikować koszty zależne od ekwipunku, poświęcenia, przedmiotów i modyfikatorów wariantu. Rozstrzygnąć reguły porażki dla zasobów innych niż Życie i Energia. Obecny eksperyment pozostawia ich koszt w całości.
- Dokończyć ograniczenia zależne od celu, ładunki, skutki przemian, aktywacje, kumulację i wygaśnięcie. Rytm Walki sprawdza czas trwania. Premie na karcie wymagają podłączenia do silnika.
- Zaprojektować zapis historii i uzgadnianie ręcznych poprawek zasobów z kampanią. Obecny eksperyment odtwarza tylko decyzje z testów. Nie zastępuje odnowy z pakietu kampanii.
- Sprawdzić scenariusze przy stole przed włączeniem interakcji. Pokrycie cen nie jest kryterium wypuszczenia funkcji.
