import type { ClassTalentAbilityDefinition } from "./types";

export const WOJOWNIK_TALENT_ABILITIES = {
  straszliwy_okrzyk: {
    id: "class:talent:wojownik:straszliwy_okrzyk",
    name: "Straszliwy Okrzyk",
    description: `wojownik wywołuje test na Strach (0) u wybranego celu (nie siebie).
Jeśli postać posiądzie umiejętność „Zastraszanie (4)” efekt zamienia się na Strach (10). Można użyć raz
na 4 tury na cel. 

Typ: okrzyk
Czas rzucania: darmowe
Koszt: 2 Triumfu
Zasięg: 3+1/20 CHA,
Szansa: pewne`,
    isPassive: false,
    puCost: 0,
  },
  tratujaca_szarza: {
    id: "class:talent:wojownik:tratujaca_szarza",
    name: "Tratujaca Szarza",
    description: `kiedy wykonujesz akcję „Szarża” w prostej linii do przeciwnika, możesz stratować dzielące was jednostki, zadając im przy tym 1d4 obrażeń prawdziwych (efekt liczy się jako pewne, darmowe uderzenie, które może być zniweczone reakcją, jednak nie można wyprowadzić wobec niego kontrataków i zdolności pokrewnych). 
Obrażenia efektu rosną o +1d4 na poziomach 10-tym, 15-tym i 20-tym.`,
    isPassive: true,
    puCost: 0,
  },
  krzykacz: {
    id: "class:talent:wojownik:krzykacz",
    name: "Krzykacz",
    description: `Nadaje dostep do czterech okrzykow bojowych i zwieksza bazowa wartosc Triumfu 1. 
Jeśli posiadasz którąś z tych zdolności, jej koszt PU zostaje Ci zrefundowany.`,
    isPassive: true,
    puCost: 0,
  },
  bohaterski_wizerunek: {
    id: "class:talent:wojownik:bohaterski_wizerunek",
    name: "Bohaterski Wizerunek",
    description:
      "zwiększa wszystkie Cechy o 2+1/5 poziomu oraz zapewnia +0,5 Pancerza, jeśli postać nie nosi elementu pancerza na Głowie.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_furia: {
    id: "class:talent:wojownik:specjalizacja_furia",
    name: "Specjalizacja: Furia",
    description:
      "Odblokowuje Krag III Furii. Bonus szansy +5 do zdolnosci Furii.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_orez: {
    id: "class:talent:wojownik:specjalizacja_orez",
    name: "Specjalizacja: Orez",
    description:
      "Odblokowuje Krag III Oreza. Bonus szansy +5 do zdolnosci Oreza.",
    isPassive: true,
    puCost: 0,
  },
  specjalizacja_protekcja: {
    id: "class:talent:wojownik:specjalizacja_protekcja",
    name: "Specjalizacja: Protekcja",
    description:
      "Odblokowuje Krag III Protekcji. Bonus szansy +5 do zdolnosci Protekcji.",
    isPassive: true,
    puCost: 0,
  },
  zapas_gniewu: {
    id: "class:talent:wojownik:zapas_gniewu",
    name: "Zapas Gniewu",
    description: "rozpoczynasz walkę z trzema punktami Gniewu",
    isPassive: true,
    puCost: 0,
  },
  utrzymanie_pozycji: {
    id: "class:talent:wojownik:utrzymanie_pozycji",
    name: "Utrzymanie Pozycji",
    description: `jeśli nie poruszyłeś się w przeciągu tury, zyskujesz do końca
kolejnej swojej tury Ochronę (7).`,
    isPassive: true,
    puCost: 0,
  },
  smiala_szarza: {
    id: "class:talent:wojownik:smiala_szarza",
    name: "Smiala Szarza",
    description:
      "Pierwsza szarża wykonana w ciągu walki, ma zasięg zwiększony o 3 j., jak również jest o -15 trudniejsza do zniweczenia reakcją (nie darmowe reakcje).",
    isPassive: true,
    puCost: 0,
  },
  smoczy_ryk: {
    id: "class:talent:wojownik:smoczy_ryk",
    name: "Smoczy Ryk",
    description:
      "Okrzyki bojowe Wojownika powodują Rozbłysk, który zadaje wszystkim wrogom na polach przyległych do Wojownika 1d4+1/20 CHA obrażeń prawdziwych.",
    isPassive: true,
    puCost: 0,
  },
  empatyczny_gniew: {
    id: "class:talent:wojownik:empatyczny_gniew",
    name: "Empatyczny Gniew",
    description: `Kiedy jeden z twoich sojuszników umiera bądź traci przytomność, generujesz 3 Gniewu. 
Efekt może wystąpić maksymalnie raz za sojusznika na godzinę. Możesz użyć 1 punkt Gniewu, by najbliższa (w tej turze) umiejętność Zabezpieczenie Rany („Pierwsza Pomoc & Medycyna”) użyta wobec nieprzytomnego celu była akcją darmową o pewnym sukcesie. `,
    isPassive: true,
    puCost: 0,
  },
  heroiczna_szarza: {
    id: "class:talent:wojownik:heroiczna_szarza",
    name: "Heroiczna Szarza",
    description:
      "Sukces akcji „Szarża” pozwala Ci na zadanie jednego „Heroicznego Ciosu” bez kosztu Gniewu.",
    isPassive: true,
    puCost: 0,
  },
  rozbicie_czaszki: {
    id: "class:talent:wojownik:rozbicie_czaszki",
    name: "Rozbicie Czaszki",
    description: `Uderzasz swojego wroga w głowę, zadając mu 1d12+1/10 STR. Zadanie obrażeń wrogowi przy pomocy tej zdolności generuje 6 punkty Gniewu. Można użyć raz na 4 tury.

Typ: uderzenie
Koszt: brak
Czas rzucania: 1 tura
Szansa: WS + MBB + 5`,
    isPassive: false,
    puCost: 0,
  },
  triumfalny_okrzyk: {
    id: "class:talent:wojownik:triumfalny_okrzyk",
    name: "Triumfalny Okrzyk",
    description: `Możesz sprawić, by twój następny okrzyk, przywrócił Ci ilość punktów Triumfu równą ilości celów (nie więcej niż 4), jakie obejmie. 
Można użyć jako darmowej akcji pewnej raz na godzinę`,
    isPassive: false,
    puCost: 0,
  },
  drugi_oddech: {
    id: "class:talent:wojownik:drugi_oddech",
    name: "Drugi Oddech",
    description: `Jeśli nie otrzymałeś obrażeń od końca swojej ostatniej tury, na początku tury przywracasz sobie 2+1/10 STA punktów Życia. 
Dodatkowo w turze, w której efekt ten przywrócił Ci punkty Życia, zasięg twoich okrzyków jest zwiększony o 2. Nie działa kiedy jesteś nieprzytomny`,
    isPassive: true,
    puCost: 0,
  },
  smiertelnie_spokojny: {
    id: "class:talent:wojownik:smiertelnie_spokojny",
    name: "Smiertelnie Spokojny",
    description: `W obecnej turze koszt Gniewu wszystkich zdolności wynosi 0. W tej turze nie można używać Heroicznego Ciosu więcej niż raz. 
Można użyć raz na godzinę, jako darmowej akcji`,
    isPassive: false,
    puCost: 0,
  },
  prawdziwy_berserker: {
    id: "class:talent:wojownik:prawdziwy_berserker",
    name: "Prawdziwy Berserker",
    description: `Będąc w „Trybie Berserkera”, twoje ataki podstawowe zadają dodatkowo 1/20 STR obrażeń, a otrzymanie obrażeń generuje 2 punkty Gniewu (zamiast 1 punktu).
Próba wykonania akcji reakcji w tym trybie powoduje spadek szansy na sukces na wszystkie akcje w kolejnej turze o 20.`,
    isPassive: true,
    puCost: 0,
  },
  szarze_za_szarzami: {
    id: "class:talent:wojownik:szarze_za_szarzami",
    name: "Szarze za Szarzami",
    description: `Możesz sprawić, by twoja kolejna akcja „szarża” była akcją darmową. 
Efekt odnawia się po 1 godzinie lub kiedy cel twojej ostatniej „szarży” stracił przytomność bądź umarł. Można aktywować raz na 2 tury.`,
    isPassive: false,
    puCost: 0,
  },
} satisfies Record<string, ClassTalentAbilityDefinition>;
