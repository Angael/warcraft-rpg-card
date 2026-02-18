import type { ClassPathDefinition } from "@/data/paths/types";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";

export const PATH_DRUID_DRUID_KLA: ClassPathDefinition = {
  classId: CLASS_ID.druid,
  pathId: CLASS_PATH_ID.druid_druid_kla,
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
};
