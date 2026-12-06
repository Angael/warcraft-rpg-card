import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_OCHRONA = {
  id: ABILITY_SCHOOL_ID.ochrona,
  name: "Ochrona",
  abilities: {
    charyzmatyczna_osobowosc: {
      id: "school:ochrona:charyzmatyczna_osobowosc",
      name: "Charyzmatyczna Osobowość",
      description:
        "Jeśli nie zdasz testu na „Blefowanie”, możesz przerzucić rzut bez używania Punktu Przeznaczenia. Efekt może wystąpić nie częściej niż raz na godzinę.",
      requirements: ["CHA >= 30"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    ochrona_podstawy_obrony: {
      id: "school:ochrona:ochrona_podstawy_obrony",
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    tarcza_swiatlosci: {
      id: "school:ochrona:tarcza_swiatlosci",
      name: "Tarcza Światłości",
      description: `Rzucasz swoją tarczą w wybranego wroga. Tarcza wiedziona mocą Światłości powraca po chwili do twojej ręki.

Typ: pocisk
Obrażenia: 1d8+1/20 SPT [Moc Święta]
Czas rzucania: 1 tura
Zasięg: 5+1/20 SPT
Koszt: 2 Energii (wymaga posiadania tarczy na wyposażeniu)
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    przelamanie_ochrony: {
      id: "school:ochrona:przelamanie_ochrony",
      name: "Przełamanie Ochrony",
      description: `Wzmacniasz swój kolejny atak podstawowy. Będzie on o 10+1/5 SPT trudniejszy do zablokowania (blok, unik, parada i inne akcje reakcji). Porażka w rzucie na sukces zabiera cały koszt Energii.

Typ: wzmocnienie ataku
Czas rzucania: darmowa
Koszt: 2 Energii
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    swiatlo_mnie_broni: {
      id: "school:ochrona:swiatlo_mnie_broni",
      name: "Światło Mnie Broni!",
      description: "Zapewnia +1 odporności na magię.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    ustapienie_przed_prawda: {
      id: "school:ochrona:ustapienie_przed_prawda",
      name: "Ustąpienie przed Prawdą",
      description:
        "Akcja „Szarży” zakończona sukcesem, powoduje odepchnięcie wroga do tyłu o 1d3 j. (cel musi być duży albo mniejszy).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    doskok: {
      id: "school:ochrona:doskok",
      name: "Doskok",
      description:
        "Możesz wykonać akcję „Szarża” do sprzymierzeńca. Zamiast atakować go, dajesz mu dodatkową akcję reakcji do początku jego kolejnej tury. Akcja ma 91% szansy na sukces. Istnieje 50% szansy na refundację 0,5 tury.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    modlitwa_obroncy: {
      id: "school:ochrona:modlitwa_obroncy",
      name: "Modlitwa Obrońcy",
      description: `Nakłada na ciebie efekt „Wiernego Obrońcy”. Kiedy następnym razem otrzymasz obrażenia, efekt ten zniknie i uleczy Cię. Zdolność można użyć tylko na sobie. Efekt nie kumuluje się. Można użyć raz na turę.

Typ: natychmiastowe
Wartość leczenia: 1d6+1/15 STA
Czas rzucania: darmowe
Koszt: 5 Energii
Szansa: UM+15`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    obronca_ucisnionych: {
      id: "school:ochrona:obronca_ucisnionych",
      name: "Obrońca Uciśnionych",
      description: `Paladyn otacza się blaskiem sprawiedliwości i męczeństwa. Wszyscy wrogowie zostają sprowokowani na 3 tury (z karą do testu o wartości -10) lub do momentu opuszczenia przez którąś ze stron zwarcia. Można podjąć próbę użycia zdolności maksymalnie 1 raz na turę.

Typ: natychmiastowe, rozbłysk, prowokacja (3)
Czas rzucania: darmowe
Koszt: 3 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    dar_krolow: {
      id: "school:ochrona:dar_krolow",
      name: "Dar Królów",
      description:
        "Na początku walki wybierasz jednego ze swoich sprzymierzeńców (nie siebie). Zapewniasz mu bonus +5 do wszystkich cech. Utrata przytomności przez Paladyna przerywa efekt. Po odzyskaniu przytomności, Paladyn może (jako akcję darmową) ponownie wybrać cel tej zdolności.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    niezachwiana_wiara: {
      id: "school:ochrona:niezachwiana_wiara",
      name: "Niezachwiana Wiara",
      description: `Umacniasz swój pancerz przy pomocy Świętego Światła. Twój pancerz rośnie na okres 2+1/15 SPT tur.

Typ: wzmocnienie
Wartość pancerza: 1/20 CHA
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    konsekracja: {
      id: "school:ochrona:konsekracja",
      name: "Konsekracja",
      description: `Zadajesz prawdziwe obrażenia wszystkim wrogom na obszarze.

Typ: natychmiastowe, obszarowe (4), efekt powtórny (2), prawdziwe
Obrażenia: 1d4+1/20 SPT [Moc Święta]
Czas rzucania: 1 tura
Zasięg: 4+1/20 PER
Koszt: 5 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    mlot_prawosci: {
      id: "school:ochrona:mlot_prawosci",
      name: "Młot Prawości",
      description: `Wyprowadzasz we wroga uderzenie swoją bronią wzmocnioną Światłem. Zadaje celowi obrażenia. Jeśli cel otrzymał w przeciągu 2 ostatnich tur Paladyna obrażenia od Konsekracji, uderzenie to wyzwala dodatkową falę, która zadaje obrażenia prawdziwe [natychmiastowe] wszystkim celom w stożku (obejmującym cel uderzenia) i sprawia, że muszą zdać test na „Koncentrację” albo zostaną wyciszeni. Dla określenia typu wykonywanej akcji jest to „uderzenie”. Można użyć nie częściej niż raz na 3 tury.

Typ: uderzenie, natychmiastowe, stożek, prawdziwe, wyciszenie (1)
Obrażenia (uderzenie): 1d8+1/15 CHA [fizyczne]
Obrażenia (stożek): 1d6+1/20 SPT [prawdziwe] [Moc Święta]
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Szansa: WS + MBB`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    blogoslawienstwo_wolnosci: {
      id: "school:ochrona:blogoslawienstwo_wolnosci",
      name: "Błogosławieństwo Wolności",
      description: `Znosisz z wybranego celu (nie siebie) większość efektów kontroli tłumu (ogłuszenie, spowolnienie, strach, wyciszenie, spętanie). Dodatkowo cel ten otrzymuje odporność na te efekty do końca kolejnej tury Paladyna. Jeśli zdjęto z powodzeniem choć jeden negatywny efekt, cel otrzymuje również +10 bonusu szansy na reakcje na ów okres, jak również zostaje uzdrowiony o 1d4+1/20 CHA punktów Życia.

Typ: wzmocnienie
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    niezachwiany_obronca: {
      id: "school:ochrona:niezachwiany_obronca",
      name: "Niezachwiany obrońca",
      description:
        "Jeżeli nie wykonałeś w turze żadnej akcji typu „ruch”, „szarża”, „bieg” lub zdolności typu „translokacja”, otrzymujesz ładunek „Niezachwianego obrońcy”. Kiedy zbierzesz 3 ładunki możesz je zużyć, by sprawić, że do początku kolejnej tury ty i sojusznicy przebywający w promieniu do 1,5 j. wokół Ciebie otrzymali +2 Pancerza. Jeśli sojusznik przestanie być z tobą w zwarciu, traci ten efekt.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    wiekszy_dar_krolow: {
      id: "school:ochrona:wiekszy_dar_krolow",
      name: "Większy Dar Królów",
      description:
        "Kiedy wybierasz cel „Daru Królów”, możesz wybrać jeden z efektów poniżej:  Dar Ocalenia: jeśli wartość punktów Życia celu ma spaść poniżej 0, aktywuje się osłona o wartości 4d4+4 Życia, która przyjmie obrażenia w pierwszej kolejności. Osłona utrzymuje się do początku tury celu. Efekt może aktywować się nie częściej niż raz na 10 tur.  Dar Mądrości: kiedy Paladyn otrzymuje z rąk wroga obrażenia, cel „Daru Królów” regeneruje 1 punkt Energii (maksymalnie 1 punkt Energii na turę).  Dar Mocy: cel zadaje obrażenia zwiększone o +1 względem Nieumarłych, Demonom i Istotom Pustki.",
      requirements: ["zdolność „Dar Królów”"],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    niezlamany_duch: {
      id: "school:ochrona:niezlamany_duch",
      name: "Niezłamany Duch",
      description:
        "Święty wojownik całkowicie powierza swój los Światłości. Nie boi się już niczego. Automatycznie zdaje wszystkie testy na Strach. Dodatkowo kiedy twoje Życie ma spaść do 0 lub poniżej, przytomność tracisz dopiero na koniec twojej następnej tury (o ile nie zostałeś uzdrowiony). Efekt może się aktywować raz na godzinę.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    ochrona_przed_falszywymi_bogami: {
      id: "school:ochrona:ochrona_przed_falszywymi_bogami",
      name: "Ochrona przed fałszywymi bogami",
      description:
        "Pasywna: Podnosi Odporność na Magię celu „Daru Królów” o 1.\nAktywna: Daje Paladynowi oraz wszystkim wybranym celom na obszarze, znaczącą odporność na wrogie zaklęcia. Wartość Odporności na Magię zostaje zwiększona o 10+1/2 CHA do końca następnej tury Paladyna. Można użyć raz na godzinę.\n\nTyp: natychmiastowe, obszarowe (4)\nCzas rzucania: 0,5 tury\nKoszt: 5 Energii\nZasięg: 4+1/10 CHA\nSzansa: UM - 5",
      requirements: [
        "zdolności „Światło Mnie Broni!”; „Dar Królów”; STA + CHA >= 75",
      ],
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    ulepszona_tarcza_swiatlosci: {
      id: "school:ochrona:ulepszona_tarcza_swiatlosci",
      name: "Ulepszona Tarcza Światłości",
      description:
        "Zwiększa obrażenia „Tarczy Światłości” o +1/20 CHA. „Tarcza Światłości” może odbić się w dodatkowy cel za każde 2 nadliczbowe stopnie sukcesu. Może się odbić się maksymalnie do dwóch dodatkowych celów. Tarcza nie może wielokrotnie uderzyć w ten sam cel. Awanse (4): raz na 8 tur możesz użyć „Tarczy Światłości” jako akcji darmowej. Każda wykonana z sukcesem w obszarze „Uświęconego Gruntu” reakcja „Parada”, „Wytrzymałość” lub „Blok” skraca ten czas o 1 turę.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    wieksza_modlitwa_obroncy: {
      id: "school:ochrona:wieksza_modlitwa_obroncy",
      name: "Większa Modlitwa Obrońcy",
      description:
        "Niezachwiana wola Paladyna czyni z niego doskonałego obrońcę i wzór wytrwałości, nawet w obliczu ran. Zmniejsza koszt „Modlitwy Obrońcy” do 4 punktów Energii. Awanse (4): Zwiększa wartość uzdrowienia z „Modlitwy Obrońcy” do 1d8+1/15 STA. Awanse (8): Zwiększa wartość uzdrowienia z „Modlitwy Obrońcy” do 1d10+1/15 STA.",
      requirements: ["„Modlitwa Obrońcy”; „Koncentracja (2)"],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    swiety_cel_tyra: {
      id: "school:ochrona:swiety_cel_tyra",
      name: "Święty Cel Tyra",
      description:
        "Wybierasz sprzymierzony cel, w którego dobro wierzysz. Ilekroć otrzyma on obrażenia, zyskujesz 1 ładunek „Obrońcy Niewinnych”. Ilekroć cel zdolności zada obrażenia, tracisz wszystkie ładunki „Obrońcy Niewinnych”.\n\nTyp: natychmiastowe, wzmocnienie\nCzas rzucania: 0,5 tury\nCzas działania: 1/5 CHA tur\nKoszt: 4 Energii\nZasięg: 10+1/10 CHA\nSzansa: pewne\nObrońca Niewinnych - każdy ładunek zwiększa obrażenia kolejnego ataku podstawowego Paladyna o +1, szansę na trafienie ataku o +5, jak również szansę na trafienie krytyczne owego ataku o +2%. Wyprowadzenie z sukcesem ataku podstawowego (wykonano rzut na obrażenia) pochłania wszystkie ładunki zdolności.",
      requirements: [
        "„Nauki Miłosierdzia”, umiejętność podstawowa „Mistycyzm (3)”",
      ],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    uswiecony_grunt: {
      id: "school:ochrona:uswiecony_grunt",
      name: "Uświęcony Grunt",
      description:
        "Zdolność „Konsekracja” tworzy na swoim obszarze strefę uświęconego gruntu, która utrzymuje się przez 2 kolejne tury Paladyna. Strefa stanowi trudny teren dla Demonów, Nieumarłych i istot Pustki. Kiedy Paladyn znajduje się w tej strefie, otrzymuje +1 Odporności na Magię i +3% szansy na „blok” (jeśli korzysta z tarczy). Awanse (3): kiedy postać znajduje się na obszarze „Uświęconego Gruntu”, wykonany z sukcesem „blok” skraca czas następnego użycia (w tej lub następnej turze) „Niezachwianej Wiary”, „Ciosu Krzyżowca” lub „Świętego Światła” o 0,5 tury (efekt ten może aktywować się nie częściej niż raz na turę). Awanse (5): dla Demonów, Nieumarłych i istot Pustki strefa stanowi wyjątkowo trudny teren; zwiększa też obszar zdolności Konsekracja do obszarowe (5). Awanse (7): pozostawiona na obszarze „Uświęconego Gruntu” święta energia wywołuje świetliste wyładowania. Na początku każdej tury, którą Paladyn rozpoczyna na obszarze „Uświęconego Gruntu”, może on wytworzyć 2 impulsy energii, które zadadzą 2 wybranym celom w obszarze 1d4+1 obrażeń prawdziwych [Moc Święta] – jeśli celem jest sojusznik (nie Nieumarły, nie Demon, nie Istota Pustki) może zostać zamiast tego uzdrowiona o tożsamą wartość.",
      requirements: ["„Konsekracja”, „Światło Mnie Broni!”"],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
