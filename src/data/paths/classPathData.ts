import type { PathDecisionOption } from "@/types/classProgression";

export interface ClassPathDecisionDefinition {
  level: number;
  chooseCount: number;
  prompt: string;
  options: PathDecisionOption[];
}

export interface ClassPathDefinition {
  className: string;
  pathName: string;
  decisions: ClassPathDecisionDefinition[];
}

export const CLASS_PATH_DEFINITIONS: ClassPathDefinition[] = [
  {
    className: "Wojownik",
    pathName: "Gladiator",
    decisions: [
      {
        level: 1,
        chooseCount: 1,
        prompt: "Poziom 1: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "zawodowiec",
            title: "Zawodowiec",
            description:
              "Zwiększa Siłę (STR) o 4. Rozpoczynasz z umiejętnością „Parada (2)”.",
            grants: {
              statBonuses: { STR: 4 },
              skills: [{ name: "Parada", rank: 2 }],
            },
          },
          {
            optionId: "niewolnik",
            title: "Niewolnik",
            description:
              "Zwiększa Żywotność (STA) o 4. Rozpoczynasz z umiejętnością „Wytrzymałość (2)”.",
            grants: {
              statBonuses: { STA: 4 },
              skills: [{ name: "Wytrzymałość", rank: 2 }],
            },
          },
          {
            optionId: "awanturnik",
            title: "Awanturnik",
            description:
              "Zwiększa Charyzmę (CHA) o 6. Rozpoczynasz z umiejętnością „Sztuki Walki (2)”.",
            grants: {
              statBonuses: { CHA: 6 },
              skills: [{ name: "Sztuki Walki", rank: 2 }],
            },
          },
        ],
      },
      {
        level: 4,
        chooseCount: 1,
        prompt: "Poziom 4: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "spec-miecze",
            title: "Specjalizacja: Miecze",
            description:
              "Kiedy korzystasz z samych mieczy, twoje szanse na Paradę i Unik rosną o 4+1/20 WS.",
            grants: {
              abilities: [
                {
                  name: "Specjalizacja: Miecze",
                  description:
                    "Kiedy korzystasz z samych mieczy, twoje szanse na Paradę i Unik rosną o 4+1/20 WS.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "spec-mloty",
            title: "Specjalizacja: Młoty",
            description:
              "Kiedy wykonujesz atak podstawowy młotem, jego obrażenia penetrują dodatkowo 1 punkt Pancerza.",
            grants: {
              abilities: [
                {
                  name: "Specjalizacja: Młoty",
                  description:
                    "Kiedy wykonujesz atak podstawowy młotem, jego obrażenia penetrują dodatkowo 1 punkt Pancerza.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "spec-topory",
            title: "Specjalizacja: Topory",
            description:
              "Atak podstawowy przy użyciu topora, który trafił w zakresie 01-08, będzie zadawał 200% obrażeń.",
            grants: {
              abilities: [
                {
                  name: "Specjalizacja: Topory",
                  description:
                    "Atak podstawowy przy użyciu topora, który trafił w zakresie 01-08, będzie zadawał 200% obrażeń.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "spec-drzewcowa",
            title: "Specjalizacja: Broń Drzewcowa",
            description:
              "Ataki podstawowe wyprowadzone przy pomocy broni drzewcowej mogą być wyprowadzane w cele w zasięgu 2,5 jednostki.",
            grants: {
              abilities: [
                {
                  name: "Specjalizacja: Broń Drzewcowa",
                  description:
                    "Ataki podstawowe wyprowadzone przy pomocy broni drzewcowej mogą być wyprowadzane w cele w zasięgu 2,5 jednostki.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 7,
        chooseCount: 1,
        prompt: "Poziom 7: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "spec-tarcze",
            title: "Specjalizacja: Tarcze",
            description:
              "Jeśli korzystasz z tarczy, jej szansa na blok rośnie o 5, a twój Pancerz o 1.",
            grants: {
              abilities: [
                {
                  name: "Specjalizacja: Tarcze",
                  description:
                    "Jeśli korzystasz z tarczy, jej szansa na blok rośnie o 5, a twój Pancerz o 1.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "blizniacze-ostrza",
            title: "Specjalizacja: Bliźniacze Ostrza",
            description:
              "Jeśli oba twoje ataki podstawowe trafiły, możesz wyprowadzić kolejny atak podstawowy ze zmniejszoną szansą trafienia.",
            grants: {
              abilities: [
                {
                  name: "Specjalizacja: Bliźniacze Ostrza",
                  description:
                    "Jeśli oba twoje ataki podstawowe trafiły, możesz wyprowadzić kolejny atak podstawowy ze zmniejszoną szansą trafienia.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "wielkie-ostrze",
            title: "Specjalizacja: Wielkie Ostrze",
            description:
              "Jeśli korzystasz z jednej broni dwuręcznej, obrażenia „Heroicznego Ciosu” rosną.",
            grants: {
              abilities: [
                {
                  name: "Specjalizacja: Wielkie Ostrze",
                  description:
                    "Jeśli korzystasz z jednej broni dwuręcznej, obrażenia „Heroicznego Ciosu” rosną.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "ulubieniec-tlumu",
            title: "Ulubieniec Tłumu",
            description:
              "Użycie okrzyku bojowego zwiększa obrażenia kolejnego trafionego ataku podstawowego lub szarży.",
            grants: {
              abilities: [
                {
                  name: "Ulubieniec Tłumu",
                  description:
                    "Użycie okrzyku bojowego zwiększa obrażenia kolejnego trafionego ataku podstawowego lub szarży.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 11,
        chooseCount: 2,
        prompt: "Poziom 11: Wybierz 2 z poniższych",
        options: [
          {
            optionId: "plus2-cecha",
            title: "+2 do wybranej Cechy",
            description: "Wybierz cechę, która rośnie o +2.",
            parameters: [
              {
                parameterId: "selectedCharacteristic",
                label: "Wybierz cechę",
                kind: "characteristic",
              },
            ],
            grants: {
              selectedCharacteristicBonuses: [
                { parameterId: "selectedCharacteristic", amount: 2 },
              ],
            },
          },
          {
            optionId: "bonus-gniew-start",
            title: "Dodatkowy punkt Gniewu na start walki",
            description: "Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu.",
            grants: {
              abilities: [
                {
                  name: "Dodatkowy punkt Gniewu na start walki",
                  description:
                    "Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "minus1zycia-plus5cecha",
            title: "-1 Życia, +5 wybranej Cechy",
            description: "Kosztem 1 Życia zwiększasz wybraną cechę o 5.",
            parameters: [
              {
                parameterId: "selectedCharacteristic",
                label: "Wybierz cechę",
                kind: "characteristic",
              },
            ],
            grants: {
              resourceMaxBonuses: { health: -1 },
              selectedCharacteristicBonuses: [
                { parameterId: "selectedCharacteristic", amount: 5 },
              ],
            },
          },
          {
            optionId: "plus4-cha",
            title: "+4 CHA",
            description: "Zwiększa Charyzmę o 4.",
            grants: {
              statBonuses: { CHA: 4 },
            },
          },
        ],
      },
      {
        level: 16,
        chooseCount: 1,
        prompt: "Poziom 16: Otrzymujesz:",
        options: [
          {
            optionId: "mistrz-areny-plus2str-plus2cha",
            title: "Mistrz Areny, +2 STR, +2 CHA",
            description:
              "Jeśli w promieniu 8-1/10 CHA [min. 2,5 j.] jest tylko jeden wróg, twoja szansa na wszystkie akcje wymierzone przeciw niemu rośnie o 6, a także generujesz dodatkowo 1 punkt Gniewu na koniec tury. Zwiększa STR o 2 i CHA o 2.",
            grants: {
              statBonuses: { STR: 2, CHA: 2 },
              abilities: [
                {
                  name: "Mistrz Areny",
                  description:
                    "Jeśli w promieniu 8-1/10 CHA [min. 2,5 j.] jest tylko jeden wróg, twoja szansa na wszystkie akcje wymierzone przeciw niemu rośnie o 6, a także generujesz dodatkowo 1 punkt Gniewu na koniec tury.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 22,
        chooseCount: 1,
        prompt: "Poziom 22: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "ostrze-gniewu",
            title: "Ostrze Gniewu",
            description:
              "Ataki podstawowe generują dodatkowo 1 punkt Gniewu i utrudniają Paradę przeciwnika.",
            grants: {
              abilities: [
                {
                  name: "Ostrze Gniewu",
                  description:
                    "Ataki podstawowe generują dodatkowo 1 punkt Gniewu i utrudniają Paradę przeciwnika.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "rozdzierajace-uderzenia",
            title: "Rozdzierające Uderzenia",
            description:
              "Kolejne ataki podstawowe mogą ignorować pancerz celu, z limitem kumulacji.",
            grants: {
              abilities: [
                {
                  name: "Rozdzierające Uderzenia",
                  description:
                    "Kolejne ataki podstawowe mogą ignorować pancerz celu, z limitem kumulacji.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    className: "Łotr",
    pathName: "Truciciel",
    decisions: [
      {
        level: 1,
        chooseCount: 1,
        prompt: "Poziom 1: Otrzymujesz:",
        options: [
          {
            optionId: "truciciel-podstawy",
            title: "Podstawy Truciciela",
            description:
              "Podstawy Alchemii (dostęp do Księgi Tajemnic Alchemicznych, pasywna zdolność „Herbalizm” i 2 wybrane mikstury 1. Kręgu), zdolność „Trucizny na Bronie” z Księgi Zabójstwa Łotra, Trwałe Trucizny (trucizny utrzymują się przez godzinę, limit ataków/strzałów bez zmian), +3 AGY i +4 INT.",
            grants: {
              statBonuses: { AGY: 3, INT: 4 },
              abilities: [
                {
                  name: "Podstawy Alchemii",
                  description:
                    "Otrzymujesz dostęp do Księgi Tajemnic Alchemicznych, zdolność pasywną „Herbalizm” z tejże Księgi oraz 2 wybrane mikstury 1-wszego Kręgu z tej Księgi.",
                  isPassive: true,
                },
                {
                  name: "Trucizny na Bronie",
                  description:
                    "Otrzymujesz zdolność „Trucizny na Bronie” z Księgi Zabójstwa Łotra.",
                  isPassive: false,
                },
                {
                  name: "Trwałe Trucizny",
                  description:
                    "Trucizny wyprodukowane przez „Trucizny na Bronie” nie przestają działać już po okresie 1 minuty, a zamiast tego utrzymują się przez godzinę – limit ataków/strzałów nie zmienia się.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 4,
        chooseCount: 1,
        prompt: "Poziom 4: Otrzymujesz:",
        options: [
          {
            optionId: "truciciel-zestaw-malego-alchemika",
            title: "Zestaw Małego Alchemika",
            description:
              "Otrzymujesz dodatkową pulę Punktów Przygotowania o wartości 1+1/20 INT (tylko na wytwarzanie trucizn i w ramach „Herbalizmu”) oraz +2 wybrane mikstury pierwszego poziomu.",
            grants: {
              abilities: [
                {
                  name: "Zestaw Małego Alchemika",
                  description:
                    "Otrzymujesz dodatkową pulę Punktów Przygotowania o wartości 1+1/20 INT. Pula ta może być wykorzystana jedynie na wytwarzanie trucizn i w ramach „Herbalizmu”.",
                  isPassive: true,
                },
                {
                  name: "Dodatkowe mikstury (1. poziom)",
                  description:
                    "Otrzymujesz +2 wybrane mikstury pierwszego poziomu.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 9,
        chooseCount: 1,
        prompt: "Poziom 9: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "truciciel-dlugotrwale-trucizny",
            title: "Długotrwałe Trucizny",
            description:
              "Od teraz efekt „Trucizny na Bronie” obejmuje 10 ataków podstawowych bronią do walki wręcz lub 10 sztuk amunicji.",
            grants: {
              abilities: [
                {
                  name: "Długotrwałe Trucizny",
                  description:
                    "Od teraz efekt „Trucizny na Bronie” obejmuje 10 ataków podstawowych bronią do walki wręcz lub 10 sztuk amunicji.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "truciciel-wytrwaly-zielarz",
            title: "Wytrwały Zielarz",
            description:
              "Otrzymujesz +3 INT. Dodatkowo możesz poznać 1 wybraną miksturę 1-wszego poziomu i 1 miksturę 2-giego poziomu.",
            grants: {
              statBonuses: { INT: 3 },
              abilities: [
                {
                  name: "Wytrwały Zielarz",
                  description:
                    "Dodatkowo możesz poznać 1 wybraną miksturę 1-wszego poziomu i 1 miksturę 2-giego poziomu.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 13,
        chooseCount: 1,
        prompt: "Poziom 13: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "truciciel-lepsze-trucizny",
            title: "Lepsze Trucizny",
            description:
              "Wzmacnia wykonane trucizny: Przeciwkrzepliwa obniża dodatkowo Odporność na Magię celu o 1/20 INT; Dezorientacji obniża szansę na sukces akcji i reakcji celu o 5+1/10 INT (zamiast 5); Martwicza zwiększa obrażenia do 1+1/15 INT; Niestabilnej Magii po 2 trafieniach/strzałach w 1 turze zadaje dodatkowo 1d4 obrażeń prawdziwych [Magia Tajemna].",
            grants: {
              abilities: [
                {
                  name: "Lepsze Trucizny",
                  description:
                    "Trucizny jakie wykonujesz są potężniejsze. Ich siła rośnie: Przeciwkrzepliwa obniża dodatkowo Odporność na Magię celu o 1/20 INT; Dezorientacji obniża szansę na sukces akcji i reakcji celu o 5+1/10 INT (zamiast 5); Martwicza obrażenia rosną do 1+1/15 INT; Niestabilnej Magii: jeśli cel otrzymał w czasie 1 tury 2 ataki/strzały podstawowe z broni wzmocnionej tą trucizną, cel otrzyma dodatkowo 1d4 obrażeń prawdziwych [Magia Tajemna].",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "truciciel-prawdziwy-alchemik",
            title: "Prawdziwy Alchemik",
            description:
              "Otrzymujesz dostęp do 3-ciego Kręgu Księgi Tajemnic Alchemicznych i 3 PU do wydania na zawartość tej Księgi.",
            grants: {
              abilities: [
                {
                  name: "Prawdziwy Alchemik",
                  description:
                    "Otrzymujesz dostęp do 3-ciego Kręgu Księgi Tajemnic Alchemicznych. Otrzymujesz 3 PU do wydania na zawartość tejże Księgi.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 16,
        chooseCount: 1,
        prompt: "Poziom 16: Otrzymujesz:",
        options: [
          {
            optionId: "truciciel-zatruta-precyzja-i-premie",
            title: "Zatruta Precyzja i premie alchemiczne",
            description:
              "Zatruta Precyzja: ataki i strzały podstawowe objęte efektem jednej z trucizn zyskują +2% szansy na trafienie krytyczne. Dodatkowo: +2 do trzech wybranych Cech, +2 wybrane mikstury drugiego poziomu i +1 wybrana mikstura trzeciego poziomu (nawet jeśli nie wybrano „Prawdziwy Alchemik”).",
            parameters: [
              {
                parameterId: "selectedCharacteristicA",
                label: "Wybierz cechę (+2, wybór 1/3)",
                kind: "characteristic",
              },
              {
                parameterId: "selectedCharacteristicB",
                label: "Wybierz cechę (+2, wybór 2/3)",
                kind: "characteristic",
              },
              {
                parameterId: "selectedCharacteristicC",
                label: "Wybierz cechę (+2, wybór 3/3)",
                kind: "characteristic",
              },
            ],
            grants: {
              selectedCharacteristicBonuses: [
                { parameterId: "selectedCharacteristicA", amount: 2 },
                { parameterId: "selectedCharacteristicB", amount: 2 },
                { parameterId: "selectedCharacteristicC", amount: 2 },
              ],
              abilities: [
                {
                  name: "Zatruta Precyzja",
                  description:
                    "Ataki i strzały podstawowe, które objęte są efektem jednej z trucizn, zyskują +2% szansy na trafienie krytyczne.",
                  isPassive: true,
                },
                {
                  name: "Dodatkowe mikstury (2. i 3. poziom)",
                  description:
                    "Otrzymujesz +2 wybrane mikstury drugiego poziomu oraz +1 wybraną miksturę trzeciego poziomu (nawet jeśli nie wybrano „Prawdziwy Alchemik”).",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 21,
        chooseCount: 1,
        prompt: "Poziom 21: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "truciciel-przygotowany-truciciel",
            title: "Przygotowany Truciciel",
            description:
              "Podwaja pulę Punktów Przygotowania z „Zestawu Małego Alchemika”. Na początku walki możesz zużyć 1 Punkt Przygotowania, by zatruć do 4 broni (swoich lub sojuszników do 10 j.) dowolnymi truciznami bez pobierania ich z ekwipunku. Raz na dzień.",
            grants: {
              abilities: [
                {
                  name: "Przygotowany Truciciel",
                  description:
                    "Podwaja pulę Punktów Przygotowania zapewnianą przez „Zestaw Małego Alchemika”. Na początku walki możesz zużyć 1 Punkt Przygotowania, by zatruć do 4 broni (swoich lub sojuszników w zasięgu do 10 j.) dowolnymi truciznami. Zdolność ta nie pobiera trucizn z twojego ekwipunku. Zdolności można użyć raz na dzień.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "truciciel-niesamowity-konsument",
            title: "Niesamowity Konsument",
            description:
              "Otrzymujesz talent „Częsty Konsument” (albo +2 PU, jeśli już go posiadasz). Bonus 50% do skuteczności przywracania Życia i Energii obejmuje także każdą istotę pijącą stworzone przez ciebie mikstury.",
            grants: {
              abilities: [
                {
                  name: "Niesamowity Konsument",
                  description:
                    "Otrzymujesz talent „Częsty Konsument” (jeśli już go posiadasz, otrzymujesz zamiast tego +2 PU). Bonus 50% do skuteczności przywracania Życia i Energii obejmuje też każdą istotę, która pije stworzone przez Ciebie Mikstury.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    className: "Druid",
    pathName: "Druid Kła",
    decisions: [
      {
        level: 1,
        chooseCount: 1,
        prompt: "Poziom 1: Otrzymujesz:",
        options: [
          {
            optionId: "druid-kla-formy-i-moc",
            title: "Wężowe Formy i Moc Natury",
            description:
              "„Forma Kota” zmienia się w Formę Kobry, a „Forma Niedźwiedzia” w Formę Żmiji (z pełnym opisem efektów Jadu Węża, Uniku, Ochrony i synergii ze „Strzałem Kobry”). Otrzymujesz też dostęp do 1. i 2. kręgu Księgi Wiatru Szamana oraz zdolność „Pocisk Błyskawic”. Dodatkowo: +5 INT, +2 AGY, -2 SPT.",
            grants: {
              statBonuses: { INT: 5, AGY: 2, SPT: -2 },
              abilities: [
                {
                  name: "Wężowe Formy",
                  description:
                    "„Forma Kota” zmienia się w Formę Kobry. W tej formie trafienia krytyczne nakładają Jad Węża, która zada celowi na początku jego tury 1d4 prawdziwych obrażeń (utrzymuje się przez 2 kolejne tury celu). „Forma Niedźwiedzia” zmienia się w „Formę Żmiji”, zwiększając szansę na Unik o 5 i zapewniając Ochronę (10). Każda z form zapewnia również podstawowe efekty Formy Kota i Niedźwiedzia, oraz umożliwia użycie talentu „Strzał Kobry” łowcy jako strzał bronią miotaną (szansa BS+MBB+5) podczas przebywania w obu formach. Obrażenia w czasie „Strzału Kobry” równe są wartości Jadu Węża, oraz liczą się jako objęcie istoty tym jadem (na potrzeby synergii).",
                  isPassive: true,
                },
                {
                  name: "Moc natury",
                  description:
                    "Zyskujesz dostęp do 1-wszego i 2-giego kręgu Księgi Wiatru Szamana. Otrzymujesz zdolność „Pocisk Błyskawic” z tej księgi.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 4,
        chooseCount: 1,
        prompt: "Poziom 4: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "druid-kla-placzace-weze",
            title: "Plączące węże",
            description:
              "„Żywe Korzenie”, „Oplątujące Korzenie” i „Strefa Korzeni” oplątują wrogów wężami zamiast korzeni, nakładając Jad Węża przy trafieniu; obrażenia te nie przerywają Spętania.",
            grants: {
              abilities: [
                {
                  name: "Plączące węże",
                  description:
                    "Zdolności „Żywe Korzenie”, „Oplątujące Korzenie” i „Strefa Korzeni” oplątują wrogów wężami zamiast korzeni, nakładając Jad Węża przy trafieniu. Obrażenia te nie powodują przerwania Spętania.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "druid-kla-grom-z-jasnego-nieba",
            title: "Grom z jasnego nieba",
            description:
              "Po użyciu „Słoneczny Blask” lub „Księżycowy Ogień”, możesz rzucić „Pocisk Błyskawic” w tej turze za 0,5 tury. Na 10. poziomie można użyć Rozwidlonej Błyskawicy zamiast Pocisku Błyskawic.",
            grants: {
              abilities: [
                {
                  name: "Grom z jasnego nieba",
                  description:
                    "Po użyciu zdolności „Słoneczny Blask” lub „Księżycowy Ogień”, możesz rzucić „Pocisk Błyskawic” w tej turze za 0,5 tury. Na poziomie 10-tym można użyć Rozwidlonej Błyskawicy zamiast Pocisku Błyskawic.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 9,
        chooseCount: 1,
        prompt: "Poziom 9: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "druid-kla-druidyczny-sen",
            title: "Druidyczny Sen",
            description:
              "Wywołujesz Uśpienie (10) u wybranej istoty. Można użyć raz na 5 tur na celu. [Typ: natychmiastowe; Czas rzucania: 0,5 tury; Koszt: 2 Energii; Szansa: UM+10; Zasięg: 12 j.]",
            grants: {
              abilities: [
                {
                  name: "Druidyczny Sen",
                  description:
                    "Wywołujesz Uśpienie (10) u wybranej istoty. Można użyć raz na 5 tur na celu. [Typ: natychmiastowe; Czas rzucania: 0,5 tury; Koszt: 2 Energii; Szansa: UM+10; Zasięg: 12 j.]",
                  isPassive: false,
                },
              ],
            },
          },
          {
            optionId: "druid-kla-dusiciel",
            title: "Dusiciel",
            description:
              "W Formie Kobry lub Żmiji po skutecznym ataku możesz wykonać darmowy rzut na „Sztuki Walki”, by owinąć się wokół ofiary, powodując Spętanie jej i siebie (do wyswobodzenia lub puszczenia za 0,5 tury); zadanie obrażeń nie przerywa Spętania.",
            grants: {
              abilities: [
                {
                  name: "Dusiciel",
                  description:
                    "Gdy znajdujesz się w Formie Kobry lub Żmiji, po skutecznym ataku możesz wykonać darmowy rzut na „Sztuki Walki”, by owinąć się wokół swojej ofiary, powodując Spętanie jej oraz siebie (do czasu wyswobodzenia się ofiary, lub gdy puścisz ją za 0,5 tury). Zadanie obrażeń nie przerywa tego Spętania.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 12,
        chooseCount: 1,
        prompt: "Poziom 12: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "druid-kla-weze-to-musza-byc-weze",
            title: "Węże, to muszą być węże",
            description:
              "Otrzymujesz zdolność „Sadzonka”, która przyzywa śpiące Węże zamiast Sadzonek (te same statystyki, ruch 4/7/-, po zadaniu obrażeń nakładają Jad Węża).",
            grants: {
              abilities: [
                {
                  name: "Węże, to muszą być węże",
                  description:
                    "Otrzymujesz zdolność „Sadzonka”. Zamiast Sadzonek, zdolność przyzywa śpiące Węże o tych samych statystykach, których zasięg ruchu wynosi 4/7/-, a po zadaniu obrażeń, nakładają Jad Węża.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "druid-kla-zwinne-wicie",
            title: "Zwinne wicie",
            description:
              "W Formie Kobry lub Żmiji twój zasięg ruchu zwiększa się o +1/+1/+1 i nie wywołujesz Ataków Okazji.",
            grants: {
              abilities: [
                {
                  name: "Zwinne wicie",
                  description:
                    "Gdy znajdujesz się w Formie Kobry lub Żmiji, twój zasięg ruchów zwiększa się o +1/+1/+1, jak również nie wywołujesz Ataków Okazji.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 17,
        chooseCount: 1,
        prompt: "Poziom 17: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "druid-kla-paraliz",
            title: "Paraliż",
            description:
              "Zadanie obrażeń zdolnością z Księgi Wiatru Szamana istocie objętej Jadem Węża przedłuża działanie Jadu o 1 turę i nakłada Spętanie.",
            grants: {
              abilities: [
                {
                  name: "Paraliż",
                  description:
                    "Zadanie obrażeń zdolnością z Księgi Wiatru Szamana istocie objętą Jadem Węża przedłuży czas działania Jadu o 1 turę oraz nałoży Spętanie.",
                  isPassive: true,
                },
              ],
            },
          },
          {
            optionId: "druid-kla-gruczoly-jadowe",
            title: "Gruczoły Jadowe",
            description: "Zwiększa obrażenia Jadu Węża do 1d6.",
            grants: {
              abilities: [
                {
                  name: "Gruczoły Jadowe",
                  description: "Zwiększa obrażenia Jadu Węża do 1d6.",
                  isPassive: true,
                },
              ],
            },
          },
        ],
      },
      {
        level: 22,
        chooseCount: 1,
        prompt: "Poziom 22: Wybierz 1 z poniższych",
        options: [
          {
            optionId: "druid-kla-objecia-koszmaru",
            title: "Objęcia Koszmaru",
            description:
              "Wyzwalasz energię wypaczonego Szmaragdowego Koszmaru: Uśpienie (10) wszystkich istot w 10 j. (bez ciebie i twoich przywołań), a śpiące cele otrzymują 1d8+2 prawdziwych obrażeń i 1 Szaleństwa na początku swojej tury. Raz na dzień. [Typ: natychmiastowe; Czas rzucania: 1 tura; Szansa: UM-10; Koszt: 10 Energii].",
            grants: {
              abilities: [
                {
                  name: "Objęcia Koszmaru",
                  description:
                    "Wyzwalasz potężną Energię wypaczonego Szmaragdowego Koszmaru, wykrzywiając okoliczną naturę i mutując zwierzęta. Obejmujesz Uśpieniem (10) wszystkie istoty w zasięgu 10 j., nie licząc siebie i twoich istot przywołanych. Istoty śniące otrzymują 1d8+2 prawdziwych obrażeń i 1 Szaleństwa na początku swojej tury. Można użyć raz na dzień. [Typ: natychmiastowe; Czas rzucania: 1 tura; Szansa: UM-10; Koszt: 10 Energii].",
                  isPassive: false,
                },
              ],
            },
          },
          {
            optionId: "druid-kla-oczyszczony-druid-kla",
            title: "Oczyszczony Druid Kła",
            description:
              "W promieniu 10 j. natura odradza się: istoty odzyskują 2d4 Życia i 1d4 Energii przez 3 tury, przyzywasz 2d4 uśpionych Sadzonek i 1d4 Drzewców na 10 tur. Raz na dzień. [Typ: natychmiastowe; Czas rzucania: 1 tura; Szansa: UM-10; Koszt: 10 Energii].",
            grants: {
              abilities: [
                {
                  name: "Oczyszczony Druid Kła",
                  description:
                    "Wypierasz moce Koszmaru, skupiając się na swoim przeznaczeniu – przywracaniu natury do swojej świetności. Wokół Ciebie (10 j.) wyrastają kwiaty, krzewy, ziemia staje się żyzna, a źródła czyste. Wszystkie istoty na obszarze odzyskują 2d4 Życia i 1d4 Energii przez kolejne 3 tury. Przywołujesz 2d4 uśpionych Sadzonek oraz 1d4 Drzewców na okres 10 tur. Można użyć raz na dzień. [Typ: natychmiastowe; Czas rzucania: 1 tura; Szansa: UM-10; Koszt: 10 Energii].",
                  isPassive: false,
                },
              ],
            },
          },
        ],
      },
    ],
  },
];
