import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:zakazana_ksiega_nekromancji",
    kind: "abilitySchool",
    name: "Zakazana Księga Nekromancji",
    page: 406,
    text: "",
    circleNotes: {
      "3": "Wykupienie zdolności tego Kręgu nie wymaga posiadania specjalnego Talentu, lecz postać musi znajdować się na poziomie 12 lub wyżej. Bohater otrzymuje dodatkowo 4+1d6 punktów Szaleństwa za każdym razem, gdy wykupuje jedną ze zdolności tego Kręgu za PU.",
    },
    pageEnd: 408,
    images: [
      {
        src: "/wiki/images/abilitySchool/zakazana_ksiega_nekromancji.avif",
        page: 406,
        width: 364,
        height: 367,
      },
      {
        src: "/wiki/images/abilitySchool/zakazana_ksiega_nekromancji_02.avif",
        page: 409,
        width: 611,
        height: 496,
      },
    ],
  },
  abilities: [
    {
      id: "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
      kind: "ability",
      name: "Kolekcjoner Dusz",
      page: 406,
      text: "Za każdym razem, gdy Nekromanta zadaje obrażenia magiczne celowi, generuje on 1 Fragment Duszy. Jeśli w promieniu 15+1/10 SPT j. zginie przeciwnik, który był wcześniej zraniony przez Nekromantę, generuje to dodatkowo 2 Fragmenty Duszy.\n\nMaksymalnie można być w posiadaniu ilości Fragmentów Duszy równej swojemu Maksymalnemu Życiu. Po walce, Nekromanta może uwolnić wszystkie Dusze lub je zatrzymać, lecz wtedy jego [[Punkty Przygotowania|keyword:punkty_przygotowania]] ani [[Kondycja|keyword:kondycja]] nie ulegają regeneracji.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:wejrzenie_w_cienie",
      kind: "ability",
      name: "Wejrzenie w cienie",
      page: 406,
      text: "Zdolność pozwala na dostosowanie oczu do widzenia w absolutnej ciemności. Przez kolejne 10 minut, cel może widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.",
      circle: 1,
      activation: "aktywna",
      puCost: 0,
      requirements: [">45 SPT"],
      fields: {
        Typ: "wzmocnienie",
        Zasięg: "15+1/20 PER",
        Koszt: "1 Energii, wstrzymuje bazową regenerację Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 15",
      },
      mechanics: {
        range: {
          base: 15,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [null],
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:ozywienie_zwlok",
      kind: "ability",
      name: "Ożywienie zwłok",
      page: 406,
      text: "Przelewasz w pobliskie zwłoki czarną magię, powołując je do służby jako [[Ożywione Zwłoki|creature:ozywione_zwloki]]. Są mało stabilne i rozpadają się po niedługim czasie. Jeśli masz wystarczającą ilość zasobów, możesz wskrzesić na raz nawet 2+1/20 SPT zwłok [szansa na sukces akcji zmniejszona o 5 za każde dodatkowe zwłoki jakie chcesz reanimować].",
      summons: [
        {
          text: "Ożywione Zwłoki",
          creatures: ["creature:ozywione_zwloki"],
        },
      ],
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "1 tura",
        "Czas przywołania": "10 minut",
        Koszt: "4 Energii (za 1 Ożywione zwłoki)",
        Zasięg: "5+1/20 SPT",
        Szansa: "UM + 10 (-5 za każde dodatkowe zwłoki)",
      },
      mechanics: {
        range: {
          base: 5,
          scale: {
            characteristic: "SPT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:tarcza_dusz",
      kind: "ability",
      name: "Tarcza Dusz",
      page: 406,
      text: "Używasz swoich mocy, by umieścić istotę częściowo w Krainie Cieni. Daje jej to szansę na całkowite zablokowanie obrażeń.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Bonus do bloku": "10+1/20 SPT %",
        "Czas rzucania": "darmowe",
        Koszt: "2 Fragmenty Dusz",
        "Czas działania": "2 tury (celu)",
        Zasięg: "10+1/20 PER",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "soulShard",
            amount: 2,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:pocisk_cienia",
      kind: "ability",
      name: "Pocisk Cienia",
      page: 407,
      text: "Wystrzeliwujesz we wroga pocisk mroku.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d10+1/20 SPT [Cień]",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:mroczna_sztuka_kontroli_zmarlych",
      kind: "ability",
      name: "Mroczna Sztuka Kontroli Zmarłych",
      page: 407,
      text: "Zyskujesz możliwość ożywienia zwłok w sposób alternatywny. Możesz sprawić, by zwłoki nie rozpadały się po upływie 10 minut, a zamiast tego utrzymywały się dopóki Nekromanta jest przytomny.\n\nZa każde przywołane w ten sposób [[Ożywione Zwłoki|creature:ozywione_zwloki]], maksymalna Energia Nekromanty jest zmniejszona o 2. Po zniszczeniu Ożywionych Zwłok, Maksymalna Energia wraca do normy, jednak Energia obecna pozostaje na swoim poziomie. Możesz kontrolować w ten sposób maksymalnie 1+1/5 poziomu Ożywionych Zwłok.",
      summons: [
        {
          text: "Ożywione Zwłoki",
          creatures: ["creature:ozywione_zwloki"],
        },
      ],
      circle: 1,
      activation: "pasywna",
      puCost: 0,
      requirements: ["poziom 5, „Ożywienie zwłok (aktywna)”"],
      minLevel: 5,
      requirementRules: [
        [
          {
            kind: "level",
            min: 5,
          },
          {
            kind: "owns",
            entryIds: ["ability:zakazana_ksiega_nekromancji:ozywienie_zwlok"],
          },
        ],
      ],
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:studnia_dusz",
      kind: "ability",
      name: "Studnia Dusz",
      page: 407,
      text: "Nekromanta uczy się kontrolować Energię dusz zmarłych. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:kamien_duszy",
      kind: "ability",
      name: "Kamień Duszy",
      page: 407,
      text: "Zamykasz energię życiową istoty w postaci kryształu. Można go użyć w celu przywrócenia sobie punktów Energii. Wymaga przeprowadzenia rytuału na istocie rozumnej posiadającej duszę. Nie można mieć przy sobie więcej niż 1+1/10 Poziomu kamieni Duszy naraz.",
      circle: 1,
      activation: "aktywna",
      fields: {
        "Typ (wytworzenie)": "natychmiastowe",
        "Koszt (wytworzenie)":
          "wstrzymuje regenerację Energii na czas rzucania",
        "Czas rzucania (wytworzenie)": "60 - 1/10 INT minut",
        "Wymaga (wytworzenie)":
          "unieruchomionego, bezbronnego celu posiadającego duszę",
        "Typ (użycie)": "natychmiastowe",
        "Wartość przywróconej Energii (użycie)":
          "1d4+1/10 SPT poświęconej istoty",
        "Koszt (użycie)": "1 Kamień Duszy",
        "Czas rzucania (użycie)": "0,5 tury",
        "Szansa (użycie)": "pewne",
      },
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:pocisk_smierci",
      kind: "ability",
      name: "Pocisk Śmierci",
      page: 407,
      text: "Wystrzeliwujesz we wroga pocisk z energii dusz. Można użyć raz na 3 tur.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d8+1/10 SPT [Śmierć]",
        "Czas rzucania": "darmowa",
        Koszt: "3 Energii, 3 Fragmenty Duszy",
        Zasięg: "10+1/20 PER",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
          {
            resource: "soulShard",
            amount: 3,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
        cooldown: {
          every: 3,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:wiezienie_ciala",
      kind: "ability",
      name: "Więzienie ciała",
      page: 407,
      text: "Wykorzystujesz swoje moce, by powstrzymać Duszę istoty od opuszczenia ciała. Życie istoty może spaść do wartości ujemnych (przekraczając nawet próg śmierci). Istota traci przytomność lub umiera w takich sytuacjach dopiero, gdy Nekromanta przestanie podtrzymywać tę zdolność [przerwie lub zawiedzie w teście na szanse].",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "1 tura (zdolność wymaga podtrzymywania)",
        Koszt: "1 Energii [na turę]",
        Zasięg: "3 j.",
        Szansa: "UM + 10 [rzut co turę]",
      },
      mechanics: {
        range: {
          base: 3,
        },
      },
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:niewrazliwosc_nieumarlych",
      kind: "ability",
      name: "Niewrażliwość Nieumarłych",
      page: 407,
      text: "Przywoływani przez Ciebie nieumarli stają się potężniejsi. Otrzymują +1 punkt Pancerza, a ich Życie i Energia rosną o 1/20 INT.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:udreczone_fragmenty",
      kind: "ability",
      name: "Udręczone Fragmenty",
      page: 408,
      text: "Jeśli jesteś w posiadaniu co najmniej 6 fragmentów Dusz, na koniec tury przywracasz sobie 1 punkt Życia lub Energii [Nekromanta sam wybiera].",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:wir_krainy_cieni",
      kind: "ability",
      name: "Wir Krainy Cieni",
      page: 408,
      text: "Otacza Cię mroczna moc nekromancji. Wszystkie istoty w promieniu 10 j. od Ciebie muszą wykonać darmowy test na „Koncentrację”. Jeśli nie zdadzą, otrzymują obrażenia o wartości 1d8+1/10 SPT, jeśli zdadzą natomiast, obrażenia te są zmniejszone o połowę.\n\nIstoty nieprzytomne automatycznie nie zdają tego testu i otrzymują od tej zdolności 300% obrażeń. Zdolność można użyć raz na 4 tury w razie sukcesu lub za 2 tury w razie porażki. Zdolność nie zadaje obrażeń Nieumarłym, zaś Demony, Istoty Pustki i [[Konstrukty|rule:istoty_przywolane:spis_konstrukty]] automatycznie zdają test na „Koncentrację”.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        Obrażenia: "1d8+1/10 SPT [Śmierć]",
        "Czas rzucania": "darmowa",
        Koszt: "6 Energii, 5 Fragmenty Duszy",
        Zasięg: "10 j.",
        Szansa: "UM",
        Odnowienie: "raz na 4 tury [2 tury w razie porażki]",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
          {
            resource: "soulShard",
            amount: 5,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:filakterium",
      kind: "ability",
      name: "Filakterium",
      page: 408,
      text: "Mistrz Nekromancji może wytworzyć obiekt, który ochroni go przed wizją niechybnego zgonu. W momencie śmierci Nekromanty, zostanie od wskrzeszony jako potężny Lisz. Pojawi się w miejscu pozostawienia przez siebie Filakterium. Filakterium jest powiązane z duszą Nekromanty, aktywuje się niezależnie od dystansu dzielącego postać od obiektu, o ile oboje przebywają w tym samym wymiarze lub dusza Nekromanty nie zostanie pochwycona.\n\nWykonanie Filakterium wymaga drogocennych składników: 2x Serce Magii/6x Magiczny Kryształ, przetopionego czystego złota (o wartości 25 złotych monet).\n\nFilakterium rozładowuje się przy aktywacji [można je doładować wykorzystując [[1x Serce Magii|item:1x_serce_magii]]/2x Magiczny Kryształ]. Obiekt ten waży 10 jednostek.\n\nPo wskrzeszeniu się przy pomocy Filakterium (po raz pierwszy), dotyka cię efekt z tabeli, lecz zyskuje zamiast tego poniższą zdolność pasywną [jeśli już umarłeś, tracisz zdolność „Nieumarły” i zyskujesz poniższą zdolność]:\n- „Lisz” – postać Lisza to jedynie szkielet, a więc nie posiada Żywotności (STA). Wszystkie testy i współczynniki, których składową jest Żywotność, opierają się zamiast tego na średniej wartości Charyzmy i Ducha (1/2 CHA + 1/2 SPT). Nie musi jeść, pić, spać, czy też oddychać, a spożywanie pokarmów nie przynosi żadnych korzyści. Zmniejsza zasięg Ruchu, Szarży i Biegu o 1. Jeśli kontrolujesz co najmniej 6 Fragmentów Dusz, obrażenia zadawane przez twoje [[Istoty Przywołane|rule:istoty_przywolane]] rosną o 1.\n\nDodatkowo, im dłużej jesteś Liszem, tym większą moc zyskujesz, Zyskujesz dodatkowe bonusy co kilka poziomów względem zyskania zdolności [„Awanse” na kolejne poziomy].\n- Przyzwyczajenie do ruchu eterycznego (2 Awanse): usuwa karę do zasięgów Ruchu, Szarży i Biegu zapewniają przez zdolność „Lisz”.\n- Generał Umarłych (4 Awanse): jeśli kontrolujesz co najmniej 6 Fragmentów Dusz, zwiększa zasięg ruchów wszystkich twoich istot przywołanych o +1/+1/+3.\n- Arcylisz (6 Awansów): otrzymujesz jednorazowo +5 do dwóch wybranych Cech. Otrzymujesz jednorazowo +2 PU. Otrzymujesz dodatkowy bonus zależny od twojej klasy:\n- „Mistrz Potępionych” (Mag) – Ty, jak również wszystkie istoty przez Ciebie przywołane otrzymują +1 Odporności na Magię. Otrzymujesz zdolność „Sieć Myśli” oraz możliwość wyboru 2 innych zdolności 1-wszego poziomu z Księgi Cienia Kapłana. Możesz stale łączyć się w „Sieci Myśli” ze swoim Panem, niezależnie od odległości was dzielącej.\n- „Prawda Boga Śmierci” (Kapłan) – zdolności z Księgi Cieni Kapłana powodują wytworzenie 1 dodatkowego „Fragmentu Duszy”, jeśli zadały obrażenia przynajmniej 1 celowi.\n- „Tarcza Splugawionych Dusz” (Szaman) – jeśli użyjesz na sobie „Tarczy Dusz”, jej efekt nie kończy się, dopóki nie utracisz przytomności lub sam jej nie wyłączysz (0,5 tury, pewne).\n- „Wysłannik Krainy Cieni” (Druid) – wszyscy wrogowie w promieniu 25 j. mają szansę na sukces reakcji oraz Odwagę zmniejszone o 10.\n- „Herald Rozkładu” ([[Czarnoksiężnik|class:czarnoksieznik]]) – zwiększa obrażenia i bonus do obrażeń „Niestabilności Dusz” odpowiednio do 4d4 oraz 3+1/20 INT. „Wir Krainy Cieni”może zostać teraz użyty raz na 3 tury, a w przypadku porażki można użyć w kolejnej turze.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:straz_przyboczna",
      kind: "ability",
      name: "Straż Przyboczna",
      page: 409,
      text: "Możesz stale kontrolować dodatkowo 3 [[Ożywione Zwłoki|creature:ozywione_zwloki]] swoją „Mroczną Sztuką Kontroli Zmarłych (pasywna)”. Jeśli posiadasz „Armia Szkieletów”, jeden Szkielet z tej puli może być „Rozrywaczem” lub „Magiem”.",
      summons: [
        {
          text: "3 Ożywione Zwłoki",
          creatures: ["creature:ozywione_zwloki"],
          count: 3,
        },
      ],
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:mroczne_wskrzeszenie",
      kind: "ability",
      name: "Mroczne Wskrzeszenie",
      page: 409,
      text: "Opanowujesz do Perfekcji sztukę animacji ciał. Więzisz pierwotną Duszę użytkownika z powrotem w jego Ciele.\n\nMożna dopłacić 1 jednostkę Pyłu Magicznego i zamknąć Dusze poległej istoty w innym ciele. Po wskrzeszeniu celu przy pomocy tej zdolności, dotyka go efekt z tabeli, lecz zyskuje zamiast tego poniższą zdolność (chyba, że posiada już zdolność „Wola Nieumarłego”, „Lisz” lub „Nieumarły Rycerz”):\n- „Wola Nieumarłego” – kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących Punktów Życia. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "10 minut",
        Koszt: "8 Energii, 1 Kryształ Magiczny",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:armia_szkieletow",
      kind: "ability",
      name: "Armia Szkieletów",
      page: 409,
      text: "Kiedy przywołujesz [[Ożywione Zwłoki|creature:ozywione_zwloki]], możesz (za dopłatą 1 punktu Energii za sztukę) wybrać jeden z dwóch zaawansowanych wariantów: [[Szkielet Rozrywacz|creature:szkielet_rozrywacz]] lub [[Szkielet Mag|creature:szkielet_mag]]. Wśród Ożywionych Zwłok zapewnianych przez „Mroczną Sztukę Kontroli Zmarłych (pasywna)”, może być obecnych 1/10 poziomu tych zaawansowanych wariantów.",
      summons: [
        {
          text: "Szkielet Rozrywacz",
          creatures: ["creature:szkielet_rozrywacz"],
        },
        {
          text: "Szkielet Mag",
          creatures: ["creature:szkielet_mag"],
        },
      ],
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:ozywiona_reka",
      kind: "ability",
      name: "Ożywiona Ręka",
      page: 409,
      text: "Kiedy przywołujesz [[Ożywione Zwłoki|creature:ozywione_zwloki]], możesz (za dopłatą 1 punktu Energii) przywołać dodatkowo Ożywioną Rękę, która będzie twoim wiernym przywołańcem rozmiaru małego.\n\nOżywiona Ręka nie wlicza się do limitu „Ożywienia Zwłok”, jednak można posiadać przywołaną jedynie 1 rękę na raz. Ręka utrzymuje się do czasu jej zniszczenia, lub utraty przytomności/śmierci przywołującego.",
      summons: [
        {
          text: "Ożywioną Rękę",
          creatures: ["creature:ozywiona_reka"],
        },
      ],
      circle: 3,
      activation: "pasywna",
      puCost: 0,
      requirements: ["„Ożywienie zwłok (aktywna)”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:zakazana_ksiega_nekromancji:ozywienie_zwlok"],
          },
        ],
      ],
    },
    {
      id: "ability:zakazana_ksiega_nekromancji:kosciany_wierzchowiec",
      kind: "ability",
      name: "Kościany Wierzchowiec",
      page: 409,
      text: "Przelewasz magię w okoliczne szczątki zwierzęcia tworząc Kościanego Wierzchowca, które może być twoim [[Wierzchowcem|keyword:wierzchowiec]] (o ile spełnia wymagania). Jego wzrok jest twoim wzrokiem. Rumak nie pozwala innym istotom, by go ujeżdżały, chyba, że Nekromanta wydał mu inne polecenie.\n\nTyp rumaka to [[Elitarny Bojowy|rule:suplement_wierzchowcow]], wielkości odpowiadającej zwierzęciu za życia. Jego [[Kondycja|keyword:kondycja]] jest nieskończona, Odwaga pewna, a wszystkie statystyki podstawowe oraz szanse są zwiększone o 5. Gdy Rumak zostaje zniszczony, maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się.",
      summons: [
        {
          text: "Kościanego Wierzchowca",
          creatures: ["creature:kosciany_wierzchowiec"],
        },
      ],
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "przywołanie",
        Koszt: "zmniejsza maksymalną Energię na czas przywołania o 4",
        "Czas przywołania":
          "do odwołania (1 tura [Akcja typu „Inne”]) lub utraty przytomności/śmierci użytkownika",
        "Czas rzucania": "1 minuta",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          minutes: 1,
        },
      },
    },
  ],
};

export default data;
