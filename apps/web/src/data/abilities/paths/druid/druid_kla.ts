import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_DRUID_KLA_ABILITIES = {
  wezowe_formy: {
    id: "path:druid:druid_kla:wezowe_formy",
    name: "Wężowe Formy",
    description: `„Forma Kota” zmienia się w Formę Kobry. W tej formie trafienia krytyczne nakładają Jad Węża, która zada celowi na początku jego tury 1d4 prawdziwych obrażeń (utrzymuje się przez 2 kolejne tury celu). 

„Forma Niedźwiedzia” zmienia się w „Formę Żmiji”, zwiększając szansę na Unik o 5 i zapewniając Ochronę (10). 

Każda z form zapewnia również podstawowe efekty Formy Kota i Niedźwiedzia, oraz umożliwia użycie talentu „Strzał Kobry” łowcy jako strzał bronią miotaną (szansa BS+MBB+5) podczas przebywania w obu formach. Obrażenia w czasie „Strzału Kobry” równe są wartości Jadu Węża, oraz liczą się jako objęcie istoty tym jadem (na potrzeby synergii).

„Strzał Kobry” (aktywna) – wystrzeliwujesz we wroga zatruty pocisk. Zadaje on 1d6 prawdziwych obrażeń przy kontakcie. Jeśli obrażenia wyniosły 4, 5 lub 6, nakłada dodatkowo na wroga truciznę (klątwę), która zada mu na początku jego tury 2 punkty prawdziwych obrażeń(utrzymuje się przez okres 2 kolejnych tur celu). 
Można użyć raz na 3 tury. 

Typ: strzał
Czas rzucania: darmowe
Koszt: 3 Energii
Szansa: BS + MBS + 5`,
    isPassive: true,
    puCost: 0,
  },
  moc_natury: {
    id: "path:druid:druid_kla:moc_natury",
    name: "Moc natury",
    description:
      "Zyskujesz dostęp do 1-wszego i 2-giego kręgu Księgi Wiatru Szamana. Otrzymujesz zdolność „Pocisk Błyskawic” z tej księgi.",
    isPassive: true,
    puCost: 0,
  },
  placzace_weze: {
    id: "path:druid:druid_kla:placzace_weze",
    name: "Plączące węże",
    description:
      "Zdolności „Żywe Korzenie”, „Oplątujące Korzenie” i „Strefa Korzeni” oplątują wrogów wężami zamiast korzeni, nakładając Jad Węża przy trafieniu. Obrażenia te nie powodują przerwania Spętania.",
    isPassive: true,
    puCost: 0,
  },
  grom_z_jasnego_nieba: {
    id: "path:druid:druid_kla:grom_z_jasnego_nieba",
    name: "Grom z jasnego nieba",
    description:
      "Po użyciu zdolności „Słoneczny Blask” lub „Księżycowy Ogień”, możesz rzucić „Pocisk Błyskawic” w tej turze za 0,5 tury. Na poziomie 10-tym można użyć Rozwidlonej Błyskawicy zamiast Pocisku Błyskawic.",
    isPassive: true,
    puCost: 0,
  },
  druidyczny_sen: {
    id: "path:druid:druid_kla:druidyczny_sen",
    name: "Druidyczny Sen",
    description:
      "Wywołujesz Uśpienie (10) u wybranej istoty. Można użyć raz na 5 tur na celu.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: UM+10\nZasięg: 12 j.",
    isPassive: false,
    puCost: 0,
  },
  dusiciel: {
    id: "path:druid:druid_kla:dusiciel",
    name: "Dusiciel",
    description:
      "Gdy znajdujesz się w Formie Kobry lub Żmiji, po skutecznym ataku możesz wykonać darmowy rzut na „Sztuki Walki”, by owinąć się wokół swojej ofiary, powodując Spętanie jej oraz siebie (do czasu wyswobodzenia się ofiary, lub gdy puścisz ją za 0,5 tury). Zadanie obrażeń nie przerywa tego Spętania.",
    isPassive: true,
    puCost: 0,
  },
  weze_to_musza_byc_weze: {
    id: "path:druid:druid_kla:weze_to_musza_byc_weze",
    name: "Węże, to muszą być węże",
    description:
      "Otrzymujesz zdolność „Sadzonka”. Zamiast Sadzonek, zdolność przyzywa śpiące Węże o tych samych statystykach, których zasięg ruchu wynosi 4/7/-, a po zadaniu obrażeń, nakładają Jad Węża.",
    isPassive: true,
    puCost: 0,
  },
  zwinne_wicie: {
    id: "path:druid:druid_kla:zwinne_wicie",
    name: "Zwinne wicie",
    description:
      "Gdy znajdujesz się w Formie Kobry lub Żmiji, twój zasięg ruchów zwiększa się o +1/+1/+1, jak również nie wywołujesz Ataków Okazji.",
    isPassive: true,
    puCost: 0,
  },
  paraliz: {
    id: "path:druid:druid_kla:paraliz",
    name: "Paraliż",
    description:
      "Zadanie obrażeń zdolnością z Księgi Wiatru Szamana istocie objętą Jadem Węża przedłuży czas działania Jadu o 1 turę oraz nałoży Spętanie.",
    isPassive: true,
    puCost: 0,
  },
  gruczoly_jadowe: {
    id: "path:druid:druid_kla:gruczoly_jadowe",
    name: "Gruczoły Jadowe",
    description: "Zwiększa obrażenia Jadu Węża do 1d6.",
    isPassive: true,
    puCost: 0,
  },
  objecia_koszmaru: {
    id: "path:druid:druid_kla:objecia_koszmaru",
    name: "Objęcia Koszmaru",
    description:
      "Wyzwalasz potężną Energię wypaczonego Szmaragdowego Koszmaru, wykrzywiając okoliczną naturę i mutując zwierzęta. Obejmujesz Uśpieniem (10) wszystkie istoty w zasięgu 10 j., nie licząc siebie i twoich istot przywołanych. Istoty śniące otrzymują 1d8+2 prawdziwych obrażeń i 1 Szaleństwa na początku swojej tury. Można użyć raz na dzień.\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nSzansa: UM-10\nKoszt: 10 Energii",
    isPassive: false,
    puCost: 0,
  },
  oczyszczony_druid_kla: {
    id: "path:druid:druid_kla:oczyszczony_druid_kla",
    name: "Oczyszczony Druid Kła",
    description:
      "Wypierasz moce Koszmaru, skupiając się na swoim przeznaczeniu – przywracaniu natury do swojej świetności. Wokół Ciebie (10 j.) wyrastają kwiaty, krzewy, ziemia staje się żyzna, a źródła czyste. Wszystkie istoty na obszarze odzyskują 2d4 Życia i 1d4 Energii przez kolejne 3 tury. Przywołujesz 2d4 uśpionych Sadzonek oraz 1d4 Drzewców na okres 10 tur. Można użyć raz na dzień.\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nSzansa: UM-10\nKoszt: 10 Energii",
    isPassive: false,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
