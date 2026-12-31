import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:kultysta_przedwiecznych_bogow",
    kind: "classPath",
    name: "Kultysta Przedwiecznych Bogów",
    page: 102,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_kultysta_przedwiecznych_bogow.avif",
        page: 102,
        width: 517,
        height: 510,
      },
      {
        src: "/wiki/images/classPath/kaplan_kultysta_przedwiecznych_bogow_02.avif",
        page: 102,
        width: 580,
        height: 388,
      },
      {
        src: "/wiki/images/classPath/kaplan_kultysta_przedwiecznych_bogow_03.avif",
        page: 102,
        width: 586,
        height: 319,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:kultysta_przedwiecznych_bogow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 102,
        text: "",
        classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:1:droga_obledu",
          kind: "pathOption",
          name: "Droga Obłędu",
          page: 102,
          text: "za każdym razem, gdy otrzymujesz punkty [[Szaleństwa|keyword:szalenstwo]], otrzymujesz dodatkowo 15 punktów doświadczenia [do 45 punktów na sesję]. „Uderzenie Umysłu” i „Macki Pustki” zadają obrażenia zwiększone o 1/50 twoich punktów Szaleństwa. „Pocisk Pustki” zadaje obrażenia zwiększone o 1/25 twoich punktów Szaleństwa.",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kultysta_przedwiecznych_bogow:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 102,
        text: "",
        classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
        level: 3,
      },
      options: [
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:3:akolita_nowego_swiata",
          kind: "pathOption",
          name: "Akolita Nowego Świata",
          page: 102,
          text: "jeśli masz przynajmniej 33 punkty [[Szaleństwa|keyword:szalenstwo]], przy użyciu Punktu Przeznaczenia w celu przerzucenia rzutu, rzucasz 2 razy i wybierasz korzystniejszy wynik.",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 3,
        },
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:3:pierwsze_wizje",
          kind: "pathOption",
          name: "Pierwsze Wizje",
          page: 102,
          text: "+5 SPT, +3 [[Szaleństwa|keyword:szalenstwo]]",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kultysta_przedwiecznych_bogow:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 102,
        text: "",
        classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:7:powierzchnia_swieci_jasno_skrywajac_cienie",
          kind: "pathOption",
          name: "Powierzchnia świeci jasno, skrywając cienie",
          page: 102,
          text: "jeśli masz przynajmniej 50 punktów [[Szaleństwa|keyword:szalenstwo]], twoje zdolności leczące wyprowadzone w zakresie trafienia krytycznego przywrócą 150% Życia.\n\nPo osiągnięciu poziomu 16-tego tracisz dostęp do zdolności z księgi Światła Kapłana. PU użyte do wykupienia zdolności z tejże Księgi zostaną zrefundowane.\n\n„Uderzenie Umysłu” i „Pocisk Pustki” wyrzucone w zakresie trafienia krytycznego wywołają test na „Ogłuszenie (0)”.",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 7,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:swiatlo_kaplana",
              refund: true,
              when: {
                level: 16,
              },
            },
          ],
        },
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:7:szepty_cieni",
          kind: "pathOption",
          name: "Szepty Cieni",
          page: 102,
          text: "będąc w [[Ukryciu|skill:ukrycie]] wywołanym przez „Zanikanie”, na koniec każdej tury możesz zregenerować 1d4 punktów Życia i Energii, ale musisz wykonać Łatwy Test na [[Szaleństwo|keyword:szalenstwo]].",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kultysta_przedwiecznych_bogow:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 102,
        text: "",
        classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:12:yogg_saron_bog_smierci",
          kind: "pathOption",
          name: "Yogg-Saron, Bóg Śmierci",
          page: 102,
          text: "zyskujesz dostęp do Zakazanej Księgi Nekromancji. Darmowo wybierasz 2 zdolności 1 Kręgu z tej Księgi.",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 12,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zakazana_ksiega_nekromancji",
            },
          ],
        },
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:12:nzoth_krol_szalenstwa",
          kind: "pathOption",
          name: "N’Zoth, Król Szaleństwa",
          page: 102,
          text: "twoje Życie rośnie o 1+1/10 twojej Inteligencji; ilość Punktów Przeznaczenia rośnie o 1.\n\nDodatkowo zdolność „Mroczne Wizje” może nakłaniać cel do woli Kapłana. Rzucający i cel wykonują rzut na Duch (SPT) – jeśli Kapłan osiągnie więcej stopni sukcesu, może wywrzeć na celu określoną przez siebie sugestię. Im więcej stopni sukcesu względem celu, tym lepszy skutek.",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 12,
          grants: [
            {
              kind: "destinyPoints",
              amount: 1,
            },
            {
              kind: "resourceMax",
              resource: "health",
              amount: 1,
              per: { of: "INT", every: 10 },
            },
          ],
        },
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:12:yshaarj_bestia_o_siedmiu_glowach",
          kind: "pathOption",
          name: "Y’Shaarj, Bestia o Siedmiu Głowach",
          page: 102,
          text: "na początku każdego starcia rzucasz d7. Otrzymujesz bonusy jednego z aspektów Sha. Efekty Aury oddziaływają również na Kapłana.",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 12,
        },
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:12:cthun_pan_chaosu",
          kind: "pathOption",
          name: "C’Thun, Pan Chaosu",
          page: 102,
          text: "jeśli przy rzucie na sukces zdolności wyrzucisz: 11, 22, 33, 44, 55, 66, 77, 88 lub 99, rzucasz na efekt z tabeli.",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kultysta_przedwiecznych_bogow:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 102,
        text: "",
        classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
        level: 16,
      },
      options: [
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:16:skraj_poczytalnosci",
          kind: "pathOption",
          name: "Skraj Poczytalności",
          page: 102,
          text: "kiedy poziom [[Szaleństwa|keyword:szalenstwo]] osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może się już zwiększyć. Zamiast tego, gdy masz otrzymać kolejne punkty, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt [[prawdziwych|keyword:prawdziwe]] obrażeń za każdy punkt Szaleństwa. Jeśli nie zdasz, szansa na sukces wszystkich akcji do końca dnia spada o 5 [kumuluje się].",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 16,
        },
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:16:erupcja_pustki",
          kind: "pathOption",
          name: "Erupcja Pustki",
          page: 102,
          text: "jeśli masz co najmniej 100 punktów [[Szaleństwa|keyword:szalenstwo]], możesz obniżyć szanse na sukces „Uderzenia Umysłu” i „Pocisku Pustki” o 15, by stały się one zdolnościami Natychmiastowymi .",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:kultysta_przedwiecznych_bogow:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 102,
        text: "",
        classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
        level: 23,
      },
      options: [
        {
          id: "pathOption:kaplan:kultysta_przedwiecznych_bogow:23:wrota_nyalotha",
          kind: "pathOption",
          name: "Wrota Ny’Alotha",
          page: 102,
          text: "otwierasz przejście [3x1 pola] do wymiaru przekraczającego możliwości pojmowania śmiertelników. Z tej niezbadanej przestrzeni nie ma powrotu.\n\nWrota utrzymują się 9 tur i mają szansę (67%) na pochwycenie każdej pobliskiej istoty w zasięgu 15 jednostek (osobny rzut na każdy cel w zasięgu) Obcymi Mackami. Macka ma 10+1/10 STA Życia i będzie przyciągała pochwyconą istotę o 1d4+1 jednostek co turę do momentu jej uwolnienia lub zagłady w odmętach Śniącego Miasta.",
          classPathId: "classPath:kaplan:kultysta_przedwiecznych_bogow",
          level: 23,
          fields: {
            "Czas rzucania": "3 tury",
            Szansa: "UM-15 (3x)",
            Koszt: "3 Energii co turę przywoływania",
            "Zasięg rzucania": "6 + 1/10 Szaleństwa [jednostek]",
          },
          mechanics: {
            castTime: {
              turns: 3,
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;
