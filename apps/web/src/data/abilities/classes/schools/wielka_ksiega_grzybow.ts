import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_WIELKA_KSIEGA_GRZYBOW = {
  id: ABILITY_SCHOOL_ID.wielka_ksiega_grzybow,
  name: "Wielka Księga Grzybów",
  abilities: {
    grzybobranie: {
      id: "school:wielka_ksiega_grzybow:grzybobranie",
      name: "Grzybobranie",
      description: `Możesz udać się na Grzybobranie, by nazbierać świeżych grzybów. Do końca obecnego dnia, możesz używać Punktów Przygotowania w celu uznania, że podczas czasu spędzonego na „Grzybobraniu” znalazłeś danego grzyba. Uznanie, że znaleziono danego grzyba z listy poniżej jest akcją darmową o koszcie 1 Punktu Przygotowania. Niektóre zdolności mogą poszerzać pulę grzybów, jakie możesz znaleźć podczas „Grzybobrania” (ich koszt może się różnić i będzie zaznaczony w tych zdolnościach). Grzybami można rzucać (szansa na trafienie 60+poziom, typ: strzał) lub zjadać (akcja pewna, typ: Inne), a czas użycia obu tych akcji to 0,5 tury. Grzyby są świeże do końca obecnego dnia, potem nie nadają się już do użytku.

Typ: wzmocnienie
Czas rzucania: 30 minut
Koszt: brak
Szansa: 91%
Lista grzybów:
1.Bardzo odżywczy grzyb – zjedzenie grzyba przywraca istocie 1d4+1 Życia. Rzut tym grzybem zadaje 1 punkt
obrażeń.
2.Niesamowicie śmierdzący grzyb – zjedzenie tego grzyba wywołuje test na „Wytrzymałość”: porażka wywołuje
wymioty, które zabierają 0,5 tury i zmniejszają szansę na kolejną reakcję (w tej lub następnej turze) o -20,
sukces zaś wytwarza wokół Ciebie aurę smrodu na 1 minutę (nie może zostać oczyszczona) – wszystkie istoty
na obszarze rozbłysku wokół Ciebie otrzymują karę -15 na sukces akcji ofensywnych i umiejętności. Rzut tym
grzybem zadaje celowi 1 punkt obrażeń, jak również zmniejsza szansę na sukces jego akcji ofensywnych i
umiejętności o -15 na okres do końca jego najbliższej tury.
3. Grzyb pełen energii – zjedzenie tego grzyba zapewnia w kolejnej turze dodatkowo 0,5 tury. Rzut tym
grzybem zadaje celowi 1d6+1 obrażeń (fizyczne).
4. Naprawdę smaczny grzyb – zjedzenie tego grzyba zapewnia +10 na sukces kolejnej akcji. Rzut tym grzybem
zadaje 1 punkt obrażeń.`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    grzybowa_moc: {
      id: "school:wielka_ksiega_grzybow:grzybowa_moc",
      name: "Grzybowa Moc!",
      description: `Przelewasz moc grzybów w dwóch pobliskich sojuszników. Cele otrzymują 2 punkty Osłony, która utrzymuje się maksymalnie 3 tury. (licząc od kolejnej tury druida, do końca ostatniej tury). Pierwsza akcja ofensywna (nie obszarowe, nie grad) jaką wykonają cele w obecnej i kolejnej turze zada +2 obrażeń. Możesz użyć „Grzybowej Mocy!” tylko na 1 celu, ale nie wpływa to na koszt. Nie można użyć tej zdolności na sobie.

Typ: wzmocnienie
Czas rzucania: 0,5 tury
Koszt: 5 Energii
Zasięg: 3
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    grzybiczy_promien: {
      id: "school:wielka_ksiega_grzybow:grzybiczy_promien",
      name: "Grzybiczy Promień",
      description: `Strzelasz w cel promieniem energii grzybni. Koszt Energii tej zdolności jest zredukowany do 0, jeśli w ciągu poprzedniej tury Druid zużył przynajmniej 7 punktów Energii.

Typ: pocisk
Obrażenia: 1d6+1/15 SPT [Natura]
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Zasięg: 10+1/20 PER
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    grzybiczy_los: {
      id: "school:wielka_ksiega_grzybow:grzybiczy_los",
      name: "Grzybiczy Los",
      description: `Wgłębiasz się w grzybnię w poszukiwaniu mocy. Wykonaj rzut 1d4, by wylosować efekt z poniższych: 1. Wytrwałość Grzyba – przywraca 1d4-1 punktów Życia i 1 punkt Kondycji 2. Mądrość Grzyba – zwiększa o +10 szansę na sukces kolejnej akcji ofensywnej. Zada ona +1 obrażeń. 3. Sprawność Grzyba – kolejne użycie umiejętności podstawowej (w tej lub kolejnej turze) ma +10 szansy na sukces, jak również ma czas użycia zmniejszony o -0,5 tury. 4. Zasobność Grzyba – przywraca 2 punkty Energii. Następne użycie zdolności (w tej lub kolejnej turze) ma koszt Energii zwiększony o +1. Liczy się jako akcja typu „Inne”.

Typ: wzmocnienie
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    grzybica_stop: {
      id: "school:wielka_ksiega_grzybow:grzybica_stop",
      name: "Grzybica Stóp",
      description: `Wysyłasz z dłoni promień grzybni, który spowalnia wroga przy trafieniu.

Typ: pocisk, spowolnienie (2,5)
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Zasięg: 10+1/20 PER
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    legendarna_grzybica_stop: {
      id: "school:wielka_ksiega_grzybow:legendarna_grzybica_stop",
      name: "Legendarna Grzybica Stóp",
      description:
        "Kiedy używasz zdolności „Grzybica Stóp”, możesz dopłacić 1 Punkt Przygotowania, by cel musiał wykonać test na Wytrzymałość – dodatkowe efekty zdolności zależą od wyniku testu: - Cel zdaje z > niż 4 stopniami sukcesu: brak dodatkowych efektów - Cel zdaje z ≤ 3 stopniami sukcesu: spowolnienie utrzymuje się przez minutę. Może zostać oczyszczone. - Cel nie zdaje testu: spowolnienie utrzymuje się bez określonego końca. Efekty oczyszczenia zmniejszają siłę spowolnienia o 1, lecz mogą zadziałać maksymalnie raz na dzień. Większe oczyszczenie usuwa efekt.",
      requirements: ["zdolność „Grzybica Stóp”, poziom 12"],
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    talent_do_grzybow: {
      id: "school:wielka_ksiega_grzybow:talent_do_grzybow",
      name: "Talent do grzybów",
      description:
        "Daje dostęp do Drzewka talentów Grzybomanty. Gracz sam wybiera, z którego z Drzewek (Druida czy Grzybomanty) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zgrzybialy_druid: {
      id: "school:wielka_ksiega_grzybow:zgrzybialy_druid",
      name: "Zgrzybiały Druid",
      description:
        "Na ciele Druida rosną liczne grzyby, które może zebrać. Na początku każdego dnia pojawia się na nim grzyb, który może zerwać. Wykonaj rzut (1d4) by określi, który z listy grzybów z „Grzybobrania” urósł tego dnia. Możesz go zebrać bez kosztu Punktu Przygotowania. Rosnące Grzyby czerpią siłę z zasobów Grzybomanty, przez co jego Maksymalna Energia spada o 1. Awanse (3): Na Druidzie rośnie więcej grzybów. Rzuć dodatkową kostką 1d4, by określić jaki inny grzyb z „Grzybobrania” rośnie dziś na Druidzie. Maksymalna Energia Grzybomanty spada ponownie o 1. Awanse (5): Na Druidzie rośnie więcej grzybów. Rzuć dodatkową kostką 1d4, by określić jaki inny grzyb z „Grzybobrania” rośnie dziś na Druidzie. Jeśli masz wykupione „Dobre Grzyby” lub „Niedobre grzyby”, zamiast tego rzuć 1d4 i zbierz grzyba z listy odpowiedniej zdolności. Maksymalna Energia Grzybomanty spada o 1.",
      requirements: ["zdolność „Grzybobranie”; poziom 8"],
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    grzybowa_nova: {
      id: "school:wielka_ksiega_grzybow:grzybowa_nova",
      name: "Grzybowa Nova",
      description: `Uwalniasz z siebie chmurę toksycznych zarodników. Zadajesz obrażenia istotom na obszarze rozbłysku, jak również wywołujesz u nich rzut na „Wytrzymałość” – jeśli nie zdadzą, otrzymują spowolnienie (2,1), a także nie mogą do początku najbliższej tury Grzybomanty wykonywać ataków okazji.

Typ: natychmiastowe, rozbłysk
Obrażenia: 1d6+1/10 SPT [Natura]
Czas rzucania: 0,5 tury
Koszt: 6 Energii
Szansa: UM – 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    zarodnikowy_pocisk: {
      id: "school:wielka_ksiega_grzybow:zarodnikowy_pocisk",
      name: "Zarodnikowy Pocisk",
      description: `Ciskasz w cel pocisk z zarodników. Zadaje on celowi obrażenia przy trafieniu i połowę obrażeń w przypadku pomyślnego zniweczenia reakcją.

Typ: pocisk
Obrażenia: 1d10+1/10 SPT [Natura]
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Zasięg: 6+1/20 PER
Szansa: UM - 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    grzyb_z_wnetrza: {
      id: "school:wielka_ksiega_grzybow:grzyb_z_wnetrza",
      name: "Grzyb z Wnętrza",
      description:
        "Grzybomanta zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:  Druid Pazura – kiedy przebywasz w jednej ze „Zwierzęcych Form”, wszystkie istoty na obszarze rozbłysku wokół Ciebie otrzymując karę -10 do szansy na „Koncentrację” i „Umiejętności Magiczne” (efekt ten jest podwajany, jeśli dana istota zadała Ci obrażenia w czasie swojej poprzedniej tury).  Wielki Uzdrowiciel – gdy leczysz sojusznika objetego „Magicznymi Sporami”, możesz zdecydować zdjąć z niego ten efekt aby zwiększyć wartość uzdrowienia o 1d4+wartość osłony.  Mędrzec Grzybni – gdy rzucasz na efekt grzyba, którego możesz znaleźć „Grzybobraniem”, rzucasz dwukrotnie i wybierasz wynik. Alternatywnie, postać może nie wybierać talentu poziomu 10-tego. W takim przypadku zyskuje ona poniższy efekt:  Saprotrof – postać zyskuje dostęp do Zakazanej Księgi Nekromancji. Zyskujesz zdolności: „Kolekcjoner Dusz” i „Ożywienie Zwłok” z tejże księgi. Kiedy obejmujesz sprzymierzoną istotę efektem „Magicznych Spor”, możesz objąć dodatkowo do 1/20 SPT przywołanych istot sprzymierzonych Osłoną z tego efektu.",
      requirements: ["poziom 10"],
      isPassive: true,
      puCost: 0,
      krag: 2,
    },
    usypiajace_zarodniki: {
      id: "school:wielka_ksiega_grzybow:usypiajace_zarodniki",
      name: "Usypiające Zarodniki",
      description:
        "Trafienia krytyczne wpływają teraz na zdolności Wielkiej Księgi Grzybów oraz rzuty Twoimi grzybami, a twoja szansa na trafienie krytyczne rośnie o 2%. Zamiast zwiększać obrażenia, powodują jednak Uśpienie (-10) u celów.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    przeznaczenie_grzybow: {
      id: "school:wielka_ksiega_grzybow:przeznaczenie_grzybow",
      name: "Przeznaczenie Grzybów",
      description:
        "Kiedy używasz zdolności „Grzybiczny Los”, otrzymujesz 2 różne efekty (wykonaj rzut 2d4). Jeśli wylosujesz ten sam efekt podczas pojedynczego użycia, efekty nie kumulują się.",
      requirements: ["zdolność „Grzybiczy Los”"],
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    przywolanie_grzybowego_olbrzyma: {
      id: "school:wielka_ksiega_grzybow:przywolanie_grzybowego_olbrzyma",
      name: "Przywołanie Grzybowego Olbrzyma",
      description: `Skupiasz potęgę wszechobecnej grzybni, przyzywając Grzybowego Olbrzyma, by zgniótł twoich przeciwników.

Typ: przywołanie
Czas rzucania: 1 tura
Czas przywołania: 5+1/20 SPT tur
Koszt: 10 Energii
Zasięg: 8+1/20 PER
Szansa: UM - 5`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
