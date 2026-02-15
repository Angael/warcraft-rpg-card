export interface ClassAbilityBookEntry {
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  krag: number | null;
  school: string;
  /** Ability granted for free at character creation. true = always given, "choice" = pick one from a group */
  isStarter?: true | "choice";
}

export interface ClassStartingData {
  /** Characteristic bonuses, e.g. { WS: 2, STR: 2 }. */
  stats: Partial<Record<string, number>>;
  /** Optional choice stat: player picks one from this list */
  choiceStats?: { options: string[]; bonus: number };
  /** Free basic skills */
  basicSkills: string[];
  /** Extra free PU to spend on basic skills */
  freePUBasic: number;
  /** Free combat skills */
  combatSkills: string[];
  /** Free advanced skills */
  advancedSkills: string[];
  /** Optional choice for advanced skills */
  advancedSkillChoice?: { options: string[][]; pick: number };
}

export const CLASS_ABILITY_BOOK = {
  Wojownik: [
    {
      name: "Gniew",
      description:
        "Energia wojownika zamienia się w Gniew. Poza walką Gniew zawsze wynosi 0. Maksymalna ilość Energii to maksymalna ilość Gniewu. Wojownik generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataków podstawowych, a także na początku każdej tury walki.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "FURIA",
      isStarter: true,
    },
    {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "FURIA",
    },
    {
      name: "Kulturystyka",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność podstawowa Atletyka (3)] Wojownik jest niezrównanym siłaczem. Otrzymuje dodatkowe bonusy zależne od wartości swojej Siły (STR). 30 STR: Kiedy wykonujesz rzut na atletykę, możesz wybrać by rzucić 2 razy i skorzystać z lepszego rzutu. Efekt może wystąpić maksymalnie raz na godzinę. 35 STR: Możesz zużyć dodatkowo 2 punkty Kondycji, by twoja akcja „Szarża” zadała podwójne obrażenia przeszkodom, takim jak drzwi czy ściany. 40 STR: Zwiększa Maksymalne Obciążenie Wojownika o 4 j. 45 STR: Możesz używać 2 rzutów i wybierać korzystniejszy, przy każdym rzucie na sukces „Atletyki”, a nie tylko raz na godzinę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "FURIA",
    },
    {
      name: "Rozpłatanie",
      description:
        "Po trafieniu wroga kolejnym atakiem podstawowym, możesz zaatakować również innego wroga znajdującego się obok pierwotnego celu. Można nałożyć na 2 bronie naraz (za podwójny koszt Gniewu).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "FURIA",
    },
    {
      name: "Demoralizujący Okrzyk",
      description:
        "Zmniejsza szansę na sukces kolejnej akcji wrogów w zasięgu o 10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "FURIA",
    },
    {
      name: "Podwójna satysfakcja",
      description:
        "Trafienie pojedynczego wroga przy pomocy ataku podstawowego dwa razy w przeciągu tury (wykonane zostały rzuty na obrażenia), powoduje generację dodatkowo 1 punktu Gniewu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "FURIA",
    },
    {
      name: "Stan Berserkera",
      description:
        "Za każdym razem, gdy otrzymujesz obrażenia, generujesz 1 punkt Gniewu. Na raz może być aktywny 1 stan.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "FURIA",
    },
    {
      name: "Wielocios",
      description:
        "Twój kolejny atak podstawowy przy użyciu broni trafia dodatkowe cele będące w zwarciu (1 + 1 dodatkowy cel za każdy poziom sukcesu w rzucie na atak). Maksymalnie można trafić 4 cele. Można nałożyć na 2 bronie naraz (za podwójny koszt Gniewu).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "FURIA",
    },
    {
      name: "Krwawy Szał",
      description:
        "Zadajesz sobie prawdziwe obrażenia. Generujesz 1d4 + 1/20 STR punktów Gniewu. Można użyć raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "FURIA",
    },
    {
      name: "Pragnienie Juchy",
      description:
        "Na początku walki wybierasz cel swojej niepohamowanej Furii (pojedynczego wroga). Kiedy zadajesz mu obrażenia lub otrzymujesz je od niego, zyskujesz ładunek „Juchy”. Mając 7 ładunków, możesz je zużyć, generując w ten sposób 2 punkty Gniewu i przywracając sobie 5 punktów Życia. Kiedy cel padnie nieprzytomny lub zginie, możesz przenieść efekt na innego wroga.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "FURIA",
    },
    {
      name: "Pragnienie Zmiażdżenia",
      description:
        "[Wymagania: poziom 15; „Pragnienie Juchy”] Kiedy skupiasz swoją furię na celu, nie liczy się czy jest to lekko opancerzony mag czy też olbrzymi smok. Kiedy zużywasz ładunki „Juchy” możesz wybrać, by zamiast otrzymać punkty Gniewu móc z większą łatwością przebijać się przez ciężko uzbrojone cele – dla 4 twoich kolejnych akcji ofensywnych, które zadadzą celowi obrażenia (wykonano rzut na obrażenia), wartość Pancerza celu będzie liczyła się jako 4 (chyba, że wartość Pancerza celu jest mniejsza).",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "FURIA",
    },
    {
      name: "Ulepszony Stan Berserkera",
      description:
        "Zwiększa zasięg ruchów o +1/+1/+2 i Szybkość o +3. Kiedy jesteś w Stanie Berserkera i masz 6 Gniewu lub więcej, twoje ataki podstawowe zadają +1 obrażeń, a na koniec tury regenerujesz 2 punkty Życia.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "FURIA",
    },
    {
      name: "Grad Ciosów",
      description:
        "W tej turze możesz wykonać 3 darmowe ataki podstawowe przy użyciu broni [trzymanej w jednej ręce, do walki w zwarciu]. Szansa na trafienie każdego z tych ataków jest mniejsza o 30. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "FURIA",
    },
    {
      name: "Uścisk Giganta",
      description:
        "Wojownik może używać dwóch broni dwuręcznych, jednak ich przelicznik obrażeń z Siły pozostaje taki, jak przy korzystaniu z broni jednoręcznej (bazowo +1/20 STR). Dla interakcji z innymi efektami i zdolnościami, bronie te liczą się jako jednoręczne (m.in. przy ustalaniu kosztów gniewu niektórych zdolności).",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "FURIA",
    },
    {
      name: "Gniewne Uderzenia",
      description:
        "[Wymagania: poziom 15] Uderzasz wroga w zwarciu. Jeśli zostanie on trafiony przez tę zdolność [niezależnie czy zniweczy atak czy nie], Wojownik generuje 4 punkty Gniewu. Można użyć raz na 4 tury. Można użyć w turze obok ataku podstawowego.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "FURIA",
    },
    {
      name: "Szał Zemsty",
      description:
        "Kiedy ktoś zada ci obrażenia w zwarciu, możesz wykonać w ten cel darmowy atak podstawowy w swojej najbliższej turze. Atak ten zadaje dodatkowo +1/5 poziomu obrażeń, jednak szansa na jego sukces jest mniejsza o 25. Może się aktywować 1 raz na kolejkę inicjatywy.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "FURIA",
    },
    {
      name: "Heroiczny cios",
      description:
        "Wyprowadza potężny cios. Akcję możesz powtarzać dowolną ilość razy w turze, dopóki masz wymagany zapas Gniewu, ale niepowodzenie tej akcji pochłania taką samą ilość Gniewu co sukces.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ORĘŻ",
      isStarter: true,
    },
    {
      name: "Triumf",
      description:
        "Wojownik zyskuje dostęp do specjalnego zasobu – Triumfu. Jego wartość to 1/5 CHA - 2 + 1/10 poziomu. Generujesz 1 punkt „Triumfu” za każde 30 minut poza walką. Triumf jest wykorzystywany do rzucania okrzyków bojowych. Okrzyki wojownika są akcjami darmowymi, ale możliwym jest użycie maksymalnie 1 okrzyku na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ORĘŻ",
      isStarter: true,
    },
    {
      name: "Okrzyk bitewny",
      description:
        "Zwiększasz szansę na sukces pierwszej akcji twojej [w obecnej turze] i twoich sojuszników [w ich kolejnej turze] o 10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ORĘŻ",
    },
    {
      name: "Heroiczny Skok",
      description:
        "Postać skacze wysoko, po czym spada na ziemię w innym miejscu, zadając wszystkim celom na sąsiednich polach obrażenia (można uniknąć).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ORĘŻ",
    },
    {
      name: "Prawdziwa Szarża",
      description:
        "Szarża zadaje obrażenia zwiększone o 1. Udany atak z szarży generuje dodatkowo 1 punkt Gniewu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ORĘŻ",
    },
    {
      name: "Heroiczny rzut",
      description:
        "Wykonujesz rzut przy użyciu jednej z broni z ekwipunku. Musisz być w stanie używać tej broni w jednej ręce. Podniesienie rzuconej broni zajmuje 0,5 tury. Możesz wykonać maksymalnie 1 rzut na turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ORĘŻ",
    },
    {
      name: "Łamacz Mieczy",
      description:
        "Zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje 0,5 tury zamiast całej tury.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ORĘŻ",
    },
    {
      name: "Zwycięski Zryw",
      description:
        "Po pokonaniu przeciwnika, twój kolejny atak podstawowy przywraca Ci 1d4 punktów Życia (jeśli wykonany był rzut na jego obrażenia). Jeśli atak ten chybi, efekt jest tracony.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ORĘŻ",
    },
    {
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ORĘŻ",
    },
    {
      name: "Stan bitewny",
      description:
        "Zwiększa szansę na sukces akcji reakcji o 5. Zwiększa szanse na sukces ataku podstawowego oraz zdolności typu „uderzenie” o 5.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ORĘŻ",
    },
    {
      name: "Pokonanie",
      description:
        "Wojownik skupia się na wyszukiwaniu słabiej chronionych punktów w obronie przeciwników, które mógłby obrać za cel w razie niweczenia jego ataków na witalne pozycje. W razie zniweczenia przez wroga twoich ataków podstawowych i uderzeń, zadają one i tak 50% standardowych obrażeń. Efekt utrzymuje się 2 tury (licząc od kolejnej tury Wojownika, do końca ostatniej tury).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ORĘŻ",
    },
    {
      name: "Wykorzystanie Słabości",
      description:
        "Zadajesz obrażenia zwiększone o 1/20 WS (1+1/20 WS w przypadku używania jednej broni dwuręcznej) przeciwko rannym celom.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ORĘŻ",
    },
    {
      name: "Egzekucja",
      description:
        "Podstępny cios, który wykorzystuje słabość wroga. Zadaje 200% obrażeń wobec wrogów poniżej 1/3 maksymalnej wartości swojego Życia. Można użyć raz na turę. Można użyć tylko przy pomocy broni dwuręcznej do walki w zwarciu.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "ORĘŻ",
    },
    {
      name: "Nagła Śmierć",
      description:
        "Trafienie krytyczne twojego ataku podstawowego sprawia, że możesz wykonać w ten sam cel zdolność „Egzekucja” bez kosztu Gniewu. Egzekucja ta zada 200% obrażeń niezależnie od zdrowia celu (efekt może aktywować się maksymalnie raz na turę).",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ORĘŻ",
    },
    {
      name: "Ulepszony Stan Bitewny",
      description:
        "Zwiększa obrażenia ataku podstawowego bronią trzymaną dwuręcznie o 1d4-1. Kiedy jesteś w stanie bitewnym, trafienie krytyczne działa na „Heroiczny Cios”, a ataki podstawowe i „Heroiczne Ciosy” w zakresie równym lub mniejszym niż połowa wartości trafienia krytycznego (zaokrąglone w dół) zadają 200% obrażeń (zamiast 150%).",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "ORĘŻ",
    },
    {
      name: "Zabójczy Cios",
      description:
        "Ostateczny cios, który jest w stanie się przebić przez nawet najtwardszy pancerz. Twój kolejny atak podstawowy całkowicie pominie pancerz przeciwnika oraz zada podwójne obrażenia osłonom. Zadanie przeciwnikowi obrażeń za pomocą zdolności „Heroiczny Cios” zmniejsza koszt użycia następnego „Zabójczego Ciosu” o 1 punkt Gniewu.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ORĘŻ",
    },
    {
      name: "Mistrz pojedynków",
      description:
        "Jeśli korzystasz z broni dwuręcznej, szansa na obrażenia krytyczne twoich ataków rośnie o 4. Kiedy walczysz z jednym przeciwnikiem [brak dodatkowych wrogów w promieniu do 5 j.], twoja szansa na sukces zdolności z ksiąg wojownika oraz ataku podstawowego wzrasta o 10.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ORĘŻ",
    },
    {
      name: "Wir Ostrzy",
      description:
        "Postać obraca się wraz ze swoją bronią, stając się śmiercionośnym wirem. Wir Ostrzy generuje 1 punkt Gniewu za każdego trafionego wroga (maksymalnie 3 na turę). Na początku każdej tury wykonujesz rzut na podtrzymanie (maksymalnie 2x), lecz jeśli go nie zdajesz, tracisz jedynie 0,5 tury. Zdolność można użyć raz na 5 tur.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "ORĘŻ",
    },
    {
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "PROTEKCJA",
    },
    {
      name: "Płomienna obrona",
      description:
        "Zniweczenie ataku wroga przy użyciu „Bloku” lub umiejętności „Parada” generuje 1 Punkt Gniewu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "PROTEKCJA",
    },
    {
      name: "Grzmotnięcie tarczą",
      description:
        "Uderzasz przeciwnika swoją tarczą, zadając mu druzgocące obrażenia. Można wyprowadzić w jednej turze wraz z atakiem podstawowym. Można użyć tylko gdy trzymasz tarczę. Można użyć raz na dwie tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PROTEKCJA",
    },
    {
      name: "Okrzyk obronny",
      description:
        "Zwiększasz szansę na sukces kolejnej reakcji twojej i twoich sojuszników o 15. Bonus utrzymuje się 2 tury (licząc od kolejnej tury Wojownika, do końca ostatniej tury).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PROTEKCJA",
    },
    {
      name: "Prowokujący Okrzyk",
      description: "Wszyscy wrogowie w zostają sprowokowani.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PROTEKCJA",
    },
    {
      name: "Walnięcie",
      description:
        "Twój kolejny atak podstawowy przy uderzeniu w cel spowoduje przerwanie jego efektów podtrzymywanych oraz rzucanie potężnych zdolności. Cel zostaje wyciszony na 1 turę. Można użyć nie częściej niż raz na 3 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PROTEKCJA",
    },
    {
      name: "Wiara w mięśnie",
      description:
        "Wojownik może zastąpić swoją Żywotnością (STA) wartość Ducha (SPT) we wzorze na Odwagę. Zwiększa szansę na zdanie testów na Odwagę o +5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "PROTEKCJA",
    },
    {
      name: "Uderzenie Grzmotu",
      description:
        "Wojownik uderza w ziemię, wyzwalając czystą siłę, co zadaje obrażenia wszystkim istotom dookoła siebie. Generujesz 1 Gniew za każdy trafiony cel.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "PROTEKCJA",
    },
    {
      name: "Ostatni Bastion",
      description:
        "Gniew przepełniający Wojownika przezwycięża obrażenia i ból. Do końca następnej tury Wojownika, nie traci on przytomności, kiedy wartość jego życia spada do zera lub wartości ujemnych. Efekt ten nie wpływa na wartość obrażeń, jaka wywołuje śmierć postaci.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "PROTEKCJA",
    },
    {
      name: "Stan Obronny",
      description: "Otrzymujesz dodatkową akcję reakcji na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "PROTEKCJA",
    },
    {
      name: "Blok tarczą",
      description:
        "Zwiększa szansę na „blok” o 10 do początku następnej tury. Wymaga korzystania z tarczy. Można użyć maksymalnie raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "PROTEKCJA",
    },
    {
      name: "Potęga Pancerza",
      description:
        "Obrażenia zadawane przez zdolność „Grzmotnięcie tarczą” są zwiększone o wartość pancerza.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "PROTEKCJA",
    },
    {
      name: "Ciężki Metal",
      description:
        "Wydłuża czas działania zdolności „Blok tarczą” o 1 turę. Użycie zdolności „Grzmotnięcie Tarczą” wydłuża czas działania aktywnego „Bloku tarczą” o 1 turę.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "PROTEKCJA",
    },
    {
      name: "Pancerna Szarża",
      description: "Akcja „Szarża” zadaje dodatkowo 1/20 STA obrażeń.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "PROTEKCJA",
    },
    {
      name: "Ignorowanie Bólu",
      description:
        "Używasz wszystkich sił, by oprzeć się otrzymywanym obrażeniom. Ignorujesz 50% otrzymywanych obrażeń po redukcji przez pancerz lub odporność na magię] do początku następnej tury. Można użyć raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "PROTEKCJA",
    },
    {
      name: "Dewastacja",
      description:
        "Nadajesz atakowi dodatkowy impet. Zada on zwiększone obrażenia i zmniejszy szansę na sukces kolejnej akcji trafionego celu o 10. Niepowodzenie w rzuceniu zdolności pobiera cały koszt Kondycji. Można użyć raz na turę.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "PROTEKCJA",
    },
    {
      name: "Ulepszony Stan Defensywny",
      description:
        "Zwiększa Maksymalne Życie o 10. Kiedy jesteś w stanie defensywnym, obrażenia twoich ataków podstawowych rosną o 1, jak również zyskujesz +1 Pancerza.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "PROTEKCJA",
    },
    {
      name: "Nawałnica Grzmotu",
      description:
        "Zwiększa obrażenia „Uderzenia Grzmotu” o +1/5 poziomu. W momencie sukcesu rzutu na sukces zdolności (jednak przed rzutem na obrażenia) możesz dopłacić 1 punkt Gniewu i 1 Kondycji, by zdolność zadała obrażenia przebijające.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "PROTEKCJA",
    },
  ],
  Paladyn: [
    {
      name: "Święte Światło",
      description: "Leczysz wybranego sojusznika lub siebie Świętą Mocą.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
      isStarter: "choice",
    },
    {
      name: "Obdarowanie Wiarą",
      description:
        "Potężne zaklęcie leczące, które przywraca Życie, wymaga jednak dłuższego skupienia. Zwiększa szansę na sukces kolejnej akcji ofensywnej celu o +10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Nauki Miłosierdzia",
      description:
        "Na stałe zwiększa wartość Ducha (SPT) Paladyna o 6 i Charyzmy (CHA) o 6. Zmniejsza obrażenia zadawane przez twoje ataki podstawowe i strzały podstawowe o 2 [nie dotyczy ataków i strzałów wyprowadzanych w Demony, Istoty Pustki i Nieumarłych].",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Szerzenie Słowa",
      description:
        "Wyrzucenie wartości krytycznej podczas rzutu na sukces zdolności leczącej, powoduje zwrócenie jej kosztu Energii i sprawia, że zdolność ta przywróci dodatkowo +1 Życia celowi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Oczyszczenie",
      description:
        "Usuwa 1 wybrany negatywny efekt ze sprzymierzonego celu i przywraca mu niewielką ilość życia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Światłość mym Obrońcą!",
      description:
        "[Brak kosztu PU; Wymagania: SPT >= 30, poziom: 5] Kiedy nie zdasz testu na „Odwagę”, możesz wykonać ponowny rzut. Efekt może wystąpić nie częściej niż raz na godzinę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Świetliste Znaki",
      description:
        "Zdolności leczące Paladyna zwiększają wartość Pancerza uleczonego celu o +1 na jedną turę [nie kumuluje się].",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ŚWIATŁO",
    },
    {
      name: "Napełnienie Światłem",
      description:
        "Uleczenie sojusznika zwiększa szansę na sukces jego kolejnej akcji o 10.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ŚWIATŁO",
    },
    {
      name: "Święta Ochrona",
      description:
        "Do końca twojej kolejnej tury otacza Cię niezniszczalna osłona Świętej Światłości. Można użyć raz na godzinę. Wrogowie nie będą atakować Cię w tym stanie. Stajesz się całkowicie odporny na obrażenia.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ŚWIATŁO",
    },
    {
      name: "Światło Męczenników",
      description:
        "Przekazujesz część swojego Życia celowi. Jest to akcja darmowa. Można użyć maksymalnie raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ŚWIATŁO",
    },
    {
      name: "Święty Wstrząs",
      description:
        "Szybko koncentrujesz moc Światłości. Możesz użyć by uzdrowić sojusznika lub zadać wybranemu wrogu obrażenia prawdziwe. Można użyć raz na turę. Wyrzucenie wartości krytycznej przy rzucie na sukces zdolności leczącej sprawia, że możesz rzucić jeden „Święty Wstrząs” bez kosztu Energii.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Zbawienie",
      description:
        "Modlisz się do Świętego Światła i do Jego nieskończonej Łaski. Zdolność ma 2 zastosowania:  Wskrzeszenie – istota, która zmarła do 3 dni temu, ma możliwość powrotu do Życia [jeśli jej dusza jest do tego chętna]. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Regularne modlitwy w miejscu kultu lub chłodzenie zwłok może przedłużyć okres 3 dni do maksymalnie 7 dni. Aby wykonać Wskrzeszenie, należy poświęcić Światłu 1 Kryształ Magiczny.  Uświęcenie – pieczętujesz światłem zwłoki zmarłej istoty [niezależnie od okresu jaki upłynął od jej śmierci]. Istota ta nie będzie mogła zostać ożywiona jako nieumarły przez następny rok. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Światło Poranka",
      description: "Uzdrawiasz wszystkie istoty w stożku.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Uświęcone Modlitwy",
      description:
        "Skraca czas rzucania „Świętego Światła” do 0,5 tury i „Obdarowania Wiarą” do 1 tury. Awanse (5): Zwiększa wartość uzdrowienia z „Obdarowania Wiarą” do 1d12+2+1/10 CHA. Zwiększa zasięg „Świętego Światła” do 10+1/20 PER. Awanse (10): Zwiększa wartość uzdrowienia z „Obdarowania Wiarą” do 1d20+2+1/10 CHA. Zwiększa zasięg „Świętego Światła” do 12+1/20 PER.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Latarnia Światłości",
      description:
        "Na początku walki wybierasz cel. Kiedy leczysz innego sojusznika, Latarnia Światłości przywraca swojemu celowi połowę wartości Życia jakie wyleczyłeś. Celem Latarni może zostać sam Paladyn.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Nakładanie Rąk",
      description:
        "Leczysz wybranego sojusznika za wartość swojego maksymalnego Życia. Nadmiar przechodzi w formę osłony. Osłona utrzymuje się przez 5 tur. (licząc od kolejnej tury Paladyna, do końca ostatniej tury). Można użyć raz godzinę.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Święte Uniesienie",
      description:
        "Na 3 tury [wliczając turę użycia], zwiększa zakres krytyczny dla twoich zdolności leczących o 30. Można użyć raz godzinę. Niepowodzenie w rzucie na sukces pozwala na powtórzenie rzutu w kolejnych turach.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Oczyszczająca Łaska",
      description:
        "[Wymagania: zdolność „Oczyszczenie”, SPT >/= 40, poziom: 14] Pasywna: zdolność „Oczyszczenie” zdejmuje teraz z celu do 2 wybranych negatywnych efektów magicznych. Aktywna: Przeprowadzasz rytuał zdejmujący potężne klątwy i mroczną magię z celu. Przeprowadzenie rytuału wymaga 2 jednostek Pyłu Magicznego. W czasie wykonywania obrzędu wykonujesz 3 rzuty przeciwstawne na UM z rzucającym klątwę [rzut za każde 10 minut ukończonego rytuału]. Jeśli Paladyn wygra 2 z tych rzutów, cel zostaje oczyszczony z większej klątwy. Cel rytuału musi być chętny lub unieruchomiony, lecz musi być przytomny. Po zakończeniu obrzędu, Paladyn wie zazwyczaj czy udało mu się zdjąć klątwę.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Charyzmatyczna Osobowość",
      description:
        "[Brak kosztu PU; Wymagania: CHA >= 30] Jeśli nie zdasz testu na „Blefowanie”, możesz przerzucić rzut bez używania Punktu Przeznaczenia. Efekt może wystąpić nie częściej niż raz na godzinę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "OCHRONA",
    },
    {
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "OCHRONA",
    },
    {
      name: "Tarcza Światłości",
      description:
        "Rzucasz swoją tarczą w wybranego wroga. Tarcza wiedziona mocą Światłości powraca po chwili do twojej ręki.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "OCHRONA",
    },
    {
      name: "Przełamanie Ochrony",
      description:
        "Wzmacniasz swój kolejny atak podstawowy. Będzie on o 10+1/5 SPT trudniejszy do zablokowania (blok, unik, parada i inne akcje reakcji). Porażka w rzucie na sukces zabiera cały koszt Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "OCHRONA",
    },
    {
      name: "„Światło Mnie Broni!”",
      description: "Zapewnia +1 odporności na magię.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "OCHRONA",
    },
    {
      name: "Ustąpienie przed Prawdą",
      description:
        "Akcja „Szarży” zakończona sukcesem, powoduje odepchnięcie wroga do tyłu o 1d3 j. (cel musi być duży albo mniejszy).",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "OCHRONA",
    },
    {
      name: "Doskok",
      description:
        "Możesz wykonać akcję „Szarża” do sprzymierzeńca. Zamiast atakować go, dajesz mu dodatkową akcję reakcji do początku jego kolejnej tury. Akcja ma 91% szansy na sukces. Istnieje 50% szansy na refundację 0,5 tury.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "OCHRONA",
    },
    {
      name: "Modlitwa Obrońcy",
      description:
        "Nakłada na ciebie efekt „Wiernego Obrońcy”. Kiedy następnym razem otrzymasz obrażenia, efekt ten zniknie i uleczy Cię. Zdolność można użyć tylko na sobie. Efekt nie kumuluje się. Można użyć raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "OCHRONA",
    },
    {
      name: "Obrońca Uciśnionych",
      description:
        "Paladyn otacza się blaskiem sprawiedliwości i męczeństwa. Wszyscy wrogowie zostają sprowokowani na 3 tury (z karą do testu o wartości -10) lub do momentu opuszczenia przez którąś ze stron zwarcia. Można podjąć próbę użycia zdolności maksymalnie 1 raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "OCHRONA",
    },
    {
      name: "Dar Królów",
      description:
        "Na początku walki wybierasz jednego ze swoich sprzymierzeńców (nie siebie). Zapewniasz mu bonus +5 do wszystkich cech. Utrata przytomności przez Paladyna przerywa efekt. Po odzyskaniu przytomności, Paladyn może (jako akcję darmową) ponownie wybrać cel tej zdolności.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "OCHRONA",
    },
    {
      name: "Niezachwiana Wiara",
      description:
        "Umacniasz swój pancerz przy pomocy Świętego Światła. Twój pancerz rośnie na okres 2+1/15 SPT tur.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "OCHRONA",
    },
    {
      name: "Konsekracja",
      description: "Zadajesz prawdziwe obrażenia wszystkim wrogom na obszarze.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "OCHRONA",
    },
    {
      name: "Młot Prawości",
      description:
        "Wyprowadzasz we wroga uderzenie swoją bronią wzmocnioną Światłem. Zadaje celowi obrażenia. Jeśli cel otrzymał w przeciągu 2 ostatnich tur Paladyna obrażenia od Konsekracji, uderzenie to wyzwala dodatkową falę, która zadaje obrażenia prawdziwe [natychmiastowe] wszystkim celom w stożku (obejmującym cel uderzenia) i sprawia, że muszą zdać test na „Koncentrację” albo zostaną wyciszeni. Dla określenia typu wykonywanej akcji jest to „uderzenie”. Można użyć nie częściej niż raz na 3 tury.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Błogosławieństwo Wolności",
      description:
        "Znosisz z wybranego celu [nie siebie] większość efektów kontroli tłumu [ogłuszenie, spowolnienie, strach, wyciszenie, spętanie]. Dodatkowo cel ten otrzymuje odporność na te efekty do końca kolejnej tury Paladyna. Jeśli zdjęto z powodzeniem choć jeden negatywny efekt, cel otrzymuje również +10 bonusu szansy na reakcje na ów okres, jak również zostaje uzdrowiony o 1d4+1/20 CHA punktów Życia.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Niezachwiany obrońca",
      description:
        "Jeżeli nie wykonałeś w turze żadnej akcji typu „ruch”, „szarża”, „bieg” lub zdolności typu „translokacja”, otrzymujesz ładunek „Niezachwianego obrońcy”. Kiedy zbierzesz 3 ładunki możesz je zużyć, by sprawić, że do początku kolejnej tury ty i sojusznicy przebywający w promieniu do 1,5 j. wokół Ciebie otrzymali +2 Pancerza. Jeśli sojusznik przestanie być z tobą w zwarciu, traci ten efekt.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Większy Dar Królów",
      description:
        "[Wymagania: zdolność „Dar Królów”] Kiedy wybierasz cel „Daru Królów”, możesz wybrać jeden z efektów poniżej:  Dar Ocalenia: jeśli wartość punktów Życia celu ma spaść poniżej 0, aktywuje się osłona o wartości 4d4+4 Życia, która przyjmie obrażenia w pierwszej kolejności. Osłona utrzymuje się do początku tury celu. Efekt może aktywować się nie częściej niż raz na 10 tur.  Dar Mądrości: kiedy Paladyn otrzymuje z rąk wroga obrażenia, cel „Daru Królów” regeneruje 1 punkt Energii [maksymalnie 1 punkt Energii na turę].  Dar Mocy: cel zadaje obrażenia zwiększone o +1 względem Nieumarłych, Demonom i Istotom Pustki.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Niezłamany Duch",
      description:
        "Święty wojownik całkowicie powierza swój los Światłości. Nie boi się już niczego. Automatycznie zdaje wszystkie testy na Strach. Dodatkowo kiedy twoje Życie ma spaść do 0 lub poniżej, przytomność tracisz dopiero na koniec twojej następnej tury (o ile nie zostałeś uzdrowiony). Efekt może się aktywować raz na godzinę.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Ochrona przed fałszywymi bogami",
      description:
        "[Wymagania: zdolności „Światło Mnie Broni!”; „Dar Królów”; STA + CHA >= 75] Pasywna: Podnosi Odporność na Magię celu „Daru Królów” o 1. Aktywna: Daje Paladynowi oraz wszystkim wybranym celom na obszarze, znaczącą odporność na wrogie zaklęcia. Wartość Odporności na Magię zostaje zwiększona o 10+1/2 CHA do końca następnej tury Paladyna. Można użyć raz na godzinę.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Ulepszona Tarcza Światłości",
      description:
        "Zwiększa obrażenia „Tarczy Światłości” o +1/20 CHA. „Tarcza Światłości” może odbić się w dodatkowy cel za każde 2 nadliczbowe stopnie sukcesu. Może się odbić się maksymalnie do dwóch dodatkowych celów. Tarcza nie może wielokrotnie uderzyć w ten sam cel. Awanse (4): raz na 8 tur możesz użyć „Tarczy Światłości” jako akcji darmowej. Każda wykonana z sukcesem w obszarze „Uświęconego Gruntu” reakcja „Parada”, „Wytrzymałość” lub „Blok” skraca ten czas o 1 turę.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Większa Modlitwa Obrońcy",
      description:
        "[Wymagania: „Modlitwa Obrońcy”; „Koncentracja (2)] Niezachwiana wola Paladyna czyni z niego doskonałego obrońcę i wzór wytrwałości, nawet w obliczu ran. Zmniejsza koszt „Modlitwy Obrońcy” do 4 punktów Energii. Awanse (4): Zwiększa wartość uzdrowienia z „Modlitwy Obrońcy” do 1d8+1/15 STA. Awanse (8): Zwiększa wartość uzdrowienia z „Modlitwy Obrońcy” do 1d10+1/15 STA.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Święty Cel Tyra",
      description:
        "[Wymagania: „Nauki Miłosierdzia”, umiejętność podstawowa „Mistycyzm (3)”] Wybierasz sprzymierzony cel, w którego dobro wierzysz. Ilekroć otrzyma on obrażenia, zyskujesz 1 ładunek „Obrońcy Niewinnych”. Ilekroć cel zdolności zada obrażenia, tracisz wszystkie ładunki „Obrońcy Niewinnych”.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Uświęcony Grunt",
      description:
        "[Wymagania: „Konsekracja”, „Światło Mnie Broni!”] Zdolność „Konsekracja” tworzy na swoim obszarze strefę uświęconego gruntu, która utrzymuje się przez 2 kolejne tury Paladyna. Kiedy Paladyn znajduje się w tej strefie, otrzymuje +1 Odporności na Magię i +3% szansy na „blok” (jeśli korzysta z tarczy). Awanse (3): kiedy postać znajduje się na obszarze „Uświęconego Gruntu”, wykonany z sukcesem „blok” skraca czas następnego użycia (w tej lub następnej turze) „Niezachwianej Wiary”, „Ciosu Krzyżowca” lub „Świętego Światła” o 0,5 tury (efekt ten może aktywować się nie częściej niż raz na turę). Awanse (5): zwiększa obszar zdolności Konsekracja do obszarowe (5). Awanse (7): pozostawiona na obszarze „Uświęconego Gruntu” święta energia wywołuje świetliste wyładowania. Na początku każdej tury, którą Paladyn rozpoczyna na obszarze „Uświęconego Gruntu”, może on wytworzyć 2 impulsy energii, które zadadzą 2 wybranym celom w obszarze 1d4+1 obrażeń prawdziwych [Moc Święta] – jeśli celem jest sojusznik (nie Nieumarły, nie Demon, nie Istota Pustki) może zostać zamiast tego uzdrowiona o tożsamą wartość.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "OCHRONA",
    },
    {
      name: "Cios Krzyżowca",
      description:
        "Twój kolejny atak podstawowy zadaje dodatkowe obrażenia od Mocy Świętej.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POMSTA",
      isStarter: "choice",
    },
    {
      name: "Egzorcysta",
      description:
        "Możesz używać „Świętego Światła”, „Obdarowania Wiarą” oraz „Oczyszczenia”, by ranić przeciwników Światłości. Zadane obrażenia są równe wartości leczenia zdolności +2. Są to obrażenia przebijające. Można użyć w ten sposób przeciwko: Nieumarłym, Demonom, Istotom Pustki.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "POMSTA",
    },
    {
      name: "Zapał",
      description: "Trafienia krytyczne przywracają 1 punkt Energii.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "POMSTA",
    },
    {
      name: "Niebiański Cel",
      description:
        "Kiedy zdasz test na Odwagę, twój następny atak podstawowy zadaje dodatkowo 1d8 prawdziwych obrażeń.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "POMSTA",
    },
    {
      name: "Święte Porażenie",
      description: "Strzelasz we wroga pociskiem Świętej Mocy.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POMSTA",
    },
    {
      name: "Przykładna Nagana",
      description:
        "Przepełnia twój cios słusznym gniewem. Jeśli powali/zabije on swój cel, wszyscy pozostali wrogowie w zasięgu 6 j. od celu będą musieli zdać test na Odwagę-10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POMSTA",
    },
    {
      name: "Święte Uderzenie",
      description:
        "Wyprowadzasz we wroga silne uderzenie, które wzmocnione jest świętym uniesieniem. Wymaga broni dwuręcznej. Jeśli zostanie zablokowane lub zniweczone reakcją, zada połowę obrażeń celowi.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POMSTA",
    },
    {
      name: "Młot Osądu",
      description:
        "Rzucasz we wroga młotem z mocy Światłości. Jeśli otrzyma obrażenia, przywracasz sobie 2 punkty Energii. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "POMSTA",
    },
    {
      name: "Pięść Sprawiedliwości",
      description:
        "Uderzasz we wroga mocą Sprawiedliwości. Może zostać ogłuszony na 1 turę. Można użyć raz na 5 tur.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "POMSTA",
    },
    {
      name: "Psalm Zemsty",
      description:
        "Kiedy otrzymujesz obrażenia z rąk wroga, możesz dać się ponieść emocjom i odzyskać trochę Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "POMSTA",
    },
    {
      name: "Wierzchowiec Krzyżowca",
      description:
        "Przywołujesz Niebiańskiego Wierzchowca, którego możesz dosiadać. Możesz sam odwołać Wierzchowca – jest to pewna akcja darmowa. Przywołując Wierzchowca można wybrać, aby natychmiast dosiąść Wierzchowca bez wykonywania testu na jeździectwo. Kiedy wierzchowiec zostanie zniszczony, nie można go przywołać do kolejnego wschodu Słońca. Wierzchowiec znika przy utracie przez Paladyna przytomności lub zaśnie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "POMSTA",
    },
    {
      name: "Moc Pomsty",
      description:
        "Zyskujesz dodatkowy zasób: „Moc Pomsty”, który pozwala ci używać potężnych zdolności niniejszego Kręgu III. Za każdym razem kiedy twój Cios Krzyżowca trafi w cel [nie zostanie sparowany czy zablokowany], zyskujesz 1% szansy na trafienie krytyczne do końca walki [maksymalnie 4%] oraz 1 jednostkę „Mocy Pomsty”. Trafienie krytyczne ataku podstawowego wzmocnionego Ciosem Krzyżowca generuje dodatkowo 2 jednostki „Mocy Pomsty”. Jednostki „Mocy Pomsty” nie resetują się po walce.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "POMSTA",
    },
    {
      name: "Ostrze Sprawiedliwości",
      description:
        "[Wymagania: zdolność „Moc Pomsty”] Wystrzeliwujesz w wybranego wroga miecz stworzony z czystego światła.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "POMSTA",
    },
    {
      name: "Oko za oko",
      description:
        "Zadajesz wybranemu wrogowi obrażenia przebijające równe ilości punktów Życia zadanego Ci przez wrogów w ostatniej turze. Można użyć maksymalnie raz na 4 tury. Obrażenia te nie mogą być większe, niż wartość twojego Ducha (SPT).",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "POMSTA",
    },
    {
      name: "Nawałnica Światła",
      description:
        "[Wymagania: zdolność „Moc Pomsty”] Burza Światła, która zadaje obrażenia i ogłusza wszystkich wrogów wokół Paladyna.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "POMSTA",
    },
    {
      name: "Prawdziwy Krzyżowiec",
      description:
        "Zdolność „Cios Krzyżowca” staje się pewną akcją darmową. Jeśli atak wzmocniony „Ciosem Krzyżowca” chybi lub zostanie sparowany/uniknięty/zablokowany, cios nie zużywa się, a przechodzi na kolejny atak. „Cios Krzyżowca” może utrzymać się tak maksymalnie przez 1 minutę.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "POMSTA",
    },
    {
      name: "Oręż Światłości",
      description:
        "[Wymagania: zdolność „Moc Pomsty”] Przyzywasz uświęconą broń, która służy Ci za osłonę. Jeśli do początku kolejnej tury osłona ta nie zostanie zniszczona, przemienia się ona w rząd broni, która zostaje wystrzelona w tej turze. Powstają 4 bronie, które liczą się jako pociski. Pociski wystrzeliwane są w tym samym czasie, jednak cele dla każdego z nich mogą być wybierane niezależnie. Zdolności można użyć raz na godzinę. Etap 1: Osłona Broni",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "POMSTA",
    },
    {
      name: "Uświęcony Gniew",
      description:
        "Kiedy jeden z twoich sprzymierzeńców traci przytomność, zyskujesz natychmiastowo (od razu po turze istoty, która pozbawiła go przytomności) dodatkową turę. Może się aktywować raz na godzinę za pojedynczego sojusznika.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "POMSTA",
    },
    {
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "POMSTA",
    },
  ],
  Łowca: [
    {
      name: "Duchowy strzał",
      description:
        "Pocisk stworzony z siły duchowej Łowcy, które zadaje obrażenia pojedynczemu wrogowi.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "STRZELECTWO",
      isStarter: "choice",
    },
    {
      name: "Rykoszet",
      description:
        "Twój kolejny strzał podstawowy ma szansę odbić się od pierwotnego celu i uderzyć w dodatkowy cel w zasięgu – wymaga to jednak osiągnięcia 3 stopni sukcesu na rzucie na sukces strzału. Obrażenia odbitego strzału są tożsame z pierwotnym [rzut na obrażenia], jednak jego szansa na trafienie krytyczne jest zmniejszona o połowę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "STRZELECTWO",
    },
    {
      name: "Wielostrzał",
      description:
        "Wystrzeliwujesz obok siebie 2 strzały – każdą w inny cel w zasięgu. Akcja „Celowanie” może wpływać na tę zdolność.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "STRZELECTWO",
    },
    {
      name: "Ostrożne celowanie",
      description: "Podnosi bonus za celowanie z 10 do 15.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "STRZELECTWO",
    },
    {
      name: "Aspekt Sokoła",
      description:
        "Podnosi szansę na sukces umiejętności „Spostrzegawczość” o 10. Zwiększa szansę na trafienie Strzałem podstawowym o 5.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "STRZELECTWO",
    },
    {
      name: "Duchowe Mistrzostwo",
      description:
        "Trafienie celu strzałem podstawowym, zwiększa szansę na sukces kolejnego „Duchowego Strzału” o 5, a jego obrażenia o +1 (może się kumulować maksymalnie 3 razy).",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "STRZELECTWO",
    },
    {
      name: "Mierzony strzał",
      description:
        "Kiedy zadajesz obrażenia strzałem podstawowym poprzedzonym celowaniem, odzyskujesz 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "STRZELECTWO",
    },
    {
      name: "Stały Grunt",
      description:
        "Jeśli nie wykonałeś w ciągu tury akcji „Ruch”, „Szarża”, Bieg” lub zdolności typu „Translokacja”, zyskujesz ładunek „Stałego Gruntu”. Kiedy zbierzesz 5 ładunków, możesz je zużyć, by wykonać 1 darmowy strzał podstawowy. Możesz mieć maksymalnie 7 ładunków. Walkę zaczynasz z 2 ładunkami.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "STRZELECTWO",
    },
    {
      name: "Szybki ostrzał",
      description:
        "Wystrzeliwujesz we wroga 4 pociski. Zużywa 4 strzały. Zasięg równy strzałowi podstawowemu.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "STRZELECTWO",
    },
    {
      name: "Wybuchowy Pocisk",
      description:
        "Przygotowujesz do wystrzału specjalny wybuchowy pocisk, który natychmiastowo zada celowi oraz wszystkim istotom na obszarze rozbłysku wokół niego 1d6+3 obrażeń. Wytworzenie wybuchowego pocisku wymaga 1x Żółtego prochu i 1x strzały, bełtu lub pocisku do broni palnej.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "STRZELECTWO",
    },
    {
      name: "Zabójczy Strzał",
      description:
        "Potężny strzał, który zadaje dotkliwe obrażenia wszystkim celom w linii. Zadanie obrażeń za pomocą „Duchowego strzału” zmniejsza koszt następnego użycia tej umiejętności o 1.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "STRZELECTWO",
    },
    {
      name: "Znak Łowcy",
      description:
        "Wybierasz sobie swoją zwierzynę. Obrażenia Twoje i twojego Zwierzęcego Towarzysza będą niwelować 1/15 PER pancerza. Znak łowcy nie może obejmować więcej niż 1 cel na raz. Twój „Duchowy Strzał” – jeśli jest wymierzony w cel „Znaku Łowcy” – zadaje obrażenia równe 1d8+1/10 SPT (zamiast 1d6). Utrzymuje się 10 tur. (licząc od kolejnej tury Łowcy, do końca ostatniej tury).",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "STRZELECTWO",
    },
    {
      name: "Ciągły Ogień",
      description:
        "Jeśli wykonałeś lub próbowałeś wykonać strzał podstawowy 3 tury pod rząd, w czwartej turze i każdej kolejnej (o ile wymagania pozostają spełnione) [po kolejnym strzale / próbie; maksymalnie raz na turę] możesz wystrzelić dodatkowe 2 strzały podstawowe jako darmową akcję. Szansa na trafienie tych strzałów, jak również ich szansa na trafienie krytyczne, są równe jedynie połowie tych wartości dla zwykłego strzału podstawowego, jak również z obrażeniami zmniejszonymi o -1. Strzały te nie mogą być wzmocnione zdolnościami i efektami typu „Wzmocnienie strzału”.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "STRZELECTWO",
    },
    {
      name: "Celne oko",
      description:
        "Celowanie zwiększa obrażenia kolejnego strzału podstawowego o dodatkowe 1/20 PER. Trafienie krytyczne strzału podstawowego w cel „Znaku Łowcy” przywraca również 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "STRZELECTWO",
    },
    {
      name: "Strzały Mocy",
      description:
        "Strzały podstawowe mogą przeszyć pierwszy trafiony cel. Jeśli strzał osiągnął co najmniej 3 stopnie sukcesu, może trafić kolejny cel linii. Taki strzał liczy się jako posiadający efekt Przeszycie (1). Dodatkowo trafiony cel może wykonywać reakcje, jakby był trafiony zwyczajnym strzałem podstawowym. Wykonywany jest jeden rzut na obrażenia na oba potencjalne cele.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "STRZELECTWO",
    },
    {
      name: "Potrójny Wielostrzał",
      description:
        "Możesz zwiększyć ilość celów „Wielostrzału” do trzech, dopłacając do jego kosztu 1 punkt Energii. Awanse (4): Trafienie krytyczne może oddziaływać na obrażenia „Wielostrzału”.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "STRZELECTWO",
    },
    {
      name: "Cios Mangusty",
      description:
        "Wzmacniasz swój kolejny atak podstawowy. Zada on dodatkowe obrażenia, a jego trafienie krytyczne przywraca 1d4+1 punktów Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PRZETRWANIE",
      isStarter: "choice",
    },
    {
      name: "Wyczucie Zagrożenia",
      description: "Zwiększa szansę na test na Spostrzegawczość o 10.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "PRZETRWANIE",
    },
    {
      name: "Aspekt Małpy",
      description: "Zapewnia jedną (1) dodatkową akcję reakcji na turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PRZETRWANIE",
    },
    {
      name: "Ognista pułapka",
      description:
        "Umieszczasz na polu pułapkę, która wybucha i zadaje obrażenia gdy znajduje się nad nią cel. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 2 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PRZETRWANIE",
    },
    {
      name: "Plastyczne podejście",
      description:
        "Po zmianie broni, zyskujesz do końca obecnej tury bonus +3% na trafienie krytyczne.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "PRZETRWANIE",
    },
    {
      name: "Odzyskanie Sił",
      description:
        "Postać poświęca czas i skupienie na wyleczenie swoich ran. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PRZETRWANIE",
    },
    {
      name: "Aspekt Żółwia",
      description:
        "Zapewnia trzy (3) dodatkowe akcje reakcji na turę. Podnosi szansę na sukces akcji reakcji o 10. W czasie działania aspektu postać nie może atakować ani używać większości zdolności czy umiejętności.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PRZETRWANIE",
    },
    {
      name: "Pułapki Miotane",
      description:
        "Możesz wykonywać rzuty stworzonymi przez siebie pułapkami. Zasięg rzutu to 5+1/20 STR. Rzut pułapką liczy się jako typu „Pocisk”. Szansa na rzut równa jest BS + MBB. W przypadku chybienia celu pułapka spada na losowe pole przyległe do niego (rzut 1d8 – od „godziny 12”, zgodnie z ruchem wskazówek zegara, co 45°) – tak umieszona pułapka jest automatycznie uznana za wykrytą przez każdego kto był świadkiem rzutu, natomiast wobec istot, które nie były jego świadkiem, szansa na sukces „Spostrzegawczości” w celu jej wykrycia jest zwiększona o +15.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "PRZETRWANIE",
    },
    {
      name: "Zaprzestanie walki",
      description:
        "Odskakujesz do tyłu od wroga, nie generując Ataków Okazji. Porażka w tym teście przemieszcza postać, jednak wrogowie mogą wykonywać Ataki Okazji.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "PRZETRWANIE",
    },
    {
      name: "Pokrojenie",
      description:
        "Pasywna: Trafiony atak podstawowy (niezależnie od zniweczenia reakcją) daje ładunek „Pokrojenia”. Możesz posiadać maksymalnie 8 ładunków „Pokrojenia”. Aktywna: Możesz zużyć 4 ładunki „Pokrojenia”, by twój kolejny atak podstawowy zadał również obrażenia wrogom, którzy graniczą zarówno z tobą, jak i celem ataku. Dodatkowi przeciwnicy nie mogą próbować go zniweczyć.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "PRZETRWANIE",
    },
    {
      name: "Zamrażająca pułapka",
      description:
        "Umieszczasz na polu pułapkę, która aktywuje się, zadaje obrażenia i wywołuje spętanie celu na 1 turę, gdy ten znajduje się nad nią. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 2 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "PRZETRWANIE",
    },
    {
      name: "Pułapki bezpieczeństwa",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność podstawowa „Sztuka Przetrwania (4)”, PER >= 30] Możesz wykonać sieć zabezpieczeń wokół obecnej pozycji. Wymaga to użycia co najmniej 6 pułapek. Istota która będzie chciała wkroczyć na tą pozycję będzie musiała zdać przeciwstawny test: swoja „Spostrzegawczość” przeciwko „Sztuce Przetrwania” Łowcy. Jeśli nie zda, wpada w jedną z pułapek i informuje Łowcę o swoim położeniu. Każda dodatkowa rozstawiona pułapka zwiększa szansę Łowcy przy przeciwstawnym teście o 10. Niewykorzystane pułapki Łowca może zebrać przed opuszczeniem lokacji. Lokacja powinna być naturalnie predysponowana do zabezpieczenia: jaskinia, kanion, wąwóz, strome wzgórze, budynek itp.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "PRZETRWANIE",
    },
    {
      name: "Cios Drapieżnika",
      description:
        "Zwiększa obrażenia kolejnego ataku podstawowego do 150%. Można użyć raz na 4 tury jako darmowej akcji. Bonus może się mnożyć z bonusem zapewnianym przez trafienie krytyczne i inne modyfikatory. Efekt nie działa na atak wykonany w ramach akcji „Szarża”.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "PRZETRWANIE",
    },
    {
      name: "Uderzenie Raptora",
      description:
        "Silne uderzenie, które jest niemożliwe do zablokowania lub zniweczenia reakcją. Można użyć raz na turę. Trafienie [rzut na obrażenia] celu atakiem wzmocnionym „Ciosem Mangusty” zmniejsza koszt użycia tej zdolności o 1 Energii.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "PRZETRWANIE",
    },
    {
      name: "Jadowita Pułapka",
      description:
        "[Wymagania: zdolność „Ognista Pułapka”] Umieszczasz na polu pułapkę, która wybucha i zatruwa cel, gdy ten znajduje się nad nią. Cel otrzymuje obrażenia prawdziwe w momencie aktywacji, jak również na początku swoich kolejnych 3 tur. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 4 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "PRZETRWANIE",
    },
    {
      name: "Furia Mangusty",
      description:
        "Zadanie obrażeń wrogowi przy pomocy ataku wzmocnionego „Ciosu Mangusty” zwiększa bonus do obrażeń zapewnianych przez kolejne „Ciosy Mangusty” o 3. Kumuluje się maksymalnie 3 razy, a następnie po zadaniu obrażeń Ciosem, bonus się resetuje. Ładunki znikają w ciągu 1 minuty bez walki.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "PRZETRWANIE",
    },
    {
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "PRZETRWANIE",
    },
    {
      name: "Mistrz Pułapek Miotanych",
      description:
        "[Wymagania: „zdolność „Pułapki Miotane”] Zwiększa szansę na sukces rzutu pułapką o +10. Jeśli rzut wykonano przynajmniej z 3 stopniami sukcesu, obrażenia pułapki przy trafieniu celu rosną o +1d4 (wzrost obrażeń nie dotyczy obrażeń w czasie). Awanse (3): zwiększa zasięg rzutu pułapką o +2 j. Awanse (6): zwiększa szansę na sukces rzutu pułapką o dodatkowe +5. Rzuty wykonane z przynajmniej 5 stopniami sukcesu zadają dodatkowo +1d4 obrażeń (wzrost obrażeń nie dotyczy obrażeń w czasie).",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "PRZETRWANIE",
    },
    {
      name: "Sztuka Praktycznych Pułapek",
      description:
        "Zapewnia postaci dodatkowe bonusy do pułapek za posiadane poziomy „Sztuki Przetrwania”. Jeśli postać posiada „Sztukę Przetrwania (3)”, obrażenia jej pułapek rosną o +2 (+1 jeśli obrażenia w czasie). Jeśli postać posiada „Sztukę Przetrwania (4)”, jej pułapki mają 50% szansy na aktywację i dosięgnięcie swoim efektem wroga, którzy znajdzie się w zasięgu 1,5 j. od pułapki. Nie dotyczy pułapek rzucanych. Jeśli postać posiada „Sztukę Przetrwania (5)”, powyższy efekt staje się pewny.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "PRZETRWANIE",
    },
    {
      name: "Zwierzęcy Towarzysz",
      description:
        "Łowca zawsze ma przy swoim boku Zwierzęcego Towarzysza. Posiada odrębną turę na wykonywanie akcji, bezpośrednio przed lub po Łowcy. Można wybrać jednego z trzech podstawowych towarzyszy. Dokładny gatunek zwierzęcia z jakim postać rozpoczyna grę jest wyborem gracza – jednak nie może być to zwierzę latające. Gdy Łowca traci przytomność, towarzysz musi zdać test na „Odwagę”, jeśli go nie zda, doznaje efektu „Strachu”. Łowca może porzucić i zmienić towarzysza – dzięki zdolności „Oswojenie”.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "WŁADZA NAD ZWIERZĘTAMI",
      isStarter: true,
    },
    {
      name: "Trik",
      description: "Polecasz Towarzyszowi wykonać jakąś wyznaczoną akcję.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Za Przykładem",
      description:
        "Zadanie wrogowi obrażeń krytycznych atakiem podstawowym lub strzałem podstawowym powoduje, że twój Zwierzęcy Towarzysz zaatakuje cel, wykonując w niego darmowy atak podstawowy (jeśli ma taką możliwość).",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Oswojenie",
      description:
        "Łowca próbuje oswoić napotkaną bestię. Stanie się ona jego nowym Towarzyszem [zamiast poprzedniego].",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Aspekt Geparda",
      description: "Zwiększa zasięg wszystkich ruchów twoich i Towarzysza o 1.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Wylizanie Ran",
      description:
        "Przywracasz punkty Życia swojego Zwierzęcego towarzysza do pełna. Można użyć jedynie poza walką.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Strzała z Przynętą",
      description:
        "Przygotowujesz strzałę z porcją pokarmu dla twojego zwierzaka. Jeśli strzał podstawowy wzmocniony tą zdolnością trafi w cel, kolejny atak/strzał podstawowy Towarzysza wymierzony w ten cel będzie miał szansę na sukces zwiększoną o 10 oraz obrażenia zwiększone o 1/20 CHA.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Rozkaz zabicia",
      description:
        "Zwiększa szansę na trafienie twojego zwierzaka o 20% na kilka tur.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Gniew Bestii",
      description:
        "Zwiększa obrażenia zadawane przez Zwierzęcego Towarzysza o 1 i jego szansę na trafienie o 10.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Skoordynowany atak",
      description:
        "Ty i twój towarzysz razem atakujecie cel, zadając mu obrażenia. Cel musi być w zasięgu ataku/strzału podstawowego zarówno Łowcy jak i Towarzysza. Zdolność może zadawać obrażenia krytyczne, jednak zamiast zadawać 150% obrażeń, jej obrażenia rosną o 1d4+1. Zdolności można użyć nie częściej niż raz na 4 tury. Każde trafienie ataku/strzału podst. twojego Towarzysza (osiągnięto sukces na trafienie, niezależnie od reakcji celu) zmniejsza koszt Energii zdolności o 1.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Zwierzak Gruboskórny",
      description:
        "Zwiększa Pancerz zwierzaka o 1 i wartość jego Życia o 5+1/5 Poziomu.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Drapieżnik doskonały",
      description:
        "Zwiększa zasięg ruchu towarzysza o +1/+1/+1, jak również zapewnia dodatkowy bonus w zależności od typu:  Ofensywny – +3% szansy na trafienie krytyczne (Towarzysza i Łowcy);  Defensywny – +1 punkt pancerza;  Przebiegły – +1 dodatkową reakcję na turę. Awanse (4): Zwiększa Maksymalne Życie Towarzysza o +8. Awanse (8): Zapewnia Towarzyszowi +5 do szansy na sukces ataku/strzału podstawowego. Zwiększa obrażenia ataku/strzału podstawowego Towarzysza o +1. Awanse (12): Zapewnia Towarzyszowi dodatkowy bonus zależny od jego typu:  Ofensywny – zwiększa obrażenia ataku podstawowego o 1d4-1;  Defensywny – zapewnia dodatkowo +1 Pancerza, +5 do szansy na „Paradę”, jak również +4 Życia;  Przebiegły – zwiększa obrażenia „Trujących Ataków” do 4 punktów obrażeń na turę, jak również sprawia, że akcja „Bieg” wzmocniona „Zmianą Pozycji” nie generuje ataków okazji.",
      isPassive: true,
      puCost: 4,
      krag: 3,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Zwierzęta pod Ochroną",
      description:
        "Zwierzęcy Towarzysz regeneruje 2 punkt Życia za każdym razem, gdy zadaje wrogowi obrażenia atakiem lub strzałem podstawowym. Zwiększa maksymalne Życie Towarzysza o 6.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Rozkaz Szarży",
      description:
        "Zwierzak szarżuje na dużym dystansie, zadając obrażenia wszystkim celom w linii i mając szansę na ich ogłuszenie. Przemieszczenie nie generuje ataków okazji. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Aspekty Bestii",
      description:
        "Zwierzęcy Towarzysz czerpie również korzyści z aspektu wybranego przez Łowcę. W przypadku Aspektów, które i tak obejmują normalnie Towarzysza, bonus przez nie zapewniany jest podwajany.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "Ząbkowany strzał",
      description:
        "Wzmacniasz swój strzał podstawowy, by pobudzić dzikość Towarzysza. Jeśli strzał trafi w cel [nie zostanie zablokowany lub zniweczy reakcją], Towarzysz wyprowadzi w niego darmowy atak lub strzał podstawowy [o ile jest w zasięgu]. Można użyć maksymalnie raz na turę.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "WŁADZA NAD ZWIERZĘTAMI",
    },
    {
      name: "3. „Aspekt Dziczy”",
      description:
        "Zadanie (!): Wykup co najmniej 3 zdolności typu „Aspekt” i wypróbuj je w walce. Nagroda (?): Zmiana Aspektu staje się akcją darmową, lecz możesz ją wykonać jedynie raz na turę. Zwiększa UM o 5. 4. „Koordynacja Ruchów” (pasywna) – po wyprowadzeniu ataku podstawowego lub strzału podstawowego, Łowca ma możliwość przemieszczenia się za darmo na dystans 1/20 AGY w dowolnym kierunku. Zwiększa szansę na „Unik” i „Paradę” o 3.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "POZIOM 20",
    },
  ],
  Łotr: [
    {
      name: "Profesjonalny złodziej",
      description:
        "[Brak kosztu PU; Wymagania: AGY >= 30] Dzięki swojej finezji i doskonale wyostrzonym zmysłom, Łotr opanował profesjonalnie umiejętność włamywania się. Ilekroć Łotr poświęca na otwarcie zamka za pomocą umiejętności „Otwieranie zamków” przynajmniej minutę, wykonuje dwa rzuty na sukces i wybiera korzystniejszy wynik.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZABÓJSTWO",
    },
    {
      name: "Trucizny na Bronie",
      description:
        "Łotr zyskuje możliwość wytworzenia i użycia na swoje bronie trucizn, które będą wpływać na ataki podstawowe zadane tą bronią. Na raz możesz mieć 1 truciznę na broni. Wytworzenie Trucizny: Wytwarzasz szkodliwą substancję i napełniasz fiolkę lub inne niewielkie naczynie. Przy wytwarzaniu wybierz jedną z trucizn z tabeli poniżej. Każda taka dawka trucizny waży 0,1 jednostki.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZABÓJSTWO",
    },
    {
      name: "Szczęście Zabójcy",
      description: "Daje dodatkowy Punkt Przeznaczenia.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZABÓJSTWO",
    },
    {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZABÓJSTWO",
    },
    {
      name: "Skrytobójca",
      description:
        "Jeśli korzystasz z dwóch sztyletów, możesz wykonywać kombinacje ataków niedostępne mniej subtelnym łotrom. Zadanie obrażeń wrogowi przy pomocy ataku podstawowego sztyletem [wykonany był rzut na obrażenia] generuje ładunek „Skrytobójstwa”. Kiedy masz 3 ładunki, twój kolejny atak podstawowy sztyletem który zada obrażenia, zużyje automatycznie wszystkie ładunki i sprawi, że obrażenia te będą prawdziwe. Atak, który zużywa zebrane ładunki „Skrytobójstwa”, sam nie generuje ładunku. Ładunki są tracone, jeśli w ciągu 30 sekund nie wykonałeś ataku podstawowego sztyletem.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZABÓJSTWO",
    },
    {
      name: "Plan Zapasowy",
      description: "Przywracasz sobie 2 punkty Kondycji.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZABÓJSTWO",
    },
    {
      name: "Krytyczne podejście",
      description:
        "Kiedy wyprowadzasz rzut na atak lub strzał podstawowy w zakresie równym lub mniejszym połowie wartości trafienia krytycznego (zaokrąglonej w dół), akcja ta zada 200% obrażeń (zamiast 150%).",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZABÓJSTWO",
    },
    {
      name: "Garota",
      description:
        "Doskakuje do wroga, zdaje przeciwnikowi dotkliwe obrażenia i wycisza go na 1 turę. Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz. Wymaga garoty.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZABÓJSTWO",
    },
    {
      name: "Cios poniżej pasa",
      description:
        "Doskakuje do wroga i zdaje przeciwnikowi dotkliwe obrażenia. Ma szansę na ogłuszenie celu. Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZABÓJSTWO",
    },
    {
      name: "Wypatroszenie",
      description:
        "Zdaje przeciwnikowi dotkliwe obrażenia. Może generować trafienia krytyczne. Można użyć maksymalnie 2 razy w przeciągu tury. Aby użyć, cel musiał w tej turze otrzymać od Ciebie obrażenia.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZABÓJSTWO",
    },
    {
      name: "Vendetta",
      description:
        "Oznaczasz cel. Za każdym razem, gdy twój atak podstawowy lub strzał podstawowy trafia w cel, koszt następnego użycia zdolności „Wypatroszenie” [lub „Patroszący Strzał”] jest zmniejszony o 1. Jednocześnie może być oznaczony tylko 1 cel. Utrzymuje się do śmierci celu lub przez 10 minut.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ZABÓJSTWO",
    },
    {
      name: "Przygotowanie",
      description:
        "Pierwsza zdolność użyta przez łotra w turze, ma dodatkowo 10% szansy na sukces i zadaje +2 obrażeń.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ZABÓJSTWO",
    },
    {
      name: "Matactwo",
      description:
        "Możesz jednorazowo użyć zdolności wymagającej ukrycia, mimo znajdowania się poza Ukryciem. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ZABÓJSTWO",
    },
    {
      name: "Wykrwawienie",
      description:
        "Zadanie obrażeń atakiem lub strzałem podstawowym zwiększa obrażenia zadawane przez Ciebie w ten cel o 1/20 PER. Efekt utrzymuje się do końca tury Łotra. Efekt nie kumuluje się.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ZABÓJSTWO",
    },
    {
      name: "Znalezienie Słabości",
      description:
        "Używając „Garoty” lub „Ciosu poniżej pasa” odsłaniasz słabe punkty w obronie przeciwnika. Do końca twojej tury twoje kolejne obrażenia penetrują połowę pancerza celu.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ZABÓJSTWO",
    },
    {
      name: "Cienista dłoń",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność zaawansowana Sztuka Magiczna (2), SPT + INT >= 40] Możesz użyć magii Cieni, by otworzyć niewielki portal magiczny do wybranej zacienionej lokacji w promieniu do 10 j. Łotr nie musi widzieć tej lokacji, jednak musi być świadomy jej pozycji w przestrzeni. Przykładami takich lokacji są cień pod murem, ale też m.in. wnętrze cudzej torby czy kieszeni. Przez portal wejściowy przełożyć można tylko dłoń, na maksymalną odległość 20 cm. Po przejściu przez portal, przybiera ona formę niewidzialnej energii magicznej – nie może bezpośrednio uszkodzić lub zranić celu za portalem. Podniesione za portalem przedmioty będą dla obserwatora widoczne jako lewitujące i mogą być przesuwane powoli. Portal może pozostać otwarty maksymalnie przez 30 sekund. W tym czasie Łotr nie może się ruszać, ani wykonywać innych czynności, bez wcześniejszego wyciągnięcia ręki z portalu. Zdolności tej można użyć nie częściej niż raz na godzinę. Szpon Ciemności (pasywna) [!nie można wykupić, jeśli wykupiono „Kafar”!] Jeśli korzystasz z broni dwuręcznej do walki wręcz, twoja szansa na trafienie krytyczne rośnie o 2%, a trafienia krytyczne twoich ataków podstawowych są o 15 trudniejsze do uniknięcia/sparowania przez wroga. Kafar (pasywna) [!nie można wykupić, jeśli wykupiono „Szpon Ciemności”!] Jeśli używasz jednej broni dwuręcznej do walki wręcz, obrażenia twoich ataków podstawowych wzrastają o 1.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Złowieszczy cios",
      description:
        "Wzmacnia kolejny atak podstawowy mocą Cienia. Przebije on część punktów pancerza celu.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Cios w plecy",
      description:
        "Pierwszy atak podstawowy po wyjściu z Ukrycia, zadaje dodatkowo 1+1/20 WS obrażeń. Efektu można użyć przez maksymalnie 2 tury od wyjścia z Ukrycia.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Zniknięcie",
      description:
        "Znikasz wśród Cieni. Wchodzisz w Ukrycie magiczne. Musisz znajdować się przynajmniej 2 j. od wroga.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Wachlarz Ostrzy",
      description:
        "Ciskasz ostrzami zrodzonymi z Cieni w obszar 1x3 j., zadając obrażenia wszystkim obecnym tam celom. Zadanie obrażeń co najmniej dwóm wrogom refunduje koszt Energii tej zdolności.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Mroczne Serce",
      description:
        "Zwiększa szansę na sukces akcji „Ukrycie” o 5. Kiedy postać rozpoczyna turę w Ukryciu, regeneruje 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Zabójcza Kombinacja",
      description:
        "Co trzecia użyta przez Ciebie zdolność z kosztem Energii (w ciągu maksymalnie minuty), ma ten koszt obniżony o 3 punkty.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Szybki i Ciemny",
      description:
        "Zwiększa Szybkość Łotra o 3. Zwiększa zasięg ruchów podczas przebywania w Ukryciu o +1/+1/+2.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Ostrze Nocy",
      description:
        "[Brak kosztu PU; Wymagania: zdolność „Złowieszczy Cios”] Wzmacnia kolejny atak podstawowy mocą Cienia. Przebije on część punktów pancerza celu i nałoży na cel klątwę, która pochłonie 4+1/10 SPT leczenia, które cel ma przyjąć. Klątwa utrzymuje się do początku kolejnej tury łotra lub do momentu, kiedy pochłonie odpowiednią wartość leczenia. Nie można wzmocnić jednego ataku tą zdolnością oraz „Złowieszczym Ciosem”.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Oczy Ciemności",
      description:
        "[Brak kosztu PU] Pozwala na dostosowanie oczu postaci do widzenia w absolutnej ciemności. Przez kolejne 10 minut, możesz widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Przejście przez Cienie",
      description:
        "Przemieszczasz się wśród Cieni. Możesz przenikać przez istoty na swojej drodze. Otrzymują one prawdziwe obrażenia niemożliwe do uniknięcia. Opuszczenie strefy kontroli wroga nie generuje ataków okazji.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Taniec Cieni",
      description:
        "Otaczasz się cieniami, które rozmywają twój obraz. Zyskujesz 15% szansy na blok nadchodzących obrażeń, a wszystkie twoje akcje ofensywne są o 15 trudniejsze do uniknięcia. Ciosy wzmocnione „Ostrzem Nocy” zadają w tym okresie +1/10 SPT obrażeń. Można użyć raz na godzinę.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Kolekcjoner Kości",
      description:
        "Mistrz Cieni kolekcjonuje kości swoich wrogów. Czerpie on siłę z pozostałości duszy ofiary. Otrzymuje on 1/10 najwyższej statystyki zmarłej ofiary. Może czerpać siłę jednocześnie z maksymalnie 5 kości. Do oceny statystyki potrzebny jest Mistycyzm (2). Łotr musiał brać udział w zabójstwie.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Znak Żniwiarza",
      description:
        "Oznaczasz cel upiornym piętnem Mrocznej Energii. Obrażenia od kolejnego ataku podstawowego lub strzału podstawowego Łotra są zwiększone do 150% [całość liczy się jako obrażenia od Cienia]. Można użyć z ukrycia. Nie inicjalizuje walki. Znak utrzymuje się na celu przez 2 tury (licząc od kolejnej tury Łotra, do końca ostatniej tury).",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "MISTRZOSTWO CIENI",
    },
    {
      name: "Nieczyste zagrywki",
      description:
        "Umożliwia wykonanie w jednej turze więcej niż jednej akcji danego typu. Każda kolejna akcja tego samego typu ma swoją szansę na sukces zmniejszoną o 10 (kumulujące się). Nie dotyczy akcji darmowych.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "WALKA",
    },
    {
      name: "Sprint",
      description:
        "Kolejna akcja „Bieg” (w tej turze) wymaga jedynie 0,5 tury. Można użyć raz na turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WALKA",
    },
    {
      name: "Mistrz zwarcia",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność „Mistrzostwo Broni Strzeleckiej (3)”] Znosi karę za strzał w zwarciu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "WALKA",
    },
    {
      name: "Postawa defensywna",
      description:
        "Zwiększa szansę na sukces umiejętności reakcji o 5 na jedną turę. Daje na ten okres dodatkową akcję reakcji. Można użyć raz na turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WALKA",
    },
    {
      name: "Między oczy",
      description:
        "Wykonujesz dokładny strzał ze swojej broni zasięgowej, zadając dotkliwe obrażenia. Może zadawać obrażenia krytyczne, a i szansa na zadanie obrażeń krytycznych rośnie o 7. Zasięg równy zasięgowy broni zasięgowej Łotra. Można użyć raz na turę. Dla innych zdolności i efektów liczy się jako strzał podstawowy.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WALKA",
    },
    {
      name: "Łamacz Mieczy",
      description:
        "Zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje 0,5 tury zamiast całej tury.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "WALKA",
    },
    {
      name: "Większa Parada",
      description:
        "Sukces akcji Parada zwiększa obrażenia od kolejnego ataku podstawowego o +2.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "WALKA",
    },
    {
      name: "Pchnięcie",
      description:
        "Twój kolejny atak podstawowy przebije cel, mogąc zadać obrażenia przeciwnikowi znajdującemu się za nim. Atak zada dodatkowe obrażenia. Można użyć raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WALKA",
    },
    {
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "WALKA",
    },
    {
      name: "Śmiały atak",
      description:
        "Pasywna: Twoje trafienie krytyczne we wroga (wykonany był rzut na obrażenia) powoduje, że możesz wykonać w niego w tej turze darmowy atak podstawowy. Nie może aktywować się więcej niż 1 raz w przeciągu tury. Aktywna: postać może podnieść skuteczność swoich ataków do początku kolejnej tury. Po aktywacji tej zdolności, szansa na sukces ataków i strzałów podstawowych rośnie o +5, a ich obrażenia o +1, Odwaga postaci rośnie o +10, ale szansa na sukces „Uniku” i „Parady spadają o -10.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "WALKA",
    },
    {
      name: "Śmiała Inicjacja",
      description:
        "Kiedy wykonujesz we wroga akcję „Szarża”, możesz oddać w niego 1 darmowy strzał podstawowy przy użyciu swojej zasięgowej broni jednoręcznej.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "WALKA",
    },
    {
      name: "Rzut kości",
      description:
        "Na początku tury losujesz 1 losowy efekt, który utrzymuje się do początku następnej tury (rzut 1d4). 1. Generuje 2 punkty Energii 2. Podnosi szansę na trafienie krytyczne o 5% 3. Otrzymujesz dodatkową akcję reakcji 4. Na koniec tury możesz wykonać dodatkową akcję Ruch (pojedyncza)",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "WALKA",
    },
    {
      name: "Taniec Miecza",
      description:
        "Przemieszczasz się 2 jednostki do przodu i wyprowadzasz atak we wszystkich pobliskich wrogów. Możesz w ten sposób ominąć 1 wroga (nie generując ataku okazji) i przeniknąć sprytnymi ruchami na pole za nim. Każdy zraniony cel liczy się jako 1 atak na poczet zdolności pasywnej „Szybki Atak”.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "WALKA",
    },
    {
      name: "Napływ Adrenaliny",
      description:
        "Na początku 3 kolejnych tur, zregenerujesz dodatkowo 2 punkt Energii. Można użyć tylko, jeśli znajdujesz się poniżej 50% maksymalnych punktów Życia. Można użyć raz na godzinę.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "WALKA",
    },
    {
      name: "Ekspercki Kontratak",
      description:
        "[Wymagania: umiejętność „Spostrzegawczość (2)”, zdolności „Krytyczne Podejście”, „Kontratak”] Usuwa koszt Kondycji Kontrataku. Jeśli Kontratak wykonano przy pomocy broni jednoręcznej w zakresie trafienia krytycznego, zadaje on 150% obrażeń [zdolność „Krytyczne Podejście” nie wpływa na kontrataki].",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "WALKA",
    },
  ],
  Kapłan: [
    {
      name: "Szybkie Uzdrowienie",
      description: "Leczysz wybranego sojusznika lub siebie Świętą Mocą.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Uzdrowienie",
      description: "Leczysz wybranego sojusznika lub siebie Świętą Mocą.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
      isStarter: "choice",
    },
    {
      name: "Porażenie",
      description:
        "Porażasz przeciwnika mocą światłości. Zmniejsza szansę celu na sukces kolejnej akcji o 5.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Skok Wiary",
      description:
        "Przyciągasz wybranego (chętnego) sojusznika do siebie. Zwiększasz pancerz celu na turę. Można użyć będąc powalonym, oraz można obraż za cel powalonego sojusznika.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Oczyszczenie",
      description:
        "Usuwasz z wybranego sojusznika 1 wybrany negatywny efekt. Każde kolejne użycie zdolności w ciągu tury jest 2 razy droższe od poprzedniego.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Świetlik",
      description:
        "Tworzysz kulę Światła, która oświetla obszar w zasięgu 3 j. a w zasięgu 6 j. stwarzając półmrok (w zupełnej ciemności). Świetlik zajmuje 1 j. nie blokując ruchu i może być przemieszczany (raz na turę, darmowa akcja).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Święte Słowo: Ukojenie",
      description:
        "[Brak kosztu PU; Wymagania: SPT >= 40] Kiedy jeden z twoich sojuszników nie zda testu na Odwagę, Kapłan może uspokoić go swoją mocą.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Skarbnica Wiary",
      description:
        "Kiedy twoja Energia jest pełna, twoje zdolności leczące przywracają dodatkowo 2+1/5 poziomu Życia.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Święte Słowo: Blask",
      description:
        "Otaczasz cel świętym blaskiem. Ilekroć cel staje się celem ataku lub strzału podstawowego, a także zdolności typu „Strzał” i „Uderzenie”, atakujący musi wykonać 2 rzuty i wybrać mniej korzystny.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Święte Słowo: Pocieszenie",
      description:
        "Wymawiasz słowa nadziei, które splatają się jako Światłość w twych dłoniach. Przy sukcesie zdolności, odzyskujesz 1d4 punktów Energii. Za każde 2 nadliczbowe stopnie sukcesu, wybierasz dodatkowy cel w zasięgu – jeśli będzie to wróg, wystrzelisz w niego pocisk zadający obrażenia i przywrócisz sobie dodatkowo 1 punkt Energi; jeśli natomiast celem będzie sojusznik (inny niż rzucający), zostanie on uleczony i odzyska 1 punkt Energii lub Kondycji. Zdolności można użyć raz na 4 tury. Nie można użyć, jeśli posiada się więcej niż 10 Punktów Szaleństwa.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ŚWIATŁO",
    },
    {
      name: "Święte Słowo: Umocnienie",
      description:
        "Obdarza sojusznika mocą Światła. Na okres 1 tury zyskuje +5 szansy na sukces wszystkich akcji ofensywnych, a także zadaje obrażenia zwiększone o 1/20 CHA kapłana. Można użyć na celu nie częściej niż raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ŚWIATŁO",
    },
    {
      name: "Desperacka Modlitwa",
      description:
        "Potężna zdolność lecząca, która natychmiastowo przywraca ogromne ilości Życia wybranej istocie. Można użyć raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ŚWIATŁO",
    },
    {
      name: "Święte Słowo: Nowina Uzdrowienia",
      description:
        "Nakładasz na cel efekt „Nowiny Uzdrowienia”. Kiedy następnym razem cel otrzyma obrażenia, efekt ten zniknie i uleczy cel, po czym następnie przeniesie się na 2 wybrane cele w określonym zasięgu (aktywacja efektu na dodatkowych celach nie powoduje dalszego przeniesienia na kolejnych sojuszników).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ŚWIATŁO",
    },
    {
      name: "Modlitwy o Powrót do Zdrowia",
      description:
        "Uleczenie najbardziej rannego sojusznika przywraca Ci 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ŚWIATŁO",
    },
    {
      name: "Halo",
      description:
        "Postać wyzwala w okręgu wokół siebie rozchodzącą się falę Światłości. Usuwa 1 wybrany negatywny efekty ze wszystkich wybranych celów w zasięgu i przywraca im punkty Życia.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Pontyfikat",
      description:
        "Użycie zdolności leczącej w zakresie trafienia krytycznego zwiększa wartość uzdrowienia tej zdolności o +2, jak również skraca czas użycia następnej zdolności „Porażenie” (użytej w tej lub następnej turze) o 0,5 tury. Awanse (4): zwiększa szansę na trafienie krytyczne postaci o +1/20 CHA %.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Boski Hymn",
      description:
        "Użycie zdolności leczącej zwiększa obrażenia zadawane przez twoje kolejne „Porażenia” o 1. Efekt może się kumulować (maksymalnie 4 razy). Zadanie obrażeń Porażeniem zmniejsza obrażenia zadane przez najbliższy atak celu o 2. Ładunki są tracone po minucie spędzonej poza walką.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Zbawienie",
      description:
        "Modlisz się do Świętego Światła i do Jego nieskończonej Łaski. Zdolność ma 2 zastosowania:  Wskrzeszenie – istota, która zmarła do 3 dni temu, ma możliwość powrotu do Życia [jeśli jej dusza jest do tego chętna]. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Regularne modlitwy w miejscu kultu lub chłodzenie zwłok może przedłużyć okres 3 dni do maksymalnie 7 dni. Aby wykonać Wskrzeszenie, należy poświęcić Światłu 1 Kryształ Magiczny.  Uświęcenie – pieczętujesz światłem zwłoki zmarłej istoty [niezależnie od okresu jaki upłynął od jej śmierci]. Istota ta nie będzie mogła zostać ożywiona przez następny rok. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Cenzura",
      description:
        "Zwiększa obrażenia ataków podstawowych Kapłana o 1, a ich szansę na sukces o 5. Ataki podstawowe w zakresie trafienia krytyczne powodują w u celu „Wyciszenie (1)”.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Boska Gwiazda",
      description:
        "Wystrzeliwujesz w cel gwiazdę, która zadaje mu 1d10+1/10 SPT prawdziwych obrażeń (wróg, można unikać) albo przywraca mu tyle samo punktów Życia (sojusznik). Gwiazda uleczy wszystkich sojuszników w promieniu 3 j. od celu o d4+1/20 SPT Życia i zada tyle samo obrażeń prawdziwych wszystkim wrogom w tym promieniu (natychmiastowe) poza pierwotnym celem. Jeśli gwiazda zostanie uniknięta lub zablokowana, jej efekt obszarowy na promieniu pozostaje aktywny, a pierwotny cel też zostanie nim objęty.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Świetlista Studnia",
      description:
        "Przywołujesz Świetlistą Studnię, która na początku każdej tury Kapłana będzie przywracać sojusznikowi w zasięgu część brakujących punktów Życia. Na raz można kontrolować nie więcej niż 1 Studnię.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ŚWIATŁO",
    },
    {
      name: "Słowo Mocy: Tarcza",
      description:
        "Obejmujesz sojusznika Boską opieką. Zapewniasz mu osłonę, która pochłonie przychodzące obrażenia. Utrzymuje się przez 3 tury (licząc od kolejnej tury Kapłana, do końca ostatniej tury).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DYSCYPLINA",
      isStarter: true,
    },
    {
      name: "Pokuta",
      description:
        "Kapłan skupia Siłę swojej Woli, zadając wrogowi obrażenia pociskiem Świętej Mocy. Możesz też użyć na sojuszniku, by przywrócić mu ilość Życia równą obrażeniom zdolności. Można użyć raz na 3 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DYSCYPLINA",
    },
    {
      name: "Krzyż Płomieni",
      description:
        "Zadaje obrażenia na planie Krzyża o wymiarach 3x3. Kapłan przywraca sobie 1d(liczba zranionych wrogów) punktów Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DYSCYPLINA",
    },
    {
      name: "Samodyscyplina",
      description:
        "Zwiększa odwagę o 10. Zdanie testu na odwagę przywraca 1d4 punkty Energii.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "DYSCYPLINA",
    },
    {
      name: "Podstawy korzystania z różdżek i kosturów",
      description:
        "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "DYSCYPLINA",
    },
    {
      name: "Duchowe Przewodzenie",
      description:
        "[Brak kosztu PU; Wymagania: CHA >= 30] Kiedy twój sojusznik wykonuje test na sukces umiejętności podstawowej, o której próbie podjęcia wiesz, możesz go dotknąć i pobłogosławić, zwiększając jego szansę na sukces o 10. Można użyć nie częściej niż raz na minutę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DYSCYPLINA",
    },
    {
      name: "Znak Pokutnika",
      description:
        "Objęcie sojusznika działaniem zdolności „Słowa Mocy: Tarcza”, „Słowa Mocy: Bariera” i „Słowa Mocy: Blask” zapewnia ładunek Znaku Pokutnika na celu, który utrzymuje się przez 2 tury (licząc od kolejnej tury Kapłana, do końca ostatniej tury). Kiedy zadajesz obrażenia wybranemu wrogowi przy pomocy „Pokuty”, przywracasz Życie wszystkim celom objętym „Znakiem Pokutnika” o wartość 2+1/20 SPT za każde uderzenie „Pokuty”.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "DYSCYPLINA",
    },
    {
      name: "Błogosławiona Gorliwość",
      description:
        "Skupiasz energię swojej wiary, by twoja następna zdolność, jaką użyjesz w tej turze miała czas rzucania skrócony o 0,5 tury, a jej zasięg użycia (o ile nie jest to zdolność typu „Uderzenie”) zostaje zwiększony o 3 j.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DYSCYPLINA",
    },
    {
      name: "Zarzut",
      description:
        "Zadajesz wrogowi dotkliwe obrażenia i zmniejszasz Jego szanse na sukces wszystkich akcji w kolejnej turze o 15. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DYSCYPLINA",
    },
    {
      name: "Słowo Mocy: Nagana",
      description:
        "Wzmacniasz swoją kolejną „Pokutę” lub „Porażenie”. Zadadzą one dodatkowe obrażenia i przebiją cel, zadając obrażenia wrogowi znajdującemu się za nim. Można użyć raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DYSCYPLINA",
    },
    {
      name: "Większa Pokuta",
      description:
        "[Brak kosztu PU] Obrażenia zdolności „Pokuta” rosną do 1d8+1/20 SPT. Awanse (6): Obrażenie zdolności „Pokuta” rosną do 1d10+1/20 SPT.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "DYSCYPLINA",
    },
    {
      name: "Umocnienie",
      description:
        "Jeśli wszystkie 3 pociski „Pokuty” trafią w cel, otrzyma on dodatkowo 1d6 obrażeń prawdziwych, a wszystkie cele objęte „Znakiem Pokutnika” otrzymają dodatkowo 2 punkty Energii.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "DYSCYPLINA",
    },
    {
      name: "Słowo Mocy: Bariera",
      description:
        "Otaczasz sojuszników na obszarze tarczą mocy, które zapewnia im osłonę. Osłona utrzymuje się 3 tury (licząc od kolejnej tury każdego celu, do końca ostatniej tury).",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "DYSCYPLINA",
    },
    {
      name: "Słowo Mocy: Hart",
      description:
        "Zwiększasz maksymalne Życie wszystkich sojuszników na obszarze o 2+1/20 SPT na okres 10 minut.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "DYSCYPLINA",
    },
    {
      name: "Odnowienie",
      description:
        "Kiedy ty lub sojusznik objęty „Słowem Mocy: Tarcza” lub „Słowem Mocy: Bariera” rozpoczynacie turę, regenerujecie 1d4 punkty Życia.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "DYSCYPLINA",
    },
    {
      name: "Słowo Mocy: Zapał",
      description:
        "Przepełniasz cel uświęconą motywacją, a jego ruchy zostają przyspieszone. Cel zyskuje na czas działania zdolności dodatkowe 0,5 tury na turę.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "DYSCYPLINA",
    },
    {
      name: "Siła Ducha",
      description:
        "Zbierasz wokół sojusznika (lub siebie) moc magiczną, która na początku jego najbliższej tury uwolni się i odepchnie wszystkie pobliskie istoty [duże lub mniejsze] o 1d4+1/20 SPT jednostek od celu zdolności. Można użyć raz na 4 tury. Efekt tej zdolności nie generuje wobec odrzuconych celów ataków okazji.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "DYSCYPLINA",
    },
    {
      name: "Kontrola nad sobą",
      description:
        "Gdy zniszczona zostanie osłona zapewniona przez „Słowo Mocy: Tarcza” lub „Słowo Mocy: Bariera”, Kapłan odzyskuje ładunek „Kontroli” (maksymalnie 5). Kiedy Kapłan posiądzie 5 ładunków „Kontroli”, będzie mógł je zużyć, by przerzucić swój dowolny rzut.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "DYSCYPLINA",
    },
    {
      name: "Uderzenie umysłu",
      description:
        "Kapłan atakuje umysł wroga. Cel musi wykonać darmowy test na „Koncentrację” – jeśli nie zda, obrażenia zdolności rosną do 150%. Nie działa przeciwko obiektom nieożywionym [w tym Konstruktom]. Obrażenia względem Nieumarłych są zmniejszone o połowę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIEŃ",
      isStarter: "choice",
    },
    {
      name: "Wejrzenie w cienie",
      description:
        "[Brak kosztu PU; Wymagania: 5 PU wydane na zdolności z księgi Cienia] Kapłan pozwala na dostosowanie oczu do widzenia w absolutnej ciemności. Przez kolejne 10 minut, cel może widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIEŃ",
    },
    {
      name: "Cisza",
      description:
        "Wytwarzasz magiczną strefę, która pochłania wszelki dźwięk. Na początku każdej tury przebywania na obszarze zaklęcia, istoty będą musiały zdać darmowy test na koncentrację albo zostaną Wyciszone na 1 turę. Strefa utrzymuje się przez 10 tur (licząc od kolejnej tury Kapłana, do końca ostatniej tury).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIEŃ",
    },
    {
      name: "Uzdrowienie Cieni",
      description:
        "Koncentrujesz w celu Energię Cienia, która go leczy, lecz zadaje również prawdziwe obrażenia w czasie. Obrażenia w czasie mogą się kumulować.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIEŃ",
    },
    {
      name: "Zanikanie",
      description:
        "Otaczasz się mrokiem. Otrzymujesz +1 Pancerza do początku kolejnej tury. Na początku następnej tury wchodzisz w Ukrycie magiczne. Ukrycie to utrzymuje się maksymalnie przez 5 tur (30 sekund).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIEŃ",
    },
    {
      name: "Kontrola Cieni",
      description:
        "Możesz kontrolować ruchy cieni na powierzchniach. Cienie będą uginać się do twojej woli przez czas rzucania zaklęcia. Możesz w dowolnym momencie przestać je kontrolować.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIEŃ",
    },
    {
      name: "Macki Pustki",
      description:
        "Przywołujesz z innego wymiaru macki, które wystrzeliwują i zadają wrogowi obrażenia prawdziwe i powodują jego spętanie. Po zakończeniu efektu spętania, Macki dalej pozostają na celu powodując jego spowolnienie. Jeśli cel zginie lub straci przytomność będąc pod wpływem spowolnienia lub spętania wywołanych tą zdolnością, Macka wystrzeli w wybrany cel w zasięgu. Jedna Macka może dokonać takiego przeskoku maksymalnie 4 razy.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIEŃ",
    },
    {
      name: "Sieć Myśli",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność bitewna Wyczucie Aury (2), INT >= 20] Możesz stworzyć pomiędzy sobą i chętnymi istotami w promieniu do 3 j. połączenie umysłów. Dzięki niemu, możecie porozumiewać się myślami, bez użycia słów. Połączenie pozostaje aktywne do momentu, gdy Kapłan je zakończy lub aż minie 10 minut. W tym czasie, bazowa regeneracja Energii Kapłana zostaje wstrzymana. Połączenie zostaje zakłócone, jeśli między istotami jest warstwa 1 metra kamienia lub ponad 25 cm metalu, jak również jeśli osoba oddali się od innych członków sieci na dystans ponad 100 j. Połączenie nie musi być liczone w prostej linii – może zakręcać w drzwiach, oknach czy szczelinach.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CIEŃ",
    },
    {
      name: "Objęcia Wampiryzmu",
      description:
        "Kolejna zdolność typu Pocisk lub Natychmiastowe, jaką spróbujesz rzucić, przywróci Ci punkty Życia o wartości 50% zadanych obrażeń [nie uwzględniając Pancerza czy Odporności na Magię]. Można użyć raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIEŃ",
    },
    {
      name: "Pocisk Pustki",
      description:
        "Potężny pocisk negatywnej Energii, który niszczy materię celu.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIEŃ",
    },
    {
      name: "Kradzież Myśli",
      description:
        "Pozwala Ci wejść do umysłu istoty i odczytać jej myśli. Im więcej stopni sukcesu, tym głębsze myśli można odczytać. Jeśli cel spodziewa się ataku, może wykonać rzut przeciwstawny na Ducha (SPT - twoje stopnie sukcesu). Cel będzie czuł, że coś się dzieje i może wyczuć rzucającego „Wyczuciem Aury” lub innymi umiejętnościami czy zdolnościami.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIEŃ",
    },
    {
      name: "Mroczne Wizje",
      description:
        "Pozwala Ci zsyłać na umysł istoty straszne wizje. W zależności od ilości stopni sukcesu możesz częściowo kontrolować ich treść. Istota musi zdać test na Odwagę. Jeśli zawiedzie, przez kolejne 6+1d6 godzin będzie rozkojarzona (w walce jej szansa na sukces wszystkich akcji będzie obniżona o 5+1/20 INT). Jeśli Wizje były zesłane w czasie snu, będą się utrzymywały 2 razy dłużej. Kapłan musiał spojrzeć danej istocie w oczy (przynajmniej raz w przeciągu 7 dni), by móc zesłać na nią wizje.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIEŃ",
    },
    {
      name: "Krzyk Umysłów",
      description:
        "Wysyła pocisk psychicznej energii, który wywołuje u wszystkich wrogów wokół Kapłana test na Odwagę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIEŃ",
    },
    {
      name: "Cienisty Stwór",
      description:
        "Przywołujesz bestię z odmętów Pustki, która przez okres przywołania może atakować twoich wrogów. Można kontrolować maksymalnie 1 Stwora na raz.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIEŃ",
    },
    {
      name: "Szaleństwo Cieni",
      description:
        "Atakujesz umysł wybranej istroty (musi być istotą obdarzoną wolą). Ty i cel wykonujecie przeciwstawny rzut na Ducha (SPT) - jeśli Kapłan osiągnie więcej stopni sukcesu, cel wykona atak lub strzał podstawowy (zależnie od dzierżonej przez siebie broni) w najbliższą istotę i straci 0,5 tury ze swojej najbliższej tury - jeśli cel zdolności sąsiaduje z więcej niż 1 istotą, o wyborze decyduje losowanie. Użycie na celu korzystającym z broni do walki wręcz bez innych istot w zasięgu broni skutkuje utratą 0,5 tury celu bez wykonania ataku. Można objąć jeden cel nie częściej niż raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIEŃ",
    },
    {
      name: "Słowo Cienia: Śmierć",
      description:
        "Wyzwalasz wewnątrz istoty wybuch energii pustki, który razi zarówno jej ciało i duszę. Nie można użyć na istotach nieposiadających duszy czy jej odpowiednika. Jeśli cel straci przytomność w wyniku obrażeń tej zdolności, zdolność podwoi swoje obrażenia. Jeśli cel pozostaje przytomny po otrzymaniu obrażeń tej zdolności, Kapłan otrzyma równowartość tych obrażeń. Jeśli postać używająca zdolności ma mniej niż 50 Punktów Szaleństwa, zdolność wygeneruje jej 1d4+2 punktów Szaleństwa. Można użyć na celu maksymalnie raz na dzień.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIEŃ",
    },
    {
      name: "Słowo Cienia: Ból",
      description:
        "Nakładasz na wroga klątwę, która zadaje mu na początku jego tury 3 punkty prawdziwych obrażeń i zmniejsza szansę na sukces pierwszej akcji w turze o 10. Otrzymuje 1 obrażeń więcej od wszystkich pozostałych akcji ofensywnych rzucającego. Można użyć obok innej akcji typu „Zdolność” w turze. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "CIEŃ",
    },
    {
      name: "Słowo Cienia: Pustka",
      description:
        "Wyciszenie, spowolnienie, spętanie lub wywołanie strachu u wroga za pomocą zdolności z Księgi Cienia zmniejsza koszt użycia następnej zdolności o 1 – jeśli jest to zdolność mogąca zadać obrażenia, ich wartość wzrasta o 1. [Efekt kumuluje się maksymalnie 2 razy].",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CIEŃ",
    },
    {
      name: "Forma Cienia",
      description:
        "Uczysz się jednoczyć z mocą cieni. Możesz wzmocnić się poprzez otoczenie swojego ciała mocą pustki. Wejście w formę zajmuje 0,5 tury i jest akcją typu „Inne”. Wyjście z formy zajmuje 1 turę i jest akcją typu „Inne”.  Forma Cienia (wykupienie): Możesz wejść w Formę Cienia [stan]. Kiedy się w niej znajdujesz, zyskujesz Ochronę (15), a wszystkie zadawane przez Ciebie obrażenia wzrastają o 1. Przebywanie w formie cienia wstrzymuje regenerację Energii na początku tury.  Ulepszone Zanikanie (3 Awanse): Będąc w „Formie Cieni” możesz podtrzymać „Zanikanie” bez potrzeby wychodzenia z magicznego ukrycia, jednak z normalnym kosztem Energii.  Konwersja Materii (6 Awansów): Zadanie obrażeń w „Formie Cienia” regeneruje Kapłanowi 1d4-1+1/25 Szaleństwa, punktów Życia. Może się aktywować maksymalnie raz na turę.  Aura Nieuchronnej Zagłady (9 Awansów): Odwaga wszystkich wrogów w promieniu 10+1/10 SPT j. od Kapłana w „Formie Cienia” spada o 10+1/8 CHA. Dodatkowo, wejście w „Formę Cienia” staje się akcją darmową, a wyjście z niej zajmuje jedynie 0,5 tury.  Forma Pustki (12 Awansów): Zwiększa bonus do obrażeń zapewniany przez „Formę Cieni” do +3, jednak na początku każdej tury tracisz dodatkowo 1 punkt Energii [jeśli nie masz punktów Energii, tracisz 1 punkt Życia]. Dodatkowo „Pocisk Pustki” rzucony w „Formie Pustki” może zadać teraz obrażenia na obszarze (3), a efekt Ochrony zostaje podniesiony do Ochrona (20).",
      isPassive: false,
      puCost: 4,
      krag: 3,
      school: "CIEŃ",
    },
    {
      name: "Dyspersja",
      description:
        "Rozpraszasz swoją fizyczną postać. Przez tę i 2 kolejne tury otrzymujesz jedynie 25% obrażeń, ale nie możesz rzucać zdolności ani wykonywać jakichkolwiek akcji ofensywnych. W tym czasie, nie blokujesz przejścia przez pole, oraz jesteś w stanie przechodzić przez przestrzenie dwukrotnie mniejsze od twojej fizycznej postaci.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "CIEŃ",
    },
    {
      name: "Słowo Cienia: Widmo spoza Czasu",
      description:
        "Jeśli jedna z twoich zdolności [nie istoty przywołane] zada obrażenia (przynajmniej 1 celowi), zyskujesz 1 ładunek „Widma” (maksymalnie 7 ładunków). Kiedy posiadasz 5 ładunków „Widma”, obrażenia Pocisku Pustki rosną o 1d6, a na koniec tury regenerujesz 1 Punkt Życia. Niepowodzenie w rzucaniu „Pocisku Pustki” sprawia, że tracisz 2 ładunki „Widma”. Zablokowanie lub uniknięcie tej zdolności będzie miało taki sam efekt. Jeśli w przeciągu tury nie uda ci się rzucić żadnej zdolności, tracisz 1 ładunek „Widma”.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "CIEŃ",
    },
    {
      name: "Bomba Umysłu",
      description:
        "Wystrzeliwujesz we istotę cienie, które oplątują się wokół niego. Po upływie 2 kolejnych tur celu, cienie wyzwolą się, wywołując u celu i wszystkich istot na obszarze rozbłysku wokół niego test na Ogłuszenie (10).",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "CIEŃ",
    },
    {
      name: "Uderzenie Wizji",
      description:
        "Kiedy rzucasz „Uderzenie Umysłu”, możesz wybrać, by cel zdał darmowy test na „Koncentrację” z karą -10 na sukces. Jeśli cel nie zda tego testu, wybierasz efekt, jakie „Uderzenie Umysłu” wywrze na umysł celu:  Mroczki przed oczami – cienie zasłaniają pole widzenia celu. Zmniejsza szansę na sukces kolejnej reakcji celu o 15, jak również zmniejsza zasięg strzałów i zdolności celu o 1+1/10 INT jednostek [efekt nie kumuluje się].  Koszmary za plecami – istocie wydaje się, że tuż za jej plecami znajduje się nieznany mu koszmar. Musi wykonać test na Strach (10). Efekt działa raz na cel na 4 tury.  Zapadanie się – istota uważa, że grunt rozmywa się pod jego stopami. Zostaje spowolniony (2,1) [efekt nie kumuluje się].  Depresja – znacząco obniża nastrój istoty. Staje się nerwowa. Zmniejsza szansę na sukces umiejętności interpersonalnych celu o 10 na okres 1 godzinę [efekt nie kumuluje się]. Poza tymi efektami, zyskujesz większą kontrolę nad mocą psychiczną. Kostka obrażeń zdolności rośnie do d8 [z d6]. Alternatywnie, przy rzucaniu zdolności, możesz wybrać, by cel zdolności nie otrzymał od niej obrażeń, a jedynie mógł być ofiarą efektu „Uderzenia wizji”.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CIEŃ",
    },
  ],
  Mnich: [
    {
      name: "Ognista Pięść",
      description:
        "Wyprowadzasz we wroga atak pięścią, który zadaje zwiększone obrażenia. Można użyć raz na 4 tury. Trafienie wroga atakiem podstawowym [jeśli wykonano rzut na obrażenia] skraca czas ten czas o 1 turę. Wymaga posiadania przynajmniej jednej wolnej ręki. W przypadku niepowodzenia rzutu na szansę lub sukcesie bloku lub akcji reakcji celu, typ akcji nieudanego ataku liczy się jako „Inne”, a limit użycia nie obowiązuje.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CHODZĄCY PO WIETRZE",
      isStarter: "choice",
    },
    {
      name: "Cios Ręki Włóczni",
      description:
        "Twój kolejny atak podstawowy wyciszy przeciwnika i zmniejsza szansę na sukces jego kolejnej akcji o 10. Wymaga posiadania przynajmniej jednej wolnej ręki. Można użyć raz na 3 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Kopnięcie Wschodzącego Słońca",
      description:
        "Zadajesz dotkliwe obrażenia celowi silnym kopnięciem. Po wykonaniu ciosu z sukcesem (nawet jeśli nie zadał obrażeń, został zniweczony reakcją czy zablokowany), możesz odskoczyć o 3 jednostki w stronę przeciwną od zaatakowanego wroga nie generując przy tym ataków okazji.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Turlanie się",
      description:
        "Wykonujesz przekręcenie się i przemieszczasz się na niewielki dystans. Normalnie generuje ataki okazji. Można wykonać maksymalnie 3 razy na turę. Można wykonać będąc Powalonym, jednak za połowę zasięgu.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Ruch to zdrowie",
      description:
        "Jeśli w przeciągu tury przemieściłeś się, na jej koniec otrzymujesz 1 punkt Energii.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Precyzja Cięcia",
      description:
        "Możesz używać akcji „Celowanie”, by zwiększyć szansę na sukces najbliższego ataku podstawowego w tej lub kolejnej turze [zamiast strzału podstawowego]. Celowanie zwiększa szansę na trafienie krytyczne „celowanego” ataku podstawowego o 3%.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Chodzenie po powietrzu",
      description:
        "[Brak kosztu PU; Wymagania: SPT + AGY >= 70] Akcja bieg pozwala Mnichowi przebiec po pionowej powierzchni. Zabiera jednak wtedy dodatkowy punkt Kondycji. Może zakończyć turę na pionowej powierzchni, jednak jeśli na początku kolejnej tury nie będzie kontynuował tej akcji, zacznie spadać z owej powierzchni.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Błyskające Ostrze",
      description:
        "Wzmacniasz swój kolejny atak podstawowy przy użyciu miecza, topora lub broni drzewcowej. Zada on dodatkowo 1/20 WS obrażeń. Jeśli trafi on krytycznie [nawet jeśli zostanie zniweczony reakcją lub blokiem], będziesz mógł wyprowadzić w cel 2 szybkie ataki podstawowe, jednak szansa na sukces każdego z nich będzie zmniejszona o 30. Można użyć raz na turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Wiatry Krytyczne",
      description: "Zwiększa szansę na Trafienie Krytyczne ataków Mnicha o 4.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Kopnięcia Obracającego się Żurawia",
      description: "Zadajesz obrażenia wszystkim wrogom wokół siebie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Grad Pięści",
      description:
        "Wyprowadzasz we wroga serię ciosów. Wymaga posiadania przynajmniej jednej wolnej ręki. Każdy trafiony atak regeneruje 1 Energii. Można użyć maksymalnie raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Statuetka Białego Tygrysa",
      description:
        "Przywołujesz statuetkę przepełnioną energią Ki. Na koniec tury, statuetka zadaje obrażenia natychmiastowe jednemu wybranemu celowi w zasięgu. Statuetka jest średnia i ma 8 życia. Można kontrolować jednocześnie maksymalnie jedną statuetkę (dowolnego rodzaju).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Kopnięcie jak Latający Smok",
      description:
        "Skaczesz z nogą wysuniętą do przodu, przemieszczając się na ogromny dystans i zadając obrażenia wszystkim po drodze. Jeśli zdolność ta trafi krytycznie, regeneruje 1 punkt Energii za każdy trafiony cel. Nie generuje Ataków Okazji. Zdolności można zarówno unikać jak i parować.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Pancerz Wiatru",
      description:
        "Po wyprowadzeniu trafienia krytycznego [nawet jeśli zostało zniweczone], twój Pancerz wzrasta o 1 do początku twojej następnej tury. Bonus z tej zdolności kumuluje się maksymalnie 2 razy.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Przeminęło z trafieniem krytycznym",
      description:
        "Wszystkie zdolności, które zadają obrażenia, mogą wywołać trafienie krytyczne [nie działa w przypadku zdolności zapewnianych przez przedmioty]. Zdolności typu „grad” nie zadają 150% obrażeń w przypadku trafienia krytycznego, a zamiast tego powodują wyprowadzenie jednego dodatkowego ciosu z serii – może być nadliczbowy [np. zdolność „grad (4)” może wyprowadzić 5 instancji obrażeń].",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Połączenie Duszy",
      description:
        "Twoja broń zyskuje połączenie z twoją duszą. W momencie wykupienia tej zdolności wybierz jedną z poniższych esencji, która przeniknie z twojego wnętrza i zasili broń. Dodatkowo możesz dematerializować i materializować swoją broń jako darmową akcję [raz na turę]. Możesz złączyć z duszą maksymalnie 3 bronie na raz. Połączenie broni z duszą wymaga medytacji i zajmuje co najmniej 30 minut. Jeśli nie korzystasz z żadnej broni, twoje nieuzbrojone ataki czerpią korzyści z wybranego efektu.  Cień: zwiększa szansę na sukces ataku podstawowego o 5. ataki podstawowe zmniejszają skuteczność leczenia otrzymywanego przez cel do końca kolejnej tury Mnicha o 2.  Ogień: pierwsze trafienie atakiem podstawowym w turze zada celowi obrażenia zwiększone o d4.  Woda: cel trafiony atakiem [wykonano rzut na obrażenia] zostaje spowolniony [2,1]. Dodatkowo, trafienia krytyczne twoich ataków podstawowych przywracają Ci 2 Energii.  Wiatr: akcja „Celowanie” staje się akcją darmową, którą można wykonać raz na turę. Trafienie krytyczne atakiem podstawowym sprawia, że możesz przemieścić się o 1+1/20 SPT j. w wybranym kierunku [generuje ataki okazji].  Błyskawica: trafienia krytyczne twoich ataków wywołują wiązkę błyskawic, która zada celowi d4+1 obrażeń przebijających i przeskoczy na maksymalnie 2 inne cele w zasięgu 3+1/20 SPT j. od celu ataku.  Światło: ataki podstawowe nakładają na swoje cele ładunek „Światła”. Póki znajduje się on na celu, szansa na sukces akcji ofensywnych twoich sojuszników [nie Mnicha] w ten cel wzrasta o 10. Kiedy istota otrzyma obrażenia od istoty innej niż Mnich, ładunek ulegnie detonacji i znika. Detonacja ładunku zadaje d4 prawdziwych obrażeń. Złamanie Limitu: Prędkość (aktywna) [3 PU] [!nie można wykupić, jeśli wykupiono inną zdolność „Złamanie Limitu”!] Na 2 tury [wliczając obecną] zyskujesz możliwość powtarzania akcji tego samego typu. W tym czasie, możesz użyć jednej akcji „Ruch” na turę jako akcji darmowej. Można użyć raz na 4 tury.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "CHODZĄCY PO WIETRZE",
    },
    {
      name: "Pocisk Fali",
      description:
        "Wysyłasz we wroga w zasięgu pocisk energii z otaczającego Cię świata, która przenika obronę celu.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Detoks",
      description:
        "Usuwa z sojusznika w zwarciu 1 wybrany negatywny efekt magiczny i przywraca mu część Życia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "TKANIE MGIEŁ",
      isStarter: "choice",
    },
    {
      name: "Mgła Wojny",
      description:
        "Tworzy mur gęstej mgły, umożliwia na wykonywanie testów na „Ukrycie” w swoim obrębie. Mgła utrzymuje się 3 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Chmurka",
      description:
        "Przywołujesz Chmurkę, na której możesz przemieszczać się równolegle do podłoża lub powoli opadać. Niweluje ona obrażenia od upadku, jeśli jest użyta na czas. Można próbować użyć raz na turę. Można użyć będąc powalonym.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Odnawiająca Mgła",
      description:
        "Przywraca wszystkim sojusznikom na obszarze brakujące punkty Życia. Daje im 1 Punkt Pancerza na okres 1 tury [do początku kolejnej tury Mnicha].",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Jedność z wiatrem",
      description:
        "Możesz kontrolować ruchy wiatru. Masz możliwość wytwarzania podmuchów, które mogą przewrócić przedmiot lub istotę o masie do SPT kilogramów lub porwać i ponieść w miejsce wybrane przez Mnicha przedmiot/istotę o masie do 1/4 SPT kilogramów. Istoty mogą wykonywać rzut na Wytrzymałość+15-SPT Mnicha, by oprzeć się Podmuchowi. Dodatkowo zdolności można użyć by osłabić podmuch naturalnego wiatru.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Medytacja",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność bitewna „Koncentracja (1)”, SPT ≥ 30] Wyciszasz swoje myśli, oczyszczasz swój umysł. W zamian za godzinę czasu i przygotowanie, zmniejszasz swój poziom Szaleństwa. Można użyć alternatywnie w ciągu 15 minut, jednak wówczas szansa na sukces równa jest „Koncentracji” + 30.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Ki otoczenia",
      description:
        "Skupiasz się na otaczającym Cię świecie, wykrywając Energii Ki wszystkich pobliskich istot. Twoja szansa na trafienie krytyczne wzrasta do końca kolejnej tury o 1/10 SPT. Dodatkowo może mieć dodatkowe właściwości:  Jeśli posiadasz „Wyczucie Aury (3)”: automatycznie wykrywa wszystkie istoty [włącznie z Ukrytymi] w promieniu 10+1/20 SPT jednostek [nie działa na Konstrukty, ale działa na Nieumarłych].  Jeśli posiadasz zdolność „Precyzja Cięcia”: automatycznie wykonujesz akcję „Celowanie” jako darmową.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Statuetka Jadeitowego Smoka",
      description:
        "Przywołujesz statuetkę przepełnioną Energią Ki. Za każdym razem, gdy uleczysz statuetkę, uleczy ona wszystkich pobliskich sojuszników za taką samą wartość. Statuetka jest średnia i ma 8 Życia. Można kontrolować jednocześnie maksymalnie 1 statuetkę (dowolnego rodzaju).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Pieśń Chi-Ji",
      description:
        "Przywołujesz świetlistą mgłę, która zdaje się być przesiąknięta słowami odległej pieśni. W trakcie każdej z kolejnych swoich tur, Mnich może przesunąć chmurę mgły o maksymalnie 3 j. (jako akcja darmowa, jednak o koszcie 1 punktu Energii). Chmura wpływa na istoty na swoim obszarze – na koniec każdej tury Mnicha, Jego sojusznicy na obszarze zyskują efekt „Pieśń Nadziei” na okres 3 kolejnych tur (celu), natomiast wrogowie wykonują darmowy test na Koncentrację – jeśli go nie zdadzą, zyskują efekt „Uspokajająca Pieśń” na 1 turę. Świetlista mgła utrzymuje się przez 3 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). „Pieśń Nadziei” – jeśli szansa na reakcję celu wynosi mniej niż 30+1/5 SPT (Mnicha) %, jest ona zrównywana z powyższą wartością. Na początku swojej tury cel zostaje uzdrowiony o 1d4 punktów Życia. „Uspokajająca Pieśń” – szansa na sukces akcji ofensywnych istoty spada o 10+1/5 SPT (Mnicha), a jej szansa na trafienie krytyczne o 4%.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "„Lekarz z powołania”",
      description:
        "Możesz wykonać akcje typu zdolność 2 razy na turę w przypadku korzystania ze zdolności leczących.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Nauki klasztorne",
      description:
        "Wyrzucenie wartości w zakresie trafienia krytycznego na sukces zdolności „Detoks” i „Odnawiająca Mgła” powoduje, że twój kolejny „Kopniak Wschodzącego Słońca” staje się akcją darmową oraz bez kosztu Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Kokon życia",
      description:
        "Otaczasz sojusznika (nie siebie) warstwą Życiodajnej mgły, która chroni przed wszelką szkodą. Sojusznik nie może być celem akcji ofensywnych i jest całkowicie odporny na obrażenia. Postać ta nie może wykonywać żadnych akcji, jak również nie może zostać celem efektów akcji sojuszników. Efekt trwa do początku kolejnej tury Mnicha. Po wyjściu z „Kokonu Życia” cel zostaje uleczony o połowę brakującego mu Życia. Wartość uzdrowienia nie może przekroczyć SPT rzucającego. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Odpędzenie Szkody",
      description:
        "Otaczasz siebie i sojuszników na obszarze Mgłami, które zapewniają im Ochronę, która zmniejsza szansę wrogów na trafienie ich swoimi atakami, strzałami i pociskami. Efekt utrzymuje się przez 2 tury.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Stała Fala Niebiańskiego Przypływu",
      description:
        "„Pocisk Fali” zajmuje teraz 0,5 tury, nie zabiera Energii, a jego typ akcji może liczyć się jako „Strzał”.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Dłoń Nieba, Stopa Ziemi",
      description:
        "Otaczasz sojusznika mistyczną Energią. Jeżeli jego Życie spadnie do 0 w czasie działania zdolności (nawet jeśli obrażenia były ogromne i cel zginie), jego Życie zostanie ustawione na 1. Czas utrzymywania się efektu to 2 tury celu. Wrogowie wyczuwają ten efekt, jeśli mają „Wyczucie Aury (3)”.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Odrodzenie Smoka, Przyczajone Szczęście",
      description:
        "Bliskość z Chi Świata zbliża Cię do świata duchów. Zdolność ma 2 zastosowania:  Wskrzeszenie – istota, która zmarła do 3 dni temu, ma możliwość powrotu do Życia [jeśli jej dusza jest do tego chętna] – musisz znajdować się przy ciele zmarłego. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Regularne modlitwy w miejscu kultu lub chłodzenie zwłok może przedłużyć okres 3 dni do maksymalnie 7 dni. Aby wykonać Wskrzeszenie, należy użyć 1 Kryształu Magicznego jako katalizatora.  Wezwanie Czcigodnego Przodka – prosisz ducha zmarłej istoty o przybycie. Musisz wywołać ducha poprzez jeden z warunków: znasz jego imię, znajdujesz się blisko miejsca jego śmierci / pochówku, posiadasz przedmiot ważny dla zmarłego. Im więcej z tych warunków spełniasz, tym większa szansa, że Duch przybędzie (jednak decyzja zawsze jest w rękach Mistrza Gry, gdyż nie każdy Duch chce być wezwanym). Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "TKANIE MGIEŁ",
    },
    {
      name: "Antałek",
      description:
        "Pasywna: Na plecach możesz nosić Antałek wypełniony najwybitniejszymi trunkami. Zaczerpnięcie z Antałka jest możliwe nawet, jeśli ręce Mnicha są zajęte. Aktywna: Mnich pije ze swojego Antałka, zapewniając sobie osłonę. Co trzecie użycie tej zdolności w okresie krótszym niż 10 minut wywołuje test na „Mocną Głowę”. Osłona utrzymuje się przez 2 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). Ponowne użycie „Antałka” w tym okresie powoduje zastąpienie starej osłony nową.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Długi zasięg",
      description:
        "Jeśli Mnich używa broni dwuręcznej, jest w stanie zadawać atak celowi w zasięgu 2,5 jednostki tak, jakby ten znajdował się z nim w zwarciu (o ile pomiędzy nimi nie stoi inny cel). Nie może on jednak wykonywać akcji Ataku Okazji przeciwko celom nie będącym w zwarciu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Nie odpływamy!",
      description:
        "Możesz używać Punktów Przygotowania, by móc przerzucać nieudane testy na Koncentrację.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Bycze Życie",
      description: "Zwiększa maksymalną Energię o 1+1/15 STA.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Cios „Gasimy Światło”",
      description:
        "Wzmacniasz siłę kolejnego ciosu swoją masą. Ma on szansę ogłuszyć cel. Wymaga korzystania z kostura, maczugi lub broni drzewcowej.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
      isStarter: "choice",
    },
    {
      name: "Mityczna głowa",
      description:
        "[Brak kosztu PU; Wymagania: STA >= 40] Logiczne ilości trunku nie wpływają już negatywnie na Gorzelnika. Najpotężniejsze trunki natomiast lub absurdalna ilość słabszych, cały czas mogą wpływać na niego niekorzystnie, jednak wyniki rzutów na ich skutek są zmniejszone o 20. Od teraz, co czwarte (nie co trzecie) użycie „Antałka” w okresie 10 minut, powoduje test na „Mocną Głowę”.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Oplucie Gorzałką",
      description:
        "[Wymagania: zdolność „Antałek”] Pijesz część swojego trunku i opluwasz nim obszar. Oblani wrogowie są spowolnieni gorzałką na 2 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Ognisty Oddech",
      description:
        "[Wymagania: zdolność „Antałek”] Wypijasz ognisty trunek, po czym zioniesz płomieniami we wrogów.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Czysty umysł, brak zmartwień",
      description:
        "Jeśli nie posiadasz żadnych Punktów Szaleństwa, zyskujesz 1 dodatkowy Punkt Przeznaczenia, a szansa na sukces wszystkich zdolności i ataków podstawowych wzrasta o 3.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Przeskok",
      description:
        "Akcja „Szarża” pozwala na przeskok za wroga (jeśli zakończona sukcesem, przeskok możliwy nad wrogiem rozmiaru bardzo dużego [3x3] lub mniejszego). Wykonana w taki sposób powoduje spowolnienie celu (1,1).",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Szybki Łyk",
      description:
        "[Wymagania: zdolność „Antałek”] Zaczerpujesz pośpiesznie ze swojego Antałka. Zyskujesz niewielką osłonę do początku twojej kolejnej tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "GORZELNIK",
    },
    {
      name: "Obrót na drugą nóżkę",
      description:
        "Uderza wszystkich pobliskich wrogów pociskami Energii, odsuwa ich od siebie o 1 jednostkę [jeśli rozmiar istot jest duży lub mniejszy]. Ma szansę na ogłuszenie celu.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "GORZELNIK",
    },
    {
      name: "Trzep Przez Łeb!",
      description:
        "[Wymagania: zdolność „Antałek”] Uderzasz wroga swoim antałkiem oraz oblewasz go swoim alkoholem, spowalniając go gorzałką. Obrażenia zwiększają się o +2 za każdy 1 litr alkoholu użytego z antałka w tej walce. [maksymalnie +6].",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "GORZELNIK",
    },
    {
      name: "Równowaga Gorzelnika",
      description:
        "Zwiększa szansę na akcji „Koncentracja” Gorzelnika o 5. Zdanie testu na „Koncentrację” daje Ci osłonę o wartości 1d4+1 do początku twojej następnej tury.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "GORZELNIK",
    },
    {
      name: "Statuetka Czarnego Wołu",
      description:
        "Przywołujesz statuetkę przepełnioną energią Ki. Statuetka zwiększa pancerz sojuszników w zasięgu o 1 i oraz zapewnia +10 do „Wytrzymałości” i „Koncentracji”. Statuetka jest średnia, ma 10 Życia i 3 Pancerza. Można kontrolować jednocześnie maksymalnie jedną statuetkę (dowolnego rodzaju).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "GORZELNIK",
    },
    {
      name: "Niekończący się Antałek",
      description:
        "[Brak kosztu PU; Wymagania: SPT >= 30, zdolność „Antałek”, umiejętność bitewna „Koncentracja (3)”] W antałku Gorzelnika nigdy nie zabraknie dla niego trunku. Działa tylko, gdy pije się bezpośrednio z antałka, nie można przelewać ani magazynować alkoholu poza nim.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "GORZELNIK",
    },
    {
      name: "Styl Pijanego Mistrza",
      description:
        "Gorzelnik zyskuje Ochronę (5). Utrudnia sukces reakcji wobec ataków Gorzelnika o 10.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "GORZELNIK",
    },
    {
      name: "Lotnik na podwójnym gazie",
      description:
        "[Brak kosztu PU; Wymagania: STA >= 40, zdolność „Antałek”, umiejętność bitewna „Wytrzymałość (2)”] Jeśli Mnich w ciągu ostatniej minuty był objęty osłoną wywołaną przez zdolności z księgi Gorzelnika, obrażenia od upadku zmniejszone są o połowę.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "GORZELNIK",
    },
    {
      name: "Dar Byka",
      description:
        "Na początku walki pozwala zwiększyć maksymalną wartość Życia wybranego sojusznika o 1+1/10 STA Gorzelnika. Nie można użyć na sobie. Działa do końca walki. Kiedy cel „Daru Byka” zostaje zaatakowany, a Mnich znajduje się na polu przyległym do atakującego, może wyprowadzić w niego darmowy atak podstawowy [niemożliwy do zablokowania czy zniweczenia reakcją]. Efekt może aktywować się maksymalnie raz na turę. Zdolności obszarowe nie aktywują tego efektu.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "GORZELNIK",
    },
    {
      name: "Uzdrawiający Eliksir",
      description:
        "[Wymagania: zdolność „Antałek”] Użycie „Antałka” przywraca dodatkowo Mnichowi 1d4 punktów Życia. Dodatkowo zwiększa ono szansę na sukces kolejnego akcji ofensywnej Mnicha o 10 [bonus ten nie kumuluje się].",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "GORZELNIK",
    },
    {
      name: "Napojenie",
      description:
        "[Wymagania: zdolność „Antałek”] Unieruchamiasz przeciwnika i wlewasz w niego alkohol ze swojego antałka. Wybrany wróg musi wykonać test na „Mocną Głowę”. Kolejne użycia na tym samym celu powodują test na „Mocną Głowę” trudnejszy do zdania o 5, ale nie kumulują efektów – natomiast wyrzucenie efektu gorszego dla celu nadpisuje obecny. Jeśli wynik jest korzystniejszy dla celu, nic się nie dzieje. Cel musi być w stanie spożywać napoje, być istotą organiczną, oraz rozmiaru dużego lub mniejszego. Wróg zostaje spowolniony gorzałką.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "GORZELNIK",
    },
  ],
  Druid: [
    {
      name: "Księżycowy Ogień",
      description:
        "Promień Energii, który zadaje obrażenia przeciwnikom natury. Promień porusza się od góry, nie od rzucającego, a pochodzi z nieboskłonu, przez co utrudnione jest używanie zdolności w zamkniętych przestrzeniach – szansa na sukces zmniejszona o 10, a obrażenia o 1. Jeśli „Księżycowy Ogień” używany jest natomiast w nocy pod otwartym niebem, obrażenia rosną o 1, a szansa na sukces o 10. Typ; pocisk",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "RÓWNOWAGA",
    },
    {
      name: "Słoneczny Blask",
      description:
        "Promień słonecznej mocy, która zadaje obrażenia i zmniejsza szansę na sukces akcji reakcji celu o 10 do początku twojej następnej tury. Promień porusza się od góry, nie od rzucającego, a pochodzi z nieboskłonu, przez co utrudnione jest używanie zdolności w zamkniętych przestrzeniach – szansa na sukces zmniejszona o 10, a obrażenia o 1. Jeśli „Słoneczny Blask” używany jest natomiast w dzień pod otwartym niebem, obrażenia rosną o 1, a szansa na sukces o 10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "RÓWNOWAGA",
    },
    {
      name: "Równowaga to życie",
      description:
        "Przepełnia Cię harmonia płynąca ze świata. Zwiększa szansę na sukces akcji „Koncentracja” o 10.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "RÓWNOWAGA",
    },
    {
      name: "Perfekcjonizm",
      description:
        "Moc magii natury może być wykorzystywana również, do wyostrzenia zmysłów i wzmocnienia dokładności Druida. Możesz używać akcji „Skupienie”, by zwiększyć szansę na sukces kolejnej umiejętności podstawowej.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "RÓWNOWAGA",
    },
    {
      name: "Gwiezdne Wpływy",
      description:
        "Doskonała kontrola nad prawami natury pozwala Druidowi na przelanie w używaną magię więcej mocy. Zwiększasz zasięg twojej następnej zdolności o 5 jednostek, oraz szansę na jej sukces o 10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "RÓWNOWAGA",
    },
    {
      name: "Filar słoneczny",
      description:
        "Słońce spogląda na wybrany obszar, powodując u wszystkich na nich obecnych wrogów Wyciszenie. Sojusznicy przebywający na obszarze czują natomiast pobudzające działanie światła. Odzyskują 1d4 brakujących punktów życia, a szansa na sukces ich kolejnej akcji jest zwiększona o 5.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "RÓWNOWAGA",
    },
    {
      name: "Gniew",
      description:
        "Pocisk, który zadaje obrażenia celowi i daje najbliższemu sojusznikowi [w zasięgu do 3 j.] osłonę o wartości otrzymanych przez wroga obrażeń [przed redukcją przez pancerz]. Utrzymuje się ona przez 2 tury (licząc od kolejnej tury osłoniętego, do końca ostatniej tury). Cel, który posiada osłonę otrzymaną w wyniku sukcesu „Gniewu”, nie może być objęty kolejną osłoną.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "RÓWNOWAGA",
    },
    {
      name: "Równowaga świata",
      description:
        "Druid pojmuje doskonale, że ciała niebieskie dopełniają swoje funkcje i są od siebie nierozerwalne. Księżycowy ogień sprawia, że twój kolejny Słoneczny Blask wywrze swój efekt na dodatkową turę. Słoneczny Blask sprawia, że twój kolejny Księżycowy Ogień zignoruje 2 punkty Pancerza swojego celu.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "RÓWNOWAGA",
    },
    {
      name: "Spadające Gwiazdy",
      description:
        "Nad wskazanym obszarem pojawiają się kule srebrzystej, połyskującej energii, które spadają na znajdujących się na nim wrogów Druida. Efekt wystąpi powtórnie na początku kolejnej tury Druida.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "RÓWNOWAGA",
    },
    {
      name: "Furia Nocy",
      description:
        "Z Księżyca spada filar płomieni. Tworzy na 5 tur strefę tajemnych wyładowań. Wszyscy, którzy rozpoczynają na niej turę, otrzymują 1d6+1/20 INT [Magia Tajemna] obrażeń (prawdziwych) i zostają spowolnieni. Można użyć jedynie po zachodzie Słońca. Można używać w zamkniętych pomieszczeniach.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "RÓWNOWAGA",
    },
    {
      name: "Znak Księżyca",
      description:
        "Na początku walki wybierasz cel (nie siebie). Do końca walki zmniejsza koszt wszystkich jego zdolności o 1 (nie może zredukować poniżej 1 punktu).",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "RÓWNOWAGA",
    },
    {
      name: "Niebieski Gniew",
      description:
        "Księżycowy Ogień i Spadające Gwiazdy zadają dodatkowo 1d6 obrażeń. Słoneczny blask zadaje obrażenia zwiększone o 1d4. Od teraz możesz użyć „Księżycowego Ognia” i „Słonecznego Blasku” w ciągu jednej tury.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "RÓWNOWAGA",
    },
    {
      name: "Przejście Fazowe",
      description:
        "Częściowo przechodzisz na turę do Szmaragdowego Snu. Możesz się tu przemieszczać, lecz nie możesz ingerować w zwykły świat. Widzisz rozmyte obrazy pochodzące z rzeczywistości, lecz ty pozostajesz niewidzialny i niemożliwy do wykrycia za pomocą „Wyczucia Aury”. Z przejścia fazowego wychodzisz na początku swojej kolejnej tury. Możesz wykonać jako akcji reakcji, by uniknąć zadania Ci obrażeń. Można wykonać będąc Powalonym.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "RÓWNOWAGA",
    },
    {
      name: "Tajemna Szczelina",
      description:
        "Wzywasz mistyczne moce, by otworzyły przed tobą wszystkie drogi. Kiedy zdolność użyta zostaje na ścianie, przestrzeń zakrzywia się, łącząc punkt wyjściowy z najbliższą wolną przestrzenią po drugiej stronie tej ściany [maksymalnie około 100+SPT metrów]. Szczelina pozostaje otwarta na okres 30 sekund [5 tur], a Druid nie może jej zamknąć przed czasem. Na raz może być otwarta maksymalnie 1 Szczelina.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "RÓWNOWAGA",
    },
    {
      name: "Zaćmienie",
      description:
        "Powodujesz chwilowe zaćmienie księżyca lub słońca, w zależności od pory dnia, wzmacniając siłę twoich zaklęć. Można użyć raz na 5 tur. Gdy na niebie widnieje słońce, twoje zdolności zadające obrażenia od Światła i Natury zadają ich o 1d4 więcej. Rzut na sukces tych zdolności w zakresie trafienia krytycznego powoduje przedłużenie efektu o 1 turę (bez kosztu Energii). Gdy na niebie widnieje księżyc, twoje zdolności zadające obrażenia od Magii Tajemnej zadają ich o 1d4 więcej. Rzut na sukces tych zdolności w zakresie trafienia krytycznego powoduje przedłużenie efektu o 1 turę (bez kosztu Energii).",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "RÓWNOWAGA",
    },
    {
      name: "Forma Kota",
      description:
        "Przemienia Druida w postać drapieżnego Kota, który jest niezwykle niebezpieczny. Powrót do postaci bazowej zabiera 0,5 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DZIKOŚĆ",
    },
    {
      name: "Forma Niedźwiedzia",
      description:
        "Przemienia Druida w postać potężnego Niedźwiedzia, który jest niezwykle wytrzymały. Powrót do postaci bazowej zabiera 0,5 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DZIKOŚĆ",
    },
    {
      name: "Forma Wrony",
      description:
        "Przemienia Druida w postać skrzydlatej wrony, który jest w stanie latać. Zasięg lotu na turę jest równy zasięgowi Biegu+1. Za każdą turę zakończoną w locie Druid zużywa 1 punkt Kondycji. Powrót do postaci bazowej zabiera 0,5 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DZIKOŚĆ",
    },
    {
      name: "Wejście w cienie",
      description:
        "Będąc w formie Kota zwiększa szansę na sukces akcji „Ukrycie” o 10. Pierwszy atak podstawowy po wyjściu z ukrycia zadaje dodatkowo 2 obrażenia. Mówca zwierząt (aktywna) [!nie można wykupić, jeśli wykupiono „Astrologia” i „Zielone usta”!] [Brak kosztu PU; Wymagania: wykupione przynajmniej 2 różne zwierzęce formy] Bliskie obcowanie ze zwierzętami pozwala Ci nie tylko przybrać ich formę, ale też zrozumieć ich języki. Możesz użyć na sobie mocy natury, by przez wybrany przez Ciebie okres czasu rozumieć mowę napotkanych zwierząt kręgowych. W tym okresie nie posiadasz jednak bazowej regeneracji Energii. Zwierzęta będą udzielać Ci informacji według swojej własnej inteligencji, wiedzy, jak również okoliczności, lecz ich wstępne nastawienie będzie w większości przypadków pozytywne.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "DZIKOŚĆ",
    },
    {
      name: "Forma Jelenia",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność podstawowa „Jeździectwo (1)”, STA >= 30] Przemieniasz się w szybkiego Jelenia, który sprawnie przemieszcza się po polu walki, a jeszcze skuteczniej w czasie długich podróży. Powrót do postaci bazowej zabiera 0,5 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DZIKOŚĆ",
    },
    {
      name: "Dzikość",
      description:
        "Zadaje obrażenia magiczne równe atakowi podstawowemu w obecnej formie. Użycie wymaga przebywania w Formie Kota lub Formie Niedźwiedzia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DZIKOŚĆ",
    },
    {
      name: "Pazur",
      description:
        "Zwiększasz wartość Pancerza oraz wzmacniasz kolejny atak podstawowy do końca swojej kolejnej tury. Zdolności można użyć tylko podczas przebywania w jednej ze Zwierzęcych Form.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DZIKOŚĆ",
    },
    {
      name: "Forma Morsa",
      description:
        "Przemienia Druida w postać grubego morsa, który jest w stanie zwinnie poruszać się pod wodą, jak również wstrzymać oddech na godzinę. Powrót do postaci bazowej zabiera 1 turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DZIKOŚĆ",
    },
    {
      name: "Dziki ryk",
      description:
        "Zwiększasz obrażenia zadawane przez kolejny atak podstawowy swój oraz twoich sojuszników w zasięgu. Użycie wymaga przebywania w jednej ze Zwierzęcych Form. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DZIKOŚĆ",
    },
    {
      name: "Żelaznokora skóra",
      description:
        "Otrzymanie obrażeń (w formie Kota lub Niedźwiedzia) zwiększa wartość pancerza do początku kolejnej tury Druida o 1 [kumuluje się maksymalnie do 2].",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "DZIKOŚĆ",
    },
    {
      name: "Tarcza Żywej Kory",
      description:
        "Otaczasz się osłoną z żywej kory. Otrzymujesz osłonę utrzymującą się przez maksymalnie 2 kolejne tury. Zdolności tej można użyć w turze obok innej zdolności. Można użyć tylko w zwierzęcej formie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DZIKOŚĆ",
    },
    {
      name: "Zamaszysty cios",
      description:
        "Twój kolejny atak podstawowy zada obrażenia dodatkowym celom będącym w zwarciu (jednemu za każde dwa stopnie sukcesu). Użycie wymaga przebywania w Formie Kota lub Formie Niedźwiedzia.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DZIKOŚĆ",
    },
    {
      name: "Prowokujący Ryk",
      description:
        "Wydajesz z siebie okrzyk, który prowokuje wrogów wokół Ciebie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DZIKOŚĆ",
    },
    {
      name: "Jedność z naturą",
      description:
        "Zapewnia 1 punkt Odporności na Magię. Ataki podstawowe pod postacią Kota zadają teraz: obrażenia broni [bazowe] +1d4+1/10 AGY. Zwiększa bonus za pancerz z postaci Niedźwiedzia z 2 do 3, oraz bonus Życia do +5, a także obrażenia od ataku podstawowego do 1d10+1/10 STR. Awanse (3): postać może użyć zdolności „Zamaszysty Cios” jako akcji darmowej, jednak z kosztem zwiększonym do 2 punktów Energii i 1 punktu Kondycji.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "DZIKOŚĆ",
    },
    {
      name: "Mocarne Uderzenie",
      description:
        "Doskakujesz do wroga i wyprowadzasz w niego silne uderzenie, które zadaje mu dotkliwe obrażenia. Zdolność ta może zadawać obrażenia krytyczne, a szansa na nie jest zwiększona o +10%. W przypadku trafienia cel musi wykonać test na Ogłuszenie (10) – w przypadku porażki na zdanie tego testu [o ile jest duży lub mniejszy], zostaje on odrzucony o 1 j. do tyłu (+1 j. za każde 2 stopnie porażki na teście). Można użyć raz na 4 tury. Wymaga przebywania w formie Kota lub Niedźwiedzia.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "DZIKOŚĆ",
    },
    {
      name: "Znak Kłów i Pazurów",
      description:
        "Na początku walki wybierasz cel (nie siebie). Jego obrażenia od ataku podstawowego rosną o 1/20 AGY druida.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "DZIKOŚĆ",
    },
    {
      name: "Dzika Furia",
      description:
        "Skaczesz pomiędzy celami będącymi w zasięgu, zadając każdemu z nich ataki podstawowe. Można zaatakować w ten sposób maksymalnie 3+1/10 AGY celów. Wymaga przebywania w formie Kota lub Niedźwiedzia. Skoki nie generują ataków okazji. Zasięg skoku liczy się do celu najbliższego ataku (pierwszy atak od siebie, kolejne od poprzedniego celu). Można doskakiwać do celów obok których nie ma wolnego pola, o ile pozostaje nad nim przestrzeń, zdolna pomieścić użytkownika. Ostatni cel zdolności musi mieć obok siebie wolne pole.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "DZIKOŚĆ",
    },
    {
      name: "Dzika Regeneracja",
      description:
        "Regenerujesz 10% swojego maksymalnego Życia [zaokrąglane do góry] na początku 3 kolejnych tur. Nie kumuluje się.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "DZIKOŚĆ",
    },
    {
      name: "Gwałtowny wzrost",
      description:
        "Pobudzasz tkanki celu do szybszej regeneracji. Przywracasz sojusznikowi punkty Życia. Użyte na roślinach powoduje jej szybsze dojrzewanie. Im większa roślina, tym więcej użyć potrzeba do osiągnięcia widocznych efektów. Użyte na starszych roślinach przywraca im część sił witalnych.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ODNOWIENIE",
    },
    {
      name: "Orzeźwienie",
      description:
        "Czerpiesz z zasobów magii otaczającego świata. Przywracasz wybranemu sojusznikowi Energię. Nie można użyć na sobie. Można użyć w jednej turze obok innej zdolności. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ODNOWIENIE",
      isStarter: true,
    },
    {
      name: "Dar Natury",
      description:
        "Natura udziela celowi swoją oczyszczającą moc. Zdejmujesz z celu jeden (wybrany) negatywny efekt magiczny, klątwę, obrażenia w czasie lub chorobę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ODNOWIENIE",
    },
    {
      name: "Uzdrawiający Dotyk",
      description:
        "Używasz mocy życia, by przywrócić sojusznikowi punkty Życia przy kontakcie. Użyte na Nieumarłym, zamiast tego zada obrażenia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ODNOWIENIE",
    },
    {
      name: "Sadzonki",
      description:
        "Przywołujesz 3 Sadzonki na wybranych polach w zasięgu. Rozpoczynają one jako nieaktywne i na początku każdej tury Druida mają szansę obudzić się. Kiedy Sadzonki obudzą się na początku tury Druida, mogą wykonywać swoje akcje od razu po tym, jak Druid wykona swoje. [Po użyciu tej zdolności, możesz za kolejne 0,5 tury ponowić rzucanie „Sadzonek” mimo, że są to akcje tego samego typu.]",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ODNOWIENIE",
    },
    {
      name: "Żywe korzenie",
      description:
        "Przywołujesz korzenie, które zadają obrażenia prawdziwe i spowalniają wroga.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ODNOWIENIE",
    },
    {
      name: "Oplątujące korzenie",
      description: "Z ziemi powstają korzenie, które chwytają cel.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ODNOWIENIE",
    },
    {
      name: "Strefa Korzeni",
      description:
        "[Wymagania: zdolność „Oplątujące korzenie”] Wszystkie cele na obszarze zostają spętane przez korzenie.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ODNOWIENIE",
    },
    {
      name: "Dar Dzikich Ostępów",
      description:
        "Wzmacniasz wybranego sojusznika, zapewniając mu osłonę oraz zwiększając zadawane przez niego obrażenia od ataków podstawowych na okres 2 tur.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ODNOWIENIE",
    },
    {
      name: "Nasycenie",
      description:
        "Na koniec tury odzyskujesz 1 punkt Energii za każde 4 punkty Energii zużyte w tej turze.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ODNOWIENIE",
    },
    {
      name: "Opieka Lasu",
      description:
        "Akcja reakcji przeciwko potężnym zaklęciom wroga. Daje wszystkim sprzymierzeńcom w zasięgu dodatkowe punkty pancerza, które zredukują obrażenia od zaklęcia, przeciwko któremu użyta jest ta reakcja.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ODNOWIENIE",
    },
    {
      name: "Omen Przejrzystości",
      description:
        "Zdejmujesz z wszystkich sojuszników wokół ciebie w zasięgu 3j. jeden (wybrany) negatywny efekt magiczny, klątwę, obrażenia w czasie lub chorobę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ODNOWIENIE",
    },
    {
      name: "Strefa Orzeźwienia",
      description:
        "Orzeźwienie działa na wszystkich sprzymierzeńców sąsiadujących z wybranym celem.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ODNOWIENIE",
    },
    {
      name: "Cierniste Pociski",
      description:
        "[Wymagania: zdolność „Nasionka”] Wypuszczasz we wroga pociski stworzone z żywych roślin. Pozostawia na wrogu 2 „Nasionka”.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "ODNOWIENIE",
    },
    {
      name: "Znak natury",
      description:
        "Na początku walki wybierasz cel (nie siebie). Na koniec swojej tury, regeneruje on 1/20 SPT Życia.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "ODNOWIENIE",
    },
    {
      name: "Ukojenie",
      description: "Wszyscy sojusznicy wokół Druida zostają uzdrowieni.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ODNOWIENIE",
    },
    {
      name: "Nasionka",
      description:
        "Druid rozkłada ręce i wypuszcza dookoła nasiona przepełnione mocą natury. Może rozdzielić je na cele w zasięgu – zarówno sojuszników, jak i wrogów [można użyć na sobie]. Na raz, nie możesz nałożyć na 1 cel więcej niż 5 Nasionek. Nasionka mogą zostać „oczyszczone” ze swojego celu. Jeśli na 1 celu znajdują się przynajmniej 3 Nasionka, 3 Nasionka zostają automatycznie zużyte, by wywołać 1 z poniższych efektów [wybiera Druid]:  Zrośnięcie Ran – przywraca istocie 1d4+1 Życia.  Wrośnięcie w Ciało – zadaje istocie 1d4+1 obrażeń prawdziwych.  Lotki – zwiększa zasięg ruchów celu do końca jej najbliższej tury o +1/+1/+2.  Zakorzenianie – wywołuje „Spętanie” celu na okres 1 tury.  Wyssanie Zła – wywołuje Oczyszczenie istoty z negatywnych efektów.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "ODNOWIENIE",
    },
    {
      name: "Krąg Życia",
      description:
        "Tworzysz krąg z połyskującej, życiodajnej energii, uzdrawiając zarówno sojuszników jak i wrogów, o ile są istotami żywymi. Pierścień pozostaje w miejscu na kolejnej dwie tury Druida. Jeśli jednostka objęta jest zdolnością w momencie rzucania lub po przekroczeniu pola pierścienia w późniejszych turach, dane pole znika, przywracając punkty życia istocie (nie Nieumarły, nie Konstrukt). Dana jednostka może zniszczyć wiele pól w jednej turze, jednak odzyskanie życia może wystąpić maksymalnie (1+1/10 Poziomu celu) razy na turę. Nieumarli nie odzyskują życia, lecz zużywają pole. Konstrukty nie oddziałują z Kręgiem Życia.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ODNOWIENIE",
    },
    {
      name: "Orzeźwiająca Moc Natury",
      description:
        "Wzmacnia kolejną użytą zdolność „Orzeźwienie”. Obejmie ona swój cel jednym z poniższych efektów (w przypadku objęcia zdolnością więcej niż jednej postaci, dla wszystkich wybierany jest ten sam efekt). Efekty utrzymują się na celu do 2 tur.  Życiodajne Orzeźwienie – następna zdolność lecząca (rzucona przez Druida) przywróci celowi 150% punktów Życia.  Chłonięcie Orzeźwienia – pierwsza zdolność lecząca, jaką Druid będzie chciał wyprowadzić w cel, będzie miała czas rzucania skrócony o 0,5 tury (jeśli zdolność ma uzdrowić więcej niż jeden cel, ten efekt na nią nie wpłynie).  Orzeźwiający Pęd – cel będzie mógł wykonać w swojej najbliższej turze 1 darmową akcję „Ruch”.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ODNOWIENIE",
    },
  ],
  Szaman: [
    {
      name: "Moc Duchów",
      description:
        "Szaman zyskuje o 1 mniej PU przy awansie na kolejne poziomy. W zamian, zyskuje pulę Punktów Umiejętności [3+poziom] do wykorzystania na zdolności aktywne z dostępnych dla siebie Ksiąg. Zdolności poznane w ten sposób reprezentują moc wspierających Szamana Duchów, a nie jego własną siłę. Szaman może, podczas rytualnej modlitwy [zajmującej co najmniej 1 godzinę w całkowitym skupieniu], wymieniać dowolnie te zdolności aktywne.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "HARMONIA ŻYWIOŁÓW",
      isStarter: true,
    },
    {
      name: "Rytuał Komunikacji",
      description:
        "[Brak kosztu PU, Wymagania: SPT >= 25] Szaman ma możliwość komunikowania się z duchami pobliskich żywiołów. Wypełniając 30-minutowy Rytuał, może poprosić o przybycie pobliskiego ducha danego Żywiołu. Duch nie musi stawić się na wezwanie.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Błaganie do Żywiołów",
      description:
        "[Brak kosztu PU, Wymagania: poziom 5, SPT >=40] Zbliżasz się coraz bardziej do Duchów Żywiołów. Zyskujesz możliwość wezwania ich na pomoc z konkretną prośbą. Zyskujesz możliwość zamiany zdolności z puli zapewnianej przez „Moc Duchów” o łącznej wartości do 3 PU. Po użyciu, nie można użyć ponownie tej zdolności do kolejnego wschodu Słońca.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Pieśń Żywiołów",
      description:
        "Zwiększa szansę na trafienie krytyczne twojego kolejnego ataku podstawowego o 25.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Zasoby Rytualne",
      description:
        "Masz możliwość przesunięcia jednego ze swoich Punktów Przygotowania do Puli Rytualnej. Można użyć raz na dzień. Wymaga to skupienia się i poświęcenia na tą czynność 30 minut [spędzonych na medytacji]. Po osiągnięciu poziomu 20, zyskujesz możliwość używania tej zdolności maksymalnie 2 razy na dzień. Pula Rytualna: specjalne Punkty Przygotowania, które nie resetują się na początku każdego dnia. Można posiadać maksymalnie 15 Punktów Przygotowania w tej Puli. Punkty z tej puli nie mogą być używane do zasilenia zdolności o czasie rzucania krótszym niż 30 minut.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Moc i Siła",
      description:
        "Użycie zdolności zwiększa obrażenia od twojego następnego ataku podstawowego o 1+1/20 SPT. Może się kumulować maksymalnie 4 razy. Porażka na trafienie nie zużywa ładunków, ale udana reakcja celu tak.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Znak Żywiołów",
      description:
        "Co czwarta (4) użyta zdolność sprawia, że twój kolejny atak podstawowy (jeśli trafi) przywróci Ci 1d4 Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Zły urok",
      description:
        "Zamienia cel w żabę o rozmiarze odpowiadającym przemienionej istocie. Przemieniony cel może się jedynie przemieszczać z prędkością [2/-/5]. Może używać reakcji, jednak ma szansę na ich sukces zmniejszoną o 20. Nie może wykonywać akcji ofensywnych, używać zdolności czy mówić. Może wykonywać interakcje z przedmiotami, o ile nie wymagają one chwytnych dłoni. Otrzymanie obrażeń przez cel zniesie efekt przemiany. W momencie rzucenia zdolności i na koniec każdej swojej tury, cel wykonuje rzut na „Koncentrację”. Jeśli powiedzie, efekty zaklęcia zostają zniesione. Zaklęcie to działa dużo skutecznej na prostaczków (brana jest pod uwagę różnica INT rzucającego i celu, jak również poziom celu). Poniższa tabelka przedstawia zmienne i ich wpływ: INT (celu) INT(rzucającego) Efekt Maksymalne Życie (celu) poziom (rzucającego) Efekt ≥2 Brak modyfikatorów do rzutu na „Koncentrację” ≥ 15 Cel rzuca na „Koncentrację” 2 razy i wybiera lepszy wynik > 0,5 i < 2 Cel zyskuje karę do rzutu na „Koncentrację” o wartości -10 > 3 i < 15 Cel wykonuje pojedynczy rzut na „Koncentrację” ≤ 0,5 Cel zyskuje karę do rzutu na „Koncentrację” o wartości -20 ≤3 Cel rzuca na „Koncentrację” 2 razy i wybiera gorszy wynik Jeśli zdolność użyta została poza walką na celu niespodziewającym się tego, cel wykonuje jedynie rzut wstępny na „Koncentrację”, a następnie powtarza rzut jedynie co minutę (zamiast co turę). Przez cel niespodziewający się rozumiemy taki, który nie ma obecnie powodów do niepokoju o swój dobrostan –przykładowo będzie to strażnik stojący spokojnie na nocnej warcie, ale nie gwardzista wyczekujący intruzów w czasie oblężenia.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Duch Wilka",
      description:
        "Szaman przemienia się w Ducha Wilka. W tej formie nie może rozmawiać, ani używać zdolności. Obrażenia ataków podstawowych w tej formie to 1d8 + 1/20 INT + 1/20 SPT, a zasięg ruchów to 5/7/12. W turze wejścia w tą formę, postać może wykonać pojedynczą akcję „Ruch” jako akcję darmową, która nie generuje ataków okazji. W tej formie możesz wykonywać akcję typu atak wielokrotnie w trakcie tury. Wyjście z formy Ducha Wilka zajmuje 0,5 tury [akcja „Inne”]. Będąc w formie Ducha Wilka, możesz przedłużyć jej czas działania bez wychodzenia z niej, dopłacając jedynie koszt Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Przywołanie Żywiołaka",
      description:
        "Prosisz Duchy Żywiołów o przybycie. Wybierasz, którego z nich chcesz wezwać. Utrzymuje się przez 10 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury). Żywiołak będzie silniejszy, jeśli poznasz tajniki 3 Kręgu z danej księgi. Żywiołak wspiera Cię według twoich poleceń. Można kontrolować jednego z Żywiołaków tej zdolności na raz. Możesz odwołać przywołanego Żywiołaka [0,5 tury]. Dostępne Duchy Żywiołów to: 1. Żywiołak Powietrza 2. Żywiołak Wody 3. Żywiołak Ognia 4. Żywiołak Ziemi",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Pierwotne wyładowanie",
      description:
        "Wystrzeliwujesz moc samej esencji żywiołów w wybranego wroga. Zdolność ta liczy się jako zdolność każdej księgi Żywiołu. Otrzymuje również dodatkowe efekty, w zależności od twojej bliskości z danym żywiołem [posiadasz odpowiedni talent poziomu 10-tego]:  Mistrzostwo Żywiołów: Ogień – zwiększa kostkę obrażeń do 1d12.  Mistrzostwo Żywiołów: Powietrze – zwiększa zasięg zdolności o 5 j.  Mistrzostwo Żywiołów: Ziemia – zdolność obejmuje teraz obszar 2x2 [obszarowe (2)]  Mistrzostwo Żywiołów: Woda – zdolność nakłada Spowolnienie [1,1] oraz leczy za 1d4+1 sojuszników w odległości 3 j. od celu/obszaru",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Totemiczna Synergia",
      description:
        "Możesz wykonać akcję typu Zdolność 2 razy na turę w przypadku, gdy obie zdolności mają przywołać Totem.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Oręż Żywiołów",
      description:
        "Podwaja czas działania „Kruszyskalnego Oręża”, „Oręża Ognistego Języka” i „Oręż Fal Oceanów”.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Prowokująca Osłona",
      description:
        "Kiedy rzucasz na siebie „Tarczę Błyskawic”, „Tarczę Orzeźwiających Wód” lub „Tarczę Ziemi”, wszyscy wrogowie na obszarze rozbłysku wokół Ciebie zostają sprowokowani (2).",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Pocisk Żywiołów",
      description:
        "Wystrzeliwujesz pocisk z Żywiołu, z którym jesteś najbardziej związany [posiadasz odpowiedni talent poziomu 10-tego]. Jeśli jesteś związany z więcej niż 1 Żywiołem, możesz wybrać, jaki efekt wybierasz, lub wybrać efekt łączony. Zdolności liczą się jako pochodzące z księgi żywiołu zawartego w opisie. Można użyć raz na 10 tur. Każdy wybrany talent „Mistrzostwa Żywiołów” skraca czas odnowienia o 1 turę.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "HARMONIA ŻYWIOŁÓW",
    },
    {
      name: "Kontrola Wiatru",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność zaawansowana Sztuka Magiczna (2)] Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczające Cię powietrze. Możesz używać tej zdolności na poniższe sposoby:  Możesz stworzyć podmuch wiatru zdolny do poniesienia ze sobą obiektu o masie do 1 kilograma, lub przewrócenia obiektu o masie o 10 kilogramów. Podmuch może zatrzasnąć lub otworzyć drzwi, zgasić pochodnie lub zerwać część liści z drzewa.  Możesz wywołać wicher, który odepchnie wybraną przez Ciebie istotę o 1 jednostkę [metr]. Jest to efekt typu pocisk, a więc można go unikać.  Możesz osłabiać istniejący wiatr niemagiczny lub zmienić delikatnie jego trasę. Czas rzucania: 1 tura",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POWIETRZE",
    },
    {
      name: "Pocisk Błyskawic",
      description:
        "Wytwarzasz z otaczającego Cię powietrza pocisk wysokiego napięcia, który zadaje obrażenia pojedynczemu celowi. Nie można użyć pod wodą. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POWIETRZE",
      isStarter: true,
    },
    {
      name: "Rozwidlona Błyskawica",
      description:
        "[Wymagania: „Pocisk Błyskawic”] Z dłoni Szamana uwalnia się oszczep błyskawic, który rozwidla się i uderza 2 różne cele w zasięgu. Cele nie może dzielić odległość większa niż zasięg zdolności. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POWIETRZE",
    },
    {
      name: "Pomniejszy Duch Powietrza",
      description:
        "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Powietrza. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie [zajmuje to 0,5 tury i jest akcją pewną [„inne”]. Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Krainy Ognia, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Ragnarosa. Duszek może:  Komunikować się z Tobą werbalnie i telepatycznie [i wzajemnie], o ile znajdujecie się od siebie w zasięgu do 20 jednostek [metrów].  Podpalać! Może nie z zawrotną prędkością, ale może zająć coś ogniem.  Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia. Czas rzucania: 10 minut",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POWIETRZE",
    },
    {
      name: "Tarcza Wichrów",
      description:
        "Stawiasz barierę, która zmniejsza szansę na trafienie wszystkich strzałów i pocisków, na których trajektorii się znajduje o 20+1/10 SPT. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii. Nie można użyć pod wodą. Na raz można mieć aktywną tylko 1 Tarczę Wichrów.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POWIETRZE",
    },
    {
      name: "Pęd Wiatru",
      description:
        "Ciebie lub jeden inny cel w zasięgu otaczają pomyślnie wiatry, nadając mu prędkości. Zwiększa zasięgi ruchów istoty o +1/+1/+2 na 3 jej najbliższe tury (jeśli rzucane na Szamana, tura rzucenia liczy się już jako jedna z tur czasu działania.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "POWIETRZE",
    },
    {
      name: "Tarcza Błyskawic",
      description:
        "Otacza sojusznika tarczą błyskawic. Zadaje ona na początku kolejnej tury Szamana 1d6+1/10 INT obrażeń wszystkim wrogom wokół celu tarczy [rozbłysk], po czym zniknie. Jeśli zada obrażenia co najmniej 3 wrogom, regeneruje rzucającemu 1d4 punktów Energii. Można użyć na sobie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "POWIETRZE",
    },
    {
      name: "Błyskawica",
      description:
        "Potężny pocisk, który stanowi Gniew samej natury. Z Nieba spada potężna błyskawica. Pocisk leci od nieboskłonu, więc użycie go w zadaszonym miejscu spowoduje uderzenie w przeszkody znajdujące się między Szamanem a chmurami. Trafiony cel wykonuje test na Koncentrację. Jeśli nie zda, szansa na sukces jego kolejnej akcji spada o 25. Jeżeli panuje obecnie naturalna Burza, koszt Energii zdolności zmniejszony jest o 2, a zdolność zadaje zawsze 150% obrażeń.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "POWIETRZE",
    },
    {
      name: "Burza z piorunami",
      description:
        "Przywołujesz nad obszarem ciemne chmury burzowe. Na koniec tury rzucania zadajesz do 4+1/15 SPT dowolnym wrogom obrażenia w formie pocisku błyskawic kierującego się od strony chmur na obszarze. Na koniec kolejnych tur podtrzymywania, znowu możesz uderzyć w nowo wybrane cele pociskami błyskawic. Jeśli panuje naturalna Burza lub ulewa, koszt rzucania jest zmniejszony o 3, a koszt podtrzymania o 2 Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "POWIETRZE",
    },
    {
      name: "Furia Wichru",
      description:
        "Zdolność, która sprawia, że do końca tury, możesz użyć dwóch darmowych ataków podstawowych. Dodatkowe ataki nie mogą zadawać obrażeń krytycznych, a ich szansa jest mniejsza o -10. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "POWIETRZE",
    },
    {
      name: "Rytuał Znalezienia Wiatrem",
      description:
        "Wzywasz Duchy 4 Wiatrów, by wyruszyły w poszukiwania wskazanej przez Ciebie istoty. Musisz podać imię poszukiwanej istoty lub określoną charakterystyczną dla niej nazwę [taką jak przydomek]. Przez cały czas rzucania, Szaman musi skupiać się na zaklęciu – może jedynie porozumiewać się ustnie prostymi zwrotami, nie może wykonywać innych ruchów, niż te wymagane do wykonania z sukcesem rytuału. Po zakończeniu rytuału, Szaman otrzymuje informacje zwrotną o znalezieniu istoty za okres czasu równy 5 minut x 1 km dzielący od istoty, jeśli istota znajduje się w promieniu do 10 km. Jeśli cel przemieszcza się, Szaman otrzymuje również informacje o sposobie przemieszczania się [konno, pieszo] i kierunku ruchu w danym momencie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "POWIETRZE",
    },
    {
      name: "Chodzenie po wietrze",
      description:
        "Zyskujesz możliwość chodzenia w powietrzu, tak jakby było ono twardą powierzchnią. Prędkość ruchu pozostaje niezmieniona. Akt wystartowania do góry zajmuje 0,5 tury i normalnie generuje ataki okazji. Unosisz się wtedy na wysokość o maksymalnej wartości długości ruchu. Będąc w powietrzu nie możesz rzucać innych zdolności, wykonywać ataków czy strzałów. Awanse (3): Jeśli przemieszczasz się na Wierzchowcu, możesz sprawić, by był objęty efektem zdolności [działa tylko, jeśli postać wykupiła zdolność za stałe PU]",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "POWIETRZE",
    },
    {
      name: "Furia Burzy",
      description:
        "Wstrzymujesz bazową regenerację Energii na 3 kolejne tury. W ich czasie „Pocisk Błyskawic”, „Rozwidlona Błyskawica”, „Łańcuch Błyskawic”, „Błyskawica” i „Burza z piorunami” zadają 150% obrażeń. Można użyć raz na godzinę. Koszt Energii tej zdolności obniżony jest do 0 Energii, jeśli panuje naturalna Burza.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "POWIETRZE",
    },
    {
      name: "Gniew Czterech Wiatrów",
      description:
        "Przyzywasz wokół siebie silny wiatr. Wszyscy wrogowie na obszarze rozbłysku otrzymują na koniec twojej tury obrażenia i muszą wykonać test na Wytrzymałość – jeśli nie zdadzą, zostają odrzuceni o 1d4 jednostek. Można użyć raz na godzinę.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "POWIETRZE",
    },
    {
      name: "Grom",
      description:
        "Trafienia krytyczne oddziałują na zdolności typu Powietrze. Nie podnoszą jednak obrażeń, a mają szansę na ogłuszenie celu – Ogłuszenie (0). Awanse (5): ataki podstawowe Żywiołaka Powietrza mogą wywoływać trafienie krytyczne. Szansa istoty na trafienie krytyczne wynosi 20%. Awanse (10): obrażenia zdolności z księgi „Powietrza” w zakresie trafienia krytycznego zadają +1d4+1 obrażeń.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "POWIETRZE",
    },
    {
      name: "Łańcuch Błyskawic",
      description:
        "[Wymagania: „Rozwidlona Błyskawica”] Pocisk spleciony z błyskawic, który po trafieniu w cel może odbić się do kolejnych wrogów (1 za 1 nadliczbowy stopień sukcesu). Może uderzyć maksymalnie 4 wrogów. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "POWIETRZE",
    },
    {
      name: "Totem Furii Wichru",
      description:
        "Przywołujesz totem, który zwiększa szybkość ataków pobliskich sojuszników. Efekt nie kumuluje się ze zdolnością „Furia Wichru” Szamana. Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt pancerza.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "POWIETRZE",
    },
    {
      name: "Dar Czterech Wiatrów",
      description:
        "Otrzymujesz Błogosławieństwa Tronu Czterech Wiatrów. Zwiększa zasięg ruchów o +1/+1/+2. Jeśli trzymasz dwie bronie jednoręczne do walki wręcz, po trafieniu jedną z nich, możesz wykonać atak drugą z nich jako darmową akcję [efekt może aktywować się raz a turę, lecz „Furia Wichrów” resetuje limit]. Możesz otrzymać dodatkową akcję reakcji [maksymalnie 1x na turę, maksymalnie 1+1/10 SPT razy na dzień].",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "POWIETRZE",
    },
    {
      name: "Natarcie Burzy",
      description:
        "Jeśli korzystasz z dwóch broni jednoręcznych, możesz kierować moc żywiołu z subtelnością niemożliwą do osiągnięcia użytkownikom broni dwuręcznej . Zadanie obrażeń wrogowi przy pomocy ataku podstawowego bronią jednoręczną [wykonany był rzut na obrażenia] generuje ładunek „Natarcia Burzy”. Kiedy masz 3 ładunki, twój kolejny atak podstawowy bronią jednoręczną który zada obrażenia, zużyje automatycznie wszystkie ładunki i sprawi, że obrażenia te będą przebijające [Błyskawica] zwiększone o 1d4-1 punktów. Atak, który zużywa zebrane ładunki „Natarcia Burzy”, sam nie generuje ładunku. Ładunki są tracone, jeśli w ciągu 30 sekund nie wykonałeś ataku podstawowego bronią jednoręczną. Awanse (5): Zadanie obrażeń przy użyciu ataku podstawowego bronią jednoręczną [wykonano rzut na obrażenia] skraca o 0,5 tury czas rzucania najbliższej zdolności (rzuconej w tej lub następnej turze) z Księgi Powietrza Szamana o czasie rzucania 1 tury",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "POWIETRZE",
    },
    {
      name: "Prowadzące Wiatry",
      description:
        "Zwiększa bonus do zasięgu ruchów „Pędu Wiatru” do +2/+2/+4. Awanse (5): raz na turę możesz użyć „Pędu Wiatru” jako akcji darmowej.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "POWIETRZE",
    },
    {
      name: "Kontrola Płomieni",
      description:
        "[Brak kosztu PU; Wymagania: INT >= 35] Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczający Cię niemagiczny ogień. Możesz używać tej zdolności na poniższe sposoby:  Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.  Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.  Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.  Możesz zapalić pochodnię, koksownik lub inny przedmiot z gotowym łatwopalnym paliwem.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "OGIEŃ",
    },
    {
      name: "Pocisk Ognia",
      description:
        "Kula rozżarzonych płomieni bucha z ręki Szamana. Jeśli na kostce obrażeń [d10] wyrzucone zostanie 9 lub 10, dorzuć kolejną kostkę d10. Dodatkowe obrażenia mogą wystąpić maksymalnie 1 raz na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "OGIEŃ",
    },
    {
      name: "Ognisty Cios",
      description:
        "Otaczasz swoją broń płomieniami. Zwiększają one obrażenia kolejnego ataku podstawowego i sprawi, że jego trafiony cel musi wykonać rzut na Wytrzymałość – jeśli nie zda, zostanie odrzucony o 1d4 jednostki [odrzucenie działa na istoty rozmiaru: duży lub mniejsze].",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "OGIEŃ",
    },
    {
      name: "Oręż Ognistego Języka",
      description:
        "Wzmacnia broń Szamana, sprawiając, że ataki podstawowe zostawiają na celu moc ognia. Kiedy cel otrzyma obrażenia od ataku podstawowego, nałożony zostaje na niego „Znak Ognia”. Trafienie zdolnością szamana celu objętego „Znakiem Ognia”, sprawia, że otrzymuje on dodatkowe obrażenia prawdziwe i znika z niego efekt „Znaku Ognia”. Tylko jeden typ wzmocnienia oręża może być użyty na raz („Kruszyskalny Oręż”, „Oręż Ognistego Języka” albo „Oręż Fal Oceanów”).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "OGIEŃ",
    },
    {
      name: "Płomienna Inwokacja",
      description:
        "Przywołanie totemu zmniejsza koszt użycia kolejnej zdolności o 2 Energii.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "OGIEŃ",
    },
    {
      name: "Totem Ognistego Języka",
      description:
        "Przywołujesz Totem, który będzie strzelał w najbliższego wroga. Na raz może być aktywny 1 totem danego typu. Strzał następuje na początku tury Szamana. Totem ma 5 punktów Życia i 1 punkt pancerza.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "OGIEŃ",
    },
    {
      name: "Pomniejszy Duch Ognia",
      description:
        "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Ognia. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie [zajmuje to 0,5 tury i jest akcją pewną [„inne”]. Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Krainy Ognia, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Ragnarosa. Duszek może:  Komunikować się z Tobą werbalnie i telepatycznie [i wzajemnie], o ile znajdujecie się od siebie w zasięgu do 20 jednostek [metrów].  Podpalać! Może nie z zawrotną prędkością, ale może zająć coś ogniem.  Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "OGIEŃ",
    },
    {
      name: "Spopielenie",
      description:
        "Cel wybucha od środa. Otrzymuje obrażenia przebijające. Jeśli na kostce obrażeń [d8] wyrzucone zostanie 8, dorzuć kolejną kostkę d8. Dodatkowe obrażenia mogą wystąpić maksymalnie 2 razy na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "OGIEŃ",
    },
    {
      name: "Uderzenie Dzikich Płomieni",
      description:
        "Cały obszar staje w morzu płomieni. Jeśli na kostce obrażeń [d10] wyrzucone zostanie 10, dorzuć kolejną kostkę d10. Dodatkowe obrażenia mogą wystąpić maksymalnie 2 razy na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "OGIEŃ",
    },
    {
      name: "Runa Ognia",
      description:
        "Tworzysz na ziemi (1 pole) ognistą pułapkę. Kiedy jakikolwiek cel (poza samym Szamanem) wejdzie w to pole, Runa wybuchnie i zada dotkliwe obrażenia celowi i wszystkim jego sąsiadom. Runa utrzymuje się przez 10 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "OGIEŃ",
    },
    {
      name: "Ogniokół",
      description:
        "Tworzysz pierścień płomieni, który utrzymujesz swoimi zasobami magicznymi. Zadaje obrażenia natychmiastowe wszystkim celom które znajdują się na obszarze zdolności, następnie płomienie mogą pozostać na obszarze, raniąc postacie przechodzące przez nie lub kończące w nich turę. Płomienie mogą być podtrzymywane w kolejnych turach jako akcja darmowa o standardowym koszcie Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "OGIEŃ",
    },
    {
      name: "Furia Krainy Ognia",
      description:
        "Trafienia krytyczne oddziałują na zdolności księgi Ognia. Podnoszą ich obrażenia do 150%.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "OGIEŃ",
    },
    {
      name: "Rozerwanie Magmy",
      description:
        "Wystrzeliwujesz we wroga pocisk z kamieni i stopionej skały (próba użycia w środowisku pozbawionym stałej powierzchni zwiększa koszt zdolności o 2). Można użyć raz na 5 tur. Trafienie krytyczne lub sukces zdolności w jego zakresie skracają ten czas o 1 turę.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "OGIEŃ",
    },
    {
      name: "Dar Sulfurona",
      description:
        "Otrzymujesz Dar Ragnarosa. Ilekroć jedna z twoich zdolności rzucona jest w zakresie trafienia krytycznego, regenerujesz 1d4 Energii, a kolejna zdolność z Księgi Ognia rzucona w tej lub kolejnej turze zada +1 obrażeń.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "OGIEŃ",
    },
    {
      name: "Nova Magmy",
      description:
        "Szaman przyzywa rozżarzone Duchy Lawy. Ziemia wokół niego pęka, uwalniając wrzące gazy i fale roztopionych skał. Opary odpychają wszystkie przylegające do Szamana cele o 1d4+1 jednostek. Odrzucenie nie działa na cele duże lub większe. Lawa z kolei ochlapuje przyległe istoty, zadając im obrażenia. Jeśli istota chce uniknąć tej zdolności, w razie powodzenia musi opuścić obszar rozbłysku. Zdolności można użyć raz na 3 tury.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "OGIEŃ",
    },
    {
      name: "Wiecznie Płonąca Energia",
      description:
        "Trafienie atakiem podstawowym lub zdolnością typu „Uderzenie” wroga (wykonano rzut na obrażenia) zmniejsza koszt Energii użycia kolejnej zdolności zadającej obrażenia od Ognia o 1 punkt (efekt może się kumulować). Po 1 minucie bez przeprowadzenia ataku podstawowego we wroga, korzyści z tej zdolności zanikają.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "OGIEŃ",
    },
    {
      name: "„Nie stój w ogniu!”",
      description:
        "[Wymagania: zdolność „Ogniokół”] Jeśli zadałeś obrażenia zdolnością „Ogniokół” 3 celom, podnosi to kolejne obrażenia obecnie używanego „Ogniokołu” (wszelkie obrażenia zadawane przez zdolność aż do końca jej podtrzymywania) o 1. Może kumulować się do 3 razy.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "OGIEŃ",
    },
    {
      name: "Wulkan",
      description:
        "[Wymagania: INT >= 50, poziom >= 15] Potężny rytuał, który pozwala Szamanowi wezwać Furię Żywiołów z Krainy Ognia, by ranić i rozrywać Ziemię we wskazanym miejscu. Przez cały czas rzucania, Szaman musi skupiać się na zaklęciu – może jedynie porozumiewać się ustnie prostymi zwrotami, nie może wykonywać innych ruchów, niż te wymagane do wykonania z sukcesem rytuału. Podczas rzucania, ziemia w promieniu 10 kilometrów od miejsca rzucania zaczyna drżeć – im dalej, tym wstrząsy stają się słabsze. Po upływie 6 godzin od rozpoczęcia rzucania, ziemia w okolicy punktu zdolności zaczyna się unosić, tworząc wzgórze, które będzie wzrastać do końca rzucania rytuału w tempie 25 metrów [jednostek] na godzinę. Po zakończeniu rytuału, dzikie Duchy Ognia i Magmy rozrywają skorupę planety – czop czarnego dymu unosi się wysoko w powietrze [jest widziany z odległości do 50 kilometrów], fale lawy wypływają ze wzgórza we wszystkie strony, lub w wybraną stronę [zależne od intencji Szamana w czasie rzucania] i będą wypływać nieprzerwanie przez kolejne 6 godzin. Strumień lawy może przemieścić się na maksymalną odległość kilometra – lawa przemieszcza się z prędkością 1 metra [j.] na sekundę [3,6 km/h] – po osiągnięciu maksymalnej odległości, lawa stygnie i przemienia się w kamień.",
      isPassive: false,
      puCost: 10,
      krag: 3,
      school: "OGIEŃ",
    },
    {
      name: "Kontrola Ziemi",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność bitewna Wyczucie Aury (2)] Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczającą Cię niemagiczną skałę, ziemię i piach. Możesz używać tej zdolności na poniższe sposoby:  Możesz przemieścić glebę lub piach o objętości maksymalnie 1 metra sześciennego na pola przyległe, tworząc niewielkie wgłębienie lub przeciwnie – spowodować utworzenie z okolicznego podłoża niewielkiego wzniesienia. Formacje nie są trwałe – podlegają sile wiatru, grawitacji i innym zjawiskom, które mogą je uszkodzić.  Możesz spowodować ruch skalnego podłoża, przesuwając je niby półpłynną masę. Przesuwanie skał jest powolnym i głośnym procesem – elementy kamienia pękają, trzeszczą i ocierają się o siebie. Możesz przesunąć rozmiar odpowiadający 0,1 metra sześciennego skały na niewielką odległość.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZIEMIA",
    },
    {
      name: "Szarża Duchów Ziemi",
      description:
        "Duchy Ziemi szarżują do przodu – pocisk zadaje obrażenia istotom w linii o długości zasięgu zdolności. Wszyscy wrogowie trafieni tym pociskiem muszą wykonać darmowy test na „Wytrzymałość” – jeśli nie zdadzą, otrzymują obrażenia zwiększone o 1d4 i zostają spętani. Wzmocnienie [wymaga „Potęga Ziemi”]: koszt +1 Energii, zasięg +4.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZIEMIA",
    },
    {
      name: "Kruszyskalny Oręż",
      description:
        "Wzmacnia broń Szamana, sprawiając, że ataki podstawowe przebijają część pancerza celu. Tylko jeden typ wzmocnienia oręża może być użyty na raz („Kruszyskalny Oręż”, Oręż Ognistego Języka” albo „Oręż Fal Oceanów”).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZIEMIA",
    },
    {
      name: "Zgruchotanie Terenu",
      description:
        "Duchy Ziemi kruszą grunt na obszarze. Staje się on Trudnym Terenem, przez co przejście 1 jednostki dystansu wymaga 2 jednostek ruchu. Dodatkowo, każdy obecny na obszarze w momencie rzucania (istoty, przedmioty) otrzymuje 1d4 punktów obrażeń prawdziwych. Wzmocnienie [wymaga „Potęga Ziemi”]: koszt +1 Energii, zwiększa obszar na obszarowe (8)",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZIEMIA",
    },
    {
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZIEMIA",
    },
    {
      name: "Pomniejszy Duch Ziemi",
      description:
        "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Ziemi. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie [zajmuje to 0,5 tury i jest akcją pewną [„inne”]. Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Deepholm, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Therazane. Duszek może:  Komunikować się z Tobą werbalnie i telepatycznie [i wzajemnie], o ile znajdujecie się od siebie w zasięgu do 20 jednostek [metrów].  Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZIEMIA",
    },
    {
      name: "Tarcza Ziemi",
      description:
        "Wzywasz Duchy Ziemi, by osłoniły Ciebie lub sojusznika w zasięgu. Z okolicznych powierzchni wyrywają się kamienne bloki, kamyczki, a nawet żwir czy piasek, po czym zaczynają krążyć wokół celu. Osłona utrzymuje się przez okres 6 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury). Wzmocnienie [wymaga „Potęga Ziemi”]: koszt +3 Energii, szansa na sukces - 10, wartość osłony +1d6.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZIEMIA",
    },
    {
      name: "Totem Ziemiochwytny",
      description:
        "Przywołujesz totem, który spowalnia i zadaje obrażenia. Utrzymuje się przez 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Na raz może być aktywny 1 totem danego typu. Totem ma 7 punktów Życia i 2 punkty pancerza. Wzmocnienie [wymaga „Potęga Ziemi”]: koszt +2 Energii, Totem utrzymuje się dodatkowo 1 turę",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZIEMIA",
    },
    {
      name: "Siła z Ziemi",
      description:
        "Siła Szaman rośnie wraz z jego bliskością do Duchów Ziemi. Zyskuje +4 STR. Jeśli wybierze „Mistrzostwo Żywiołów: Ziemia”, otrzymuje kolejne +4 STR. Jeśli jest to jego jedyne Mistrzostwo Żywiołów, Szaman zyskuje premię +4 STA.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ZIEMIA",
    },
    {
      name: "Ciśnięcie Głazem",
      description:
        "Prosisz Duchy Ziemi, by te uderzyły twego wroga. Z pobliskiej skalnej powierzchni urywa się kilkunastokilogramowy kamień, który następnie niesiony mocą żywiołu pędzi ku wskazanemu przez Szamana celowi. Cele duże lub mniejsze które otrzymają obrażenia od tej zdolności muszą wykonać rzut na Wytrzymałość – jeśli nie zdadzą zostają odrzucone o 1d4 j. do tyłu względem Szamana. Wzmocnienie [wymaga „Potęga Ziemi”]: koszt +1 Energii, zwiększa obszar na obszarowe (3)",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZIEMIA",
    },
    {
      name: "Fortyfikacja",
      description:
        "Podłoże wokół celów unosi się ożywione mocą Duchów Ziemi, by ochraniać cele od ciosów. Obejmujesz do 3 istot osłoną, która utrzymuje się przez 6 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury). Wzmocnienie [wymaga „Potęga Ziemi”]: szansa na sukces -20, zdolność objąć może do 2 dodatkowych celów",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZIEMIA",
    },
    {
      name: "Dar Deepholm",
      description:
        "Otrzymujesz Błogosławieństwo Skalnej Matki. Skały wzmacniają elementy twojej zbroi, sprawiając, że wartość twojego Pancerza rośnie o 1. Dodatkowo, kiedy cel będący z tobą w zwarciu zdecyduje się wykonać atak podstawowy w cel inny niż ty, możesz wykonać w niego atak okazji [zużywając reakcję]. Możesz wykonać taki atak 3+1/15 STR razy na dzień.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "ZIEMIA",
    },
    {
      name: "Trzęsienie Ziemi",
      description:
        "Duchy Ziemi przybywają na pomoc Szamanowi. Na ogromnym obszarze Ziemia zaczyna drżeć, zadając obrażenia wszystkim Jego wrogom oraz spowalniając ich. Wzmocnienie [wymaga „Potęga Ziemi”]: szansa na sukces - 10, zwiększa obrażenia o 1d4 [dotyczy tylko pierwotnej fali, nie obrażeń z efektów powtórnych]",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "ZIEMIA",
    },
    {
      name: "Gniew Skał",
      description:
        "Z ziemi w wybranych przez Ciebie miejscach pojawiają się 3 kamienne filary [zajmujące po 1 pole]. Filar ma 20 punktów Życia i 4 punkty Pancerza. Filary utrzymują się do zniszczenia. Kiedy przywołasz filar pod celem i nie uniknie go, otrzyma obrażenia prawdziwe i zostanie odepchnięty na najbliższe wolne pole w kierunku wybranym przez Szamana. Filary mają wysokość około 6 metrów (lub mniej, jeśli nad nimi znajduje się inna przeszkoda terenu, np.: stron jaskini czy dach budynku); blokują one pole widzenia i akcje ofensywne. Wzmocnienie [wymaga „Potęga Ziemi”]: koszt +2 Energii, przywołuje dodatkowy kamienny filar",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ZIEMIA",
    },
    {
      name: "Ufortyfikowana Pozycja",
      description:
        "Na początku każdej tury Szamana, istoty które pozostają objęte „Fortyfikacją” otrzymują zwiększenie wartości osłony zapewnianej przez tą zdolność o wartości +1d4 punktów. Efekt działa nawet, jeśli pierwotna osłona ze zdolności została już zniszczona. Efekt „Ufortyfikowanej Pozycji” kończy się wraz z ukończeniem czasu działania zdolności, otrzymaniem przez cel osłony z innego źródła, jak również w momencie gdy cel „Fortyfikacji” poruszy się z pierwotnego miejsca.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ZIEMIA",
    },
    {
      name: "Potęga Ziemi",
      description:
        "Bliskość z Duchami Ziemi pozwala Ci rzucać bieglej zdolności z tej Księgi. W zależności od zdolności, zdolności zyskują dodatkowe bonusy, ale też efekty negatywne, jak np. zwiększony koszt użycia. W momencie rzucania Szaman wybiera, czy używa wersji podstawowej czy wzmocnionej.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "ZIEMIA",
    },
    {
      name: "Rozdarcie",
      description:
        "Uderzasz bronią w Ziemię, zadając celom w linii obrażenia. Można użyć raz na 4 tury. Wzmocnienie [wymaga „Potęga Ziemi”]: zdolność tworzy na swoim obszarze strefę nieprzekraczalnego gruntu. Strefę można zniszczyć [40 życia, 2 Pancerza – przy zniszczeniu rozpada się całość] lub przelecieć nad nią [wysokość około 2+1d4 metra]; można użyć po upływie 2 dodatkowych tur.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "ZIEMIA",
    },
    {
      name: "Kamienny grobowiec",
      description:
        "Tworzysz krąg z wielkich kamieni wielkości 1 j., które blokują ruch i wzajemną wizję istot z zewnątrz i istoty wewnątrz. Kamienie mają 10 Życia. Jeśli jednostki otrzymają obrażenia od tej zdolności, zostają odepchnięte o 1/1,5 j. na zewnątrz. Jeśli odepchnięcie nie jest możliwe, kamień przygniata cel, unieruchamiając go i zadając na początku jego tury 1d4 obrażeń prawdziwych na turę dopóki kamień nie zostanie zniszczony. Kamienie mają wysokość około 4 metrów, blokują one akcje ofensywne oraz pole widzenia istotom niższym od nich. Wzmocnienie [wymaga „Potęga Ziemi”]: szansa -10, Życie Kamieni +10, zapewnia Kamieniom +4 Pancerza",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "ZIEMIA",
    },
    {
      name: "Starożytna Siła",
      description:
        "Trafienia krytyczne [i użycia zdolności w ich zakresie] dają Szamanowi ładunek „Starożytnej Siły”. Kiedy Szaman zbierze 4 ładunków, może je zużyć, by jego kolejna zdolność nie zużyła kosztu Energii. Otrzymane ładunki utrzymują się do najbliższego świtu Słońca.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ZIEMIA",
    },
    {
      name: "Rozżarzone Skały",
      description:
        "[Wymagania: talent „Mistrzostwo Żywiołów: Ogień”] Rzuty na sukces zdolności obszarowych z Księgi Ziemi w zakresie krytycznym pozwalają na ustawienie „Runy Ognia” na jej obszarze, jako darmowa akcja, bez kosztu Energii [jeśli możesz standardowo korzystać z „Runy Ognia”] Bezpośredni kontakt z utrudnieniami terenu stworzonymi przez taką zdolność (kamienne bloki, trudny teren) poprzez akcje istot w swojej turze, powoduje 1d4 obrażeń prawdziwych [raz na turę}.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "ZIEMIA",
    },
    {
      name: "Kontrola Wody",
      description:
        "[Brak kosztu PU; Wymagania: SPT >= 35] Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczającą Cię niemagiczną wodę. Możesz używać tej zdolności na poniższe sposoby:  Możesz sprawić, że woda na polu 1 j. ochłodzi się lub ociepli o 10 stopni.  Możesz sprawić, że woda o objętości max. 1 metra sześciennego na polu powierzchni maksymalne metra kwadratowego rozstąpi się z niego na okoliczne pola, pozostawiając jedynie ślad wilgoci. Woda wróci na miejsce po upływie minuty lub wcześniej, jeśli Szaman tego zażyczy.  Możesz sprawić, by woda nad powierzchnią o polu 1 metra sześciennego zaczęła się skraplać, wywołując powstanie rosy / mżawki [zależnie od stopnia wilgotności powietrza].",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WODA",
    },
    {
      name: "Pocisk Wody",
      description:
        "Wytwarzasz kulę z wody, którą wystrzeliwujesz we wskazanego wroga. Trafiony cel zostaje spowolniony. Koszt użycia wzrasta o 1, kiedy znajdujesz się na pustyni lub strefie wulkanicznej.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WODA",
    },
    {
      name: "Rytuał Stworzenia Wody",
      description:
        "Wytwarzasz 100 litrów krystalicznie czystej wody. Możesz wytworzyć je w beczce lub innym zbiorniku, lecz nie możesz dzielić tej wody automatycznie w momencie tworzenia – np. napełniając przy użyciu zdolności 100 osobnych butelek litrowych. Jeśli nie wytwarzasz wody w zbiorniku, po zakończeniu rzucania zaklęcia materializuje się ona jako wielka kula w promieniu do półtora metra od Ciebie. Można użyć w czasie 1 tury, wymaga to jednak wtedy zużycia 1 Punktu Przygotowania.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WODA",
    },
    {
      name: "Oręż Fal Oceanów",
      description:
        "Wzmacnia broń Szamana, sprawiając, że ataki podstawowe spowalniają cel. Tylko jeden typ wzmocnienia oręża może być użyty na raz („Kruszyskalny Oręż”, „Oręż Ognistego Języka” albo „Oręż Fal Oceanów”).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WODA",
    },
    {
      name: "Totem Życiodajny",
      description:
        "Przywołujesz totem, który przywraca Życie rannemu celowi. Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt pancerza.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WODA",
    },
    {
      name: "Pomniejszy Duch Wody",
      description:
        "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Wody. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie [zajmuje to 0,5 tury i jest akcją pewną [„inne”]. Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Tronu Głębi, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Neptulona. Duszek może:  Komunikować się z Tobą werbalnie i telepatycznie [i wzajemnie], o ile znajdujecie się od siebie w zasięgu do 20 jednostek [metrów].  Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WODA",
    },
    {
      name: "Uzdrawiająca Fala",
      description:
        "Fala uzdrawiającej wody przywraca wybranemu sojusznikowi punkty Życia. Za każde 2 nadliczbowe punkty sukcesu, zdolność wyleczyć może dodatkowego sojusznika. Nie można rzucić na siebie, lecz może się odbić z powrotem w Szamana.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WODA",
    },
    {
      name: "Bańka",
      description:
        "[Wymagania: umiejętność podstawowa Pływanie (3), SPT >= 30] Przejrzysta sfera wody pokrywa wybraną chętną istotę, pozwalając jej swobodnie poruszać się i oddychać pod wodą, bez kontaktu z nią. Obrażenia, które obejmują pole na którym znajduje się postać powodują pęknięcie bańki (np. obrażenia mentalne, trucizny i klątwy nie przerywają efektu). Jeśli integralność bańki zostanie zaburzona, bańka pęknie.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WODA",
    },
    {
      name: "Lawina",
      description:
        "Ciskasz we wroga śnieżną zawieruchą, która zadaje obrażenia i unieruchamia trafione cele. Istota w centralnym punkcie może uniknąć obrażeń, ale nie może uniknąć spętania.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WODA",
    },
    {
      name: "Przypływ",
      description:
        "Kiedy uzdrawiająca fala przywraca swojemu celowi życie, zyskujesz ładunek „Przypływu”. Generuje ona liczbę ładunków równą liczbie uleczonych celów. Kiedy zbierzesz 6 ładunków, możesz je zużyć, by rzucić 1 „Uzdrawiającą Falę” bez kosztu Energii i jako akcję darmową.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "WODA",
    },
    {
      name: "Duchowe uzdrowienie",
      description:
        "Przywraca postaci połowę jej brakujących punktów Życia. Wartość uzdrowienia nie może przekroczyć SPT rzucającego.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WODA",
    },
    {
      name: "Strumień Gejzeru",
      description:
        "Wystrzeliwujesz promień, który zadaje obrażenia pierwszemu trafionemu celowi w linii i odrzuca go o 1d4+1 j. [jeśli cel jest duży lub mniejszy]. Jeśli odrzucony cel trafi w ścianę (lub inną przeszkodę terenową), będzie musiał wykonać test na Ogłuszenie (0), a jeśli w inną istotę, obie będą musiały zdać test na Ogłuszenie (-10).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WODA",
    },
    {
      name: "Tarcza Orzeźwiających Wód",
      description:
        "Otacza sojusznika tarczą z wodnych kul. Na początku kolejnej tury Szamana tarcza pęka, spowalniając wszystkie wrogie istoty na obszarze rozbłysku wokół celu użycia tarczy. Za każdym razem, gdy cel objęty tarczą otrzymuje obrażenia (nie własne), regeneruje on 1 punkt Energii. Jeśli tarcza objęła rozbłyskiem przynajmniej 3 wrogów, przywraca swojemu celowi 1d4 Życia. Można użyć na sobie. Można użyć raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WODA",
    },
    {
      name: "Leczący Deszcz",
      description:
        "Przywołujesz na obszarze przepełnione magiczną wodą chmury, z których padać zaczyna uzdrawiający deszcz. W momencie rzucenia z sukcesem zdolności, wszystkie przyjazne istoty na obszarze zostają uzdrowione. Efekt wystąpi również na początku dwóch kolejnych tur. Użycie zdolności, kiedy występują naturalne opady deszczu, ma koszt zmniejszony o 2 punkty Energii, jak również szansę na szansę na sukces użycia zwiększoną o +10. Zdolności można użyć nie częściej niż raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WODA",
    },
    {
      name: "Uzdrowienie Przodków",
      description:
        "Przywracasz sojusznika [nie siebie] do pełni Życia. Wartość uzdrowienia nie może przekroczyć INT + SPT rzucającego. Można użyć raz na dzień.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "WODA",
    },
    {
      name: "Oręż Łaski Oceanów",
      description:
        "Ataki podstawowe wzmocnione „Orężem Fal Oceanów” przywracają 1 wybranemu sojusznikowi w promieniu do 5 j. 1 punkt Życia. Trafienie krytyczne atakiem podstawowym przywraca zamiast tego 2 punkty Życia. Emisariusz Wody (pasywna) [Brak kosztu PU] Zwiększa Odporność na Magię i Życie twoich Żywiołaków o 2. Zwiększa zasięg ”Wodnego Pocisku” i „Życiodajnej Wody” Żywiołaka Wody o 4. Zwiększa wartość obrażeń/leczenia z „Wodnego Pocisku” i „Życiodajnej Wody” o +2. Cele trafione „Wodnym Pociskiem” zostają Spowolnione [1,1], a cele „Życiodajnej Wody” otrzymują Ochronę (10).",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "WODA",
    },
    {
      name: "Totem Przepływu Many",
      description:
        "Przywołujesz totem, który przywraca Energię wszystkim pobliskim celom. Utrzymuje się 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Można użyć raz na walkę. Totem ma 5 punktów Życia i 1 punkt pancerza.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "WODA",
    },
    {
      name: "Deszcz i Pioruny",
      description:
        '[Wymagania: talent „Mistrzostwo Żywiołów: Powietrze”; zdolność „Leczący Deszcz”] Kiedy postać podtrzymuje zdolność "Burza z Piorunami", może rzucić zdolność „Leczący Deszcz” jako akcję darmową (musi ona wtedy obejmować ten sam obszar, który zajmuje "Burza z Piorunami").',
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "WODA",
    },
    {
      name: "Totem Uzdrawiającej Głębi",
      description:
        "Przywołujesz totem, który przywraca Życie wszystkim pobliskim celom. Utrzymuje się przez 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt pancerza.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "WODA",
    },
    {
      name: "Dar Tronu Głębin",
      description:
        "Otrzymujesz Błogosławieństwo Łowcy Głębin. Kiedy masz otrzymać obrażenia, możesz przemienić część swojego ciała narażoną na nie w formę wodną, co sprawi, że otrzymasz ich jedynie połowę. Efekt jest darmową reakcją, która ma sukces pewny, a którą wykorzystać można raz na turę, maksymalnie 3+1/15 SPT razy dziennie. Dodatkowo, kiedy aktywny masz ten stan, twój przywołany Żywiołak [o ile nie jest to Żywiołak Ognia] regeneruje na początku każdej twojej tury 1 punkt Życia [2 punkty Życia, jeśli jest to Żywiołak Wody].",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "WODA",
    },
    {
      name: "Wodospad",
      description:
        "Używasz mocy Duchów Wody, by przywołać z Tronu Głębin ścianę czystej wody (3x1 j.). W momencie przywołania z nieba spada potężna masa wody (liczy się jako pocisk), który zadaje dotkliwe obrażenia – istota chcąca wykonać reakcję unik, musi mieć możliwość opuszczenia obszaru Wodospadu tym ruchem. Każda istota, która rozpoczyna turę lub przejdzie przez pola na terenie objętym Wodospadem otrzymuje obrażenia (natychmiastowe) i zostaje objęta spowolnieniem (1,2). Wodospad utrzymuje się przez 3 tury. Po przywołaniu z sukcesem, nie można użyć ponownie zdolności przez 5 tur.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "WODA",
    },
    {
      name: "Hydrosfera",
      description:
        "[Wymagania: zdolność „Bańka”] Zamykasz wybraną istotę (dużą lub mniejszą) w sferze wody, uniemożliwiając wykonywanie przez nią ruchu do czasu przerwania Hydrosfery. Przez kolejne 2 tury celu, sfera zacznie podtapiać cel – zmniejsza szansę wszystkich akcji poza testami na „Pływanie” o 15, oraz jeśli cel nie posiada przynajmniej „Pływanie (2)”, w swojej turze musi wykonać rzut na sukces „Pływania” (0,5 tury), a w razie porażki traci pozostałą część tury i zaczyna się topić, otrzymując obrażenia. W trakcie trwania zdolności, istota wewnątrz nie może być celem akcji ofensywnych (wówczas obrażenia przyjmuje Hydrosfera, a nie cel, działając podobnie do Osłony) oraz sama nie może wykonywać akcji ofensywnych w cele inne niż Hydrosfera. Po pęknięciu Hydrosfery, cel jest spowolniony (2,1) i odporny na działanie Hydrosfery przez kolejną godzinę.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "WODA",
    },
    {
      name: "Łaska Kroczącego z Duchami",
      description:
        "Jeśli użyłeś w tej turze zdolności o czasie rzucania przynajmniej 0,5 tury, możesz na jej koniec wykonać jedną darmową akcję „Ruch”.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "WODA",
    },
  ],
  Czarnoksiężnik: [
    {
      name: "Adept Magii Upadku",
      description:
        "[Brak kosztu PU; Wymagania: INT >= 30] Zyskujesz możliwość wpływania poprzez Moc Fel na otaczające Cię żywioły. Możesz używać tej zdolności na poniższe sposoby:  Możesz wpływać na niemagiczny ogień.  Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.  Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.  Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.  Możesz zmienić kolor płomienia na zielony.  Możesz wpływać na niemagiczną wodę.  Możesz sprawić, by woda na polu 1 j. przestała być zdatna do picia. Będzie miała ohydny smak i zapach, a po wypiciu będzie powodować wymioty.  Możesz wpływać na niemagiczny wiatr.  Możesz sprawić, by siła podmuchów wiatru w obszarze do 10 j. wokół ciebie osłabła. Znosi słaby wiatr, jak również osłabia efekty silnych wichur.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZNISZCZENIE",
    },
    {
      name: "Inkantacja do Chaosu",
      description:
        "Składasz Energii Fel ofiarę ze swoich myśli. Zdolności tej można użyć w tej samej turze, co innej zdolności lub użyć jej dwukrotnie. Rzucasz na losy z 6 efektów (rzut 1d6): 1. Zadaje wszystkim istotom (w zasięgu 10 j.) i Tobie 1 punkt obrażeń prawdziwych. 2. Zwiększa obrażenia zadawane przez następny atak, strzał podstawowy lub pocisk Twój i twoich sojuszników (maksymalnie 1+1/20 INT istot, w zasięgu 10j. od rzucającego) o 3 w kolejnej turze. 3. Przywraca 3 Energii. 4. Przywołujesz 2 Impy na 2 najbliższych od ciebie wolnych polach. 5. Nakładasz na siebie klątwę. Zadaje Ci ona 1 punkt prawdziwych obrażeń na początku każdej tury przez 4 kolejne tury. Dodatkowo przywracasz najbliższej, innej istocie 3 punkty Życia. 6. Otrzymujesz 1d4 obrażeń prawdziwych, oraz 2d4/+1d4 punkty Osłony, utrzymującej się przez kolejne 2 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZNISZCZENIE",
    },
    {
      name: "Pocisk Chaosu",
      description:
        "Potężny pocisk Energii Chaosu, który zadaje dotkliwe obrażenia. Zadajesz sobie obrażenia własne.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZNISZCZENIE",
      isStarter: "choice",
    },
    {
      name: "Stożek Promieni Spaczenia",
      description:
        "Uwalniasz w wybranym kierunku falę niszczącego promieniowania. Cele otrzymują obrażenia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZNISZCZENIE",
    },
    {
      name: "Fala Fel",
      description:
        "Jeśli rzut na „Stożek Płomieni Spaczenia” został rzucony w zakresie trafienia krytycznego, kolejny będzie liczył się jako akcja typu „Inne” i zada obrażenia przebijające. Efekt zanika po 1 minucie poza walką.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZNISZCZENIE",
    },
    {
      name: "Zaczerpnięcie Życia",
      description:
        "Czarnoksiężnik karmi energię Fel swoją siłą życiową. Otrzymuje prawdziwe obrażenia i przywraca sobie Energię. Można użyć maksymalnie 2 razy na turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZNISZCZENIE",
    },
    {
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZNISZCZENIE",
    },
    {
      name: "Niestabilność Dusz",
      description:
        "Jeśli twoja akcja ofensywna pozbawia wroga przytomności, wróg ten otrzymuje dodatkowo 2d4 punktów Obrażeń prawdziwych [Fel]. Zabicie wroga lub pozbawienie go przytomności (maksymalnie 1 raz na wroga na dzień) zwiększa obrażenia twojej następnej instancji obrażeń ze zdolności o 1+1/20 INT. Bonus do Obrażeń może kumulować się do maksymalnie 2 razy. Zabicie wroga resetuje na nim limit dzienny.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ZNISZCZENIE",
    },
    {
      name: "Ogień Piekielny",
      description: "Zadajesz obrażenia wszystkim celom wokół Ciebie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZNISZCZENIE",
    },
    {
      name: "Niestabilna teleportacja",
      description:
        "Przenosisz się na dystans. Można użyć będąc Powalonym. Generujesz losowo jeden z 6 efektów (rzut 1d6). 1. Zakrzywienie Czasoprzestrzeni – zmniejsza szansę na trafienie Cię w kolejnej turze o 10. 2. Wyrwa – zadaje obrażenia wszystkim wokół celu teleportacji w wysokości 1d4+1/10 INT. 3. Żart Chaosu – tracisz dodatkowo 2 punkty Energii. Jeśli nie masz Energii, nic się nie dzieje. 4. Pobranie z Otchłani – regenerujesz 2 punkty Życia 5. Zawroty Głowy – zmniejsza szansę na sukces kolejnej akcji ofensywnej o 15. 6. Wybrany z pozostałych efektów.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZNISZCZENIE",
    },
    {
      name: "Dotyk Spaczenia",
      description:
        "Dotykasz wroga swoją dłonią, przelewając w niego czystą Energię Fel.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZNISZCZENIE",
    },
    {
      name: "Ognisty Deszcz",
      description:
        "Z nieba spadają rozpalone energią Fel głazy. Zadają obrażenia do 2+1/20 INT wybranym celom na obszarze.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ZNISZCZENIE",
    },
    {
      name: "Wybuch duszy",
      description:
        "Kiedy zabijasz lub pozbawiasz przytomności wroga poprzez twoje zdolności, możesz wywołać jego wybuch. Cel [jeśli żyje] oraz istoty wokół niego [rozbłysk] otrzymują 1d8+1/10 INT obrażeń [Natychmiastowe, Fel].",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ZNISZCZENIE",
    },
    {
      name: "Chaotyczny Śmiech Demonów",
      description:
        "Zadanie obrażeń w turze zwiększa obrażenia zadawane przez twoją pierwszą zdolność w kolejnej turze o 1 [może się kumulować do maksymalnego bonusu +3 obrażeń].",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ZNISZCZENIE",
    },
    {
      name: "Ośmioramienna Gwiazda Chaosu",
      description:
        "Ostateczne zaklęcie Chaosu. Czarnoksiężnik wykrzywia granicę czasu i przestrzeni, pobierając z Wirującej Pustki gigantyczne ilości Energii, którą spuszcza na wrogów. Ilość Energii jest zbyt duża, by móc z pewnością określić efekt (rzut 1d8). 1. Wybrany z pozostałych efektów. 2. Płomienie z zewnątrz – zadaje 1d12+3+1/10 INT obrażeń. [Natychmiastowe, Fel] 3. Pierścień Ognia – wytwarza krąg ognia (4x4), którego przekroczenie (oraz rozpoczęcie tury na polu zajętym przez pierścień) zadaje 1d10+1/10INT [Natychmiastowe, Fel] obrażeń. Czas działania ściany to 10 tur. 4. Bicz Dusz – pocisk, który zadaje 1d12+1/10 INT [Fel] obrażeń. Jeśli istota traci przytomność w wyniku działania tej zdolności, zamiast tego umiera. Jeśli Bicz zabije cel, na stałe zwiększa Energię o 1 [kumuluje się maksymalnie 5 razy]. 5. Zdradziecki Chaos – ty i wszystkie cele w rozbłysku otrzymujecie 1d10+1/10 INT obrażeń [Natychmiastowe, Fel] 6. Gniew Mrocznego Tytana – ostateczny wybuch Energii Fel. Zadaje 2d20+1/5 INT obrażeń [Natychmiastowe, Fel] na obszarze (10). Obszar zostaje skażony na wieki. Każdy kto rozpoczyna na nim turę otrzymuje 1 punkt prawdziwych obrażeń 7. Ściana Ognia – wytwarza ścianę (6x1) z ognia, której przekroczenie (oraz rozpoczęcie tury na polu zajętej przez ścianę zadaje 1d10+1/10 INT [Fel] obrażeń natychmiastowych. Czas działania ściany to 10 tur. 8. Portal do Pustki – na niebie otwierają się wrota do Wirującej Pustki. Pomniejsze Demony (w liczbie 1d4+1) wylewają się z nich przez 1d4+1/20 INT tur. Nie masz kontroli nad tymi Demonami.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "ZNISZCZENIE",
    },
    {
      name: "Niestabilne Wyładowania",
      description:
        "Zdolności ofensywne Czarnoksiężnika [nie w czasie] mogą zadawać obrażenia krytyczne [150%]. Zwiększa szansę na trafienie krytyczne Czarnoksiężnika o +3%. Awanse (5): Rzut na sukces zdolności ofensywnej w zakresie połowy wartości trafienia krytycznego zadaje 200% obrażeń (zamiast 150%).",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ZNISZCZENIE",
    },
    {
      name: "Mroczny Portal",
      description:
        "Wymaga: „Niestabilna Teleportacja”, INT >/= 55 Potężne zaklęcie translokacji. Rzucający rozrywa strukturę rzeczywistości i otwiera portal do wybranej przez siebie, odwiedzonej już lokacji. Przez owe przejście może przejść każdy (działa w obie strony). Osoba przechodząca przez portal musi wykonać rzut na Koncentrację lub Wytrzymałość (wybór rzucającego). Jeśli go nie zda, jest otumaniona od nadmiaru Energii Magicznej zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. W najbliższym okresie czasu osoba taka, będzie posiadała karę -10 do wszystkich testów. Czas efektu kumuluje się w przypadku kolejnych porażek w teście. Otwarty portal wstrzymuje bazową regenerację Energii. Portalu można użyć raz na dzień.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "ZNISZCZENIE",
    },
    {
      name: "Wyssanie Życia",
      description:
        "Wystrzeliwuje magiczny pocisk, który zadaje obrażenia przebijające i przekazuje połowę wartości skradzionego Życia rzucającemu. Wróg musi wykonać darmowy test na „Wytrzymałość” – jeśli nie zda, obrażenia zdolności rosną o +1d4.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIERPIENIE",
    },
    {
      name: "Podstawy korzystania z różdżek i kosturów",
      description:
        "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CIERPIENIE",
    },
    {
      name: "Agonia",
      description:
        "Rzucasz klątwę na wroga, która sprawia, że otrzymuje prawdziwe obrażenia na koniec każdej tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIERPIENIE",
    },
    {
      name: "Pryzmat Spaczenia",
      description:
        "Rzucasz na wroga klątwę. Kiedy otrzyma on obrażenia od zdolności Czarnoksiężnika, połowa ich wartości (przed redukcją przez pancerz) zostanie zadana celom w rozbłysku. Efekt nie szkodzi Demonom.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIERPIENIE",
    },
    {
      name: "Nawiedzenie",
      description:
        "Wysyłasz pocisk mrocznych wizji, które wywołują u wroga test na Odwagę-10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIERPIENIE",
    },
    {
      name: "Kamień Życia",
      description:
        "Zamykasz energię życiową istoty w postaci kryształu, kosztem jej życia. Można go użyć w celu przywrócenia sobie punktów Życia. Wymaga przeprowadzenia rytuału na istocie rozumnej posiadającej duszę. Nie można mieć przy sobie więcej niż 1+1/10 Poziomu kamieni Życia naraz. Wytworzenie:",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CIERPIENIE",
    },
    {
      name: "Niestabilne cierpienie",
      description:
        "[Wymagania: zdolność „Agonia”] Trafienie krytyczne wpływa na zdolność „Wyssanie Życia”: Zadaje 150% obrażeń i nakłada na cel zdolność „Agonia”.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CIERPIENIE",
    },
    {
      name: "Zepsuta Dusza",
      description:
        "Powodzenie w rzuceniu zdolności zwiększa szansę na sukces pierwszej zdolności (której rzucania podejmiesz się) w następnej turze o 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CIERPIENIE",
    },
    {
      name: "Piętno zepsucia",
      description:
        "Nakłada na wroga piętno. Kiedy otrzymuje on obrażenia, szansa na sukces jego akcji zmniejsza się do końca walki o 1 [Kumuluje się do maksymalnie 10].",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIERPIENIE",
    },
    {
      name: "Chmura Cierpienia",
      description:
        "[Wymagania: zdolność „Agonia”] Wywołujesz na obszarze eksplozję mieszanki magii Fel i Pustki. Wszystkie istoty na obszarze otrzymują obrażenia przebijające i muszą wykonać darmowy test na „Koncentrację” (Koncentracja - 25). Jeśli go nie zdadzą, zostają objęci zdolnością „Agonia”.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIERPIENIE",
    },
    {
      name: "Studnia Dusz",
      description:
        "Czarnoksiężnik uczy się kontrolować Energię zmarłych dusz. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "CIERPIENIE",
    },
    {
      name: "Gra Chaosu",
      description:
        "Skracasz czas rzucania następnej zdolności o czasie rzucania 1 tury lub większym której się podejmujesz w tej turze o 0,5 tury. Zmniejsza jednak szansę na sukces tej zdolności o 15. Można użyć nie częściej niż raz na 3 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CIERPIENIE",
    },
    {
      name: "Zepsuta Ścieżka",
      description:
        "Wybierasz 3 punkty w zasięgu zdolności, które nie są zajmowane przez żadną istotę lub obiekt. Wytwarzasz na nich piętno widoczne tylko dla Ciebie. Kiedy jakaś istota wejdzie w jeden z punktów, wszystkie 3 punkty wybuchną energią zepsucia, stając się centrum obszaru (3). Wszystkie istoty na tych obszarach otrzymają obrażenia natychmiastowe przebijające, jak również zostaną objęte efektem obrażeń w czasie, który zadawać im będzie obrażenia przebijające przez 2 tury. Obrażenia różnych piętn nie kumulują się.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "CIERPIENIE",
    },
    {
      name: "Oczy Inkwizytora",
      description:
        "Pasywna: Twoim narządem wzroku stają się dwie kule mocy Fel – Oczy Inkwizytora [by wykupić zdolność wymagany brak fizycznego narządu wzroku]. Kule nie są fizycznie połączone z twoim ciałem, łączą się jednak z twoim umysłem. Kule te mają średnie około 15 cm i liczą się jako obiekty bardzo małe. Kąt widzenia Oczu Inkwizytora jest niemal identyczny z oryginalnymi oczami. Oczy mogą dzielić z Tobą zajmowane pole, lub oddalić się od Ciebie na odległość maksymalnie 5 j. – mogą swobodnie latać w tym promieniu: przemieszczenie oka jest akcją darmową, jednak nie możesz przemieścić ponownie oka do początku swojej kolejnej tury. Oczy liczą się jako elementy ciała postaci. Akcja ofensywa przeciw oku jest równoznaczna z akcją ofensywną przeciw Czarnoksiężnikowi, jednak z racji na bardzo mały rozmiar obiektu, szansa na sukces akcji typu „atak” i „strzał” mają karę do szansy na trafienie o wartości -10. Jeśli Czarnoksiężnik i jego Oko zostają objęci zdolnością obszarową, efekt nie mnoży się, gdyż liczą się oni jako jedna istota (wyjątek stanowią zdolności, których efekt zależy od ilości pól objętych obszarem, a Oczy nie dzielą aktualnie pola z Czarnoksiężnikiem. Nie można objąć zarówno Oka jak i Czarnoksiężnika efektem zwiększającym liczbę celów objętych efektem (np. „Rozpłatanie” czy „Wielostrzał”, gdyż Czarnoksiężnik i Oko Inkwizytora liczą się jako jedna istota. Aktywna – „Spojrzenie Inkwizytora”: wystrzeliwujesz promień Energii z jednego z Oczu Inkwizytora. Zasięg zdolności jest liczony od obecnej pozycji Oka. Po użyciu tej zdolności (niezależnie od sukcesu rzutu na sukces) z jednego Oka, możesz jako akcję darmową powtórzyć użycie tej zdolności jako akcję darmową i wystrzelić z drugiego Oka Inkwizytora, jednak z szansą na sukces zmniejszoną o -15. Użycie „Spojrzenia Inkwizytora” liczy się jako akcja typu „Inne”. Z pojedynczego Oka można próbować oddać wystrzał nie więcej niż raz na turę.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "CIERPIENIE",
    },
    {
      name: "Dusza Spaczona Magią Otchłani",
      description:
        "[Wymagania: zdolność „Zepsuta Dusza”] Powodzenie w rzucaniu zdolności zwiększa szansę na sukces pierwszej zdolności (której rzucania podejmiesz się) w kolejnej turze o dodatkowe +5, jak również zwiększa obrażenia tej zdolności o +1.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CIERPIENIE",
    },
    {
      name: "Wyssanie Duszy",
      description:
        "Pozbawienie wroga przytomności lub zabicie go zdolnością „Wyssanie Życia” przywraca dodatkowo 1d4 Energii. Jeśli używasz „Wyssania Życia” na istotę objętą „Agonią”, „Wyssanie Życia” zada obrażenia zwiększone o 1d4.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CIERPIENIE",
    },
    {
      name: "Ziarno Zepsucia",
      description:
        "Kiedy trafiasz przeciwnika akcją ofensywną, możesz przekląć go (do użycia raz na turę). Obejmujesz go efektem obrażeń w czasie (1), który zada 1 punkt obrażeń prawdziwych na początku jego tury. Pierwsza kolejna akcja celu (nie reakcja) będzie miała szansę na sukces zmniejszoną o 5.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CIERPIENIE",
    },
    {
      name: "Aura Zepsucia",
      description:
        "Każdy przeciwnik, który rozpoczyna turę na polach wokół Czarnoksiężnika, otrzymuje klątwę „Zepsucie” na okres 2 tur. „Zepsucie” zadaje obrażenia w czasie na początku tury objętego celu [1/20 INT, prawdziwe]. Kolejne nałożenie „Zepsucia” nie powoduje kumulacji efektu klątwy, a jedynie odświeżenie czasu jego trwania. Zdolność „Wyssanie Życia” nakłada na wroga ładunek „Zepsucia”.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "CIERPIENIE",
    },
    {
      name: "Upiorna Osobliwość",
      description:
        "Nakłada na wroga piętno. Jeśli w ciągu tury zadałeś mu przynajmniej 10 obrażeń, na jej koniec regenerujesz 1+1/20 STA Życia. Działa przez 5 tur. Kiedy cel zginie, przywracasz sobie 4 punkty Energii. Efektem może być objęty na raz maksymalnie 1 cel.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "CIERPIENIE",
    },
    {
      name: "Demoniczny Pocisk",
      description:
        "Pocisk Demonicznej Energii, który zadaje dodatkowo 1d4 punkty obrażeń, za każde 2 demony, przez Ciebie kontrolowane.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DEMONOLOGIA",
      isStarter: "choice",
    },
    {
      name: "Przywołanie Impów",
      description:
        "Otwierasz portal do Wirującej Pustki i przywołujesz 1d4 Impów. Impy utrzymują się przez 2 tury. Po rzuceniu szansy na sukces możesz dopłacić 2 Energii i zużyć dodatkowe 0,5 tury, by przywołać o 2 Impów więcej.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DEMONOLOGIA",
    },
    {
      name: "Oko Kilrogga",
      description:
        "Przywołujesz Oko Kilrogga, które jest twoim zwiadowcą. Jego wzrok jest twoim wzrokiem. Możesz kontrolować na raz maksymalnie 1 Oko. Kontrola Oka to akcja darmowa. Odwołanie Oka przed czasem zajmuje 0,5 tury (akcja Inna).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DEMONOLOGIA",
    },
    {
      name: "Ponury Pakt",
      description:
        "Odsyłasz przyjaznego Demona z powrotem do Wirującej Pustki. Otrzymujesz osłonę o wartości aktualnego życia Demona. Osłona utrzymuje się przez okres 5 tur (licząc od kolejnej tury czarnoksiężnika, do końca ostatniej tury). Demon nie mógł wykonać akcji w tej turze.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "DEMONOLOGIA",
    },
    {
      name: "Demoniczne Przejście",
      description:
        "Czarnoksiężnik otwiera portal do pobliskiego punktu. Przez owe przejście może przejść każdy (działa w obie strony). Użycie portalu w celu przejścia przez niego zajmuje 0,5 tury. Osoba przechodząca przez portal musi wykonać rzut na Koncentrację. Jeśli go nie zda, zostaje otumaniona od nadmiaru Energii Fel zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. Przez najbliższe 3 tury (począwszy od tej) jej szansa na sukces wszystkich akcji zostanie zmniejszona o 5. Portal utrzymuje się do końca walki. Może być otwarte na raz maksymalnie jedno Demoniczne Przejście.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DEMONOLOGIA",
    },
    {
      name: "Demoniczna Siła",
      description:
        "Wzmacnia przywołane przez Ciebie demony, zwiększając ich szanse na sukces w tej turze o 10. Można użyć raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DEMONOLOGIA",
    },
    {
      name: "Imp-lozja",
      description:
        "[Wymagania: zdolność „Przywołanie Impów”] Ciskasz pocisk magicznej energii, który zadaje prawdziwe obrażenia. Przywołuje Impy w liczbie równej zadanym obrażeniom [nie więcej niż 4 Impy]. Impy utrzymują się przez 2 tury. Impy pojawiają się przy celu trafienia. Jeśli cel uniknie trafienia, następuje rzut na przywołanie samych Impów w odległości maksymalnego zasięgu zdolności.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DEMONOLOGIA",
    },
    {
      name: "Przywołanie Pomniejszego Demona",
      description:
        "Przywołujesz Pomniejszego Demona, który będzie Ci towarzyszył, aż do odwołania lub do uśnięcia / utraty przytomności przez Czarnoksiężnika. Można kontrolować jednego Pomniejszego Demona na raz. Demon jest losowy, zależny od rzutu (1d6). Rzut w zakresie 01-15 przy próbie przywołania pozwala na wybór Demona. Możesz rzucać tę zdolność przez 1 minutę – po tym czasie możesz wybrać, jaki Demon się ukaże. Po zniknięciu Demona, Maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się. 1. Szef Impów 2. Sukkub 3. Strażnik Gniewu 4. Strażnik Spaczenia 5. Ogar Spaczenia 6. Wędrowiec Pustki",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DEMONOLOGIA",
    },
    {
      name: "Ponury Rumak",
      description:
        "Przywołujesz Ponurego Rumaka, które może być twoim Wierzchowcem. Jego wzrok jest twoim wzrokiem. Demon nie pozwala innym istotom, by go ujeżdżały, chyba, że Czarnoksiężnik wydał mu inne polecenie. Po zniknięciu Demona, Maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DEMONOLOGIA",
    },
    {
      name: "Rytuał Komunikacji z Wirującą Otchłanią",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność podstawowa Mistycyzm (3), poziom 10] Doświadczenie w Mocy Fel i kontaktach z Demonami umożliwia Ci komunikację z Wirującą Otchłanią. Po 30 minutowym przygotowaniu, możesz wysłać wiadomość głosową prosto do Wymiaru Wirującej Otchłani. Możesz próbować nadać ją do konkretnego Demona lub „w eter”. Demon, który usłyszy wiadomość może odpowiedzieć Ci, a nawet wdać się w konwersację.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "DEMONOLOGIA",
    },
    {
      name: "Wybuchowa Imp-reza",
      description:
        "Wysyłasz jednego z przywołanych przez siebie Impów, by wysadził się w cel, zadając mu obrażenia. Można użyć raz na turę. Powoduje zniknięcie użytego Impa w przypadku powodzenia zdolności. Imp nie mógł wykonać innej akcji w tej turze.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "DEMONOLOGIA",
    },
    {
      name: "Przyzwanie Potężnego Infernala",
      description:
        "Na wybrany punkt spada z Niebios Potężny Infernal, zadając obrażenia obszarowe i mając szansę na ogłuszenie. Przywołuje Potężnego Infernala na okres 1d4+1/20 INT tur. Jest on pod twoją kontrolą. Można kontrolować jedynie jednego Potężnego Infernala na raz. Potem będzie ci towarzyszył, aż do powrotu do Wirującej Pustki.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "DEMONOLOGIA",
    },
    {
      name: "Przywołanie Impa Kawalerzysty",
      description:
        "Przywołujesz Impa Kawalerzystę, który w momencie przywołania wykona wykonać w dowolny cel w swoim zasięgu ruchów akcję „Szarża”. Za każdym razem, gdy któryś z twoich Impów trafia cel, obniża to koszt użycia następnego „Przywołania Impa Kawalerzysty” o 1. Imp utrzymuje się 2 tury (licząc od kolejnej tury czarnoksiężnika, do końca ostatniej tury). Można użyć maksymalnie raz na 3 tury.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "DEMONOLOGIA",
    },
    {
      name: "Przywołanie Większego Demona",
      description:
        "[Wymagania: poziom 15] Czarnoksiężnik sięga swoją mocą do samych czeluści Wirującej Pustki, by wezwać Większego Demona, który będzie towarzyszył mu przez okres 10 minut. Wybierasz jednego z poniższych Demonów: 1. Imp-ulsywna Matka 2. Inkwizytor 3. Mroczny Patrzący 4. Imp-erator 5. Strażnik Zagłady",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "DEMONOLOGIA",
    },
    {
      name: "Mistrzostwo Przywołania Pomniejszego Demona",
      description:
        "[Wymagania: zdolność „Ekspertyza Przywołania Pomniejszego Demona; poziom: 14] Wiedza Czarnoksiężnika pozwala mu przywoływać Pomniejsze Demony z ich pełną siłą. Każdy ze standardowych Pomniejszych Demonów otrzymuje dodatkowe bonusy: 1. Szef Impów – zwiększa Maksymalne Życie o +4, a jego Energię o +2. Szansa na sukces ataku i strzału podstawowego tego demona rośnie o +10, jeśli swoje bonusy zapewnia mu „Odwaga w liczbie”. 2. Sukkub – zwiększa Maksymalne Życie o +4, zasięg ruchów o +1/+1/+3, jak również szansę na trafienie ataku podstawowego o +5. Zwiększa szansę na sukces „Uwiedzenia” do 70% (zamiast 55%). 3. Strażnik Gniewu – zwiększa Maksymalne Życie o +7, Pancerz o +1, a szanse na sukces ataku podstawowego o +10. „Natarcie Legionu” pozwala na wyprowadzenie 3 darmowych ataków podstawowych (zamiast 2), a kara do obrażeń nakładana przez tą zdolność zmniejsza się do -1. 4. Strażnik Spaczenia – zwiększa Maksymalne Życie o +8, Pancerz o +1, obrażenia ataku podstawowego o +2, a szansę na trafienie krytyczne o +6%. Trafienie ataku podstawowego w zakresie połowy wartości trafienia krytycznego zadaje 200% obrażeń (zamiast 150%). 5. Ogar Spaczenia – zwiększa Maksymalne Życie o +6, Odporność na Magię o +2 a szansę na trafienie ataku podstawowego o +5. Szansa na sukces „Łowcy Magów” rośnie do 45% (zamiast 30%), a próg dodatkowych efektów wzrasta do 01-15 (zamiast 01-10). Po udanym pożarciu zaklęcia wroga, kolejny atak podstawowy Ogara Spaczenia (w tej lub kolejnej turze) może zadać swojemu celowi +1d4+1 punktów obrażeń [Fel]. 6. Wędrowiec Pustki – zwiększa Maksymalne Życie o +12, wartość bloku do 20% (zamiast 15%), jak również obrażenia ataku podstawowego do 1d6+2 (zamiast 1d4+1). Dodatkowo, wiedza na temat mieszkańców Wirującej Otchłani pozwala Czarnoksiężnikowi przywoływać jako swoje Pomniejsze Demony dodatkowe istoty, które poszerzają pulę wyboru. Przy losowaniu przyzwanego Pomniejszego Demona postać rzuca 1d10 i wybiera z całości puli: 7. Biesun 8. Mo’arg Inżynier 9. Bestia Spaczenia 10. Nietoperz Spaczenia",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "DEMONOLOGIA",
    },
  ],
  Mag: [
    {
      name: "Kontrola Płomieni",
      description:
        "[Brak kosztu PU; Wymagania: INT >= 30 + zdolność „Kula Ognia” lub INT >= 40] Zyskujesz możliwość wpływania poprzez Moc Tajemną na otaczające Cię niemagiczny ogień. Możesz używać tej zdolności na poniższe sposoby:  Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.  Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.  Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.  Możesz zapalić pochodnię, koksownik lub inny przedmiot z gotowym łatwopalnym paliwem.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Kontrola Wody",
      description:
        "[Brak kosztu PU; Wymagania: INT >= 30 + zdolność „Lodowy Pocisk” lub INT >=40] Zyskujesz możliwość wpływania poprzez magię tajemną na otaczającą Cię niemagiczną wodę. Możesz używać tej zdolności na poniższe sposoby:  Możesz sprawić, że woda na polu 1 j. ochłodzi się lub ociepli o 10 stopni.  Możesz sprawić, że woda o objętości max. 1 metra sześciennego na polu powierzchni maksymalne metra kwadratowego rozstąpi się z niego na okoliczne pola, pozostawiając jedynie ślad wilgoci. Woda wróci na miejsce po upływie minuty lub wcześniej, jeśli Mag sobie tego zażyczy.  Możesz sprawić, by woda nad powierzchnią o polu 1 metra sześciennego zaczęła się skraplać, wywołując powstanie rosy / mżawki [zależnie od stopnia wilgotności powietrza].",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Kontrola Wiatru",
      description:
        "[Brak kosztu PU; Wymagania: umiejętność zaawansowana Sztuka Magiczna (3)] Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczające Cię powietrze. Możesz używać tej zdolności na poniższe sposoby:  Możesz stworzyć podmuch wiatru zdolny do poniesienia ze sobą obiektu o masie do 1 kilograma, lub przewrócenia obiektu o masie o 10 kilogramów. Podmuch może zatrzasnąć lub otworzyć drzwi, zgasić pochodnie lub zerwać część liści z drzewa.  Możesz wywołać wicher, który odepchnie wybraną przez Ciebie istotę o 1 jednostkę [metr]. Jest to efekt typu pocisk, a więc można go unikać.  Możesz osłabiać istniejący wiatr niemagiczny lub zmienić delikatnie jego trasę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Telekineza",
      description:
        "[Brak kosztu PU; Wymagania: INT >= 30, umiejętność podstawowa Mistycyzm (3)] Zyskujesz możliwość przemieszczania przedmiotów siłą swojej woli i energią magiczną. Możesz przesuwać przedmioty o masie do 3 j. wagi. Zasięg twojej telekinezy to 10+1/5 poziomu j. odległości. Przedmiot można przesunąć maksymalnie o 1/20 INT jednostek co turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Naprawa",
      description:
        "[Brak kosztu PU; Wymagania: INT >= 35, umiejętność podstawowa Rękodzielnictwo (2)] Zyskujesz możliwość wpływania naprawy uszkodzonych obiektów, których dotykasz. Im większe uszkodzenie, tym dłużej czasu należy poświęcić na naprawę [scalenie pojedynczego przerwanego ogniwa w łańcuchu może zająć 6 sekund, a naprawa wyważonych drzwi np. minutę]. Jeśli w uszkodzonym przedmiocie brakuje części, musisz mieć materiał potrzebny do jej uzupełnienia. Przedmiot naprawiany jest według twojej wizji – jeśli w uszkodzonym fragmencie był element, o istnieniu którego nie wiesz, zostanie naprawiony według stanu twojej wiedzy. Nie możesz naprawić przedmiotów, których konstrukcji nie rozumiesz. Aby ocenić, czy przedmiot został poprawnie odtworzony, możesz wykonać test na Rękodzielnictwo.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Lewitacja",
      description:
        "Dotykasz chętną istotę (lub obiekt nieożywiony o masie do 2xINT) sprawiając, że będzie ona unosiła się do 2 metrów nad powierzchnią ziemi przez okres do 2 minut [Mag może wcześniej zakończyć ten efekt]. W razie upadku z wysokości, powoduje wyhamowanie i brak otrzymania obrażeń (musi być czas na rzucenie zaklęcia w trakcie upadku). Można użyć na sobie. Mag może poświęcić 0,5 tury, aby poruszyć osobą/obiektem z prędkością 1/20 INT j. na turę. Można kontrolować na raz 1/10 INT zaklęć „Lewitacji”. Postać unosząca się nad ziemią, nie może wykonywać akcji ofensywnych.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Rozproszenie",
      description:
        "Mag skupia się na mocy otaczającej daną istotę i próbuje ją rozproszyć. Wysyła magiczny pocisk, który nie zadaje obrażeń, ale niszczy czary otaczające cel. Pocisk może usunąć w ten sposób pozytywny efekt magiczny wzmacniający cel lub negatywny efekt z sojusznika. Można użyć w 1 turze obok innego zaklęcia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Iluzja",
      description:
        "Wytwarzasz iluzoryczny obiekt o rozmiarach do 1/20 INT metra3. Iluzja nie może się przemieszczać ani wydawać dźwięków. Iluzja utrzymuje się do 1/10 INT godzin lub do momentu wyłączenia Iluzji przez Maga, jego zaśnięcia, utraty przytomności bądź śmierci. Przez ten czas zatrzymana jest regeneracja Energii maga.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Wyczarowanie Jedzenia",
      description:
        "Skupiasz otaczającą cię magię, by wytworzyć 1/15 INT jednodniowych porcji prowiantu. Może przyjąć dowolną formę wysnutą przez wyobraźnię Maga. Najczęściej nie jest to wykwintne danie, jednak jest pożywne. By ocenić jakość wytworzonego prowiantu, możesz wykonać test UM+10 i ocenić stopnie sukcesu bądź porażki.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Wyczarowanie Napoju",
      description:
        "Skupiasz otaczającą cię magię na pustym naczyniu (do 10 litrów), by wypełniło się czystą wodą pitną.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Plecak bez dna",
      description:
        "Możesz chować przedmioty w swoim ekwipunku w ponadwymiarowej, magicznej przestrzeni, o ile zmieszczą się w twoim plecaku. Możesz w ten sposób unieść przedmioty nie licząc ich do swojego maksymalnego obciążenia, kosztem maksymalnej energii. Każda uniesiona tym sposobem 1 j. obciążenia zmniejsza maksymalną energię maga o 3.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Świetlik",
      description:
        "Tworzysz kulę Światła, która oświetla obszar w zasięgu 3 j. od źródła. Świetlik zajmuje 1 j. , jest rozmiaru małego i może być przemieszczany przez maga (jednokrotnie w turze jako darmowa akcja).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Ukazanie Myśli",
      description:
        "Zyskujesz możliwość ukazania swoich myśli w formie hologramu z energii magicznej [ma barwę odpowiednią dla typu energii używanej przez rzucającego]. Obraz znika, kiedy rzucający przestanie się na nim skupiać.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Utworzenie Kryształów Komunikacji",
      description:
        "Umożliwia utworzenie pary związanych ze sobą kryształów. Kryształ pozwala na przesyłanie myślą wiadomości, które będą możliwe do odczytu przy użyciu drugiego z kryształów. Wiadomości wysłane przez kryształ będą możliwe do odczytu przez dobę, po czym z niego znikną. Przesył wiadomości jest natychmiastowy. Do odczytu wiadomości wymagana jest Sztuka Magiczna (1), ale do wysłania potrzebna jest Sztuka Magiczna (2).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Utworzenie Kryształu Many",
      description:
        "Możesz przemienić Pył Magiczny na specjalny kryształ. Użycie Kryształu zużywa go i przywraca istocie używającej 1d4+2 Energii. Użycie kryształu zajmuje 0,5 tury i może być wykonane przez każdą istotę ze Sztuką Magiczną na poziomie 1 lub wyższym. Przerwanie wytwarzania w trakcie powoduje utratę Magicznego Pyłu. Czas rzucania: 5 minut",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Specjalizacja w Iluzjach",
      description:
        "[Wymagania: zdolność „Iluzja”, INT >= 50] Zdolność „Iluzja” zyskuje 4 alternatywne możliwości użycia: 1. Większa iluzja – Wytwarzasz bardziej zaawansowany iluzoryczny obiekt. Zwiększa maksymalny rozmiar iluzji do 1/10 INT metra3 oraz umożliwia jej poruszanie i wydawanie dźwięków według mentalnych rozkazów Maga. Zmiana cech iluzji zajmuje 0,5 tury [akcja typu „Inne”]. 2. Magiczne przebranie – Możesz zmienić wygląd swój lub wybranego sojusznika, aby upodobnić go do innej istoty. Pod wpływem zaklęcia, szansa na sukces umiejętności „Odgrywanie & Występy” (użytej w celu podszywania się), wzrasta o maksymalnie 1/3 INT rzucającego. Efektywność zaklęcia jest mniejsza przy drastycznych zmianach wyglądu (np. próba upodobnienia centaura do ogra), a jego skuteczność ocenia Mistrz Gry. 3. Iluzoryczny kamuflaż – Możesz zmienić wygląd ciała i ekwipunku tak, aby nadać im kolory zbliżone do otoczenia. Można użyć na sobie lub sojuszniku. Pod wpływem zaklęcia, szansa na sukces umiejętności „Ukrycie” wzrasta o maksymalnie 1/3 INT rzucającego. Efektywnosć zaklęcia jest większa w bardziej jednorodnych lokacjach (np. na polanie, w przeciwieństwie do miasta), a jego skuteczność ocenia Mistrz Gry. 4. Lustrzane Odbicia - Możesz wygenerować 1d4 Lustrzanych Odbić. Koszt użycia zdolności w tym celu jest większy o 2. Każde Lustrzane Odbicie ma 1 punkt Życia i znika po otrzymaniu obrażeń. Wszystkie odbicia wyglądają jak idealne kopie rzucającego, dokładnie odzwierciedlając jego akcje, nie zadają jednak obrażeń i nie wywołują żadnych efektów. Iluzje nie mogą fizycznie oddziaływać na świat zewnętrzny, oraz są odporne na efekty mentalne. Utrzymuje się do 2+1/20 INT tur lub do momentu zakończenia Iluzji przez Maga. Przez ten czas wstrzymuje bazową regenerację Energii. Do odróżnienia odbicia od rzeczywistej postaci wymagane jest zdanie testu posiadając „Wyczucie Aury (3)”. Test jest darmowy oraz odbywa się oraz z szansą +10 jeżeli przeciwnik znajdzie się w odległości 7 j. od iluzji.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "MAGIA UNIWERSALNA",
    },
    {
      name: "Kula Ognia",
      description: "Wystrzeliwujesz we wroga pocisk ognia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA OGNIA",
      isStarter: "choice",
    },
    {
      name: "Podpalenie",
      description:
        "Podpalasz ogniem wroga. Otrzymuje obrażenia w momencie rzucenia zdolności, jak również na początku 2 swoich kolejnych tur.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Ognisty Cios",
      description:
        "Otaczasz swoją broń płomieniami. Zwiększają one obrażenia kolejnego ataku podstawowego i sprawi, że odrzuci on trafiony cel o 1d3 jednostki. Jeśli wzmocnioną bronią jest „Lodowa Lanca”, trafiony cios spowoduje dodatkowo spowolnienie celu [2,2].",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Płomienne Ostrze",
      description:
        "Po przemieszczeniu się o przynajmniej 5 j., twój kolejny atak podstawowy zada dodatkowo 1+1/20 INT obrażeń [nie kumuluje się]. Bonus utrzymuje się do 3 tur.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Wypalenie rany",
      description:
        "Zamykasz rany celu mocą ognia i przywracasz mu część Życia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Spopielenie",
      description: "Cel wybucha od środka. Otrzymuje obrażenia przebijające.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Ognista Tarcza",
      description:
        "Pierwsze obrażenia od wroga, jaki otrzymasz w danej turze, spowodują wystrzelenie w atakującego Ognistego Pocisku (o ile jest w zasięgu).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Uderzenie Płomieni",
      description:
        "Cały obszar staje w morzu płomieni. Możesz zmniejszyć obszar o 1, jednak razem z tym zmniejszasz szansę na sukces zdolności o 5. Możesz zmniejszyć maksymalnie 3 razy (do obszaru 4).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Runa Ognia",
      description:
        "Tworzysz na ziemi (1 pole) ognistą pułapkę. Kiedy jakikolwiek cel (poza samym Magiem) wejdzie w to pole, Runa wybuchnie i zada dotkliwe obrażenia celowi i wszystkim jego sąsiadom. Runa utrzymuje się przez 10 tur. (licząc od kolejnej tury maga, do końca ostatniej tury).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Pirowybuch",
      description:
        "Pirowybuch to najpotężniejszy pocisk magiczny, jaki większość Magów jest w stanie wytworzyć. Tajniki tego zaklęcia są przekazywane tylko doświadczonym adeptom sztuki magicznej, gdyż moc, jaką daje Magowi to zaklęcie jest niewyobrażalna.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Nagrzewanie",
      description:
        "Rzuty w zakresie trafienia krytycznego przy rzucaniu zdolności zwiększają Inicjatywę Maga do końca obecnej walki o 1, oraz dają Magowi ładunek „Nagrzania”. Kiedy masz 3 ładunki możesz je zużyć, zwiększyć swoją szansę na trafienie krytyczne o 10% na 3 kolejne tury. Efekt ten nie kumuluje się.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Deszcz Meteorów",
      description:
        "Na początku kolejnej tury maga, na obszarze wycentrowanym na nim, spadną z niebios ogniste głazy. Każda istota w obszarze otrzyma dotkliwe obrażenia, oraz może zostać ogłuszona. Mag może wpływać na trajektorię meteorytów, aby uchronić do 1/10 INT istot przed trafieniem (w tym siebie), wykonując za każdą z nich test na UM-15. Deszcz można podtrzymać kolejną turę kosztem połowy energii oraz nie zużywając punktu przygotowania, jednak próba uchronienia każdego z pól staje się wtedy trudniejsza o 15.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Ostrze Żywego Ognia",
      description:
        "[Wymagania: zdolność „Płomienne Ostrze”] Dodatkowe obrażenia zapewniane przez „Płomienne Ostrze” wzrastają do 1d4+1/20 INT (zamiast 1+1/20 INT).",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Piromania",
      description:
        "Trafienia krytyczne wpływają teraz na zdolności Księgi Ognia, a twoja szansa na trafienie krytyczne rośnie o 4%. Zamiast zwiększać obrażenia, powodują jednak możliwość objęcia celów, które otrzymały od zdolności obrażenia zdolnością „Podpalenie” (akcja pewna, darmowa i bez kosztu Energii). Pierwotne obrażenia „Podpalenia” rzuconego dzięki „Piromanii” kumulują się z obrażeniami zdolności, która wywołała „Piromanię”, dzięki czemu nie przechodzą powtórnie przez Pancerz czy Odporność na Magię. Awanse (4): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/20 INT (zamiast 1d4+1+1/20 INT). Awanse (8): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/15 INT (zamiast 2d4+1+1/20 INT).",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Ogniste pociski",
      description:
        "[jeśli wykupiono „Tajemne pociski (aktywna)” koszt wykupienia zdolności jest obniżony o 1 PU] Mag wystrzeliwuje w cel pięć magicznych pocisków Jeśli przynajmniej 3 pociski sięgnęły celu [rzut na obrażenia został wykonany], przywraca 3 punkty Energii.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Przyzwanie Feniksa",
      description:
        "Posyłasz w niebo Ognistego Feniksa. W momencie przywołania wykona on lot od Ciebie na wskazaną pozycję w zasięgu, obejmując wszystkie cele w linii [szerokość 2 j.] zdolnością „Podpalenie” [typ: pocisk]. Obrażenia zadawane przez „Ognisty Pocisk” Feniksa liczą się jako zdolności Maga, więc czerpią wszystkie benefity z jego zdolności pasywnych.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Płomień Feniksa",
      description:
        "Mag otacza się płaszczem płomieni. Otrzymuje bonus +2 do Odporności na Magię. Na początku dwóch kolejnych tur tracisz po 1 punkt Odporności na Magię i możesz wystrzelić w cel w zasięgu pocisk ognia (jako akcja darmowa), który zada obrażenia przy trafieniu celu. Jeśli pocisk ten trafi cel (wykonano rzut na obrażenia), wybucha i może trafić swoimi odłamkami w 2 inne cele w zasięgu do 3 j. od pierwotnego celu zdolności (odłamki zadają obrażenia prawdziwe). Zdolności tej można użyć jedynie raz na 3 tury. Jeśli w tej lub poprzedniej turze wyprowadziłeś trafienie krytyczne lub rzuciłeś na sukces zdolności w zakresie trafienia krytycznego [niezależnie czy wykonano rzut na obrażenia], możesz użyć tej zdolności obok innej zdolności w turze [niezależnie od ograniczeń akcji na turę].",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA OGNIA",
    },
    {
      name: "Lodowy Pocisk",
      description:
        "Pocisk chłodu, który przy trafieniu zadaje obrażenia i spowalnia cel.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MROZU",
      isStarter: "choice",
    },
    {
      name: "Zamarznięcie",
      description:
        "Mag używając swojej mocy sprawia, że woda na danym obszarze zamarza. Maksymalnie może zamrozić 1/5 obszar do 1/5 INT j.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Lodowe Sople",
      description:
        "Za każdym razem, gdy uda Ci się rzucić zaklęcie Księgi Mrozu, zyskujesz 1 ładunek „Lodowych Sopli” (do maksymalnie pięciu sopli, znikające po minucie poza walką). Kiedy zbierzesz pięć ładunków, możesz aktywować Lodowe Sople, jako darmową akcję, by wystrzelić w wybranego wroga wszystkie 5 sopli. Wystrzelenie lodowych sopli nie generuje dodatkowego ładunku lodowych sopli.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Nova Mrozu",
      description:
        "Uwalniasz rozbłysk mroźnej Energii, który powoduje spętanie wszystkich istot znajdujących się na obszarze 3 j. wokół Maga. Otrzymanie obrażeń przez spętany cel przerywa efekt. Przez następną turę (po ukończeniu efektu spętania) cel jest dodatkowo spowolniony.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Rozbicie Zamrożenia",
      description:
        "Pochłania efekty spowolnienia nałożone na wrogów przez moc Maga i zadaje im prawdziwe obrażenia. Można użyć maksymalnie raz na turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Podmuch Zimna",
      description:
        "Zadajesz obrażenia wszystkim celom w stożku i spowalniasz ich.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Wzmocnione spowolnienie",
      description:
        "Wszystkie efekty spowolnienia, jakie nakładasz, trwają o 1 turę dłużej.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Zamieć",
      description:
        "Mag przywołuje z niebios lodowe kolce, które spadają na wrogów. Dodatkowo towarzyszy im mroźny wiatr, który spowalnia wrogów. Efekt samoistnie podtrzymuje się w kolejnej turze.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Lodowa Lanca",
      description:
        "Tworzysz i wystrzeliwujesz lancę, która zadaje obrażenia wrogowi i celowi za nim. Efekt przeszycia jest niwelowany, jeśli pierwszy cel zablokuje Lancę blokiem. Mag może jej używać również jako broni do walki wręcz (dwuręczna) [Obrażenia: 1d6+1/10 INT+1/10 STR; +1/10 INT do reakcji „Parady”].",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Lodowa Tarcza",
      description:
        "Mag otacza się lodową powłoką. Zapewnia ona dodatkowy pancerz, jak i spowalnia każdego kto zaatakuje go w zwarciu (trafienie).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Pierścień Lodu",
      description:
        "Tworzysz na ziemi magiczny krąg przepełniony magią lodu. Zadaje dotkliwe obrażenia oraz powoduje spętanie istot stojących na jego obrzeżach, jednak nie w środku. Cele zajmujące więcej niż 1 pole otrzymują dodatkowo 50% obrażeń za każde nadliczbowe pole kręgu, które zajmują. Pojedyncza istota może otrzymać maksymalnie 200% obrażeń.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Lodowa Kula",
      description:
        "Tworzysz na niezajętej pozycji w zasięgu Lodową Kulę. Utrzymuje się ona 3 tury, jest rozmiaru małego. Na końcu każdej tury zadaje 1 punkt obrażeń na obszarze rozbłysku wokół siebie. Generuje Magowi 1 ładunek „Lodowych Sopli” za każdy zraniony cel. Kula może się przemieszczać [począwszy od kolejnej tury od przywołania] o 3 j. na turę – nie przenika ona przez przeszkody czy istoty. Można użyć raz na 10 tur.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Lodowy Blok",
      description:
        "Kiedy jesteś atakowany, zamiast wykonywać Unik lub Paradę, możesz zamknąć się w lodzie, co zapewnia potężną osłonę. Istota pozostaje zamrożona (przez co nie może wykonywać większości akcji) do momentu zniszczenia osłony lub do momentu rozmrożenia się, co zajmuje 0,5 tury i liczy się jako pewna akcja „Inne”. W czasie zamrożenia, zdolności typu „stan” nie działają, jednak nie zostają przerwane. Zdolności można użyć również jako akcji o czasie rzucania 0,5 tury. Efekt może być użyty dopiero po 3 turach od wyjścia ze stanu zamrożenia, by nie doprowadzić do hipotermii – jeśli używany jest częściej, użycie powoduje otrzymanie przez Maga 3d6+6 prawdziwych obrażeń. Będąc zamrożonym istota widzi i słyszy otaczający świat w ograniczonym stopniu – kara -30 do testów na „Spostrzegawczość”. Istota pozostająca zamrożona przez dłuższy czas zaczyna cierpieć na efekty hipotermii (o ile jest istotą żywą) – efekty zależne od czasu:  Dłużej niż minuta – po rozmrożeniu postać zyskuje karę -10 na sukces wszystkich akcji na godzinę.  Dłużej niż godzina – do końca dnia zmniejsza wartość Maksymalnego Życia istoty o 25%. Postać zyskuje do końca dnia karę -10 na sukces wszystkich akcji.  Dłużej niż 6 godzin – metabolizm postaci zaczyna spowalniać: kara do „Spostrzegawczości” rośnie do -45. Może podejmować próbę wyjścia z „Zamrożenia jedynie raz na godzinę”, jednak by akcja powiodła się Mag musi zdać test na „Wytrzymałość” (każda kolejna próba nakłada karę -10 do sukcesu, jednak szansa nie może być mniejsza niż 10%). Po wyjściu z zamrożenia efekty jak przy wyjściu po godzinie.  Dłużej niż dzień – postać wchodzi w stan zbliżony do hibernacji. Nie może sama próbować wyjść z efektu zamrożenia. Nieodpowiednie wydobycie istoty z efektu może zakończyć się dotkliwym urazem lub nawet jej śmiercią. Efekty po wyjściu zależne od czasu i okoliczności – oceniane przez Mistrza Gry.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Żywiołak Mrozu",
      description:
        "Mistrz magii chłodu przywołuje potężnego Żywiołaka, który od teraz walczyć będzie u Jego boku przez ograniczony czas. Żywiołak ma dostęp do zdolności „Lodowy pocisk”. Można kontrolować maksymalnie 1 Żywiołaka. Jeśli nie kontrolujesz w danej chwili Żywiołaka, trafienie wroga „Lodowym soplem” zmniejsza koszt następnego użycia Żywiołaka Mrozu o 1 Energii. Kiedy „Kula Lodu” lub atak podstawowy Żywiołaka zadają wrogowi obrażenia, generuje Magowi 1 ładunek „Lodowych Sopli”.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Lodowe Włócznie",
      description:
        "Jeśli wróg zostanie trafiony przez przynajmniej 3 pociski wystrzelone przez „Lodowe Sople” w przeciągu jednej tury, generujesz automatycznie 2 ładunki „Lodowych Sopli”, a w kolejnej turze twoje zdolności zadadzą obrażenia zwiększone o 1/20 INT. Awanse (5): podnosi wartość obrażeń „Lodowych Sopli” do 1d6+1/10 INT (zamiast 1d4+1/10 INT).",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Lodowe pociski",
      description:
        "[jeśli wykupiono „Tajemne pociski (aktywna)”, koszt wykupienia zdolności jest obniżony o 1 PU] Mag wystrzeliwuje w cel trzy magiczne pociski. Jeśli przynajmniej 2 pociski sięgnęły celu [rzut na obrażenia został wykonany], przywraca 2 punkt Energii. Jeśli wszystkie 3 trafiły w cel [wykonano rzut na obrażenia], generujesz dodatkowo 1 ładunek „Lodowych Sopli”.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA MROZU",
    },
    {
      name: "Tajemny Wybuch",
      description: "Mag wywołuje wybuch czystej Mocy Tajemnej.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Błysk",
      description:
        "Czarodziej używa swojej tajemnej sztuki, by przenieść się w mgnieniu oka w niedalekie miejsce, nie bliżej niż 5j. od miejsca użycia. Nie generuje ataków okazji. Można użyć będąc Powalonym.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCY TAJEMNYCH",
      isStarter: true,
    },
    {
      name: "Tajemne pociski",
      description:
        "Mag wystrzeliwuje w cel trzy magiczne pociski. Jeśli przynajmniej 2 pociski sięgnęły celu [rzut na obrażenia został wykonany], przywraca 1 punkt Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Tajemna Eksplozja",
      description:
        "Wyzwalasz z siebie magiczną energię i zadajesz obrażenia wszystkim wrogom dookoła Ciebie.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Podstawy korzystania z różdżek i kosturów",
      description:
        "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Zebranie Magii",
      description:
        "Wzmacniasz zmysły istoty Magią Tajemną. Zyskuje ona na czas działania efektu +5% szansy na „Spostrzegawczość” i +2% szansy na trafienie krytyczne. Można objąć na raz maksymalnie 1 cel. Można użyć na sobie. Zdolność przestanie działać w momencie, gdy Energia użytkownika się skończy, lub jeśli użyto na sojuszniku, w momencie gdy dzieli was więcej niż wynosi maksymalny zasięg zdolności.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Zaklęcie spowalniające",
      description:
        "Mag zaburza upływ czasu celu. Cel straci 0,5 tury w swojej najbliższej turze. Można użyć nie częściej niż raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Polimorfia",
      description:
        "Zamienia cel w owcę (będącą wielkości oryginalnego celu). Cel musi być istotą organiczną. Otrzymanie obrażeń przez cel lub próba zmiany lokalizacji celu przez osoby inne niż sam cel znosi efekt. Efekt utrzymuje się przez 1d10+1/10 INT minut. Będąc w formie owcy, istota może jedynie wykonywać ruchy 3/-/-. W momencie rzucenia zdolności i na koniec każdej swojej tury, cel wykonuje rzut na „Koncentrację”. Jeśli powiedzie, efekty zaklęcia zostają zniesione. Zaklęcie to działa dużo skutecznej na prostaczków (brana jest pod uwagę różnica INT rzucającego i celu, jak również poziom celu). Poniższa tabelka przedstawia zmienne i ich wpływ: INT (celu) INT(rzucającego) Efekt Maksymalne Życie (celu) poziom (rzucającego) Efekt ≥2 Brak modyfikatorów do rzutu na „Koncentrację” ≥ 15 Cel rzuca na „Koncentrację” 2 razy i wybiera lepszy wynik > 0,5 i < 2 Cel zyskuje karę do rzutu na „Koncentrację” o wartości -10 > 3 i < 15 Cel wykonuje pojedynczy rzut na „Koncentrację” ≤ 0,5 Cel zyskuje karę do rzutu na „Koncentrację” o wartości -20 ≤3 Cel rzuca na „Koncentrację” 2 razy i wybiera gorszy wynik Jeśli zdolność użyta została poza walką na celu niespodziewającym się tego, cel wykonuje jedynie rzut wstępny na „Koncentrację”, a następnie powtarza rzut jedynie co minutę (zamiast co turę). Przez cel niespodziewający się rozumiemy taki, który nie ma obecnie powodów do niepokoju o swój dobrostan –przykładowo będzie to strażnik stojący spokojnie na nocnej warcie, ale nie gwardzista wyczekujący intruzów w czasie ataku na jego twierdzę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Teleportacja",
      description:
        "Potężniejsza wersja błyśnięcia. Pozwala Magowi na przeniesienie się na dużo większy dystans. Czas rzucania można wydłużyć się do 5 tur, by szansa na zdolność stała się pewna.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Osłona Mocy Tajemnych",
      description:
        "Mag otacza wybrany cel (nie siebie) magiczną osłoną. Tarcza ta całkowicie chroni przed obrażeniami na okres 1 tury. Za każde 3 punkty obrażeń, jakie przyjęła na siebie tarcza (przed redukcją przez pancerz), rzucający Mag traci 1 punkt Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Tajemne Mistrzostwo",
      description:
        "Pasywnie zwiększa twoją maksymalną Energię o 2. Ponadto zwiększa ono szansę na sukces umiejętności „Wyczucie Aury” o 10.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Ciasteczka Magiczne",
      description:
        "Wytwarza magiczne ciastka, które kiedy spożyte, zwiększają Maksymalną Energię o 1+1/20 INT Energii przez 30 minut. Ciastka znikają po godzinie. Przy zjedzeniu więcej niż 1 ciastka, efekty nie kumulują się.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Mistrzostwo Energii",
      description:
        "Za każdym razem, kiedy udaje Ci się rzucić zdolność „Tajemny Wybuch”, otrzymujesz poziom kumulacji „Przeładowania”, maksymalnie do 4 ładunków. Każdy ładunek „Przeładowania” zwiększa obrażenia zadawane przez kolejny „Tajemny Wybuch” o 1d8, lecz podwaja także koszt Energii tej zdolności. Użycie Tajemnych Pocisków usuwa wszystkie ładunki „Przeładowania” i przywraca 2d(obecna ilość ładunków) Energii. Niepowodzenie w rzucie na „Tajemny Wybuch” usuwa wszystkie obecne ładunki.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Przyspieszenie Fazowe",
      description:
        "Zwiększa Zręczność (AGY) Maga o 3. Kiedy rzucisz „Tajemny Wybuch” lub „Tajemne Pociski”, masz możliwość wykonania jednej akcji „Ruch” jako akcji darmowej.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Pryzmat Arkanum",
      description:
        "[Wymagania: zdolności „Tajemne Pociski”, „Tajemny Wybuch”, „Lodowy Pocisk”, „Kula Ognia”] Wytwarzasz na wybranym polu magiczny pryzmat, który przekształca magię tajemną. Posiada on 12 Życia, 3 odporności na magię i ma rozmiar mały. Możesz rzucić na pryzmat „Tajemne Pociski”, by oprócz zadania mu obrażeń spowodować, że każdy trafiony pocisk zmieni się kolejno w „Tajemny Wybuch”, „Lodowy Pocisk”, i „Kulę Ognia”, rzucane z miejsca pryzmatu. Te zaklęcia objęte są wszelkimi efektami pasywnymi maga. W przypadku dodatkowych instancji obrażeń, kolejność się powtarza (po Kuli Ognia rzucany jest Tajemny Wybuch). Jednocześnie istnieć może maksymalnie 1/20 INT pryzmatów.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Większe tajemne pociski",
      description:
        "[Wymagania: zdolność „Tajemne pociski”] Pasywna: Jeśli cel „Tajemnych Pocisków” lub „Większych Tajemnych Pocisków” ma 4 punkty Pancerza lub więcej, wartość jego Pancerza względem tych zdolności liczy się jako 3. Aktywna: Mag wystrzeliwuje w cel trzy potężne magiczne pociski. Za każdy trafiony pocisk [wykonano rzut na obrażenia], Mag regeneruje 2 punkty Energii. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Ewokacja",
      description:
        "Dzięki mistrzostwu w swojej dziedzinie, Czarodziej potrafi wyczuć subtelny przepływ Mocy Tajemnej przez otaczający go świat. Raz na godzinę, Mag może wykonać rytuał, który przywraca mu wartość zasobów energii równą jego INT.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Portal",
      description:
        "[Wymagania: zdolność „Teleportacja”, >/= 40 INT] Najpotężniejsze zaklęcie translokacji. Mag otwiera portal do wybranej przez siebie, odwiedzonej już lokacji. Przez owe przejście może przejść każdy (działa w obie strony). Portal może pozostać otwarty maksymalnie przez 1 minutę. Po zamknięciu Portalu Mag rzuca dodatkowo 1d12 – jeśli wynik rzutu będzie równy lub mniejszy niż ilość użyć „Portalu” w ciągu ostatniego dnia, zdolności tej nie będzie można użyć przez kolejne 4+1d4 godziny. Portal stanowi wir energii tajemnej, przez środek którego można dostrzec bardzo rozmyty obraz strony przeciwnej – wszystkie testy na spostrzegawczość na dostrzeżenie czegoś przez portal odbywają się z modyfikatorem -40, a nawet w razie sukcesu pozyskane informacje są dość ogólnikowe. Koszt utworzenia portalu różni się w zależności od dystansu (poszczególne dystanse opisano jako „stopnie” – im większy zasięg, tym wyższy stopień, a co za tym idzie większy koszt energii, większa szansa na otępienie, jak również ewentualne wymaganie wykorzystania dodatkowych zasobów. W czasie, gdy portal jest otwarty, Energia Maga nie regeneruje się, ani nie może zostać przywrócona. Osoba przechodząca przez portal musi wykonać rzut na Koncentrację lub Wytrzymałość (wybór rzucającego, z odpowiednim modyfikatorem zależnym od stopnia zdolności). Jeśli go nie zda, jest otumaniona od nadmiaru Energii Magicznej zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. W najbliższym okresie czasu osoba taka, będzie posiadała karę -10 do wszystkich testów. Czas efektu kumuluje się w przypadku kolejnych porażek w teście.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Skupienie Magii",
      description:
        "Pasywna: Zapewnia dodatkowo 1 Punkt Przygotowania. Aktywna: Mag skupia magię tajemną zwiększając swoją szansę na trafienie krytyczne o 1+1/10 INT %. Trafienie krytyczne wpływa na zdolności Maga – zamiast jednak zwiększać wartość obrażeń do 150%, zapewnia w przypadku rzucenia zdolności w ich zakresie bonus do obrażeń (tej zdolności) o wartości +3, a w przypadku zdolności typu „grad”, zwiększa ilość instancji o 1.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MOCY TAJEMNYCH",
    },
    {
      name: "Moc Runiczna",
      description:
        "Rycerz Śmierci zyskuje dodatkowy zasób w postaci Mocy Runicznej [MR]. Postać może mieć maksymalnie 6 punktów tego zasobu. Każdą walkę zaczynasz z połową maksymalnej Mocy Runicznej. Na koniec każdej tury walki generujesz 1 punkt Mocy Runicznej.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Głód Ostrza",
      description:
        "Kiedy trafiasz wroga krytycznie, możesz dopłacić 2 punkty Mocy Runicznej, by zadać mu dodatkowo 1d8+1/20 SPT obrażeń przebijających [Śmierć] (obrażenia liczą się jako osobny efekt natychmiastowy). Zadaje 3-krotnie więcej obrażeń, jeśli cel traci przytomność, a jeśli cel umrze od tego ciosu, przywracasz sobie 2 punkty Mocy Runicznej.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Studnia Dusz",
      description:
        "Rycerz Śmierci uczy się kontrolować Energię dusz zmarłych. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Krwawy Pakt",
      description:
        "Rycerz Śmierci może rzucać swoje zdolności za koszt punktów Życia (zamiast Energii). Koszt jest w tym przypadku zwiększony o jedną (1) jednostkę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Oczy Ciemności",
      description:
        "[Brak kosztu PU; Wymagania: poziom 7] Pozwala na dostosowanie oczu postaci do widzenia w absolutnej ciemności. Przez kolejne 10 minut, możesz widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Ożywienie zwłok",
      description:
        "Przelewasz w pobliskie zwłoki zebraną Moc Runiczną, powołując je do służby jako Ożywione Zwłoki. Są mało stabilne i rozpadają się po niedługim czasie. Jeśli masz wystarczającą ilość zasobów, możesz wskrzesić na raz nawet 2+1/20 SPT zwłok [szansa na sukces akcji zmniejszona o 5 za każde dodatkowe zwłoki jakie chcesz reanimować].",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Sekrety zza Grobu",
      description:
        "Daje dostęp do Drzewka talentów Rycerza Śmierci. Gracz sam wybiera, z którego z Drzewek (swojego czy Rycerza Śmierci) talent wybierze na danym poziomie. Możliwa jest zmiana do 2 wcześniej wybranych talentów w przypadku, jeśli wybór Ścieżki Rycerza Śmierci wystąpił po poziomie 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Mroczna Sztuka Kontroli Zmarłych",
      description:
        "[Brak kosztu PU; Wymagania: poziom 5, zdolność „Ożywienie zwłok (aktywna)”] Zyskujesz możliwość ożywienia zwłok w sposób alternatywny. Możesz sprawić, by zwłoki nie rozpadały się po upływie 10 minut, a zamiast tego utrzymywały się dopóki Rycerz Śmierci jest przytomny. Za każde przywołane w ten sposób Ożywione Zwłoki, maksymalna Energia Rycerza Śmierci jest zmniejszona o 2. Po zniszczeniu Ożywionych Zwłok, Maksymalna Energia wraca do normy, jednak Energia obecna pozostaje na swoim poziomie. Możesz kontrolować w ten sposób maksymalnie 1+1/5 poziomu Ożywionych Zwłok.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Wstęga Śmierci",
      description:
        "Wysyłasz we wroga pocisk Energii, która zadaje mu obrażenia prawdziwe i przywraca Ci ilość punktów Życia równą zadanym obrażeniom.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Cios Śmierci",
      description:
        "Wzmacniasz swój kolejny atak podstawowy mrocznymi mocami. Trafienie tym ciosem sprawia, że przywracasz sobie 2 punkty Życia i Energii. Szansa na trafienie krytyczne tego ciosu jest zwiększona o 15%. Jeśli cios trafi krytycznie, otrzymasz dodatkowo Osłonę o wartości 1/15 SPT + 1/15 STA do początku swojej następnej tury (jeśli objęty już jesteś osłoną, zwiększy się ona o tę wartość). Można użyć maksymalnie raz na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Ręka Cieni",
      description:
        "Próbujesz przyciągnąć do siebie cel (duży lub mniejszy) wbrew jego woli. Wykonujesz przeciwstawny rzut na szansę zdolności przeciw „Wytrzymałości” celu. Za każdy stopień przewagi w teście, przyciągasz przeciwnika o 1j. w twoją stronę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Zamarznięte Pustkowia",
      description:
        "Otaczasz się lodowatą wichurą. Wszystkie istoty na sąsiednich polach otrzymują na początku swojej tury obrażenia przebijające. Jeśli otrzyma jednorazowo 4 lub więcej obrażeń od tej zdolności, jego szansa na sukces kolejnej akcji spada o 10. Utrzymuje się maksymalnie 3 tury (licząc od kolejnej tury rycerza, do końca ostatniej tury).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Unicestwienie",
      description:
        "Postać wyprowadza bezwzględny cios w walce wręcz, który jest niemożliwy do zniweczenia blokiem czy reakcją. Każdy trafiony atak podstawowy (wykonano rzut na obrażenia) zwiększa szansę na sukces najbliższego użycia tej zdolności o +5, jak również zmniejsza koszt jej Energii o 1 (bonusy mijają po 1 minucie bez wyprowadzenia ataku podstawowego).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Tarcza Antymagiczna",
      description:
        "Kiedy twoje życie spadnie poniżej 25% wartości maksymalnej, otrzymujesz Tarczę Antymagiczna. Tarcza może pochłonąć wszystkie obrażenia magiczne (łącznie z prawdziwymi) do wartości 10+1/5 SPT, jak również chroni przed efektami kontroli tłumu. Utrzymuje się do początku następnej tury Rycerza Śmierci. Może aktywować się raz na godzinę.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Wir Śmierci",
      description:
        "[Wymagania: zdolność „Walka oburącz”; STR >= 35] Modyfikator obrażeń twoich ataków bronią jednoręczną do walki wręcz korzystającej z Siły rośnie do +1/15 STR [zamiast być równy +1/20 STR]. Jeśli korzystasz z dwóch broni jednoręcznych, możesz zwiększyć koszt Ciosu Krzyżowca o 2 Energii, by ten objął swoim efektem ataki obiema z broni.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Cios Rycerza Śmierci",
      description:
        "Twój „Cios Krzyżowca” otrzymuje jeden z bonusów [zależny od bonusu ze ścieżki poziomu 11-tego]: Moc Krwi – „Cios w Serce”: Jeśli atak wzmocniony „Ciosem Krzyżowca” trafi cel [nie zostanie sparowany lub zablokowany], Rycerz Śmierci regeneruje 1 punkt Życia (2 punkty Życia w przypadku broni dwuręcznej). Trafienie krytyczne atakiem podstawowym wzmocnionym „Ciosem Krzyżowca” przywraca dodatkowo 1 punkt Życia. Moc Mrozu – „Mroźny Cios”: Usuwa koszt Energii „Ciosu Krzyżowca”. Jeśli cel trafiony „Ciosem Krzyżowca” opuści twoją strefę kontroli, możesz wyprowadzić w niego atak okazji bez kosztu reakcji. Jeśli cel zostanie trafiony tym atakiem okazji, zatrzyma się, a jego prędkość ruchów do początku jego następnej tury zostanie ustawiona na 0 (o ile jest duży lub mniejszy). Moc Nieczysta – „Cios Plagi”: Cios Krzyżowca staje się akcją darmową, której użycia można podjąć jedynie raz na turę, a szansa na sukces zdolności jest mniejsza o 10. Zmniejsza bonus do obrażeń zapewniany przez „Cios Krzyżowca” o 1. Trafiony atak wzmocniony „Ciosem Krzyżowca” przywraca Rycerzowi Śmierci 1 punkt Energii.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Runy Śmierci",
      description:
        "Pasywna: Zwiększa maksymalną ilość Mocy Runicznej o 4. Za każdym razem, kiedy w promieniu 10 j. ginie istota (posiadająca duszę), generujesz dodatkowy punkt (1) Energii Runicznej. Aktywna: Chwytasz duszę wroga który stracił przytomność jednak nadal żyje, zadając jej dotkliwe obrażenia przebijające. Można użyć 1 raz na cel na dzień.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Zbeszczeszczające Objęcia",
      description:
        "Zdolność „Konsekracja” otrzymuje jeden z bonusów [zależny od bonusu ze ścieżki poziomu 11-tego]: Moc Krwi – „Zagotowanie Krwi”: zdolność „Konsekracja” nie jest już zdolnością działającą na obszar (4), a zamiast tego jest zdolnością typu rozbłysk (która działa jednak jedynie na wybrane przez Rycerza Śmierci cele). Czas rzucania „Konsekracji” zostaje skrócony do 0,5 tury, a jej koszt zmniejszony o 1 Energii za każdy trafiony cel. Każda istota trafiona „Konsekracją” zwiększa obrażenia kolejnego trafionego ataku podstawowego o +1 (efekt kumuluje się do maksymalnie +5 i utrzymuje się do 1 minuty). Moc Nieczysta – „Śmierć i Rozkład”: zwiększa obszar „Konsekracji” do obszarowe (7). Wszystkie cele, które otrzymały obrażenia od zdolności otrzymują na początku 3 swoich kolejnych tur 1/15 SPT punktów obrażeń prawdziwych (kolejne nałożenia efektu odświeżają czas działania, wartość obrażeń natomiast nie kumuluje się). Zmniejsza koszt Energii „Konsekracji” o 2 punkty.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Natarcie Lodowca",
      description:
        "[Wymagania: zdolności „Walka oburącz”, „Moc Mrozu”; umiejętność zaawansowana Sztuka Magiczna (2)] Trafienie pojedynczego wroga przy pomocy ataku podstawowego dwa razy w przeciągu tury (wykonane zostały rzuty na obrażenia), powoduje generację 1 ładunku „Lodowych Sopli”.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Nieczysta Aura",
      description:
        "Wrogowie, którzy sąsiadują z Rycerzem Śmierci, mają swój Pancerz zredukowany o 1. Sojusznicy, którzy sąsiadują z Rycerzem Śmierci, regenerują pasywnie 1 punkt Życia na początku swojej tury. Efekt działa dopóki Rycerz Śmierci jest przytomny.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Mroczne Porażenie",
      description:
        "Zdolność „Święte Porażenie” otrzymuje jeden z bonusów [zależny od bonusu ze ścieżki poziomu 11-tego]: Moc Mrozu – „Ugryzienie Zimy”: zdolność „Święte Porażenie” zadaje obrażenia zwiększone o 1/15 INT, ale koszt jej użycia wzrasta o 1 Energii. Jeśli cel zdolności jest spowolniony, zdolność ma 40% szansy na zadanie 150% obrażeń i wygenerowanie dodatkowego ładunku „Lodowych Sopli” (rzut na sukces zdolności w zakresie od 01 do 40). Zdolności można użyć z sukcesem nie częściej niż raz na 3 tury. Moc Nieczysta – „Fala Zarazy”: wartość Pancerza celu trafionego przez „Święte Porażenie” (wykonany rzut na obrażenia) zostaje zmniejszona o 1 do początku kolejnej tury Rycerza Śmierci [redukcja Pancerza nalicza się po otrzymaniu obrażeń, więc nie obejmuje jeszcze obrażeń od tej zdolności). Na początku swojej kolejnej tury cel trafiony przez „Święte Porażenie” otrzyma 1d4+1/10 poziomu obrażeń prawdziwych. Zdolności można użyć z sukcesem nie częściej niż raz na 3 tury.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Ostateczne Unicestwienie",
      description:
        "Zdolność „Unicestwienie” otrzymuje jeden z bonusów [zależny od bonusu ze ścieżki poziomu 11-tego]: Moc Krwi – „Rzeźnia”: jeśli cel został trafiony „Unicestwieniem” (wykonano rzut na obrażenia), Rycerz Śmierci odzyskuje 1d6 punktów Życia (wartość z kości z rzutu na obrażenia zdolności). Moc Mrozu – „Okrutny Mróz”: „Unicestwienie” może zostać jako akcja darmowa wzmocnione zdolnością „Cios Krzyżowca” . Cel trafiony „Unicestwieniem” (wykonano rzut na obrażenia) zostaje spowolniony (2,1).",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Ścieżka Mrozu",
      description:
        "Otacza Cię przeraźliwe Zimno. Na okres działania zdolności zamrażasz całą wodę w promieniu 3 jednostek od siebie. W przypadku zamrażania powierzchni większych akwenów, grubość pokrywy lodowej wynosi 1 metr.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "CZARNA KSIĘGA ŚMIERCI",
    },
    {
      name: "Kolekcjoner Dusz",
      description:
        "Za każdym razem, gdy Nekromanta zadaje obrażenia magiczne celowi, generuje on 1 Fragment Duszy. Jeśli w promieniu 15+1/10 SPT j. zginie przeciwnik, który był wcześniej zraniony przez Nekromantę, generuje to dodatkowo 2 Fragmenty Duszy. Maksymalnie można być w posiadaniu ilości Fragmentów Duszy równej swojemu Maksymalnemu Życiu. Po walce, Nekromanta może uwolnić wszystkie Dusze lub je zatrzymać, lecz wtedy jego Punkty Przygotowania ani Kondycja nie ulegają regeneracji.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Wejrzenie w cienie",
      description:
        "[Brak kosztu PU; Wymagania: >45 SPT] Zdolność pozwala na dostosowanie oczu do widzenia w absolutnej ciemności. Przez kolejne 10 minut, cel może widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Ożywienie zwłok",
      description:
        "Przelewasz w pobliskie zwłoki czarną magię, powołując je do służby jako Ożywione Zwłoki. Są mało stabilne i rozpadają się po niedługim czasie. Jeśli masz wystarczającą ilość zasobów, możesz wskrzesić na raz nawet 2+1/20 SPT zwłok [szansa na sukces akcji zmniejszona o 5 za każde dodatkowe zwłoki jakie chcesz reanimować].",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Tarcza Dusz",
      description:
        "Używasz swoich mocy, by umieścić istotę częściowo w Krainie Cieni. Daje jej to szansę na całkowite zablokowanie obrażeń.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Pocisk Cienia",
      description: "Wystrzeliwujesz we wroga pocisk mroku.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Mroczna Sztuka Kontroli Zmarłych",
      description:
        "[Brak kosztu PU; Wymagania: poziom 5, „Ożywienie zwłok (aktywna)”] Zyskujesz możliwość ożywienia zwłok w sposób alternatywny. Możesz sprawić, by zwłoki nie rozpadały się po upływie 10 minut, a zamiast tego utrzymywały się dopóki Nekromanta jest przytomny. Za każde przywołane w ten sposób Ożywione Zwłoki, maksymalna Energia Nekromanty jest zmniejszona o 2. Po zniszczeniu Ożywionych Zwłok, Maksymalna Energia wraca do normy, jednak Energia obecna pozostaje na swoim poziomie. Możesz kontrolować w ten sposób maksymalnie 1+1/5 poziomu Ożywionych Zwłok.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Studnia Dusz",
      description:
        "Nekromanta uczy się kontrolować Energię dusz zmarłych. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Kamień Duszy",
      description:
        "Zamykasz energię życiową istoty w postaci kryształu. Można go użyć w celu przywrócenia sobie punktów Energii. Wymaga przeprowadzenia rytuału na istocie rozumnej posiadającej duszę. Nie można mieć przy sobie więcej niż 1+1/10 Poziomu kamieni Duszy naraz. Wytworzenie:",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Pocisk Śmierci",
      description:
        "Wystrzeliwujesz we wroga pocisk z energii dusz. Można użyć raz na 3 tur.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Więzienie ciała",
      description:
        "Wykorzystujesz swoje moce, by powstrzymać Duszę istoty od opuszczenia ciała. Życie istoty może spaść do wartości ujemnych (przekraczając nawet próg śmierci). Istota traci przytomność lub umiera w takich sytuacjach dopiero, gdy Nekromanta przestanie podtrzymywać tę zdolność [przerwie lub zawiedzie w teście na szanse].",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Niewrażliwość Nieumarłych",
      description:
        "Przywoływani przez Ciebie nieumarli stają się potężniejsi. Otrzymują +1 punkt Pancerza, a ich Życie i Energia rosną o 1/20 INT.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Udręczone Fragmenty",
      description:
        "Jeśli jesteś w posiadaniu co najmniej 6 fragmentów Dusz, na koniec tury przywracasz sobie 1 punkt Życia lub Energii [Nekromanta sam wybiera].",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Wir Krainy Cieni",
      description:
        "Otacza Cię mroczna moc nekromancji. Wszystkie istoty w promieniu 10 j. od Ciebie muszą wykonać darmowy test na „Koncentrację”. Jeśli nie zdadzą, otrzymują obrażenia o wartości 1d8+1/10 SPT, jeśli zdadzą natomiast, obrażenia te są zmniejszone o połowę. Istoty nieprzytomne automatycznie nie zdają tego testu i otrzymują od tej zdolności 300% obrażeń. Zdolność można użyć raz na 4 tury w razie sukcesu lub za 2 tury w razie porażki. Zdolność nie zadaje obrażeń Nieumarłym, zaś Demony, Istoty Pustki i Konstrukty automatycznie zdają test na „Koncentrację”.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Filakterium",
      description:
        "Mistrz Nekromancji może wytworzyć obiekt, który ochroni go przed wizją niechybnego zgonu. W momencie śmierci Nekromanty, zostanie od wskrzeszony jako potężny Lisz. Pojawi się w miejscu pozostawienia przez siebie Filakterium. Filakterium jest powiązane z duszą Nekromanty, aktywuje się niezależnie od dystansu dzielącego postać od obiektu, o ile oboje przebywają w tym samym wymiarze lub dusza Nekromanty nie zostanie pochwycona. Wykonanie Filakterium wymaga drogocennych składników: 2x Serce Magii/6x Magiczny Kryształ, przetopionego czystego złota (o wartości 25 złotych monet). Filakterium rozładowuje się przy aktywacji [można je doładować wykorzystując 1x Serce Magii/2x Magiczny Kryształ]. Obiekt ten waży 10 jednostek. Po wskrzeszeniu się przy pomocy Filakterium (po raz pierwszy), dotyka cię efekt z tabeli, lecz zyskuje zamiast tego poniższą zdolność pasywną [jeśli już umarłeś, tracisz zdolność „Nieumarły” i zyskujesz poniższą zdolność]:  „Lisz” – postać Lisza to jedynie szkielet, a więc nie posiada Żywotności (STA). Wszystkie testy i współczynniki, których składową jest Żywotność, opierają się zamiast tego na średniej wartości Charyzmy i Ducha (1/2 CHA + 1/2 SPT). Nie musi jeść, pić, spać, czy też oddychać, a spożywanie pokarmów nie przynosi żadnych korzyści. Zmniejsza zasięg Ruchu, Szarży i Biegu o 1. Jeśli kontrolujesz co najmniej 6 Fragmentów Dusz, obrażenia zadawane przez twoje Istoty Przywołane rosną o 1. Dodatkowo, im dłużej jesteś Liszem, tym większą moc zyskujesz, Zyskujesz dodatkowe bonusy co kilka poziomów względem zyskania zdolności [„Awanse” na kolejne poziomy].  Przyzwyczajenie do ruchu eterycznego (2 Awanse): usuwa karę do zasięgów Ruchu, Szarży i Biegu zapewniają przez zdolność „Lisz”.  Generał Umarłych (4 Awanse): jeśli kontrolujesz co najmniej 6 Fragmentów Dusz, zwiększa zasięg ruchów wszystkich twoich istot przywołanych o +1/+1/+3.  Arcylisz (6 Awansów): otrzymujesz jednorazowo +5 do dwóch wybranych Cech. Otrzymujesz jednorazowo +2 PU. Otrzymujesz dodatkowy bonus zależny od twojej klasy: - „Mistrz Potępionych” (Mag) – Ty, jak również wszystkie istoty przez Ciebie przywołane otrzymują +1 Odporności na Magię. Otrzymujesz zdolność „Sieć Myśli” oraz możliwość wyboru 2 innych zdolności 1-wszego poziomu z Księgi Cienia Kapłana. Możesz stale łączyć się w „Sieci Myśli” ze swoim Panem, niezależnie od odległości was dzielącej. - „Prawda Boga Śmierci” (Kapłan) – zdolności z Księgi Cieni Kapłana powodują wytworzenie 1 dodatkowego „Fragmentu Duszy”, jeśli zadały obrażenia przynajmniej 1 celowi. - „Tarcza Splugawionych Dusz” (Szaman) – jeśli użyjesz na sobie „Tarczy Dusz”, jej efekt nie kończy się, dopóki nie utracisz przytomności lub sam jej nie wyłączysz (0,5 tury, pewne). - „Wysłannik Krainy Cieni” (Druid) – wszyscy wrogowie w promieniu 25 j. mają szansę na sukces reakcji oraz Odwagę zmniejszone o 10. - „Herald Rozkładu” (Czarnoksiężnik) – zwiększa obrażenia i bonus do obrażeń „Niestabilności Dusz” odpowiednio do 4d4 oraz 3+1/20 INT. „Wir Krainy Cieni”może zostać teraz użyty raz na 3 tury, a w przypadku porażki można użyć w kolejnej turze.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Straż Przyboczna",
      description:
        "Możesz stale kontrolować dodatkowo 3 Ożywione Zwłoki swoją „Mroczną Sztuką Kontroli Zmarłych (pasywna)”. Jeśli posiadasz „Armia Szkieletów”, jeden Szkielet z tej puli może być „Rozrywaczem” lub „Magiem”.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Mroczne Wskrzeszenie",
      description:
        "Opanowujesz do Perfekcji sztukę animacji ciał. Więzisz pierwotną Duszę użytkownika z powrotem w jego Ciele. Można dopłacić 1 jednostkę Pyłu Magicznego i zamknąć Dusze poległej istoty w innym ciele. Po wskrzeszeniu celu przy pomocy tej zdolności, dotyka go efekt z tabeli, lecz zyskuje zamiast tego poniższą zdolność (chyba, że posiada już zdolność „Wola Nieumarłego”, „Lisz” lub „Nieumarły Rycerz”):  „Wola Nieumarłego” – kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących Punktów Życia. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Armia Szkieletów",
      description:
        "Kiedy przywołujesz Ożywione Zwłoki, możesz (za dopłatą 1 punktu Energii za sztukę) wybrać jeden z dwóch zaawansowanych wariantów: Szkielet Rozrywacz lub Szkielet Mag. Wśród Ożywionych Zwłok zapewnianych przez „Mroczną Sztukę Kontroli Zmarłych (pasywna)”, może być obecnych 1/10 poziomu tych zaawansowanych wariantów. Ożywiona Ręka (pasywna) [Brak kosztu PU] [Brak kosztu PU; Wymagania: „Ożywienie zwłok (aktywna)”] Kiedy przywołujesz Ożywione Zwłoki, możesz (za dopłatą 1 punktu Energii) przywołać dodatkowo Ożywioną Rękę, która będzie twoim wiernym przywołańcem rozmiaru małego. Ożywiona Ręka nie wlicza się do limitu „Ożywienia Zwłok”, jednak można posiadać przywołaną jedynie 1 rękę na raz. Ręka utrzymuje się do czasu jej zniszczenia, lub utraty przytomności/śmierci przywołującego.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Kościany Wierzchowiec",
      description:
        "Przelewasz magię w okoliczne szczątki zwierzęcia tworząc Kościanego Wierzchowca, które może być twoim Wierzchowcem (o ile spełnia wymagania). Jego wzrok jest twoim wzrokiem. Rumak nie pozwala innym istotom, by go ujeżdżały, chyba, że Nekromanta wydał mu inne polecenie. Typ rumaka to Elitarny Bojowy, wielkości odpowiadającej zwierzęciu za życia. Jego Kondycja jest nieskończona, Odwaga pewna, a wszystkie statystyki podstawowe oraz szanse są zwiększone o 5. Gdy Rumak zostaje zniszczony, maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "ZAKAZANA KSIĘGA NEKROMANCJI",
    },
    {
      name: "Wypalone Oczy",
      description:
        "Wizje Legionu otworzyły Ci umysł, lecz pozbawiły wzroku. Nauczyłeś się jednak kontrolować Energię Fel, by móc spoglądać na świat za pomocą magii. Twoja bazowa Percepcja (PER) spada o 15. Za każdy wykupiony poziom umiejętności „Wyczucie Aury”, twoja Percepcja rośnie o 10. Zyskujesz widzenie w Całkowitej Ciemności na 20 j., ale nie rozpoznajesz kolorów – cały świat postrzegasz w odcieniach zieleni.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Ślad Duszy",
      description:
        "[Brak kosztu PU; Wymagania: SPT >= 30, umiejętność podstawowa „Sztuka Przetrwania (2)”] Ataki i zdolności Łowcy Demonów ranią też duszę celu. Pozostawia po sobie ślad niczym krwawienia, który jest w stanie wyczuć Łowca Demonów, nawet z odległości wielu kilometrów. Tropienie celu, który był przez Ciebie zraniony w okresie do 7 dni staje się łatwiejsze. Szansa na sukces umiejętności rośnie o 1/2 SPT, lub SPT jeśli cel był demonem.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce (jako akcja darmowa, do końca tury). Dodatkowy atak może wystąpić maksymalnie raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Aura Płomieni",
      description:
        "Otaczasz się Aurą Płomieni, która na koniec tury zadaje obrażenia prawdziwe wszystkim istotom wokół Ciebie.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Wzmocnienie Postrzegania",
      description:
        "Wypuszczasz w otaczające Cię środowisko Falę Fel, polepszając twój „wzrok” wobec wszystkich obiektów i istot w zasięgu jej wpływu. Do końca tury, twoja szansa na trafienie wrogów przy pomocy ataku podstawowego jest większa o 10+1/10 INT. Niepowodzenie na rzucie pochłania cały koszt Energii. Można używać by wykryć Ukryte cele w zasięgu. Można użyć raz na turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Wieczne Łowy",
      description:
        "Daje dostęp do Drzewka talentów Łowcy Demonów. Gracz sam wybiera, z którego z Drzewek (swojego czy Łowcy Demonów) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Ostrza Wyrzeczeń",
      description:
        "Bonus ataku do broni dwuręcznych zmienia się na 1/10 STA, a jednoręcznych na 1/20 AGY (zamiast poprzedniego modyfikatora do obrażeń z cechy). Rzucenie zdolności sprawia, że twój kolejny skuteczny atak podstawowy (zadano obrażenia) zada dodatkowo 1d4-1+1/20 INT obrażeń [nie kumuluje się].",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Szarża Nienawiści",
      description:
        "Podczas wykonywania „Szarży”, masz możliwość użyć jednej zdolności (o czasie rzucania 0,5 tury) jako akcji darmowej z podwojonym kosztem Energii. Szansa na sukces tej zdolności, spada o 20.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Klątwa Słabości",
      description:
        "Osłabiasz wroga swoją magią. W najbliższej turze, wszystkie jego obrażenia będą zmniejszone o 1+1/5 poziomu. Można objąć jeden cel nie częściej niż raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Mrok z Wnętrza",
      description:
        "[Wymagania: poziom 10] Łowca Demonów zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:  Mistrzostwo Zniszczenia – zwiększa szansę na trafienie krytyczne postaci o 3%, a jej Inteligencję (INT) o +4. Kiedy użyjesz z sukcesem zdolność typu „Pocisk” lub „Natychmiastowe” możesz dopłacić 2 punkty Energii i 1 Kondycji, by zwiększyć jej obrażenia o 1d4.  Mistrzostwo Cierpienia – zwiększa maksymalne Życie postaci o 10. Cele objęte twoją „Agonią” lub „Zepsuciem” zadają Ci obrażenia zmniejszone o 1 punkt (ze wszystkich źródeł) [jeśli cel jest objęty obydwoma efektami, wartość otrzymywanych obrażeń jest zmniejszona o 2].  Postrach Wirującej Otchłani – zwiększa Walkę Wręcz (WS) postaci o +3, a jej Umiejętności Magiczne (UM) o +5. Na początku walki możesz wydać 3 punkty Energii, by zwiększyć swoją Szybkość na czas jej trwania o +4.  Strzelec wyborowy – zwiększa Strzelectwo (BS) postaci o 4. Trafienie krytyczne strzału podstawowego skraca czas użycia kolejnej akcji „Celowanie” o 0,5 tury [skrócenie czasu użycia kumuluje się].  Mistrz Przetrwania – zwiększa Zręczność (AGY) postaci o 3. Utrata przytomności lub śmierć celu twojego ataku podstawowego w twojej turze pozwala wykonać natychmiastową, darmową akcję „Szarża” w cel w zasięgu, o koszcie Kondycji zwiększonym o 3.  Władca Bestii – zwiększa maksymalne Życie zwierzęcego towarzysza o 5. Po akcji „Szarża” lub „Bieg”, towarzysz otrzymuje dodatkową reakcję do wykorzystania do swojej następnej tury.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Esencja Demona",
      description:
        "[Brak kosztu PU; Wymagania: poziom 22, „Mrok z Wnętrza”] „Forma Demona” zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:  Mistrzostwo Zniszczenia – kiedy znajdujesz się w „Formie Demona”, obrażenia wszystkich twoich zdolności rosną o +2, a twoja szansa na trafienie krytyczne rośnie o +2%.  Mistrzostwo Cierpienia – „Forma Demona” zapewnia +1d4 Pancerza (zamiast +1), a koszt Kondycji wejścia w nią zostaje usunięty.  Postrach Wirującej Otchłani – kiedy znajdujesz się w „Formie Demona” wykonanie akcji „Ruch”, „Szarża” lub „Bieg” zapewnia dodatkową reakcję do początku następnej tury.  Strzelec wyborowy – kiedy znajdujesz się w „Formie Demona”, zasięg i obrażenia twojego strzału podstawowego wzrastają o 2.  Mistrz Przetrwania – kiedy znajdujesz się w „Formie Demona” i używasz dwóch broni jednoręcznych, użycie „Ciosu Mangusty” nakłada wzmocnienie jednocześnie na obie bronie. Jeśli używasz broni dwuręcznej, zwiększa bonus do obrażeń „Ciosu Mangusty” do +1/8 AGY.  Władca Bestii – kiedy twój towarzysz znajduje się w „Zwierzęcej Formie Demona”, zyskuje 2 Pancerza, a jego zasięg ruchów zwiększa się o +1/+2/+2.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Promień Zagłady",
      description:
        "Wystrzeliwujesz promień Fel, który zadaje obrażenia wszystkim w linii. W pierwszej turze zbierasz w sobie Energię, natomiast w kolejnych turach zadajesz wszystkim celom w ustalonej przez Ciebie wcześniej linii dotkliwe obrażenia. Istoty duże i większe, przez które promień przechodzi na wylot otrzymują 150% obrażeń. Przemieszczenie się przerywa efekt podtrzymania.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Nova Spaczenia",
      description:
        "Zbierasz wokół siebie Energię Fel, która zwiększa twój Pancerz o 1 do początku następnej tury. Na początku twojej następnej tury Upadła Magia uwalnia się i zadaje obrażenia wszystkim istotom wokół ciebie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Wola Łamiąca Przeznaczenie",
      description:
        "[Wymagania: poziom 7] Kiedy używasz punktu przeznaczenia, rzucasz na nowy wynik 2 razy i wybierasz korzystniejszy rezultat. Awanse (5): Zyskujesz dodatkowy Punkt Przeznaczenia.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Serce Demona",
      description:
        "W twojej Piersi płonie ogień Fel. Za każdym razem, kiedy otrzymujesz obrażenia, żywi się on twoim Życiem. Jeśli w ciągu walki utraciłeś 20 punktów Życia, wyzwalasz wokół siebie wybuch, który zadaje 1d6 prawdziwych obrażeń wszystkim sąsiadom (rozbłysk) i regenerujesz 1d4-1 punktów Energii. Efekt może aktywować się wielokrotnie w ciągu walki.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Demoniczny Pęd",
      description:
        "Kolejna akcja „Bieg” (w tej turze) wymaga jedynie 0,5 tury. Można użyć raz na turę. Kolejny atak podstawowy po wykonaniu tej akcji „Bieg” zyskuje bonusy jednakowe, jak te zapewniane przez Szarżę.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Ostrzał Spaczonej Magii",
      description:
        "Wystrzeliwujesz w cel serię pocisków z energii Fel. Jeśli co najmniej 3 z nich zadadzą obrażenia celowi (wykonano rzut na obrażenia), możesz wyprowadzić w ten cel darmowy atak podstawowy (w tej lub następnej turze). Za każdym razem, kiedy zadajesz obrażenia atakiem podstawowym (wykonano rzut na obrażenia), zmniejsza koszt Energii kolejnego „Ostrzału Spaczonej Magii” o 1 (efekt resetuje się po minucie poza walką).",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Cięcia Chaosu",
      description:
        "Skaczesz pomiędzy celami będącymi w zasięgu, wykonując w każdego z nich ataki podstawowe (osobny rzut na trafienie za każdy atak). Można zaatakować w ten sposób maksymalnie 1+1/10 AGY celów. Nie można skoczyć ponownie do tego samego celu podczas jednego użycia. Skoki nie generują ataków okazji. Zasięg skoku liczy się do celu najbliższego ataku (pierwszy atak od siebie, kolejne od poprzedniego celu). Można doskakiwać do celów obok których nie ma wolnego pola, o ile pozostaje nad nim przestrzeń, zdolna pomieścić użytkownika. Ostatni cel zdolności musi mieć obok siebie wolne pole.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Demoniczny Skok",
      description:
        "[Wymagania: AGY >= 30, umiejętność podstawowa „Akrobatyka (3)” lub „Atletyka (3)”] Pasywna: zwiększa zasięg „Skoku w dal” o 1/15 AGY, a „Skoku wzwyż” o 1/20 AGY. Aktywna: Postać skacze, po czym spada na ziemię w innym miejscu, zadając obrażenia wszystkim celom na obszarze rozbłysku w miejscu lądowania (można uniknąć). Demoniczny Skok nie generuje ataków okazji.",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA MAGII CHAOSU",
    },
    {
      name: "Pocisk Krwi",
      description:
        "Wystrzeliwujesz we wroga pocisk ze swojej krwi pod wielką prędkością. Zadaje 150% obrażeń celom w odległości do 3 jednostek.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Nova Krwi",
      description:
        "Uwalniasz rozbłysk swojej krwi, który zadaje obrażenia wszystkim celom wokół Ciebie.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Słowo Krwi: Karmazynowa Osłona",
      description:
        "Wyrywasz część krwi z ciała wybranej istoty. Zadajesz jej obrażenia prawdziwe, lecz jeśli w ich wyniku nie straci przytomności, zyska ona osłonę utrzymującą się przez 2 kolejne tury tej istoty. Nie można użyć na Konstruktach czy istotach przywołanych. W przypadku wielokrotnego użycia, osłona nie kumuluje się.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Ścieżka Krwawych Bóstw",
      description:
        "Daje dostęp do Drzewka talentów Krwawego Kultysty. Gracz sam wybiera, z którego z Drzewek (Kapłana czy Krwawego Kultysty) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Słowo Krwi: Równa wymiana",
      description:
        "Możesz przelać celowi w zasięgu wybraną wartość punktów Życia w przedziale od 1 do 8+1/20 SPT. Możesz również pobrać od chętnego celu punkty Życia i przelać je sobie.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Krwawe Zwierciadło",
      description:
        "Kapłan może wytworzyć na dowolnej powierzchni odbijającej światło Krwawe Zwierciadło. By to uczynić musisz pozostawić na wybranej powierzchni (z intencją) kroplę swojej krwi i w myślach wypowiedzieć modlitwę. W momencie wytworzenia, Zwierciadło jest nieaktywne. Jeśli posiadasz dwa zwierciadła, możesz je aktywować. Kiedy zwierciadła są aktywne, łączy je portal. Można obserwować otoczenie za bliźniaczym zwierciadłem (wydaje się jakby widok był delikatnie zamglony), jak również przejść w całości lub częścią ciała (np. wystawić rękę). Średnica Zwierciadła musi pozwalać na wykonanie określonego ruchu przez jego obręb. Niemożliwym jest wysłanie przez zwierciadło zdolności natychmiastowych lub pocisk, lecz uderzenia czy strzały mogą przeniknąć przez powierzchnię Zwierciadła. Nie można mieć wytworzonych więcej niż 2 Zwierciadeł na raz. Aktywowane zwierciadło utrzymuje się przez minutę, lecz można je zamknąć wcześniej darmową akcją. Raz aktywowane zwierciadła zużywają się i trzeba je wytworzyć na nowo. Wytworzenie zwierciadła",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Słowo Krwi: Karmazynowa Zaraza",
      description:
        "Wypuszczasz na obszar zatrutą krew. Wszystkie istoty na obszarze zostają zatrute i będą otrzymywać obrażenia w czasie na początku swoich tur.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Choroba Hemolityczna",
      description:
        "Zsyłasz na istotę żywą [nie: Konstrukt, Nieumarły, Demon, Istota Pustki] straszliwą chorobę. Na początku każdego dnia, Maksymalne Życie celu będzie się zmniejszało o 3. Kiedy ktoś chce oczyścić cel ze zdolności, musi wykonać przeciwstawny rzut na UM. Istota z większą liczbą stopni sukcesu wygrywa, a w przypadku wygranej Kapłana Krwi, wszystkie kolejne próby oczyszczenia choroby do końca dnia będą skutkowały otwarciem dodatkowych ran i zadaniem przeklętej istocie 2 punktów obrażeń prawdziwych. Rzucanie tej zdolności na cel wymaga wpatrywania się w niego przez przynajmniej minutę. Nie wymaga się żadnych gestów albo słów.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Krwawa Schizma",
      description:
        "Możesz używać w ciągu tury wielokrotnie akcji typu zdolność.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Desperacka Regeneracja",
      description:
        "Jeśli kończysz turę z Życiem poniżej połowy Maksymalnej wartości, regenerujesz 1 punkt Życia.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Krwawy Strumień",
      description:
        "Posyłasz strumień swojej skoncentrowanej Krwi, która zadaje obrażenia przebijając wrogów w linii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Oręż Rytualny Prałata",
      description:
        "Jeśli nosisz pełen ekwipunek pancerza lekkiego, twoje ataki podstawowe zadają obrażenia z modyfikatora z Ducha (SPT zamiast STR czy PER). Dodatkowo w zależności od rodzaju broni, zyskujesz określone bonusy: o Sztylet – trafione ataki podstawowe nakładają na swój cel klątwę, która zadaje celowi na początku jego tury 2 punkty prawdziwych obrażeń [efekt nie kumuluje się]. o Maczuga – jeśli trafisz atakiem z 4 stopniami sukcesu, atak zada obrażenia magiczne przebijające. o Miecz – sukces akcji „Parada” regeneruje Ci 1 punkt Życia. o Topór – możesz zużyć 2 punkty Życia [w kiedy cel został trafiony i nie zniweczył ataku reakcją czy blokiem], by zwiększyć obrażenia ataku o 1d6.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Krwawe Duchy",
      description:
        "Wytwarzasz 3 Upiorne Maski. Możesz użyć 0,5 tury ze swojej tury, by wydać polecenie wszystkim kontrolowanym Maskom [Maski wymagają stymulacji poleceniem co turę, inaczej pozostają nieaktywne]. Zdolności można użyć raz na 5 tur. Przywołane Maski utrzymują się przez 3 tury. Maski nie mogą oddalić się od Ciebie na więcej niż 8+1/20 CHA jednostek.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Infekcja",
      description:
        "Wybierasz cel. Na początku swojej tury będzie on otrzymywał 1 punkt prawdziwych obrażeń. Efekt utrzymuje się przez 10 tur. Kiedy istota zakażona otrzyma obrażenia inną zdolnością z Księgi Krwi, przeniesie ten efekt na wszystkie istoty na obszarze rozbłysku wokół siebie. Istoty te zostają zainfekowane na 10 tur. Rzucający Kapłan jest odporny na zainfekowanie tą zdolnością.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Krwawa Forma",
      description:
        "Kiedy otrzymujesz obrażenia, możesz przemienić się w kałużę krwi. Obrażenia, które aktywowały zdolność są zmniejszone o 50% [po redukcji przez pancerz]. Po aktywacji, jesteś w formie płynnej, w której możesz pozostać przez maksymalnie 2 kolejne tury [wyjście automatyczne na początku tury 3 od wejścia] lub wyjść w dowolnym momencie w swojej turze jako akcje darmową. Będąc w formie kałuży, nie możesz komunikować się, atakować, strzelać, używać umiejętności ani zdolności. Nie możesz zostać też wybrany jako cel ataków, strzałów i zdolności, a obrażenia od ofensywnych akcji obszarowych zostają zmniejszone o 50%. W tej formie nie zajmujesz pola, jednak żeby wyjść z tej formy musisz znajdować się na polach niezajmowanych. Jeśli efekt kończy się na polach okupowanych przez inne istoty/obiekty, Kapłan otrzymuje 2d6+4 obrażeń prawdziwych i pojawia się w najbliższej wolnej przestrzeni. Zdolność ta może się aktywować nie częściej niż raz na godzinę, maksymalnie 3 razy na dzień.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Złodziej Mojo",
      description:
        "Kiedy w promieniu do 7+1/20 CHA istota ginie lub traci przytomność, twoja Kula Krwi regeneruje sobie 6 punktów Życia (o ile jest przywołana).",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Krwawe Ożywienie",
      description:
        "Możesz wskrzesić martwą istotę – niezależnie od czasu jaki minął od jej śmierci. Do wskrzeszenia potrzebne są pozostałości ciała. Istota powraca do świata żywych mając 25% swojego maksymalnego Życia. Otrzymuje ona 1d6 Szaleństwa i efekt „Skażony”. Efekt ten można usunąć jedynie zdolnością Wskrzeszenie – jeśli cel umarł „niedawno”, wtedy powraca do życia, jeśli zaś Wskrzeszenie użyte zostanie na stare zwłoki, ożywieniec zostaje zniszczony i nie może zostać ożywiony tą zdolnością przez kolejny dzień.  „Skażony” – na koniec każdej tury, otrzymuje 1d4-1 punkty obrażeń prawdziwych [nie otrzymuje ich, kiedy jest obejmowany rytuałem zdolności „Wskrzeszenie”. Szansa na sukces wszystkich zdolności jest zmniejszona o 10. Kiedy życie istoty spada do 0, umiera ona zamiast zostać nieprzytomna.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA KRWI",
    },
    {
      name: "Krwawy Fetysz",
      description:
        "Możesz wytworzyć laleczkę-podobiznę danej istoty, która będzie z nią pewien sposób związana magicznie. Potrzebne składniki do jej wytworzenia są warte 5 srebra, lecz poza nimi potrzeba również kropli krwi wskazanej istoty. Wytworzenie laleczki zajmuje 10 minut. Przy wytworzeniu Fetysza, rzuć 2d100 i zapisz wyniki. Kiedy istota, której krew zawiera laleczka, zdaje test [wykonuje rzut d100], możesz [po zobaczeniu wyniku jej rzutu] podjąć decyzję o zamianie go na jedną z dwóch wartości wyrzuconych przy tworzeniu Fetysza – jest to twoja reakcja. Po użyciu Fetysza w ten sposób, laleczka zaczyna spalać się w niewielkim, czerwonym magicznym płomieniu – zostaje zniszczona. Możesz mieć wytworzony na raz maksymalnie 1 Krwawy Fetysz. Wytworzenie Fetysza",
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA KRWI",
    },
    {
      name: "„Herbalizm”",
      description:
        "Umożliwia poszukiwanie dzikich roślin potrzebnych do tworzenia mikstur. Poszukiwanie trwa godzinę oraz zużywa 1 punkt przygotowania. Na końcu poszukiwania należy wykonać rzut na pomyślność poszukiwań, który zdeterminuje rodzaj oraz ilość znalezionych roślin. Rodzaj roślin, jakie jest szansa zdobyć w trakcie poszukiwania, determinuje się poprzez porównanie wyniku rzutu na pomyślność poszukiwań z pospolitością każdej z roślin – wynik mniejszy lub równy pospolitości danej rośliny oznacza, że jest możliwość jej znalezienia. Można znaleźć tylko 1 rodzaj rośliny na każdym poszukiwaniu. O rodzaju poszukiwanej rośliny można zdecydować po wykonaniu rzutu na pomyślność poszukiwań. Spis roślin znajduje się na końcu tej księgi, za Kręgiem III. Ilość znalezionych roślin determinowana jest przez ilość stopni sukcesu otrzymanych poprzez policzenie stopni sukcesu rzutu na pomyślność poszukiwań, używając pospolitości poszukiwanej rośliny jako progu. Za każdy stopień sukcesu znajdujesz 1 roślinę tego gatunku. Przykład: Alchemik Grog wyruszył uzupełnić swoje zapasy lisiego kwiatu. Grog spędził godzinę w lesie poszukując tej rośliny, po czym wykonał rzut na pomyślność poszukiwań którego wynikiem było 37. Z wynikiem 37, Grog nie był w stanie znaleźć żadnego lisiego kwiatu ponieważ rzut był wyższy od pospolitości rośliny – 25. Grog zdecydował się, na zerwanie rośliny o większej pospolitości – zioła pokoju. Grog policzył, że wynik 37 zapewnia mu 3 stopnie sukcesu względem progu pospolitości zioła pokoju (60) i wrócił do domu z 3 kwiatami tego gatunku. Powinniśmy wyobrażać sobie Groga szczęśliwym – lepsze ziele w garści, niż kwiat na polu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "PRAWA MIKSTUR",
    },
    {
      name: "„Specyficzne Wywary”",
      description:
        "[Brak kosztu PU; Wymagania: Poziom 5] Umożliwia tworzenie mikstur z tabeli mikstur specyficznych. Są to mikstury które nie wymagają większej wprawy alchemicznej, za to niemal zawsze tworzone są z rzadkich lub trudno dostępnych roślin. „Doświadczenie Polowe” (zadanie) [Brak kosztu PU; Wymagania: umiejętność podstawowa: „Sztuka Przetrwania (2)”] Liczne wyprawy po składniki alchemiczne pozwalają na łatwiejszą identyfikację potrzebnych roślin. Alchemik zagłębia się w tajniki zielarstwa poprzez serię zadań pozwalających na bardziej skuteczne poszukiwania, w zależności od ilości Punktów Przygotowania poświęconych na szukanie roślin. Zielarz: Adept (zadanie) Zadanie (!): Zużyj 10 Punktów Przygotowania w ramach „Herbalizmu”. Nagroda (?): Jesteś w stanie znaleźć rośliny o pospolitości o 5 niższej niż twój wynik testu na pomyślność Poszukiwań z „Herbalizmu”, +3 PER Zielarz: Ekspert (zadanie) Zadanie (!): Zużyj 20 Punktów Przygotowania w ramach „Herbalizmu”. Nagroda (?): Jesteś w stanie znaleźć rośliny o pospolitości o 10 niższej niż twój wynik testu na pomyślność Poszukiwań z „Herbalizmu”, +1 kondycji Zielarz Mistrz (zadanie) Zadanie (!): Zużyj 40 Punktów Przygotowania w ramach „Herbalizmu”. Nagroda (?): Ilekroć udaje Ci się znaleźć jakąkolwiek ilość roślin danego gatunku, znajdujesz jeszcze jedna taką roślinę. (Nie dotyczy Czarnego Lotosu) Zielarz Legenda (zadanie) [Wymagania: Poziom 15] Zadanie (!): Zużyj 80 Punktów Przygotowania w ramach „Herbalizmu”. Nagroda (?): Kiedy wykonujesz rzut na pomyślność Poszukiwań z „Herbalizmu” wykonujesz 2 rzuty i wybierasz lepszy wynik, +3 PER Tabela Mikstur specyficznych [Brak kosztu PU]",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "PRAWA MIKSTUR",
    },
    {
      name: "Odczarowanie",
      description:
        "Umożliwia niszczenie przedmiotów przenikniętych Energią magiczną. W wyniku odczarowania powstaje: z Przedmiotu magicznego – 1d3 Magicznego Pyłu; z Artefaktu – 1d3 Magicznych Kryształów; z Relikwii – 1 Serce Magii, 1d3 Magicznych Kryształów. Odczarowanie 1 przedmiotu zajmuje pół godziny.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Zwój zapisania pomniejszego zaklęcia",
      description:
        'Składniki: Arkusz, 1 pył magiczny Umożliwia zapisanie na zwoju zaklęcia Kręgu 1. Z jego użyciem, każdy może użyć zdolności za połowę jej kosztu Energii. Sukces zdolności determinuje się za pomocą Umiejętności Magicznych osoby używającej zwoju. Rzucenie zaklęcia ze zwoju zajmuje ilość tur równą czasowi rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Zwój zaklętej energii magicznej",
      description:
        "Składniki: Arkusz, 1 pył magiczny Użycie zwoju wyzwala energię magiczną. Osoba używająca zwoju zaczyna regenerować dodatkowo 2 energii na turę, przez 3 kolejne tury. Użycie zwoju jest akcją pewną zajmującą 0,5 tury. Jedna osoba może być objęta efektem maksymalnie 1 raz na godzinę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Zwój magicznego światła",
      description:
        "Składniki: Arkusz, 1 pył magiczny Użycie zwoju sprawia, że zaczyna on świecić światłem jaśniejszym od pochodni na 2 godziny. Arkusz można użyć do 4 razy przed wyczerpaniem jego Energii. Użycie zwoju jest akcją pewną zajmującą 0,5 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Zwój zapisania większego zaklęcia",
      description:
        'Wymagania: Zwój zapisania pomniejszego zaklęcia Składniki: arkusz, 3x pył magiczny Umożliwia zapisanie na zwoju zaklęcia Kręgu II. Każdy może użyć zdolności za połowę jej kosztu energii. Sukces zdolności równy jest (Umiejętności Magicznych osoby używającej zwoju -10). Rzucenie zaklęcia ze zwoju zajmuje 0,5 tury + czas rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Zwój zapisania ulepszenia",
      description:
        "Składniki: arkusz, 2 pyłu magicznego Umożliwia naniesienie ulepszenia z Zaklinania na zwój. Jeśli ulepszenie powoduje wygenerowanie losowych statystyk, odkryją się one na zwoju. Przeniesienie ulepszenia ze zwoju na fragment ekwipunku zajmuje 30 minut i jest akcją pewną. Ulepszenie można przenieść jedynie na przedmiot zwykły lub magiczny.",
      isPassive: false,
      puCost: 1,
      krag: 2,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Zwój osłony magicznej",
      description:
        "Składniki: Arkusz, 2x pył magiczny Po użyciu zwój zaczyna unosić się w pobliżu posiadacza, tworząc Osłonę. Zwój działa przez 10 tur lub do wyczerpania wartości osłony. Każdą osobę może chronić jednocześnie tylko 1 zwój osłony magicznej.",
      isPassive: false,
      puCost: 1,
      krag: 2,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Zwój zapisania najwyższego zaklęcia",
      description:
        '[Wymagania: zdolność „Zwój zapisania większego zaklęcia”] Składniki: arkusz, kryształ magiczny, 1 pył magiczny Umożliwia zapisanie na zwoju zaklęcia Kręgu III. Każdy może użyć zdolności za połowę jej kosztu energii (nie mniej niż 1). Sukces zdolności równy jest (Umiejętności Magicznych osoby używającej zwoju – 20). Rzucenie zaklęcia ze zwoju zajmuje 1 turę + czas rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      isPassive: false,
      puCost: 1,
      krag: 3,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Zwój ochrony lokacji",
      description:
        'Składniki: Arkusz, 1x kryształ magiczny, 2x pył magiczny Zwój można zakląć dowolnym zaklęciem pierwszego kręgu, typu natychmiastowe lub pocisk. Zaklęty zwój ochrony lokacji można przyłożyć do płaskiej powierzchni i aktywować. Jest to pewna akcja typu "inne" zajmująca 2 tury. Po aktywacji zwój zamienia się w Aktywny zaklęty zwój.',
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Zwój teleportacji:",
      description:
        "Składniki: Arkusz, 3x pył magiczny Sporządzony zwój pozwala przeprowadzić uproszczoną wersję umiejętności otwierania portalu, poprawne aktywowanie zwoju wymaga Sztuki magicznej (1). Użycie trwa 60 sekund po których aktywuje się umiejętność „Portal” z Księgi Mocy Tajemnych maga. Aby aktywować portal drugiego lub wyższego stopnia, zwój musi zostać dodatkowo doładowany materiałami magicznymi, zgodnymi z opisem zaklęcia. Otwarty portal zawsze posiada 20 energii. „Tajemnica Dalaranu” (Zadanie) [brak kosztu PU] [Wymagania: zwój teleportacji, poziom >=20] Zadanie (!): Stwórz 10 Zwojów Teleportacji o zasięgu globalnym. Nagroda (?): Możesz tworzyć zwoje teleportacji na zasadach zdolności „Wrota Międzywymiarowe” z Księgi Mocy Tajemnych maga. Portale otwarte za pomocą twoich zwojów teleportacji posiadają od teraz 30 energii.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "PRAWA INSKRYPCJI",
    },
    {
      name: "Duchowe Transakcje",
      description:
        "Zyskujesz dodatkowy zasób – Szczodrość Pracodawcy (SP). Możesz posiadać do 1/10 INT + 1/10 PER tego zasobu. Na początku każdego dnia odzyskujesz 1 punkt SP (jeśli INT + PER >/= 70, odzyskujesz zamiast tego 2 punkty SP).",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Obrót Kruczków Prawnych",
      description:
        "Jeśli na koniec dnia masz przynajmniej 2 niewykorzystane Punkty Przygotowania, otrzymujesz dodatkowo 1 punkt Szczodrości Pracodawcy.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Umowa: Pomniejsza Zmiana Wyglądu",
      description:
        "Osoba, która podpisała Umowę może zmienić swój wygląd na kolejne 24 godziny. Nie może zmienić rasy, ani płci. Może zmienić cechy takie jak: fryzurę, zarost, rysy twarzy, stopień umięśnienia (bez wpływu na STR czy STA), wzrost (w zakresie +/- 20 cm), wagę (w zakresie +/- 20 kg), karnacja. Przemiana nie jest Iluzją, a efektem magicznym, który pozostawia na celu aurę mrocznej magii (Cienie) w czasie działania (do wykrycia wymagane „Wyczucie Aury (3)”).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Umowa: Pomniejsze Wsparcie Fortuny",
      description:
        "Istota która podpisała Umowę otrzymuje bonus +10 do wszystkich rzutów na „Targowanie” na kolejne 24 godziny. W tym okresie, może wykonać 1 przerzut testu na „Targowanie” bez kosztu Punktów Przeznaczenia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Umowa: Nieczysta Tarcza",
      description:
        "Istota która podpisała Umowę otrzymuje ochronę od najcięższych ran. Kiedy życie istoty spada do 1/3 Maksymalnych punktów Życia lub poniżej, automatycznie aktywuje się Osłona o wartości 10 punktów Życia. Efekt może aktywować się raz. Umowa działa przez 24 godziny.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Umowa: Obietnica Mniejszej Ochrony",
      description:
        "Istota podpisuje Umowę, na mocy której Prawnik zobowiązuje się bronić jej i zaleczać jej rany. W czasie trwania Umowy, Czarnoksiężnik może rzucać na tą istotę „Mniejsze Nieczyste Uzdrowienie”. Czarnoksiężnik zobowiązuje się utrzymywać się wartość Życia swego interesanta na jak najwyższym poziomie i postępować najlepiej jak potrafi, by ten uniknął śmierci.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Umowa: Mniejszy Uśmiech Losu",
      description:
        "Istota która podpisała Umowę otrzymuje szansę, że los uśmiechnie się do niej bardziej niż zwykle. Kiedy wykonasz rzut na sukces, możesz wybrać by obniżyć wartość rzutu o 5. Efekt może wywołać trafienie krytyczne; może zanegować efekty krytycznej porażki. Efektu można użyć tylko raz, maksymalnie w ciągu kolejnych 24 godzin.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Umowa: Zmiana Wyglądu",
      description:
        "Istota która podpisała Umowę może zmienić swój wygląd na kolejne 24 godziny. Może zmienić cechy takie jak: rasa, płeć, głos, fryzurę, zarost, rysy twarzy, stopień umięśnienia (bez wpływu na STR czy STA), wzrost (w zakresie +/- 50 cm), wagę (w zakresie +/- 50 kg), karnacja. Przemiana nie jest Iluzją, a efektem magicznym, który pozostawia na celu aurę mrocznej magii (Cienie) w czasie działania (do wykrycia wymagane „Wyczucie Aury (3)”).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Umowa: Nieskrępowanie",
      description:
        "Istota która podpisała Umowę zyskuje siłę fizyczną i mentalną od Patrona. Przez kolejne 24 godziny, istota może próbować zdjąć z siebie efekt kontroli tłumu jako darmowa akcja/reakcja, z szansą zwiększoną o +10. Można użyć tego efektu 3 razy w ciągu trwania paktu.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Umowa: Ochrona Osobista",
      description:
        "Istota która podpisała Umowę zobowiązuje się chronić Prawnika, utrzymywać się wartość Życia swego interesanta na jak najwyższym poziomie i postępować najlepiej jak potrafi, by ten uniknął śmierci. W zamian, otrzymuje +5 do wszystkich cech, a efekty leczące rzucone przez podpisującego na Czarnoksiężnika zwiększone są 1. Jeśli podpisujący celowo skrzywdzi Czarnoksiężnika, otrzymuje większą klątwę – poza utratą bonusów, zyskuje -5 do wszystkich cech, a czas trwania Paktu wydłuża się do czasu nieokreślonego.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Umowa: Nieodparty czar",
      description:
        "Istota która podpisała Umowę wydaje się wyjątkowo charyzmatyczna dla rozmówców. Pakt sprawia, że istota wydaje się swoim rozmówcom (z pierwszego wrażenia) bardziej przyjazna i godna zaufania, oraz otrzymuje bonus +5 do wszystkich umiejętności interpersonalnych (Blefowanie, Odgrywanie & Występy, Przekonywanie & Dyplomacja, Targowanie, Wiedza o Świecie, Zastraszanie & Przesłuchiwanie, Zbieranie Informacji)",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA PAKTÓW",
    },
    {
      name: "Wywyższenie Konstelara",
      description:
        "Twoje ciało staje się złożone jedynie z Mocy Tajemnej. Od tej pory nie masz wartości Punktów Życia; za każdym razem, kiedy otrzymujesz obrażenia, zmniejszają one twoją wartość Punktów Energii. Zyskujesz nowy wzór na Energię, który równy jest: 𝐩𝐨𝐳𝐢𝐨𝐦 𝐱 (𝐒𝐏𝐓+𝐒𝐓𝐀) 1/5 STA + 1/5 SPT + + 10 (mały) lub 12 (średni) lub 14 (duży). 𝟐𝟎 Wszystkie zdolności i efekty, które przywracają punkty Życia, zamiast tego przywracają Ci Energię, jednak jedynie 50% wartości (jeśli efekt przywróciłby Ci 12 Życia, przywróci zamiast tego 6 Energii, minimum 1). Nie musisz (i nie możesz) jeść, pić, spać ani oddychać. Ilekroć umrzesz na Planie Rzeczywistym, twoja esencja wraca do Wymiaru Porządku, skąd może zostać przywołana (1 Punkt Przygotowania, 30 minut czasu) przez Przyjazną Ci postać z Sztuką Magiczną na poziomie 3 (możesz odmówić przywołania).",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA KOSMOSU",
    },
    {
      name: "Podróże przez Wielką Ciemność między Światami",
      description:
        "[Brak kosztu PU; Wymagania: INT >/= 60] Twoja „Teleportacja” i „Portal” mogą prowadzić do dowolnego znanego Ci miejsca w Stworzeniu. Niezależnie od dystansu, koszt użycia „Portalu” i wymagany przez niego test na „Koncentrację” lub „Wytrzymałość” odpowiadają Stopniowi 1. tej zdolności. Jeśli chcesz objąć tymi zdolnościami inną planetę lub inny wymiar, czas rzucania tych zdolności wydłuża się o minutę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA KOSMOSU",
    },
    {
      name: "Ucieleśnienie Magii Tajemnej",
      description:
        "Zmniejsza koszt Energii wszystkich zdolności (z twojej pierwotnej klasy) o 1. Zwiększa o +1 wartość obrażeń ze zdolności zadających obrażenia od Mocy Tajemnej. Zyskujesz nowy zasób – Kosmiczną Moc (KM), który to zasób jest wykorzystywany do używania niektórych potężnych zdolności z Księgi Kosmosu. Ilość Kosmicznej Mocy równa jest 1/5 INT. Na początku każdego dnia, regenerujesz 1d4+1 punktów KM. KRĄG III [dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 20-tego]",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA KOSMOSU",
    },
    {
      name: "Płaszcz Mgławicy",
      description:
        "Otaczasz się niebiańską opoką, która zapewnia Ci 15% szansy na blok lub zwiększa twoją obecną szansę na blok o +7%.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA KOSMOSU",
    },
    {
      name: "Kolapsar",
      description:
        "[Wymagania: (mag): zdolność „Tajemny Wybuch] Wzmacniasz swój następny „Tajemny Wybuch” mocą zapadającej się gwiazdy. Zada ona obrażenia przebijające, które dodatkowo będą wzmocnione o +2d4 obrażeń.",
      isPassive: false,
      puCost: 1,
      krag: 2,
      school: "KSIĘGA KOSMOSU",
    },
    {
      name: "Manipulacja Energią Próżni",
      description:
        "Wytwarzasz obszar zmienionej energii próżni, w którego centrum znajdujesz się (w momencie wytworzenia, obszar nie przesuwa się jednak wraz z ruchami Konstelara). Granice obszaru stanowią niestabilne fluktuacje Magii Tajemnej – każda istota, która pragnie wejść lub opuścić strefę, musi zdać test na Wytrzymałość – jeśli nie zda otrzymuje 3d6+1/20 INT natychmiastowych obrażeń przebijających, jeśli zaś zda otrzymuje połowę tych obrażeń. Sam obszar wewnątrz, może być przez Ciebie zmodyfikowany – przy rzuceniu, wybierz 2 z poniższych efektów, by objąć nimi wnętrze obszaru: - wszystkie istoty zaczynające swoją turę na obszarze strefy, regenerują dodatkowo 1 punkt Energii - wszystkie istoty zaczynające swoją turę na obszarze strefy, tracą 1 punkt Energii (nie dotyczy Konstelara) - wszystkie istoty zaczynające swoją turę na obszarze strefy, zyskują spowolnienie (1,1) (nie dotyczy Konstelara) - na początku każdej kolejki inicjatywy na obszarze strefy dochodzi do wybuchu energii tajemnej. Każda obecna istota musi wykonać test na „Koncentrację” - jeśli nie zda, otrzymuje 2d4 natychmiastowych obrażeń prawdziwych, jeśli zda otrzymuje połowę tej wartości (nie dotyczy Konstelara) - zmniejsza szansę na sukces wszystkich akcji i reakcji (z wyjątkiem reakcji darmowych, jak np. „blok”) istot przebywających na obszarze o -15 (nie dotyczy Konstelara) Jeśli Konstelar opuści obszar zdolności przed jej zakończeniem, zdolność przestaje działać.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA KOSMOSU",
    },
    {
      name: "Supernowa",
      description:
        "[jeśli wykupiono „Tajemną Eksplozję (aktywna)” koszt wykupienia zdolności jest obniżony o 1 PU] Zbierasz energię kosmosu, by imitować wybuch gwiazdy. Zdolność po użyciu posiada 3 etapy: po użyciu, zadajesz natychmiastowe obrażenia prawdziwe na obszarze rozbłysku. Następnie, do swojej kolejnej tury pokrywasz się oślepiającym światłem dającym Ochronę (10). Na początku kolejnej tury, znikasz, niczym upadła gwiazda – możesz wykonać darmowy test na „Ukrycie”, nawet na otwartym terenie (Ukrycie magiczne).",
      isPassive: false,
      puCost: 3,
      krag: 2,
      school: "KSIĘGA KOSMOSU",
    },
    {
      name: "Totemy Duchów Natury",
      description:
        "Zdolność ma różne efekty, w zależności od twojej klasy: Druid nie może przemieniać się w formy bez korzystania z przygotowanego specjalnego totemu. Niektóre totemy zapewniają dodatkowe bonusy swoim formom. Magia totemu zużywa się przy użyciu. Możesz tworzyć totemy dla form, które poznałeś (wykupione). Szaman może użyć specjalnego totemu nasyconego mocą zwierząt, do przyzwania dowolnego totemu ze swoich zdolności, zapewniając totemowi, poza podstawowymi efektami, określone bonusy. Totem Żaby i Totem Krokoliszka nie wpływają na przyzywane totemy, natomiast umożliwiają przemianę w formy dostępne w tej księdze. Przygotowanie konkretnego amuletu konkretnego zwierzęcia wymaga 1 Punkt Przygotowania i 30 minut wolnego czasu. Masa pojedynczego totemu to 0,2 j. Rodzaj Totemu Bonus Druida Bonus Szamana Totem Umożliwia przemianę w „Formę Niedźwiedzia”. Zwiększa Życie totemu o 5+1/20 SPT niedźwiedzia Zwiększa bonus do maksymalnych punktów i 1/20 SPT Pancerza. życia formy z +2 do +8. Totem kota Umożliwia przemianę w „Formę Kota”. Postawienie totemu zadaje 1d6+1/20 Będąc w tej formie, zyskujesz 1 dodatkową SPT obrażeń w rozbłysku wokół akcję reakcji na turę. totemu. Totem wrony Umożliwia przemianę w „Formę Wrony”. Totem unosi się nad ziemią. Może Będąc w tej formie, zyskujesz +10 szansy na przesunąć się o 2 j. na turę w „Ukrycie” i na „Spostrzegawczość”. wybranym kierunku. Totem jelenia Umożliwia przemianę w „Formę Jelenia”. Zwiększa zasięg postawienia totemu Zwiększa wartość obrażeń ataku podstawowego o 5 j. Sojusznicy rozpoczynający turę w tej formie do 1d8+1/20 STA (zamiast 1d6+1/20 w rozbłysku wokół totemu, dostają STA). Zapewnia bonus do maksymalnych bonus +1/+1/+2 do zasięgu ruchów. punktów życia tej formy o wartości +3. Totem morsa Umożliwia przemianę w „Formę Morsa”. Istoty w zasięgu 5 j. wokół totemu Przedłuża czas oddychania pod wodą do 3 mogą oddychać pod wodą. godzin w tej formie. Zyskujesz +15 szansy na „Spostrzegawczość”, „Sztukę Przetrwania” oraz dodatkowe +1 pancerza kiedy postać jest pod wodą. Totem żaby Umożliwia przemianę w „Formę Żaby”. Umożliwia przemianę w „Formę Żaby”. Za 0,5 tury, możesz skakać na zasięg 5 j., zadając 1d4+1/20 STA w rozbłysku wokół miejsca lądowania. Totem krokoliszka Umożliwia przemianę w „Formę Krokoliszka”. Umożliwia przemianę w „Formę Krokoliszka”. Znosi wszystkie kary dostępne w tej formie.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Bagienny Podmuch",
      description:
        "Wytwarzasz podmuch błota i toksycznych, bagiennych gazów, który posyłasz we wskazanego wroga. Wróg trafiony w zakresie trafienia krytycznego musi wykonać darmowy test na „Wytrzymałość” – jeśli nie zda, otrzymuje obrażenia zwiększone o 1d6 i nakłada spowolnienie (1,1).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Witalność Moczarów",
      description:
        "Pasywna: kiedy używasz Punktu Przeznaczenia, by przerzucić wynik testu na „Wytrzymałość”, wykonujesz 2 rzuty i wybierasz korzystniejszy wynik. Aktywna: Wzywasz moc Moczarów i otaczasz się osłoną, która utrzymuje się przez maksymalnie 3 tury. (licząc od kolejnej tury rzucającego, do końca ostatniej tury).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Forma Żaby",
      description:
        "Przemienia postać w ogromną żabę, która jest wytrzymała i doskonale nadaje się do walki z przeciwnikami małymi i mniejszymi. Żaba jest istotą dużą. Powrót do postaci bazowej zabiera 1 turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Siła Stwora",
      description:
        "Zwiększa Atletykę Żywiołaka Moczarów do Atletyka (3), co zwiększa szansę na sukces tej umiejętności istoty o +20. Na poziomach 10-tym i 17-tym postaci, szansa na sukces ataku podstawowego Żywiołaka wzrasta o +5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Kompost",
      description:
        "Niszczysz kontrolowanego przez Ciebie Żywiołaka Moczarów. Otrzymujesz do początku następnej tury Osłonę o wartości jego obecnych punktów Życia + 1/15 SPT. Żywiołak musi znajdować się w zasięgu. Żywiołak mógł wykonać w tej kolejce inicjatywy swoje akcje. Przy niepowodzeniu na rzut zdolności, Żywiołak i tak zostaje zniszczony, postać nie otrzymuje jednak osłony.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Forma Krokoliszka",
      description:
        "[Wymagania: umiejętność podstawowa „Pływanie (3)”] Przemienia postać w przerażającego krokoliszka, który specjalizuje się w walce w wodzie i na wybrzeżu. Krokoliszek jest istotą dużą. Powrót do postaci bazowej zabiera 1 turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Bagienna Wola Walki",
      description:
        "Moc natury przepełnia twojego Żywiołaka Moczarów. Zyskuje on dodatkowe 0,5 tury w tej turze. Można użyć raz na godzinę. Jeśli posiadasz poziom 10-ty, można użyć 1 dodatkowy raz na godzinę, a jeśli na poziomie 13tym wybrałeś bonus ze ścieżki „Ale bagienna ta istota!”, ilość użyć tej zdolności (na godzinę) staje się równa 2+1/15 STA. Dodatkowo, jeśli posiadasz poziom 17-ty, w turze użycia „Bagiennej Woli Walki” Żywiołak Moczarów zyskuje 1 dodatkową akcję reakcji.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Krew uzdrawia moczary",
      description:
        "Kiedy Żywiołak Moczarów zadaje obrażenia istocie, której wartość Życia jest równa lub mniejsza 1/3 jej wartości maksymalnej, Żywiołak regeneruje sobie 1 punkt brakującego Życia. Efekt może przywrócić maksymalnie 2 punkty Życia na turę.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Błotnisty Gejzer",
      description:
        "Skupiasz energię moczarów w danej lokalizacji, która jest terenem wodnym lub ziemnym (nie można użyć np. na litej skale, w powietrzu itp.). Na początku twojej najbliższej tury, wszystkie istoty na obszarze (i na wysokości do 20 j./metrów nad nim) otrzymają obrażenia od erupcji błotnistego gejzeru.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Bagienna Fala",
      description:
        "Uwalniasz ze swojej dłoni falę bagiennych toksyn, które zadają obrażenia przebijające wszystkim istotom w stożku. Trafieni wrogowie muszą zdać test na Wytrzymałość – jeśli nie zdadzą, otrzymują karę -20 na sukces kolejnej akcji ofensywnej (w swojej najbliższej turze), a jeśli nie zdadzą z co najmniej 4 stopniami porażki, tracą 0,5 tury ze swojej najbliższej tury (zamiast kary do szans).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Większy Zwierzęcy Totem",
      description:
        "Przelewasz moc w jeden z Totemów, które posiadasz. Następny Totem jakiego użyjesz do przemiany sprawi, że twoja zwierzęca forma otrzyma dodatkowo +5 Życia i 1 dodatkową reakcję na turę. Totem nie powodujący przemiany, otrzymuje zamiast tego +10 Życia i aktywuje swój efekt dwukrotnie w tej turze.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Krew orzeźwia moczary",
      description:
        "Kiedy Żywiołak Moczarów zadaje obrażenia istocie, której wartość Życia jest równa lub mniejsza 1/3 jej wartości maksymalnej, Żywiołak może przywrócić 1 punkt Energii sobie lub innej istocie w promieniu do 6 j. Efekt może przywrócić maksymalnie 2 punkty Energii na turę. Błoto Ostateczne (pasywna / aktywna) [4 PU] Pasywna: ilekroć zadajesz obrażenia w cel, który jest spowolniony, te obrażenia są zwiększone o X wartości spowolnienia (X, Y). Zdolność nie daje korzyści, jeśli cel jest odporny na spowolnienie. Aktywna: Wytwarzasz strefę błota, która spowalnia wszystkie cele na obszarze (nie licząc rzucającego i jego Żywiołaka Moczarów) (1,1) – efekt ten odświeża się co turę, o ile cel nie jest objęty innymi efektami spowolnienia. Jeśli istota była już spowolniona przed użyciem tej zdolności, wartość i czas tego spowolnienia (1,1) są dodawane do wartości spowolnienia, jakim objęty jest już cel.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Głębia Mułu",
      description:
        "Zwiększa obrażenia „Bagiennego Podmuchu”, „Bagiennej Fali” i „Błotnistego Gejzeru” o 1d6-1. Jeśli twój Duch (SPT) jest większy lub równy 50, twoja „Bagienna Fala” nie wywołuje u sojuszników testu na Wytrzymałość.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Bagno nie traci!",
      description:
        "Kiedy twój Żywiołak Moczarów umiera, zyskujesz +0,5 tury do wykonania w najbliższej turze (lub w obecnej, jeśli Żywiołak padł w czasie jej trwania).",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA MOCZARÓW",
    },
    {
      name: "Grzybobranie",
      description:
        "Możesz udać się na Grzybobranie, by nazbierać świeżych grzybów. Do końca obecnego dnia, możesz używać Punktów Przygotowania w celu uznania, że podczas czasu spędzonego na „Grzybobraniu” znalazłeś danego grzyba. Uznanie, że znaleziono danego grzyba z listy poniżej jest akcją darmową o koszcie 1 Punktu Przygotowania. Niektóre zdolności mogą poszerzać pulę grzybów, jakie możesz znaleźć podczas „Grzybobrania” (ich koszt może się różnić i będzie zaznaczony w tych zdolnościach). Grzybami można rzucać (szansa na trafienie 60+poziom, typ: strzał) lub zjadać (akcja pewna, typ: Inne), a czas użycia obu tych akcji to 0,5 tury. Grzyby są świeże do końca obecnego dnia, potem nie nadają się już do użytku.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Grzybowa Moc!",
      description:
        "Przelewasz moc grzybów w dwóch pobliskich sojuszników. Cele otrzymują 2 punkty Osłony, która utrzymuje się maksymalnie 3 tury. (licząc od kolejnej tury druida, do końca ostatniej tury). Pierwsza akcja ofensywna (nie obszarowe, nie grad) jaką wykonają cele w obecnej i kolejnej turze zada +2 obrażeń. Możesz użyć „Grzybowej Mocy!” tylko na 1 celu, ale nie wpływa to na koszt. Nie można użyć tej zdolności na sobie.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Grzybiczy Promień",
      description:
        "Strzelasz w cel promieniem energii grzybni. Koszt Energii tej zdolności jest zredukowany do 0, jeśli w ciągu poprzedniej tury Druid zużył przynajmniej 7 punktów Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Grzybiczy Los",
      description:
        "Wgłębiasz się w grzybnię w poszukiwaniu mocy. Wykonaj rzut 1d4, by wylosować efekt z poniższych: 1. Wytrwałość Grzyba – przywraca 1d4-1 punktów Życia i 1 punkt Kondycji 2. Mądrość Grzyba – zwiększa o +10 szansę na sukces kolejnej akcji ofensywnej. Zada ona +1 obrażeń. 3. Sprawność Grzyba – kolejne użycie umiejętności podstawowej (w tej lub kolejnej turze) ma +10 szansy na sukces, jak również ma czas użycia zmniejszony o -0,5 tury. 4. Zasobność Grzyba – przywraca 2 punkty Energii. Następne użycie zdolności (w tej lub kolejnej turze) ma koszt Energii zwiększony o +1. Liczy się jako akcja typu „Inne”.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Grzybica Stóp",
      description:
        "Wysyłasz z dłoni promień grzybni, który spowalnia wroga przy trafieniu.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Legendarna Grzybica Stóp",
      description:
        "[Wymagania: zdolność „Grzybica Stóp”, poziom 12] Kiedy używasz zdolności „Grzybica Stóp”, możesz dopłacić 1 Punkt Przygotowania, by cel musiał wykonać test na Wytrzymałość – dodatkowe efekty zdolności zależą od wyniku testu: - Cel zdaje z > niż 4 stopniami sukcesu: brak dodatkowych efektów - Cel zdaje z ≤ 3 stopniami sukcesu: spowolnienie utrzymuje się przez minutę. Może zostać oczyszczone. - Cel nie zdaje testu: spowolnienie utrzymuje się bez określonego końca. Efekty oczyszczenia zmniejszają siłę spowolnienia o 1, lecz mogą zadziałać maksymalnie raz na dzień. Większe oczyszczenie usuwa efekt.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Talent do grzybów",
      description:
        "Daje dostęp do Drzewka talentów Grzybomanty. Gracz sam wybiera, z którego z Drzewek (Druida czy Grzybomanty) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Zgrzybiały Druid",
      description:
        "[Wymagania: zdolność „Grzybobranie”; poziom 8] Na ciele Druida rosną liczne grzyby, które może zebrać. Na początku każdego dnia pojawia się na nim grzyb, który może zerwać. Wykonaj rzut (1d4) by określi, który z listy grzybów z „Grzybobrania” urósł tego dnia. Możesz go zebrać bez kosztu Punktu Przygotowania. Rosnące Grzyby czerpią siłę z zasobów Grzybomanty, przez co jego Maksymalna Energia spada o 1. Awanse (3): Na Druidzie rośnie więcej grzybów. Rzuć dodatkową kostką 1d4, by określić jaki inny grzyb z „Grzybobrania” rośnie dziś na Druidzie. Maksymalna Energia Grzybomanty spada ponownie o 1. Awanse (5): Na Druidzie rośnie więcej grzybów. Rzuć dodatkową kostką 1d4, by określić jaki inny grzyb z „Grzybobrania” rośnie dziś na Druidzie. Jeśli masz wykupione „Dobre Grzyby” lub „Niedobre grzyby”, zamiast tego rzuć 1d4 i zbierz grzyba z listy odpowiedniej zdolności. Maksymalna Energia Grzybomanty spada o 1.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Grzybowa Nova",
      description:
        "Uwalniasz z siebie chmurę toksycznych zarodników. Zadajesz obrażenia istotom na obszarze rozbłysku, jak również wywołujesz u nich rzut na „Wytrzymałość” – jeśli nie zdadzą, otrzymują spowolnienie (2,1), a także nie mogą do początku najbliższej tury Grzybomanty wykonywać ataków okazji.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Zarodnikowy Pocisk",
      description:
        "Ciskasz w cel pocisk z zarodników. Zadaje on celowi obrażenia przy trafieniu i połowę obrażeń w przypadku pomyślnego zniweczenia reakcją.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Grzyb z Wnętrza",
      description:
        "[Brak kosztu PU; Wymagania: poziom 10] Grzybomanta zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:  Druid Pazura – kiedy przebywasz w jednej ze „Zwierzęcych Form”, wszystkie istoty na obszarze rozbłysku wokół Ciebie otrzymując karę -10 do szansy na „Koncentrację” i „Umiejętności Magiczne” (efekt ten jest podwajany, jeśli dana istota zadała Ci obrażenia w czasie swojej poprzedniej tury).  Wielki Uzdrowiciel – gdy leczysz sojusznika objetego „Magicznymi Sporami”, możesz zdecydować zdjąć z niego ten efekt aby zwiększyć wartość uzdrowienia o 1d4+wartość osłony.  Mędrzec Grzybni – gdy rzucasz na efekt grzyba, którego możesz znaleźć „Grzybobraniem”, rzucasz dwukrotnie i wybierasz wynik. Alternatywnie, postać może nie wybierać talentu poziomu 10-tego. W takim przypadku zyskuje ona poniższy efekt:  Saprotrof – postać zyskuje dostęp do Zakazanej Księgi Nekromancji. Zyskujesz zdolności: „Kolekcjoner Dusz” i „Ożywienie Zwłok” z tejże księgi. Kiedy obejmujesz sprzymierzoną istotę efektem „Magicznych Spor”, możesz objąć dodatkowo do 1/20 SPT przywołanych istot sprzymierzonych Osłoną z tego efektu.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Usypiające Zarodniki",
      description:
        "Trafienia krytyczne wpływają teraz na zdolności Wielkiej Księgi Grzybów oraz rzuty Twoimi grzybami, a twoja szansa na trafienie krytyczne rośnie o 2%. Zamiast zwiększać obrażenia, powodują jednak Uśpienie (-10) u celów.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Przeznaczenie Grzybów",
      description:
        "[Brak kosztu PU; Wymagania: zdolność „Grzybiczy Los”] Kiedy używasz zdolności „Grzybiczny Los”, otrzymujesz 2 różne efekty (wykonaj rzut 2d4). Jeśli wylosujesz ten sam efekt podczas pojedynczego użycia, efekty nie kumulują się.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Przywołanie Grzybowego Olbrzyma",
      description:
        "Skupiasz potęgę wszechobecnej grzybni, przyzywając Grzybowego Olbrzyma, by zgniótł twoich przeciwników.",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "WIELKA KSIĘGA GRZYBÓW",
    },
    {
      name: "Trujący jak Muchomor",
      description:
        "Efekt pasywny: ataki podstawowe i zdolności typu „Uderzenie”, które zadają obrażenia Grzybomancie [wykonano rzut na obrażenia], nakładają na istotę je wyprowadzającą klątwę, która zadaje na koniec jej 2 najbliższych tur 1 punkt obrażeń prawdziwych. Efekt aktywny: postać może zebrać esencję swojej trucizny i wzmocnić najbliższą zdolność typu pocisk, jaką uda mu się z sukcesem rzucić w tej lub następnej turze [nie obszarowa, nie grad]. Zdolność ta zada dodatkowo 2d4 punkty obrażeń prawdziwych natychmiastowo w momencie trafienia, jak również na koniec dwóch najbliższych tur celu. Cel może próbować wykonać (za koszt swojej reakcji) test na „Wytrzymałość”, by skrócić czas działania efektu o 1 turę. Oczyszczenie efektu skraca czas działania efektu o 1 turę. [Typ: wzmocnienie; Czas rzucania: darmowe; Koszt: brak; Szansa: pewne. Efektu można użyć nie częściej niż raz na minutę]",
      isPassive: false,
      puCost: 3,
      krag: 3,
      school: "POZIOM 20",
    },
    {
      name: "Dziedzictwo Czarnego Imperium",
      description:
        "Szaman wymusza na Żywiołach swoją wolę – czy to poprzez starożytne pakty, czy też łamanie ich woli za pomocą przedwiecznych inkantacji. Wszystkie modyfikatory z Inteligencji [INT] z pozostałych ksiąg Szamana są zamienione na średnią wartość Ducha i Charyzmy [1/2 (SPT+CHA)].",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Inkantacja Wezwania",
      description:
        "[Brak kosztu PU, Wymagania: SPT >= 40] Szaman ma możliwość komunikowania się z duchami pobliskich żywiołów. Wypełniając 30-minutowy Rytuał, może zmusić do przybycia pobliskiego ducha danego Żywiołu – przy czym jego forma jest najczęściej jedynie eteryczna. Jeśli Duch nie chce udzielać odpowiedzi na pytania, Kultysta Zmierzchu może zmusić go do odpowiedzi wykonując z nim przeciwstawny rzut: UM Kultysty przeciwko Koncentracji ducha żywiołu.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Nagięcie Woli Żywiołów",
      description:
        "[Brak kosztu PU, Wymagania: umiejętność podstawowa „Zastraszanie & Przesłuchiwanie (3)”] Twoje mroczne komendy mogą zmusić Duchy do usłuchania niemal każdego rozkazu. W turze rzucenia tej zdolności z sukcesem masz możliwość używania 1 wybranej zdolności aktywnej z dostępnych Ci Ksiąg, która nie została przez Ciebie wykupiona. Zdolności można użyć nie częściej niż raz na 4 tury.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Zasoby Rytualne",
      description:
        "Masz możliwość przesunięcia jednego ze swoich Punktów Przygotowania do Puli Rytualnej. Można użyć raz na dzień. Wymaga to skupienia się i poświęcenia na tą czynność 30 minut [spędzonych na medytacji]. Po osiągnięciu poziomu 20, zyskujesz możliwość używania tej zdolności maksymalnie 2 razy na dzień. Pula Rytualna: specjalne Punkty Przygotowania, które nie resetują się na początku każdego dnia. Można posiadać maksymalnie 15 Punktów Przygotowania w tej Puli. Punkty z tej puli nie mogą być używane do zasilenia zdolności o czasie rzucania krótszym niż 30 minut.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Krzyki Żywiołów",
      description:
        "Do końca tury zwiększa szansę na trafienie krytyczne o +10%.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Znak Czarnego Imperium",
      description:
        "Co czwarty (4) trafione ataki podstawowe (niezależnie od reakcji celu) sprawiają, że twoja kolejna zdolność ofensywna (jeśli trafi cel, niezależnie od reakcji celu) przywróci Szamanowi 1d4 Życia.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Przywołanie Żywiołaka",
      description:
        "Przywołujesz Duchy Żywiołów. Wybierasz, którego z nich chcesz wezwać. Utrzymuje się przez 10 tur. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Żywiołak będzie silniejszy, jeśli poznasz tajniki 3 Kręgu z danej księgi. Żywiołak wspiera Cię według twoich poleceń. Możesz odwołać przywołanego Żywiołaka [0,5 tury]. Dostępne Duchy Żywiołów to: 1. Żywiołak Powietrza 2. Żywiołak Wody 3. Żywiołak Ognia 4. Żywiołak Ziemi",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Przywołanie Furiata",
      description:
        "Przeprowadzasz rytuał, który ma na celu wyzwolenie rozgniewanego Ducha Żywiołu spod dominacji tytanicznych uzurpatorów. Powstały Furiat nie jest bezpośrednio kontrolowany przez Szamana. Furiat nie ma określonego czas przywołania – utrzymuje się do momentu, gdy jego Życie nie spadnie do 0. Żywiołaki tego typu są agresywne w stosunku do istot innych niż żywiołaki tego samego żywiołu. Przebywanie w obszarze odpowiednim dla danego Żywiołu, skraca czas rzucania do 10 minut i obniża koszt do 1 Punkt Przygotowania. Furiat zyskuje dodatkowe bonusy zależne od swego Żywiołu.  Powietrze – Furiat może powtarzać w swojej turze akcje jednego typu. Zwiększa zasięg ruchów o +1/+2/+3. Przywołanie ułatwia przebywanie w obszarze burzy lub wichury, a także na szczytach najwyższych gór.  Woda – Furiat zyskuje +2 Odporności na Magię. Ataki podstawowe istoty wywołują spowolnienie (1,2), a Pocisk Gniewu wywołuje test na Wytrzymałość celu – jeśli nie zda, cel zostaje spętany. Przywołanie jest łatwiejsze w podwodnych głębinach, w okolicach wirów wodnych, czy w czasie powodzi.  Ogień – zwiększa obrażenia ataku podstawowego o +2. Istota może zadawać obrażenia kryt. z szansą 15%. Przywołanie ułatwia przebywanie w bezpośredniej okolicy aktywnego wulkanu lub w obszarze pożaru.  Ziemia – zwiększa Pancerz Furiata o +1, jak również jego Maksymalne Życie o +10. Przywołanie ułatwia przebywanie w masywnych podziemnych korytarzach, sieciach jaskiń.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Wyzwolone Żywiołaki",
      description:
        "Podwaja czas utrzymywania się wszystkich Żywiołaków. Twoje żywiołaki zyskują +10 maksymalnego Życia. Zyskujesz możliwość przywołania Żywiołaka na nieokreślony czas (do snu bądź utraty przytomności), jednak zmniejsza to maksymalną Energię o 4 przez cały czas, kiedy istota jest przywołana.",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Wypiętrzenie",
      description:
        "Uderzasz w ziemię lub podłoże wykonane z metalu, nasycając je energią mroku i żywiołów. Wysyłasz falę energii (liczącą się jako pocisk) w linii o długości równej zasięgowi zdolności i szerokości 3 j. (jeśli rzucający jest istotą średnią lub mniejszą) lub 4 j. (jeśli rzucający jest istotą dużą lub większą). Fala uderzeniowa zadaje obrażenia i pozostawia obszar strzaskania, który spowalnia wszystkie istoty, które zaczynają na nim swoją turę. Na początku kolejnej tury Szamana obszar ulega nagłemu wypiętrzeniu, zadając wszystkim istotom będącym na nim 2d4 obrażeń prawdziwych natychmiastowych (Cień) i przyciągając istoty o 1d4 j. (średnie lub mniejsze) lub 1 j. (duże) w stronę pierwotnego użycia zdolności przez Szamana. Efekt przyciągnięcia nie działa na istoty bardzo duże lub większe.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Granica Poczytalności",
      description:
        "Kiedy poziom postaci Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu. Zamiast tego, za każdym razem, kiedy masz otrzymać kolejne punkty Szaleństwa, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt prawdziwych obrażeń za każdy nadliczbowy punkt Szaleństwa. Jeśli nie zdasz natomiast tego testu, szansa na sukces wszystkich akcji do końca dnia spada o 5 [kumuluje się]. Pierwsze 5 Punktów Szaleństwa każdego dnia nie wymaga wykonywania testów, o ile ich źródłem są zdolności i efekty Szamana, a nie czynniki zewnętrzne.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA ZMIERZCHU",
    },
    {
      name: "Odczarowanie",
      description:
        "Umożliwia niszczenie przedmiotów przenikniętych Energią magiczną. W wyniku odczarowania powstaje: z Przedmiotu magicznego – 1d4 Magicznego Pyłu; z Artefaktu – 1d4 Magicznych Kryształów; z Relikwii – 1 Serce Magii, 1d4 Magicznych Kryształów. Odczarowanie 1 przedmiotu zajmuje 0,5 godziny. Zaklęcie: Rozwój",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA ZAKLINANIA",
    },
    {
      name: "„Znawca metali”",
      description:
        "Umożliwia poszukiwanie metali (żelazo, miedź). Wykonujesz rzut na PER+20 lub STA+20 za każde 3 godzin poszukiwań i 1 Punkt Przygotowania. Za każdy stopień sukcesu znajdujesz jedną jednostkę miedzi, oraz dodatkowo 1 jednostkę żelaza za każde 2 osiągnięte stopnie sukcesu. Korzystanie z kopalni daje bonus +30 do tego testu. PROJEKT: BOMBA MIEDZIOWA [1 PU] Składniki: 3x miedź, części (1 złota) Czas budowy: 2 godziny Waga: 10 j.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA TECHNOLOGII",
    },
    {
      name: "Niegodziwe narzędzia: Wielka Tarcza Opieki",
      description:
        "Paladyn odrzuca możliwość dzierżenia jakichkolwiek broni poza tarczą. Trzymanie broni nie będącej tarczą zadaje Paladynowi 1d4 obrażeń prawdziwych [Światło] pod koniec jego tury. Jakakolwiek tarcza podniesiona przez Tarczownika zostaje świetliście rozszerzona, stając się bronią dwuręczną zadającą 1d6 + 1/20 SPT obrażeń. Szansa na paradę jest obliczana za pomocą średniej wartości Walki Wręcz (WS) i Ducha (SPT) [zamiast WS].",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Niegodziwe narzędzia: Dwie tarcze sprawiedliwości",
      description:
        "Paladyn odrzuca możliwość dzierżenia jakichkolwiek broni poza tarczą. Trzymanie broni nie będącej tarczą zadaje Paladynowi 1d4 obrażeń prawdziwych [Światło] pod koniec jego tury. Tarcza podniesiona przez Tarczownika staje się bronią jednoręczną, która zadaje 1d4 + 1/20 SPT obrażeń. Możesz korzystać z dwóch tarcz, wówczas szansa na blok to średnia wartość bloku obu tarcz +5%. Przy trafionym ataku jedną z tarczy, możesz wykonać atak drugą z tarczy w ten sam cel.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Fala Pokoju",
      description:
        'Tarczownik uderza w swoją tarczę uwalniając potężną falę świetlistej energii, która odpycha przeciwników o 3j. i nakłada na nich klątwę "Zakazu agresji" na 2 tury. Cele mogą wykonać darmowy test na „Wytrzymałość”, by zniwelować odepchnięcie. [Odepchniecie działa na istoty bardzo duże [3x3] lub mniejsze, jak również na obiekty o masie do SPT x 10 kg.] Zakaz agresji: Wszystkie obrażenia zadawane przez postać zostają zmniejszone o 2 (nie kumuluje się).',
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Zakończenie konfliktu",
      description:
        "Tarczownik skupia się na konkretnym przeciwniku. Szansa na sparowanie ataków celu zwiększa się o 20 do kolejnej tury tarczownika. Udane sparowanie liczy się jako próba rozbrojenia przeciwnika. Dodatkowo, cel wykonuje darmowy test na „Wytrzymałość”. Jeśli go nie zda, zostanie odepchnięty o 1 j. do tyłu [o ile jest duży lub mniejszy]. Nie możesz wykonywać akcji ofensywnych wobec tego celu do końca swojej kolejnej tury. Można użyć tylko raz na jednym przeciwniku w ciągu walki. Można użyć maksymalnie raz na turę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Defensywne nastawienie",
      description:
        "Po udanym „Bloku”, otrzymujesz Osłonę o wartości 1/15 CHA do końca twojej najbliższej tury.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Ognista tarcza",
      description:
        "Paladyn napełnia swoją tarczę energią sprawiając, że staje ona w płomieniach. Na koniec każdej tury postać może zadać 1 prawdziwych obrażeń celowi znajdującemu się w zwarciu.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Świetliste przechwycenie",
      description:
        "Paladyn za pomocą świetlistej energii osłabia lub niszczy pocisk przelatujący w jego zasięgu. Obrażenia pocisku zmniejszają się o 1d6+1/10 CHA. Tarczownik nie może próbować osłabić i uniknąć tego samego pocisku. Przechwycenie następuje po „Uniku” pierwotnego celu, o ile jest on w zasięgu zdolności.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Przepływ mocy",
      description:
        "Jeżeli sojusznik jest w zwarciu z Tarczownikiem, jego szansa na sukces akcji ofensywnych zwiększa się o 1+1/5 CHA Tarczownika.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Ściana mocy",
      description:
        "Tarczownik stawia tarczę na ziemi, rozszerzając ja do rozmiarów 3x1 j. Ściana zatrzymuje wszystkie pociski, strzały i wybuchy z obu stron. Wojownik nie może się ruszać ani atakować w trakcie działania umiejętności. Umiejętność dezaktywuje się, jeżeli tarcza otrzyma więcej niż 2 x SPT obrażeń. Podtrzymywanie tarczy nie pobiera energii. Można użyć raz na 10 minut.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Świetliste połączenie",
      description:
        "Łączysz się z sojusznikiem. Jeżeli otrzyma obrażenia [z rąk wroga], regenerujesz 1 Energii. Jeśli ty otrzymasz obrażenia [z rąk wroga], sojusznik ten zregeneruje 1 Energii. Połączenie zostanie zerwane, jeśli istoty nim objęte oddalą się o 12 j. od siebie.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Ścieżka Tarczy",
      description:
        "Daje dostęp do Drzewka talentów Tarczownika. Gracz sam wybiera, z którego z Drzewek (Paladyna czy Tarczownika) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Skrzydła sprawiedliwości",
      description:
        "Rozkładasz świetliste skrzydła i delikatnie unosisz się nad ziemię. Skrzydła rozciągają się na 2 j. z twojej prawej i lewej strony, przekierowując w Tarczownika wszystkie wrogie strzały i pociski przechodzące przez skrzydła. Obrażenia od przechwyconych strzałów i pocisków są zmniejszone o 1/20 CHA.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Wigor Tarczownika",
      description:
        'Tarczownik zyskuje określone bonusy, zależne od wartości Żywotności (STA):  30 STA: Jeśli wykonujesz test na "Atletykę", możesz użyć Żywotności zamiast Siły jako bazy  35 STA: Jeżeli ktoś próbuje przejść przez pole zajęte przez Tarczownika, rzut odbywa się z karą -15  40 STA: Zwiększa maksymalne Obciążenie Tarczownika o 3 j.  45 STA: Jeżeli w trakcie szarży Tarczownik przebył 4 j. w prostej linii, szarża zadaje obrażenia zwiększone o 1  50 STA: Jeśli wykonujesz test na "Sztuki Walki", możesz użyć Żywotności jako bazy  55 STA: Otrzymujesz +2 Maksymalnego Życia',
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Światło Pokory",
      description:
        "[brak kosztu PU] Tarczownik uczy się skuteczniej bronić swoich sojuszników przed wrogimi atakami. Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d8+1/10 CHA. Awanse (4): Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d10+1/10 CHA. Awanse (8): Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d12+1/10 CHA.",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Przekazanie ochrony",
      description:
        "Tarcza rozpada się na drobne elementy, które otaczają twoje ciało zapewniając +2 pancerza oraz zamieniając twoje ręce w bronie jednoręczne zadające 1d6+1/10 SPT obrażeń. W tym stanie nie możesz blokować ani korzystać z innych zdolności.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Krytyczna obrona",
      description:
        "Jeżeli wykonasz paradę w zakresie 1-10, wszystkie obrażenia jakie otrzymasz do końca twojej następnej tury zostają zmniejszone o połowę (po redukcji przez pancerz).",
      isPassive: true,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Powidok potęgi",
      description:
        "Tarczownik tworzy magiczną replikę swojej tarczy o wymiarach 3x1. Replika samoistnie co turę porusza się o 2 j. w stronę w którą została użyta, zadając 1d8+1/10 SPT obrażeń wrogom przez których przenika. Nie można użyć w trakcie działania Ściany mocy.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "W miejscu uciśnionych",
      description:
        "Poświata światłości otacza wybranego sojusznika i tarczownika. Do początku kolejnej tury tarczownika, wszystkie obrażenia, które ma otrzymać cel, przekierowywane są na Ciebie. Dodatkowo otrzymujesz na ten okres 1/20 CHA Odporności na Magię. Można użyć raz na 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA TARCZOWNIKA",
    },
    {
      name: "Rzut Harpunem",
      description:
        "Rzucasz swoim harpunem w cel. Zadajesz mu dotkliwe obrażenia przy trafieniu. Po trafieniu możesz zdecydować czy wyrywasz harpun z celu (zadaje dodatkowe obrażenia i wraca do twojej ręki), czy naprężasz łańcuch i ciągniesz przykuty cel w swoją stronę. Jeśli złapany cel chce wyrwać się z Harpuna, cel i postać wykonują test przeciwstawny na Siłę (d100+STR) – jeśli cel ma więcej stopni sukcesu, uwalnia się on z uścisku. Harpun pozostaje w celu do momentu wyrwania przez rzucającego lub do uwolnienia się przez cel. Cel nie może poruszać się w stronę przeciwną do rzucającego. Można wykonać akcje „przyciągania” 2 razy w ciągu tury. Akcja rzutu:",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA HARPUNNIKA",
    },
    {
      name: "Poskromienie Wroga",
      description:
        "Harpunnik wykorzystuje swoją determinację, by zwiększyć obrażenia kolejnego ataku podstawowego jaki wyprowadzi z sukcesem we wroga. Koszt zdolności jest zależny od twojej klasy.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA HARPUNNIKA",
    },
    {
      name: "Zasoby Mórz",
      description:
        "Zyskujesz dodatkowy zasób – Energię lub Gniew (w zależności od obecnie posiadanego zasobu). Jego maksymalna wartość jest równa 6+1/5 SPT. Bazowo twoja Energia jest pełna i na początku każdej tury generujesz 1 punkt Energii. Poza walką Gniew zawsze wynosi 0. Harpunnik generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataków podstawowych, a także na początku każdej tury walki. Utrzymanie Stopy na Pokładzie (aktywna/pasywna) Aktywna: Możesz wykonać darmowy test na „Wytrzymałość”, który sprawia, że trudniej przesunąć Cię z miejsca. Przeciwko kolejnej akcji lub efektowi, który ma Cię odrzucić (w tej lub kolejnej turze), wykonujesz 2 rzuty przeciwstawne i wybierasz korzystniejszą wartość, a jeśli akcja odrzucająca nie zakłada, że można oprzeć się jej efektowi, zyskujesz możliwość wykonania rzutu na „Wytrzymałość”-10 (bez dodatkowej kostki), by oprzeć się jej efektowi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA HARPUNNIKA",
    },
    {
      name: "Mistrzowski Rzut",
      description:
        "[Wymagania: zdolność „Heroiczny Rzut; STR + AGY >/= 60]” Możesz zwiększyć obrażenia kolejnego „Heroicznego Rzutu” (wykonanego w tej lub kolejnej turze).",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA HARPUNNIKA",
    },
    {
      name: "Furia Pogromcy",
      description:
        "[Wymagania: zdolność „Heroiczny Rzut (aktywna)”; STR + AGY >/= 60] Możesz wejść w stan furii zrównoważonej z ekstremalną koncentracją. W czasie trwania efektu wyprowadzenie ataku podstawowego w cel duży lub większy z sukcesem (wykonano rzut na obrażenia) zwiększa obrażenia kolejnej zdolności o +1/20 STR + 1/20 PER (efekt nie kumuluje się). Efekt trwa 3 tury (wliczając turę rzucenia).",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA HARPUNNIKA",
    },
    {
      name: "Harpun i Tarcza",
      description:
        "[Wymagania: bonus „Upór Pogromcy”, zdolność „Podstawy Obrony”] Wykonanie z sukcesem ataku podstawowego (niezależnie od reakcji celu) zwiększa obrażenia kolejnego „Grzmotnięcia Tarczą” o +1/20 STR. Szansa na trafienie krytyczne wpływa na „Grzmotnięcie Tarczą” sprawiając jednak, że zamiast zadawać 150% obrażeń, przywraca Wojownikowi +1 Energii, jak również zwiększa wartość Pancerza Wojownika o +1 do początku kolejnej tury.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA HARPUNNIKA",
    },
    {
      name: "Temperament",
      description:
        "Postać zyskuje dodatkowy zasób – Gniew. Zwadźca generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataku podstawowego. Maksymalna ilość Gniewu to 6. Poza walką Gniew zawsze wynosi 0.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Natarcie",
      description:
        "Zwadźca doskakuje do przodu, wykonując atak w jednego z przeciwników.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Waleczność",
      description:
        "Zwadźca wykorzystuje swoją determinację, by wyprowadzić szybki atak we wroga.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Wytrącenie z równowagi",
      description:
        "Wzmacniasz twój kolejny atak podstawowy. Jeśli trafi cel (wykonano rzut na obrażenia), jego szansa na trafienie Łotra będzie obniżona o 10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać atak podstawowy bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Samodyscyplina",
      description:
        "Zwadźca koncentruje się na swojej sile przeżycia, aby odzyskać część sił witalnych.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Pozycja Bojowa",
      description: "Ataki podstawowe Łotra generują 1 punkt Gniewu więcej.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Pozycja Obronna",
      description: "Otrzymujesz dodatkową akcję reakcji na turę.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Cios w gardło",
      description:
        "Twój kolejny atak podstawowy wyciszy trafiony cel, a w przypadku trafienia krytycznego dodatkowo nałoży on efekt Ogłuszenie (0). Po sukcesie tej zdolności nie może być ona użyta na celu ponownie przez 4 tury.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "W słaby punkt",
      description:
        "[Wymagania: umiejętność podstawowa „Pierwsza pomoc & Medycyna (2)”] Łotr wyprowadza atak, aby zaatakować punkt witalny. Uderzenie to może zadać obrażenia krytyczne, które liczą się dla niego jako 200%. Przy zadaniu obrażeń, generuje 1 punkt Gniewu, a 2 punkty przy trafieniu krytycznym.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Rytm Walki",
      description:
        "Zwadźca wczuwa się w rytm walki, zdobywając na okres 3 tur [wliczając turę rzucania] bonusy: +5 szansy na trafienie ataku podstawowego, +3% szansy na trafienie krytyczne.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Broń na każdą okazję",
      description:
        "[Wymagania: umiejętności podstawowe „Atletyka (3)”, „Kuglarstwo (3)”] Liczne przygody nauczyły Cię, że różne bronie są dobre na różne okazje. Waga każdej broni znajdującej się na twoim wyposażeniu jest przez ciebie odczuwana jako jedynie połowa wartości realnej. Wymiana broni staje się akcją darmową, którą wykonać możesz maksymalnie raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Ekspercka Walka Oburącz",
      description:
        "[Wymagania: zdolności „Walka oburącz”, „Kontratak”] Kiedy postać korzystająca z dwóch broni jednoręcznych do walki wręcz ma wyprowadzić Kontratak, może dopłacić dodatkowo 1 Kondycji i Gniewu, by móc również wykonać atak podstawowy bronią trzymaną w drugiej ręce. Ten dodatkowy atak jest objęty wszystkimi modyfikatorami standardowymi dla zdolności „Kontratak”. Efekt można aktywować nie częściej niż raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Finta",
      description:
        "[Wymagania: zdolność „Walka Oburącz” lub „Szybki Atak”] Postać może wybrać, by nie wyprowadzać dodatkowego ataku z „Walki Oburącz” lub „Szybkiego Ataku”, by zyskać do początku kolejnej tury bonus +1 do Pancerza, zapewnić sobie Ochronę (10), jak również zwiększyć szansę na sukces ataków okazji i ataków ze zdolności „Kontratak” o +5.",
      isPassive: true,
      puCost: 1,
      krag: 3,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Zamaszysty Cios",
      description:
        "Zwadźca wyprowadza serię ciosów w przeciwnika i 2 wybranych wrogów, którzy sąsiadują zarówno z celem, jak i samym Łotrem. Wykonuje osoby rzut na trafienie dla każdego z celów. Cel, który otrzyma obrażenia od tej zdolności, będzie doświadczał kary o wartości -15 do szansy na sukces ataków podstawowych i zdolności typu „uderzenie” wyprowadzanych w Zwadźcę.",
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA POJEDYNKÓW",
    },
    {
      name: "Kłus",
      description:
        "Jeździec poświęca całą turę na wydawanie poleceń wierzchowcowi (zamiast połowy), aby zwiększyć zasięg jego ruchów o +1/+1/+3.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Swoboda w siodle",
      description: "Zmniejsza karę na wykonywanie „Uników” na koniu o 10.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Zaufanie",
      description:
        "Kiedy dosiadasz wierzchowca, jego szansa na „Odwagę” wzrasta o 15.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Jeździecka koordynacja",
      description:
        "Jeździec dopasowuje swoje ruchy tak, aby mniej męczyć wierzchowca w trakcie ruchu. Maksymalna Kondycja dosiadanego wierzchowca zwiększa się o 1/10 AGY jeźdźca.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Skok przez gnoma",
      description:
        "Wierzchowiec w trakcie swojej akcji biegu, może przeskoczyć nad istotą mniejszą od siebie, z którą nie sąsiaduje w momencie rozpoczynania ruchu. Nie generuje przy tym ataków okazji. Jeździec w trakcie skoku musi wykonać test na „Jeździectwo”+10. Niepowodzenie spowoduje upadek jeźdźca (nie wierzchowca) w miejscu skoku, oraz pozwoli wrogowi wyprowadzić ataki okazji. Skok można wykonać maksymalnie 1 raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Wierność",
      description:
        "[Wymagania: zdolność „Zaufanie”] Zwiększa bonus do „Odwagi” zapewniany przez zdolność „Zaufanie” o dodatkowe 5. Całość bonusu otrzymuje również jeździec.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Galop",
      description:
        "[Wymagania „Kłus”] Na końcu każdej tury w której wierzchowiec jest objęty zdolnością „Kłus”, zasięg jego ruchów zwiększa się o dodatkowe +1/+1/+2 a szansa na trafienie jego lub jeźdźca spada o 7. Efekt kończy się na początku tury, jeżeli jeździec nie użyje ponownie „Kłusu” (bonus nie kumuluje się). KRĄG III [dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 10-tego]",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Cwał",
      description:
        "[Wymagania: zdolność „Galop”] Zdolność „Galop” może kumulować się do 3 razy. Jeździec może wybrać, aby nie przyspieszać ponad zwykły galop. Bieg wierzchowca zużywa dodatkowy punkt kondycji za każdy poziom kumulacji powyżej 1.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Jeździecki unik",
      description:
        "[Wymagania: zdolność „Swoboda w siodle”] Kiedy jeździec jest celem akcji ofensywnej której da się uniknąć, może zdecydować by dosiadany wierzchowiec wykonał swoją reakcje. W przypadku powodzenia, razem przemieszczają się na sąsiednie pole a jeździec korzysta z efektów udanego uniku.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Pełne oddanie",
      description:
        "[Wymagania: zdolność „Wierność”] Zwiększa bonus do odwagi zapewniany przez „Wierność” o dodatkowe 5. Panikujący wierzchowiec nie zrzuca już jeźdźca. Wciąż można dobrowolnie zeskoczyć z normalną karą.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA MANEWRÓW JEŹDZIECKICH",
    },
    {
      name: "Mentalne Wyzwolenie",
      description:
        "Usuwa 1 wybrany negatywny efekt ze sprzymierzonego celu. Jeśli był objęty efektem mentalnym (np. Strach, Prowokacja, Wyciszenie, inne do oceny Mistrza Gry), cel odzyskuje 1d4 Życia i Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Zamglenie umysłu",
      description:
        'Umysł celu staje się ociężały, nie pozwalając mu na korzystanie w pełni ze zmysłów. Cel musi zdać darmowy test na "Koncentrację". Jeśli nie zda, do końca swojej następnej tury jego rzuty, które bazują na Inteligencji (w tym potencjalnie na Umiejętności Magiczne) wykonywane są 2 razy i wybierany jest gorszy wynik. Dodatkowo, każdorazowo jeśli chce spostrzec (a więc też obrać na cel) cokolwiek w odległości ponad 6j., musi zdać darmowy test na "Spostrzegawczość".',
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Wsparcie Mentalne",
      description:
        "Moc wchodzenia istotom do głowy może być użyta nie tylko do mieszania w umysłach wrogów, ale też by wzmacniać morale sojuszników. Cel otrzymuje +10 do wszystkich akcji i 1 Odporności na Magię do końca swojej kolejnej tury, jak również zyskuje Osłonę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Natarcie Umysłu",
      description:
        'Gdy cel w zasięgu rzuca test na "Koncentrację", możesz zmniejszyć szansę na ten rzut o 10. Jeśli nie zda rzutu, otrzymuje dodatkowe obrażenia prawdziwe.',
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Okropne Urojenie",
      description:
        'Zsyłasz na cel nadnaturalne urojenia - może zdawać mu się, że ma rój robaków po skórą, czy że gałki oczne wypływają mu z oczodołów. Cel musi zdać darmowy test na "Koncentrację". Jeśli nie zda, otrzymuje obrażenia przebijające i 2 Szaleństwa.',
      isPassive: false,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Kryzys Egzystencjalny",
      description:
        "Trafienia krytyczne oddziałują na zdolności zadające obrażenia typu „Cień”. Nie podnoszą jednak obrażeń, a zmniejszają szanse akcji celu o 10 w jego kolejnej turze. [nie kumuluje się].",
      isPassive: true,
      puCost: 1,
      krag: 1,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Psychiczny Atak",
      description:
        "Atakujesz cel czystą siłą twojego umysłu. Jednocześnie możesz objąć zdolnością do 1/10 INT celów w zasięgu, z dodatkowym kosztem Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Śmierć Ego",
      description:
        'Wywołujesz u celu rozmycie siebie, w obliczach wielkości otaczającego świata. Wywołujesz u celu Średni test na Szaleństwo. Jeśli zda ten test, staje się odporny na Strach, Ogłuszenie, Prowokację i Wyciszenie, zwiększa zadawane obrażenia o 1 i zasięg ruchów o +1/+1/+2 na 2 kolejne tury. Pierwsze użycie na celu daje mu jednorazowo 1 maksymalnej Energii/Gniewu i 20 Doświadczenia. Jeśli cel nie zda testu, otrzymuje efekt "Strachu".',
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Nadciągająca Zagłada",
      description:
        "Zsyłasz na wybraną istotę katastroficzne, przytłaczające wizje. Na początku swojej tury, otrzymuje 1+1/20 INT obrażeń prawdziwych. Ilość obrażeń zwiększa się o 1 z każdą kolejną instancją.",
      isPassive: false,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Krytyk Wewnętrzny",
      description:
        "Wyrzucenie wartości w zakresie trafienia krytycznego na sukces zdolności którą obierasz siebie na cel, umożliwia użycie dowolnej zdolności ofensywnej za 0,5 tury natychmiast po wykonaniu pierwotnej zdolności, z podwojonym kosztem Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Manipulacja Podświadomością",
      description:
        'Możesz wybrać co cel zrobi za 0,5 tury w następnej turze. Aby się oprzeć, cel musi zdać darmowy test na "Koncentrację". Istnieje odpowiedni modyfikator, w zależności od celu wybranej przez Ciebie akcji. Można użyć raz na 10 tur na cel. o Akcja szkodzi wrogowi celu manipulacji – cel zyskuje karę do rzutu na „Koncentrację” o wartości -20 o Akcja jest neutralna dla celu manipulacji – cel zyskuje karę do rzutu na „Koncentrację” o wartości -10 o Akcja szkodzi celowi manipulacji lub jego sojusznikom – brak dodatkowego modyfikatora Zdolności można użyć niebitewnie, by podsunąć komuś myśl do rozważenia, będzie mu się wydawała jego myślą. Jeśli istota uznałaby myśl za zupełnie do niej nie pasującą, może zdawać się sceptyczna, lub aktywnie próbować wykryć ślady magiczne (o ile ma do tego zdolność), jak również zyskuje bonus +10 na rzut przeciw każdemu kolejnemu użyciu "Manipulacji Podświadomością" wykonanego na niej na najbliższe 24 godziny.',
      isPassive: false,
      puCost: 2,
      krag: 3,
      school: "KSIĘGA DOMINACJI",
    },
    {
      name: "Nazwa: Kowal",
      description: "",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "WZMOCNIENIA PRZEDMIOTÓW KLERYKA KUŹNI",
    },
    {
      name: "Nazwa: Zaklinanie",
      description: "",
      isPassive: true,
      puCost: 3,
      krag: 3,
      school: "WZMOCNIENIA PRZEDMIOTÓW KLERYKA KUŹNI",
    },
  ],
} as const;

const normalizeLabel = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

export const getClassAbilityBook = (
  className: string,
): readonly ClassAbilityBookEntry[] => {
  const target = normalizeLabel(className);
  for (const [knownClassName, abilities] of Object.entries(
    CLASS_ABILITY_BOOK,
  )) {
    if (normalizeLabel(knownClassName) === target) {
      return abilities;
    }
  }
  return [];
};

/**
 * Starting characteristics, skills and free PU for each class.
 * Source: warcraft-rpg-9.2.0.txt, lines 3215-3463 (class descriptions)
 */
export const CLASS_STARTING_DATA: Record<string, ClassStartingData> = {
  Wojownik: {
    // Cechy: +2 WS, +2 STR, +2 STA lub +2 CHA
    stats: { WS: 2, STR: 2 },
    choiceStats: { options: ["STA", "CHA"], bonus: 2 },
    basicSkills: [
      "Atletyka (1)",
      "Atletyka (2)",
      "Zastraszanie (1)",
      "Przesłuchiwanie (1)",
    ],
    freePUBasic: 3,
    combatSkills: ["Parada (1)", "Wytrzymałość (1)", "Sztuki Walki (1)"],
    advancedSkills: [
      "Mistrzostwo Broni Białej (1)",
      "Mistrzostwo Broni Białej (2)",
    ],
  },
  Paladyn: {
    // Cechy: +2 WS, +2 SPT, +2 STA lub +2 CHA
    stats: { WS: 2, SPT: 2 },
    choiceStats: { options: ["STA", "CHA"], bonus: 2 },
    basicSkills: [
      "Przekonywanie & Dyplomacja (1)",
      "Jeździectwo (1)",
      "Pierwsza Pomoc & Medycyna (1)",
    ],
    freePUBasic: 3,
    combatSkills: ["Wytrzymałość (1)", "Wyczucie Aury (1)", "Parada (1)"],
    advancedSkills: ["Mistrzostwo Broni Białej (1)", "Sztuka Magiczna (1)"],
  },
  Łowca: {
    // Cechy: +2 AGY, +2 PER, +2 CHA
    stats: { AGY: 2, PER: 2, CHA: 2 },
    basicSkills: [
      "Sztuka Przetrwania (1)",
      "Sztuka Przetrwania (2)",
      "Akrobatyka (1)",
      "Pierwsza Pomoc (1)",
      "Pływanie (1)",
    ],
    freePUBasic: 2,
    combatSkills: ["Unik (1)", "Spostrzegawczość (1)"],
    advancedSkills: [],
    advancedSkillChoice: {
      options: [
        ["Mistrzostwo Broni Białej (1)", "Mistrzostwo Broni Białej (2)"],
        [
          "Mistrzostwo Broni Strzeleckiej (1)",
          "Mistrzostwo Broni Strzeleckiej (2)",
        ],
      ],
      pick: 1,
    },
  },
  Łotr: {
    // Cechy: +2 AGY, +2 PER, +2 SPT
    stats: { AGY: 2, PER: 2, SPT: 2 },
    basicSkills: [
      "Przeszukiwanie (1)",
      "Otwieranie Zamków (1)",
      "Kuglarstwo (1)",
    ],
    freePUBasic: 5,
    combatSkills: [
      "Ukrycie (1)",
      "Spostrzegawczość (1)",
      "Unik (1)",
      "Parada (1)",
    ],
    advancedSkills: [],
    advancedSkillChoice: {
      options: [
        ["Mistrzostwo Broni Białej (1)"],
        ["Mistrzostwo Broni Strzeleckiej (1)"],
        ["Sztuka Magiczna (1)"],
      ],
      pick: 1,
    },
  },
  Kapłan: {
    // Cechy: +4 SPT, +2 CHA
    stats: { SPT: 4, CHA: 2 },
    basicSkills: [
      "Przekonywanie & Dyplomacja (1)",
      "Mistycyzm (1)",
      "Pierwsza Pomoc & Medycyna (1)",
    ],
    freePUBasic: 3,
    combatSkills: ["Wyczucie Aury (1)", "Koncentracja (1)"],
    advancedSkills: ["Sztuka Magiczna (1)", "Sztuka Magiczna (2)"],
  },
  Mnich: {
    // Cechy: +3 AGY, +3 SPT
    stats: { AGY: 3, SPT: 3 },
    basicSkills: [
      "Atletyka (1)",
      "Pierwsza Pomoc & Medycyna (1)",
      "Akrobatyka (1)",
    ],
    freePUBasic: 2,
    combatSkills: [
      "Wyczucie Aury (1)",
      "Koncentracja (1)",
      "Wytrzymałość (1)",
      "Sztuki Walki (1)",
    ],
    advancedSkills: ["Mistrzostwo Broni Białej (1)", "Sztuka Magiczna (1)"],
  },
  Druid: {
    // Cechy: +2 AGY, +2 SPT, +2 STA
    stats: { AGY: 2, SPT: 2, STA: 2 },
    basicSkills: [
      "Sztuka Przetrwania (1)",
      "Wiedza o Świecie (1)",
      "Zastraszanie (1)",
    ],
    freePUBasic: 3,
    combatSkills: ["Ukrycie (1)", "Wytrzymałość (1)", "Unik (1)"],
    advancedSkills: ["Mistrzostwo Broni Białej (1)", "Sztuka Magiczna (1)"],
  },
  Szaman: {
    // Cechy: +2 WS, +2 INT, +2 SPT
    stats: { WS: 2, INT: 2, SPT: 2 },
    basicSkills: [
      "Wiedza o Świecie (1)",
      "Sztuka Przetrwania (1)",
      "Mistycyzm (1)",
    ],
    freePUBasic: 3,
    combatSkills: ["Unik (1)", "Parada (1)", "Wyczucie Aury (1)"],
    advancedSkills: ["Mistrzostwo Broni Białej (1)", "Sztuka Magiczna (1)"],
  },
  Czarnoksiężnik: {
    // Cechy: +2 INT, +2 SPT, +2 STA lub +2 CHA
    stats: { INT: 2, SPT: 2 },
    choiceStats: { options: ["STA", "CHA"], bonus: 2 },
    basicSkills: ["Mistycyzm (1)", "Wiedza o Świecie (1)", "Blefowanie (1)"],
    freePUBasic: 3,
    combatSkills: ["Wyczucie Aury (1)", "Wytrzymałość (1)", "Ukrycie (1)"],
    advancedSkills: ["Sztuka Magiczna (1)", "Sztuka Magiczna (2)"],
  },
  Mag: {
    // Cechy: +3 INT, +3 SPT
    stats: { INT: 3, SPT: 3 },
    basicSkills: [
      "Mistycyzm (1)",
      "Przekonywanie & Dyplomacja (1)",
      "Wiedza o Świecie (1)",
      "Zbieranie Informacji (1)",
    ],
    freePUBasic: 2,
    combatSkills: ["Wyczucie Aury (1)", "Koncentracja (1)"],
    advancedSkills: ["Sztuka Magiczna (1)", "Sztuka Magiczna (2)"],
  },
};
