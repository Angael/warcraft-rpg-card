import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ziemia",
    kind: "abilitySchool",
    name: "Ziemia",
    page: 342,
    parentId: "class:szaman",
    text: "",
    classId: "class:szaman",
  },
  abilities: [
    {
      id: "ability:ziemia:kontrola_ziemi",
      kind: "ability",
      name: "Kontrola Ziemi",
      page: 342,
      text: "Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczającą Cię niemagiczną skałę, ziemię i piach. Możesz używać tej zdolności na poniższe sposoby:\n\n- Możesz przemieścić glebę lub piach o objętości maksymalnie 1 metra sześciennego na pola przyległe, tworząc niewielkie wgłębienie lub przeciwnie – spowodować utworzenie z okolicznego podłoża niewielkiego wzniesienia. Formacje nie są trwałe – podlegają sile wiatru, grawitacji i innym zjawiskom, które mogą je uszkodzić.\n\n- Możesz spowodować ruch skalnego podłoża, przesuwając je niby półpłynną masę. Przesuwanie skał jest powolnym i głośnym procesem – elementy kamienia pękają, trzeszczą i ocierają się o siebie. Możesz przesunąć rozmiar odpowiadający 0,1 metra sześciennego skały na niewielką odległość.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "10",
        Szansa: "pewna",
      },
      puCost: 0,
      requirements: ["umiejętność bitewna Wyczucie Aury (2)"],
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:wyczucie_aury",
            rank: 2,
          },
        ],
      ],
    },
    {
      id: "ability:ziemia:szarza_duchow_ziemi",
      kind: "ability",
      name: "Szarża Duchów Ziemi",
      page: 342,
      text: "Duchy Ziemi szarżują do przodu – [[pocisk|keyword:pocisk]] zadaje obrażenia istotom w linii o długości zasięgu zdolności. Wszyscy wrogowie trafieni tym pociskiem muszą wykonać darmowy test na „Wytrzymałość” – jeśli nie zdadzą, otrzymują obrażenia zwiększone o 1d4 i zostają spętani. [[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: koszt +1 Energii, zasięg +4.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], przeszycie, spętanie",
        Obrażenia: "1d6+1/10 SPT [fizyczne]",
        "Czas rzucania": "1 tura",
        Zasięg: "5+1/20 PER",
        Koszt: "3 Energia",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 5,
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
      id: "ability:ziemia:kruszyskalny_orez",
      kind: "ability",
      name: "Kruszyskalny Oręż",
      page: 342,
      text: "Wzmacnia broń Szamana, sprawiając, że ataki podstawowe przebijają część [[pancerza|keyword:pancerz]] celu. Tylko jeden typ wzmocnienia oręża może być użyty na raz („Kruszyskalny Oręż”, Oręż Ognistego Języka” albo „Oręż Fal Oceanów”).",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        "Wartość penetracji": "1+1/20 INT",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        "Czas działania": "3+1/20 SPT tur",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ziemia:zgruchotanie_terenu",
      kind: "ability",
      name: "Zgruchotanie Terenu",
      page: 342,
      text: "Duchy Ziemi kruszą grunt na obszarze. Staje się on Trudnym Terenem, przez co przejście 1 jednostki dystansu wymaga 2 jednostek ruchu. Dodatkowo, każdy obecny na obszarze w momencie rzucania (istoty, przedmioty) otrzymuje 1d4 punktów obrażeń [[prawdziwych|keyword:prawdziwe]].\n\n[[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: koszt +1 Energii, zwiększa obszar na obszarowe (8)",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (5), [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d4 [fizyczne]",
        "Czas rzucania": "1 tura",
        Zasięg: "10+1/20 PER",
        Koszt: "2 Energii",
        Szansa: "UM + 10",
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
      id: "ability:ziemia:podstawy_obrony",
      kind: "ability",
      name: "Podstawy obrony",
      page: 342,
      text: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ziemia:pomniejszy_duch_ziemi",
      kind: "ability",
      name: "Pomniejszy Duch Ziemi",
      page: 343,
      text: "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Ziemi. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego.\n\nIstota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów.\n\nMożesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie [zajmuje to 0,5 tury i jest akcją pewną [„inne”]. Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Deepholm, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Therazane.\n\nDuszek może:\n\n- Komunikować się z Tobą werbalnie i telepatycznie [i wzajemnie], o ile znajdujecie się od siebie w zasięgu do 20 jednostek [metrów].\n\n- Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.",
      summons: [
        {
          text: "Pomniejszego Żywiołaka Ziemi",
          creatures: ["creature:pomniejszy_zywiolak_ziemi_przywolany"],
        },
      ],
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        "Czas rzucania": "10 minut",
        "Czas przywołania": "3+1/20 SPT tur",
        Koszt: "brak",
        Zasięg: "1,5 j.",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [],
        range: {
          base: 1.5,
        },
        castTime: {
          minutes: 10,
        },
      },
    },
    {
      id: "ability:ziemia:tarcza_ziemi",
      kind: "ability",
      name: "Tarcza Ziemi",
      page: 343,
      text: "Wzywasz Duchy Ziemi, by osłoniły Ciebie lub sojusznika w zasięgu. Z okolicznych powierzchni wyrywają się kamienne bloki, kamyczki, a nawet żwir czy piasek, po czym zaczynają krążyć wokół celu. Osłona utrzymuje się przez okres 6 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury).\n\n[[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: koszt +2 Energii, szansa na sukces - 20, wartość [[osłony|keyword:oslona]] +2d4.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]], [[osłona|keyword:oslona]]",
        "Wartość Osłony": "2d4+1/20 SPT",
        "Czas rzucania": "0,5 tury",
        Zasięg: "5+1/20 PER",
        Koszt: "2 Energii",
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
          base: 5,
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
    },
    {
      id: "ability:ziemia:totem_ziemiochwytny",
      kind: "ability",
      name: "Totem Ziemiochwytny",
      page: 343,
      text: "Przywołujesz totem, który spowalnia i zadaje obrażenia. Utrzymuje się przez 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Na raz może być aktywny 1 totem danego typu. Totem ma 7 punktów Życia i 2 punkty [[pancerza|keyword:pancerz]]. [[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: koszt +2 Energii, Totem utrzymuje się dodatkowo 1 turę",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[przywołanie|keyword:przywolanie]]",
        Koszt: "3 Energii",
        Zasięg: "3",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM + 15",
        Efekt:
          "Wszyscy wrogowie stojący na obszarze rozbłysku wokół totemu otrzymują (2+1/20 INT) punkty [[prawdziwych|keyword:prawdziwe]] obrażeń na koniec tury Szamana i są spowolnieni (3,1).",
        "Czas działania": "3 Tury",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 3,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ziemia:sila_z_ziemi",
      kind: "ability",
      name: "Siła z Ziemi",
      page: 343,
      text: "Siła Szaman rośnie wraz z jego bliskością do Duchów Ziemi. Zyskuje +4 STR. Jeśli wybierze „Mistrzostwo Żywiołów: Ziemia”, otrzymuje kolejne +4 STR. Jeśli jest to jego jedyne Mistrzostwo Żywiołów, Szaman zyskuje premię +4 STA.",
      circle: 2,
      activation: "pasywna",
      grants: [
        {
          kind: "characteristic",
          stat: "STR",
          amount: 4,
        },
        {
          kind: "characteristic",
          stat: "STR",
          amount: 4,
          when: {
            has: "talent:szaman:10:mistrzostwo_zywiolow_ziemia",
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 4,
          when: {
            has: "talent:szaman:10:mistrzostwo_zywiolow_ziemia",
            lacks: [
              "talent:szaman:15:mistrzostwo_zywiolow_rozwoj",
              "talent:szaman:25:mistrzostwo_zywiolow_rozwoj",
            ],
          },
        },
      ],
    },
    {
      id: "ability:ziemia:cisniecie_glazem",
      kind: "ability",
      name: "Ciśnięcie Głazem",
      page: 344,
      text: "Prosisz Duchy Ziemi, by te uderzyły twego wroga. Z pobliskiej skalnej powierzchni urywa się kilkunastokilogramowy kamień, który następnie niesiony mocą żywiołu pędzi ku wskazanemu przez Szamana celowi. Cele duże lub mniejsze które otrzymają obrażenia od tej zdolności muszą wykonać rzut na [[Wytrzymałość|skill:wytrzymalosc]] – jeśli nie zdadzą zostają odrzucone o 1d4 j. do tyłu względem Szamana.\n\n[[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: koszt +1 Energii, zwiększa obszar na obszarowe (3)",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], obszarowe (2)",
        Obrażenia: "2d6+1/15 INT [fizyczne]",
        "Czas rzucania": "1 tura",
        Zasięg: "5+1/20 PER",
        Koszt: "3 Energii",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 5,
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
      id: "ability:ziemia:fortyfikacja",
      kind: "ability",
      name: "Fortyfikacja",
      page: 344,
      text: "Podłoże wokół celów unosi się ożywione mocą Duchów Ziemi, by ochraniać cele od ciosów. Obejmujesz do 3 istot [[osłoną|keyword:oslona]], która utrzymuje się przez 6 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury). [[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: szansa na sukces -20, zdolność objąć może do 2 dodatkowych celów",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]], [[osłona|keyword:oslona]]",
        "Wartość Osłony": "2d4+1/20 SPT",
        "Czas rzucania": "1 tura",
        Zasięg: "8+1/20 PER",
        Koszt: "4 Energii",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 8,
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
      id: "ability:ziemia:ekspercka_kontrola_ziemi",
      kind: "ability",
      name: "Ekspercka Kontrola Ziemi",
      page: 344,
      text: "Zwiększa kontrolę nad ziemią, jaką posiada dzięki mocy duchów Szaman.\n\n- Pozwala wyczuwać ruchy obiektów i istot posiadających kontakt z gruntem w zasięgu 30 j.\n\n- Przesunięcie gleby lub piachu może odbywać się w tempie 2 razy szybszym niż uprzednio.\n\n- Podwaja bazowe tempo przesuwania skał. Kiedy próbujesz przesuwać skały, możesz wykonać rzut na Umiejętności Magiczne – za każdy uzyskany stopień sukcesu możesz w tej samej jednostce czasu przemieścić dodatkowo 0,1 metra sześciennego materiału skalnego. Utworzone w ten sposób formy są przesiąknięte magią żywiołu i znacznie bardziej odporne na czynniki środowiska, mogąc tworzyć np. mosty czy kamienne wrota. Koszt wykonania takiego rzutu to 1 Punkt Przygotowania.",
      circle: 3,
      activation: "pasywna",
      puCost: 0,
      requirements: ["zdolność „Kontrola Ziemi”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ziemia:kontrola_ziemi"],
          },
        ],
      ],
    },
    {
      id: "ability:ziemia:emisariusz_ziemi",
      kind: "ability",
      name: "Emisariusz Ziemi",
      page: 344,
      text: "Zwiększa Życie wszystkich twoich Żywiołaków o 4, a [[Pancerz|keyword:pancerz]] o 1. Zwiększa obrażenia ataków podstawowych Żywiołaka Ziemi do 1d10+3, szansę na sukces ataku podstawowego o 10, Życie o 2, a bonus do obrażeń z [[Szarży|keyword:ruch]] wzrasta do +3 [zamiast +2].",
      circle: 3,
      activation: "pasywna",
      puCost: 0,
    },
    {
      id: "ability:ziemia:dar_deepholm",
      kind: "ability",
      name: "Dar Deepholm",
      page: 344,
      text: "Otrzymujesz Błogosławieństwo Skalnej Matki. Skały wzmacniają elementy twojej zbroi, sprawiając, że wartość twojego [[Pancerza|keyword:pancerz]] rośnie o 1.\n\nDodatkowo, kiedy cel będący z tobą w zwarciu zdecyduje się wykonać atak podstawowy w cel inny niż ty, możesz wykonać w niego atak okazji [zużywając reakcję]. Możesz wykonać taki atak 3+1/15 STR razy na dzień.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "stan",
        "Czas rzucania": "0,5 tury",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
      grants: [
        {
          kind: "armor",
          amount: 1,
          when: { activeStance: "ability:ziemia:dar_deepholm" },
        },
      ],
    },
    {
      id: "ability:ziemia:trzesienie_ziemi",
      kind: "ability",
      name: "Trzęsienie Ziemi",
      page: 344,
      text: "Duchy Ziemi przybywają na pomoc Szamanowi. Na ogromnym obszarze Ziemia zaczyna drżeć, zadając obrażenia wszystkim Jego wrogom oraz spowalniając ich. [[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: szansa na sukces - 10, zwiększa obrażenia o 1d4 [dotyczy tylko pierwotnej fali, nie obrażeń z efektów powtórnych]",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (10), efekt powtórny (2), spowolnienie (2,2), [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d4+1+1/20 INT [fizyczne]",
        "Czas rzucania": "1 Tura",
        Koszt: "10 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM – 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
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
      id: "ability:ziemia:gniew_skal",
      kind: "ability",
      name: "Gniew Skał",
      page: 345,
      text: "Z ziemi w wybranych przez Ciebie miejscach pojawiają się 3 kamienne filary [zajmujące po 1 pole]. Filar ma 20 punktów Życia i 4 punkty [[Pancerza|keyword:pancerz]]. Filary utrzymują się do zniszczenia.\n\nKiedy przywołasz filar pod celem i nie uniknie go, otrzyma obrażenia [[prawdziwe|keyword:prawdziwe]] i zostanie odepchnięty na najbliższe wolne pole w kierunku wybranym przez Szamana. Filary mają wysokość około 6 metrów (lub mniej, jeśli nad nimi znajduje się inna przeszkoda terenu, np.: stron jaskini czy dach budynku); blokują one pole widzenia i akcje ofensywne.\n\n[[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: koszt +2 Energii, przywołuje dodatkowy kamienny filar",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], [[przywołanie|keyword:przywolanie]], [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d6+1/20 INT [fizyczne]",
        "Czas rzucania": "1 Tura",
        Koszt: "8 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM – 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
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
      id: "ability:ziemia:ufortyfikowana_pozycja",
      kind: "ability",
      name: "Ufortyfikowana Pozycja",
      page: 345,
      text: "Na początku każdej tury Szamana, istoty które pozostają objęte „Fortyfikacją” oraz „Tarczą Ziemi” otrzymują zwiększenie wartości [[osłony|keyword:oslona]] zapewnianej przez tą zdolność o wartości +1d4 punktów. Efekt działa nawet, jeśli pierwotna [[osłona|keyword:oslona]] ze zdolności została już zniszczona.\n\nEfekt „Ufortyfikowanej Pozycji” kończy się wraz z ukończeniem czasu działania zdolności, otrzymaniem przez cel osłony z innego źródła, jak również w momencie gdy cel „Fortyfikacji” lub „Tarczy Ziemi” poruszy się z pierwotnego miejsca.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:ziemia:potega_ziemi",
      kind: "ability",
      name: "Potęga Ziemi",
      page: 345,
      text: "Bliskość z Duchami Ziemi pozwala Ci rzucać bieglej zdolności z tej Księgi. W zależności od zdolności, zdolności zyskują dodatkowe bonusy, ale też efekty negatywne, jak np. zwiększony koszt użycia. W momencie rzucania Szaman wybiera, czy używa wersji podstawowej czy wzmocnionej.\n\n### Awanse (3)\n\nPo objęciu [[osłoną|keyword:oslona]] ze zdolności Księgi Ziemi, cel otrzymuje +1 [[Pancerza|keyword:pancerz]] do końca swojej kolejnej tury.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ziemia:rozdarcie",
      kind: "ability",
      name: "Rozdarcie",
      page: 345,
      text: "Uderzasz bronią w Ziemię, zadając celom w linii obrażenia. Można użyć raz na 4 tury.\n\n[[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: zdolność tworzy na swoim obszarze strefę nieprzekraczalnego gruntu. Strefę można zniszczyć [40 życia, 2 [[Pancerza|keyword:pancerz]] – przy zniszczeniu rozpada się całość] lub przelecieć nad nią [wysokość około 2+1d4 metra]; można użyć po upływie 2 dodatkowych tur.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], przeszycie (6 + 1/20 INT)",
        Obrażenia: "1d10+2+1/10 SPT [Natura]",
        "Czas rzucania": "0,5 tury",
        Koszt: "6 Energii",
        Zasięg: "6 + 1/20 INT",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:ziemia:kamienny_grobowiec",
      kind: "ability",
      name: "Kamienny grobowiec",
      page: 345,
      text: "Tworzysz krąg z wielkich kamieni wielkości 1 j., które blokują ruch i wzajemną wizję istot z zewnątrz i istoty wewnątrz. Kamienie mają 10 Życia. Jeśli jednostki otrzymają obrażenia od tej zdolności, zostają odepchnięte o 1/1,5 j. na zewnątrz. Jeśli odepchnięcie nie jest możliwe, kamień przygniata cel, unieruchamiając go i zadając na początku jego tury 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]] na turę dopóki kamień nie zostanie zniszczony.\n\nKamienie mają wysokość około 4 metrów, blokują one akcje ofensywne oraz pole widzenia istotom niższym od nich.\n\n[[Wzmocnienie|keyword:wzmocnienie]] [wymaga „Potęga Ziemi”]: szansa -10, Życie Kamieni +10, zapewnia Kamieniom +4 [[Pancerza|keyword:pancerz]]",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], pierścień (3)",
        Obrażenia: "1d4+1/20 SPT [fizyczne]",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Zasięg: "6+1/20 PER j.",
        Szansa: "UM – 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 6,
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
      id: "ability:ziemia:starozytna_sila",
      kind: "ability",
      name: "Starożytna Siła",
      page: 345,
      text: "Trafienia krytyczne [i użycia zdolności w ich zakresie] dają Szamanowi ładunek „Starożytnej Siły”. Kiedy Szaman zbierze 4 ładunków, może je zużyć, by jego kolejna zdolność nie zużyła kosztu Energii. Otrzymane ładunki utrzymują się do najbliższego świtu Słońca.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:ziemia:rozzarzone_skaly",
      kind: "ability",
      name: "Rozżarzone Skały",
      page: 346,
      text: "Rzuty na sukces zdolności obszarowych z Księgi Ziemi w zakresie krytycznym pozwalają na ustawienie 1 „Runy Ognia” na jej obszarze, jako darmowa akcja, bez kosztu Energii [jeśli możesz standardowo korzystać z „Runy Ognia” – zdolność musi być wykupiona lub wybrana z „Mocy Duchów”].\n\nZnajdowanie się na polu sąsiadującym do utrudnień terenu stworzonych przez taką zdolność (kamienne bloki, trudny teren) w swojej turze, powoduje 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]] [raz na turę}.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["talent „Mistrzostwo Żywiołów: Ogień”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["talent:szaman:10:mistrzostwo_zywiolow_ogien"],
          },
        ],
      ],
    },
  ],
};

export default data;
