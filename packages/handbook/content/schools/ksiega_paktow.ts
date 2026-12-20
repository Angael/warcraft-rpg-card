import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_paktow",
    kind: "abilitySchool",
    name: "Księga Paktów",
    page: 437,
    text: "- Moc umów Prawnika pochodzi od jego Patrona, zwanego dalej Pracodawcą.\n- Pracodawca ma wgląd do dokumentacji podpisywanej w jego imieniu przez Prawnika.\n- Część zdolności z tej Księgi, ma wpisane w nazwę słowo „Umowa” i tak będą nazywane w opisach\n\nniektórych zdolności i bonusów ze ścieżki.\n- Umowy mogą być podpisywane z każdą istotą posiadającą duszę. Postanowienia Umowy są niezwykle\n\ntrudne do złamania. Umowy Kręgu 1-wszego i 2-giego liczą się jako większe klątwy. Umowy Kręgu 3ciego również są zaliczane do tej kategorii, jednak ich złamanie wymaga od oczyszczającego posiadania Serca Magii.\n- Osoba podpisująca Umowę zobowiązuje się zapłacić Pracodawcy Prawnika. W przypadku Umów Kręgu 1-wszego i 2-giego, jest to najczęściej zobowiązanie/przysługa – może być ona sprecyzowana w momencie podpisania Umowy lub nieokreślona (wtedy istota musi zobowiązuje się ją wykonać w czasie i w formie, jaką zaproponuje w przyszłości Prawnik lub jego Pracodawca). W zapiskach mogą być przedstawione ramy takiej nieokreślonej umowy – np. że nie będzie wymagała od osoby podpisującej samobójstwa czy popełnienia morderstwa. Warunek umowy musi być z korzyścią dla Pracodawcy lub z korzyścią dla Prawnika, ale bez potencjalnych strat dla Pracodawcy.\n- W przypadku Umów Kręgu 3-ciego, ceną może być Dusza osoby, artefakt lub inne dobra wartościowe dla Prawnika i Pracodawcy.\n- Prawnik może podpisać umowę „sam ze sobą” (ostatecznie i tak jest tylko pośrednikiem). Umowa taka nie wymaga od niego zapłaty o ile działa w najlepszym interesie Pracodawcy.",
    circleNotes: {
      "3": "Dostęp do tej zdolności tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne dla każdego Szamana po osiągnięciu poziomu 10-tego.",
    },
    pageEnd: 439,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_paktow.avif",
        page: 437,
        width: 900,
        height: 552,
      },
    ],
  },
  abilities: [
    {
      id: "ability:ksiega_paktow:duchowe_transakcje",
      kind: "ability",
      name: "Duchowe Transakcje",
      page: 437,
      text: "Zyskujesz dodatkowy zasób – Szczodrość Pracodawcy (SP). Możesz posiadać do 1/10 INT + 1/10 PER tego zasobu. Na początku każdego dnia odzyskujesz 1 punkt SP (jeśli INT + PER >/= 70, odzyskujesz zamiast tego 2 punkty SP).",
      combat: {
        counters: [
          { id: "szczodrosc_pracodawcy", name: "Szczodrość Pracodawcy" },
        ],
        pending: [
          {
            need: "counter",
            note: "Maksymalnie 1/10 INT + 1/10 PER SP. Na początku dnia odzyskujesz 1 SP lub 2 SP, jeśli INT + PER ≥ 70.",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:ksiega_paktow:obrot_kruczkow_prawnych",
      kind: "ability",
      name: "Obrót Kruczków Prawnych",
      page: 437,
      text: "Jeśli na koniec dnia masz przynajmniej 2 niewykorzystane Punkty Przygotowania, otrzymujesz dodatkowo 1 punkt Szczodrości Pracodawcy.",
      combat: {
        pending: [
          {
            need: "trigger",
            note: "Na koniec dnia przy przynajmniej 2 niewykorzystanych Punktach Przygotowania zyskujesz 1 SP.",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:ksiega_paktow:umowa_pomniejsza_zmiana_wygladu",
      kind: "ability",
      name: "Umowa: Pomniejsza Zmiana Wyglądu",
      page: 438,
      text: "Osoba, która podpisała Umowę może zmienić swój wygląd na kolejne 24 godziny. Nie może zmienić rasy, ani płci. Może zmienić cechy takie jak: fryzurę, zarost, rysy twarzy, stopień umięśnienia (bez wpływu na STR czy STA), wzrost (w zakresie +/- 20 cm), wagę (w zakresie +/- 20 kg), karnacja. Przemiana nie jest Iluzją, a efektem magicznym, który pozostawia na celu aurę mrocznej magii (Cienie) w czasie działania (do wykrycia wymagane „Wyczucie Aury (3)”).",
      combat: {
        pending: [
          { need: "missingCost", note: "1 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "większa klątwa",
        Koszt: "1 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_pomniejsze_wsparcie_fortuny",
      kind: "ability",
      name: "Umowa: Pomniejsze Wsparcie Fortuny",
      page: 438,
      text: "Istota która podpisała Umowę otrzymuje bonus +10 do wszystkich rzutów na „Targowanie” na kolejne 24 godziny. W tym okresie, może wykonać 1 przerzut testu na „Targowanie” bez kosztu Punktów Przeznaczenia.",
      combat: {
        pending: [
          { need: "missingCost", note: "1 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "większa klątwa",
        Koszt: "1 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_nieczysta_tarcza",
      kind: "ability",
      name: "Umowa: Nieczysta Tarcza",
      page: 438,
      text: "Istota która podpisała Umowę otrzymuje ochronę od najcięższych ran. Kiedy życie istoty spada do 1/3 Maksymalnych punktów Życia lub poniżej, automatycznie aktywuje się [[Osłona|keyword:oslona]] o wartości 10 punktów Życia. Efekt może aktywować się raz. Umowa działa przez 24 godziny.",
      combat: {
        pending: [
          { need: "missingCost", note: "2 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "większa klątwa, osłona",
        Koszt: "2 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_obietnica_mniejszej_ochrony",
      kind: "ability",
      name: "Umowa: Obietnica Mniejszej Ochrony",
      page: 438,
      text: "Istota podpisuje Umowę, na mocy której Prawnik zobowiązuje się bronić jej i zaleczać jej rany. W czasie trwania Umowy, Czarnoksiężnik może rzucać na tą istotę „[[Mniejsze Nieczyste Uzdrowienie|ability:ksiega_paktow:umowa_obietnica_mniejszej_ochrony_2]]”. Czarnoksiężnik zobowiązuje się utrzymywać się wartość Życia swego interesanta na jak najwyższym poziomie i postępować najlepiej jak potrafi, by ten uniknął śmierci.",
      combat: {
        pending: [
          { need: "missingCost", note: "1 SP (Szczodrość Pracodawcy)." },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Przez 24 godziny możesz używać Mniejszego Nieczystego Uzdrowienia na podpisującym.",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "większa klątwa",
        Koszt: "1 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_obietnica_mniejszej_ochrony_2",
      kind: "ability",
      name: "Mniejsze Nieczyste Uzdrowienie",
      page: 438,
      text: "Uzdrawiasz cel w zasięgu korzystając ze swojej Energii i siły życiowej. Można użyć jedynie na celu objętym „[[Umowa: Obietnica Mniejszej Ochrony|ability:ksiega_paktow:umowa_obietnica_mniejszej_ochrony]]”.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Można użyć tylko na celu objętym Obietnicą Mniejszej Ochrony.",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "natychmiastowe",
        "Wartość leczenia": "1d4+1/15 INT",
        Koszt: "2 Energii, 1 Życia",
        "Czas rzucania": "0,5 tury",
        Zasięg: "10+1/20 INT",
        Szansa: "91%",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "health",
            amount: 1,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_mniejszy_usmiech_losu",
      kind: "ability",
      name: "Umowa: Mniejszy Uśmiech Losu",
      page: 438,
      text: "Istota która podpisała Umowę otrzymuje szansę, że los uśmiechnie się do niej bardziej niż zwykle. Kiedy wykonasz rzut na sukces, możesz wybrać by obniżyć wartość rzutu o 5. Efekt może wywołać trafienie krytyczne; może zanegować efekty krytycznej porażki. Efektu można użyć tylko raz, maksymalnie w ciągu kolejnych 24 godzin.",
      combat: {
        pending: [
          { need: "missingCost", note: "1 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "większa klątwa",
        Koszt: "1 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_zmiana_wygladu",
      kind: "ability",
      name: "Umowa: Zmiana Wyglądu",
      page: 439,
      text: "Istota która podpisała Umowę może zmienić swój wygląd na kolejne 24 godziny. Może zmienić cechy takie jak: rasa, płeć, głos, fryzurę, zarost, rysy twarzy, stopień umięśnienia (bez wpływu na STR czy STA), wzrost (w zakresie +/- 50 cm), wagę (w zakresie +/- 50 kg), karnacja. Przemiana nie jest Iluzją, a efektem magicznym, który pozostawia na celu aurę mrocznej magii (Cienie) w czasie działania (do wykrycia wymagane „Wyczucie Aury (3)”).",
      combat: {
        pending: [
          { need: "missingCost", note: "3 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "większa klątwa",
        Koszt: "3 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_nieskrepowanie",
      kind: "ability",
      name: "Umowa: Nieskrępowanie",
      page: 439,
      text: "Istota która podpisała Umowę zyskuje siłę fizyczną i mentalną od Patrona. Przez kolejne 24 godziny, istota może próbować zdjąć z siebie efekt kontroli tłumu jako darmowa akcja/reakcja, z szansą zwiększoną o +10. Można użyć tego efektu 3 razy w ciągu trwania paktu.",
      combat: {
        pending: [
          { need: "missingCost", note: "1 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "większa klątwa",
        Koszt: "1 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_ochrona_osobista",
      kind: "ability",
      name: "Umowa: Ochrona Osobista",
      page: 439,
      text: "Istota która podpisała Umowę zobowiązuje się chronić Prawnika, utrzymywać się wartość Życia swego interesanta na jak najwyższym poziomie i postępować najlepiej jak potrafi, by ten uniknął śmierci. W zamian, otrzymuje +5 do wszystkich cech, a efekty leczące rzucone przez podpisującego na Czarnoksiężnika zwiększone są 1. Jeśli podpisujący celowo skrzywdzi Czarnoksiężnika, otrzymuje większą klątwę – poza utratą bonusów, zyskuje -5 do wszystkich cech, a czas trwania Paktu wydłuża się do czasu nieokreślonego.",
      combat: {
        pending: [
          { need: "missingCost", note: "2 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "większa klątwa",
        Koszt: "2 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_nieodparty_czar",
      kind: "ability",
      name: "Umowa: Nieodparty czar",
      page: 439,
      text: "Istota która podpisała Umowę wydaje się wyjątkowo charyzmatyczna dla rozmówców. Pakt sprawia, że istota wydaje się swoim rozmówcom (z pierwszego wrażenia) bardziej przyjazna i godna zaufania, oraz otrzymuje bonus +5 do wszystkich umiejętności interpersonalnych (Blefowanie, Odgrywanie & Występy, Przekonywanie & Dyplomacja, Targowanie, Wiedza o Świecie, Zastraszanie & Przesłuchiwanie, Zbieranie Informacji)",
      combat: {
        pending: [
          { need: "missingCost", note: "2 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "większa klątwa",
        Koszt: "2 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_niesmiertelnosc",
      kind: "ability",
      name: "Umowa: Nieśmiertelność",
      page: 439,
      text: "Istota która podpisała Umowę dzięki mocy Pracodawcy nagina prawa życia i śmierci. Istota po zawarciu paktu pada nieprzytomna dopiero posiadając –(1/2 poziomu) punktów Życia. Istota przestaje się starzeć i nie może umrzeć z przyczyn naturalnych. Umiera dopiero od obrażeń równych dwukrotności swojego maksymalnego Życia.",
      combat: {
        ways: [
          { id: "zycie_prawnika", label: "4 maksymalnego Życia Prawnika" },
          {
            id: "ofiara",
            label: "Życie innej istoty",
            bonuses: [
              {
                kind: "reminder",
                note: "Ofiara musi być inteligentną osobą posiadającą duszę.",
              },
            ],
          },
        ],
        pending: [
          {
            need: "missingCost",
            note: "Koszt 8 SP i ewentualna utrata 4 maksymalnego Życia Prawnika.",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "większa klątwa",
        Koszt:
          "8 SP, 4 maksymalnego zdrowia Prawnika bądź życie innej, inteligentnej osoby posiadającej duszę",
        "Czas rzucania": "darmowe",
        "Czas działania": "nieokreślone",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_usmiech_losu",
      kind: "ability",
      name: "Umowa: Uśmiech Losu",
      page: 440,
      text: "Istota która podpisała Umowę otrzymuje szansę, że los uśmiechnie się do niej bardziej niż zwykle. Kiedy wykonasz rzut na sukces, możesz wybrać by obniżyć wartość rzutu o 10. Efekt może wywołać trafienie krytyczne; może zanegować efekty krytycznej porażki. Efektu można użyć maksymalnie 3 razy, maksymalnie w ciągu kolejnych 24 godzin.",
      combat: {
        pending: [
          { need: "missingCost", note: "3 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 1,
      fields: {
        Typ: "większa klątwa",
        Koszt: "3 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_obietnica_ochrony",
      kind: "ability",
      name: "Umowa: Obietnica Ochrony",
      page: 440,
      text: "Istota podpisuje Umowę, na mocy której Prawnik zobowiązuje się bronić jej i zaleczać jej rany. W czasie trwania Umowy, Czarnoksiężnik może rzucać na tą istotę „[[Mniejsze Nieczyste Uzdrowienie|ability:ksiega_paktow:umowa_obietnica_mniejszej_ochrony_2]]”, lub „[[Nieczyste Uzdrowienie|ability:ksiega_paktow:umowa_obietnica_ochrony_2]]”. Czarnoksiężnik zobowiązuje się utrzymywać się wartość Życia swego interesanta na jak najwyższym poziomie i postępować najlepiej jak potrafi, by ten uniknął śmierci.",
      combat: {
        pending: [
          { need: "missingCost", note: "3 SP (Szczodrość Pracodawcy)." },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Przez 24 godziny możesz używać obu Nieczystych Uzdrowień na podpisującym.",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 1,
      fields: {
        Typ: "większa klątwa",
        Koszt: "3 SP",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_obietnica_ochrony_2",
      kind: "ability",
      name: "Nieczyste Uzdrowienie",
      page: 440,
      text: "Uzdrawiasz cel w zasięgu korzystając ze swojej Energii i siły życiowej. Można użyć jedynie na celu objętym „[[Umowa: Obietnica Ochrony|ability:ksiega_paktow:umowa_obietnica_ochrony]]”.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Można użyć tylko na celu objętym Obietnicą Ochrony.",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      fields: {
        Typ: "natychmiastowe",
        "Wartość leczenia": "1d10+1/10 INT",
        Koszt: "3 Energii, 2 Życia",
        "Czas działania": "24 godziny",
        Zasięg: "10+1/20 INT",
        Szansa: "91%",
      },
      mechanicsCurated: {
        castTime: {
          turns: 1,
        },
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
          {
            resource: "health",
            amount: 2,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
      },
    },
    {
      id: "ability:ksiega_paktow:umowa_wzmocnienie_potegi",
      kind: "ability",
      name: "Umowa: Wzmocnienie Potęgi",
      page: 440,
      text: "Istota która podpisała Umowę staje się awatarem Pracodawcy. Wszystkie obrażenia zadawane przez istotę wzrastają o 1, jej maksymalna Energia wzrasta o 5, szansa na trafienie krytyczne wzrasta o 2, a szansa na trafienie istot przywołanych przez istotę podpisującą umowę o 5. Może otrzymać dodatkowe cechy i elementy wyglądu, zależnie od Patrona. Po upływie 24 godzin, Patron opuszcza ciało istoty, żywiąc się na stałe Życiem istoty.",
      combat: {
        pending: [
          { need: "missingCost", note: "5 SP (Szczodrość Pracodawcy)." },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 1,
      fields: {
        Typ: "większa klątwa",
        Koszt: "5 SP, 2 maksymalnego Życia istoty (po 24 godzinach)",
        "Czas rzucania": "darmowe",
        "Czas działania": "24 godziny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
    },
  ],
};

export default data;
