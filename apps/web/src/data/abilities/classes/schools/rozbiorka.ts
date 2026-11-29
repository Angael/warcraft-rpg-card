import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_ROZBIORKA = {
  id: ABILITY_SCHOOL_ID.rozbiorka,
  name: "Rozbiórka",
  abilities: {
    smykalka_do_materialow_wybuchowych: {
      id: "school:rozbiorka:smykalka_do_materialow_wybuchowych",
      name: "Smykałka do materiałów wybuchowych",
      description:
        "Kiedy postać używa wytworzonego przez siebie materiały wybuchowego (Projekty „Granat”, „Bomba Miedziowa”, „Mina Pełzająca”, „Boom-bot” oraz część projektów zapewnianych przez tę Księgę – zaznaczone w opisie zdolności), dodaje do obrażeń tych przedmiotów dodatkowo +1/15 INT.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    genialny_strzal: {
      id: "school:rozbiorka:genialny_strzal",
      name: "Genialny Strzał",
      description:
        "Wystrzeliwujesz we wroga pocisk niesiony nie tylko celnym okiem, ale też i dokładnymi wyliczeniami. Może zostać użyte tylko jeśli postać korzysta z kuszy lub strzelby. Zdolność może zadawać obrażenia krytyczne. Akcja „Celowanie” może wpłynąć na tą zdolność tak samo, jak na strzał podstawowy.\n\nTyp: strzał\nObrażenia: 1d6+1/15 INT (broń jednoręczna) / 1d8+1/10 INT (broń dwuręczna)\nCzas rzucania: 0,5 tury\nZasięg: 6+1/10 INT\nKoszt: 2 Energii\nSzansa: BS + MBS + 10",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pole_minowe: {
      id: "school:rozbiorka:pole_minowe",
      name: "Pole Minowe",
      description:
        "Przygotowujesz pole min [liczy się jako materiał wybuchowy], które zadają obrażenia istotom, które w nie wchodzą. Za każde pole objęte zdolnością, które istota (inna niż używający zdolności Majster) pokonuje, wykonuje rzut (d100) – w przypadku wartości równych lub większych niż 51 natrafia na ukrytą minę, która zadaje mu obrażenia natychmiastowe i spowalnia. Jeśli wrogowie byli świadkami utworzenia „Pola Minowego”, będą go świadomi. Jeśli nie byli świadkami jego rozstawienia, kiedy zbliżają się na co najmniej 3 jednostki od jego granicy wykonują darmowy rzut na „Spostrzegawczość”-10 – jeśli zdadzą, są świadomi zagrożenia i jego granic.\n\nTyp: Inne, natychmiastowe, obszarowe (7), spowolnienie (1,1)\nObrażenia: 1d6+1/20 INT [fizyczne]\nCzas rzucania: 1 tura\nZasięg: 4+1/20 INT\nKoszt: 4 Energii, 1 Złom\nSzansa: „Majsterkowanie”+1/5 INT + 10",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    energia_naboju: {
      id: "school:rozbiorka:energia_naboju",
      name: "Energia Naboju",
      description:
        "Wzmacniasz kolejny strzał podstawowy, by zadał on bardziej dotkliwe obrażenia. Można użyć, by wzmocnić kolejną zdolność „Genialny Strzał” zamiast strzału podstawowego. Każda użyta zdolność aktywna z Ksiąg Majstra i każde użycie przedmiotu zużywalnego z Księgi Technologii (w ciągu nie więcej niż 1 minuty) zmniejsza koszt następnego użycia tej zdolności o 1 punkt Energii.\n\nTyp: wzmocnienie strzału\nObrażenia: 1d4+1 [fizyczne]\nCzas rzucania: darmowe\nKoszt: 5 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    mechanizm_stacja_z_uzbrojeniem: {
      id: "school:rozbiorka:mechanizm_stacja_z_uzbrojeniem",
      name: "Mechanizm: Stacja z uzbrojeniem",
      description:
        "Postać rozstawia maszynę, która wzmacnia potencjał ofensywny sojuszników Majstra. Mechanizm ma 20 punktów Życia, 4 punkty Pancerza i ma rozmiar „średni”. Po upływie czasu działania Mechanizmu kończy się zasilanie efektu (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nZasięg: 3 j.\nKoszt: 2 Energii, 1 Złom\nSzansa: Majsterkowanie + 15\nCzas działania: 5 tur\nEfekt: Na koniec tury Majstra, Mechanizm może wzmocnić obrażenia następnej akcji ofensywnej celu (nie Majstra) o +1d4 [typ tożsamy z głównym typem wzmacnianej instancji obrażeń]. Jeśli wzmacniana akcja ofensywna ma typ „obszarowe”, „grad” lub „obrażenia w czasie”, bonus do obrażeń wynosi +1 (zamiast +1d4).\nSzansa na aktywację efektu: 67% Zasięg efektu: 3+1/20 INT\nZasięg efektu: 3+1/20 INT",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    niszczycielskie_eksplozje: {
      id: "school:rozbiorka:niszczycielskie_eksplozje",
      name: "Niszczycielskie Eksplozje",
      description:
        "Materiały wybuchowe wytworzone i użyte przez postać (Projekty „Granat”, „Bomba Miedziowa”, „Mina Pełzająca”, „Boom-bot” oraz część projektów zapewnianych przez tą Księgę) mogą zadawać obrażenia krytyczne (150%) w przypadku rzutu na trafienie w zakresie trafienia krytycznego. W przypadku materiałów wybuchowych detonowanych w inny sposób niż rzut, postać wykonuje osobny test d100, by zdeterminować trafienie krytyczne (rzut ten nie wpływa na potencjalne efekty pewnej porażki czy efekty tabeli pecha).",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    zmysl_dewastacji: {
      id: "school:rozbiorka:zmysl_dewastacji",
      name: "Zmysł Dewastacji",
      description:
        "Postać skupia swoje zdolności obliczeniowe na określeniu optymalnego procesu zniszczenia wroga. Postać wybiera wroga w zasięgu zdolności. Jeśli do końca obecnej tury postać zada mu obrażenia strzałem podstawowym lub zdolnością „Genialny Strzał”, może ona wykonać w ten cel do końca trwania obecnej tury rzut granatem/bombą pomimo, że jest to również akcja typu „strzał”. Można spróbować użyć zdolności maksymalnie 1 raz na 4 tury.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 2 Energii\nZasięg: 6+1/10 PER\nSzansa: INT+30",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    miny_przeciwpancerne: {
      id: "school:rozbiorka:miny_przeciwpancerne",
      name: "Miny przeciwpancerne",
      description:
        "„Pole minowe” i „Projekt: Mina Pełzająca” zadają obrażenia przebijające. Awanse (5): Pole minowe zadaje obrażenia zwiększone o 2. Zwiększa zasięg zakopywania Miny Pełzającej o 2.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    miny_sterowane: {
      id: "school:rozbiorka:miny_sterowane",
      name: "Miny sterowane",
      description:
        'Pasywna: Zwiększasz zasięg ruchów Miny Pełzającej o +1/-/-. Aktywna: Możesz wywołać aktywację do 1+1/20 INT zakopanych Min Pełzających w zasięgu do 10 j. Aktywowane Miny natychmiast wykonują 2 akcje „Ruch” w kierunku wskazanego celu w zasięgu 10 j. (od Majstra). Majster wykonuje rzut za każdą aktywowaną minę osobno, a niepowodzenie w rzucie powoduje natychmiastowy wybuch Miny bez przemieszczenia.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: "Majsterkowanie"+10\nZasięg: 10 j.',
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    obszarowa_rozbiorka: {
      id: "school:rozbiorka:obszarowa_rozbiorka",
      name: "Obszarowa rozbiórka",
      description:
        "Następny rzut granatem (Projekt: Granat) w tej lub kolejnej turze postaci staje się akcją obszarowe (5).\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 2 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    plan_wyburzenia: {
      id: "school:rozbiorka:plan_wyburzenia",
      name: "Plan Wyburzenia",
      description:
        "Postać analizuje dokładnie słabości swojego przeciwnika. Wykonaj przeciwstawny rzut: test na Inteligencję z bonusem +8 za każdy wykupiony poziom umiejętności „Majsterkowanie” przeciwko Wytrzymałości lub Koncentracji celu (reakcja celu o większej szansie)– jeśli osiągniesz sukces akcje ofensywne Twoje i wszystkich Twoich sojuszników ignorują 1 punkt Pancerza celu na okres równy 1 turze za każdy stopień sukces w przeciwstawnym teście. Efekt może zostać oczyszczony, jednak by oczyszczenie się powiodło, istota oczyszczająca musi zdać test przeciwstawny równy szansie na sukces zdolności wywołującej oczyszczenie (jeśli akcja oczyszczenia nie zakłada testu na sukces, postać powinna wykonać rzut na UM) przeciwko Inteligencji Majstra – w przypadku przewagi Majstra, efekt nie zostaje oczyszczony. Większe oczyszczenie automatycznie znosi efekt tej zdolności.\n\nTyp: natychmiastowe, klątwa\nCzas rzucania: 0,5 tury\nZasięg: 6+1/10 INT\nKoszt: 4 Energii\nSzansa: test przeciwstawny",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    ekspert_od_materialow_wybuchowych: {
      id: "school:rozbiorka:ekspert_od_materialow_wybuchowych",
      name: "Ekspert od materiałów wybuchowych",
      description:
        "Pasywna: bonus obrażeń zapewniany przez zdolność „Smykałka do materiałów wybuchowych” wzrasta do +1/10\n\nINT. Szansa na trafienie krytyczne postaci wzrasta o +1/15 INT. Pierwsze użycie Punktu Przygotowania w ciągu dnia, by przygotować granaty, bomby i projekty z Księgi Rozbiórki ma 10+INT % szansy, by nie pobrać kosztu Punktu Przygotowania i mieć czas skrócony o -15 minut. Aktywna: postać skupia zasoby swojego intelektu, by dokonać jeszcze potężniejszej eksplozji. Bonusy (zarówno do obrażeń jak i szansy do trafienia krytycznego) tej zdolności zostają podwojone dla najbliższego granatu/bomby (w tej lub kolejnej turze). Efektu można użyć nie częściej niż raz na 3 tury. W przypadku porażki na rzucie na szansę na sukces tej zdolności, postać detonuje losowy granat/bombę którą posiada przy sobie, otrzymując od niej obrażenia (jeśli rzut był w zakresie 98-100, obrażenia rosną do 150%).\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 5 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
      krag: 3,
    },
    ladunek_krytyczny: {
      id: "school:rozbiorka:ladunek_krytyczny",
      name: "Ładunek krytyczny",
      description:
        "Jeśli materiał wybuchowy wytworzony i używany przez postać trafi w zakresie połowy szansy na trafienie krytyczne / rzut d100 bomby detonowanej w inny sposób jest w tym zakresie, obrażenia krytyczne wzrastają do 200% (zamiast 150%).",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    satysfakcja_ze_zniszczenia: {
      id: "school:rozbiorka:satysfakcja_ze_zniszczenia",
      name: "Satysfakcja ze zniszczenia",
      description:
        "Kiedy materiał wybuchowy wytworzony i używany przez postać zada obrażenia przynajmniej 1 celowi swoją swoim wybuchem, Majster regeneruje 1 punkt Energii. Jeśli granat lub bomba zadały obrażenia krytyczne, wartość przywróconej Energii wzrasta o dodatkowe +1.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    taktyka_ostrzalu: {
      id: "school:rozbiorka:taktyka_ostrzalu",
      name: "Taktyka Ostrzału",
      description:
        "Postać może wydać dodatkowe punkty Energii, by zwiększyć kość obrażeń „Genialnego Strzału”. Za 1 dodatkowy punkt Energii może zwiększyć koszt obrażeń do 1d8 (broń jednoręczna) / 1d10 (broń dwuręczna), a za 2 dodatkowe punkty Energii do 1d10 (broń jednoręczna) i 1d12 (broń dwuręczna).",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    arsenal: {
      id: "school:rozbiorka:arsenal",
      name: "Arsenał",
      description:
        "Bonus do obrażeń zapewniany przez „Mechanizm: Stacja z uzbrojeniem” jest zwiększony do 1d4+1/20 INT lub do +1/20 INT w przypadku akcji typu „grad”, „obrażenia w czasie” lub „obszarowe”. Awanse (3): Zwiększa szansę na aktywację efektu „Mechanizmu: Stacja z uzbrojeniem” o +5. Jeśli rzut na szansę aktywacji został wykonany z przynajmniej 2 nadliczbowymi stopniami sukcesu, efekt stacji może objąć dodatkowy cel. Awanse (6): Zwiększa szansę na aktywację efektu „Mechanizmu: Stacja z uzbrojeniem” o +5. Od teraz efekt mechanizmu może objąć 1 dodatkowego sojusznika (w tym samego Majstra) za każde 2 nadliczbowe stopnie sukcesu osiągnięte podczas rzutu na sukces aktywacji.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    specyfikacja_broni_karabin_snajperski: {
      id: "school:rozbiorka:specyfikacja_broni_karabin_snajperski",
      name: "Specyfikacja broni: karabin snajperski",
      description:
        "Kiedy postać używa dwuręcznej broni zasięgowej, zasięg jej strzału rośnie o +2 j. Kiedy postać używa akcji „Celowanie”, może ona dopłacić 2 punkty Energii, by zwiększyła ona obrażenia kolejnego strzału podstawowego o +1d4, jak również zasięg strzału o dodatkowe +2 j. [dopłacenie Energii w taki sposób liczy się jako użycie zdolności Majstra na potrzeby innych efektów].",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    specyfikacja_broni_karabin_maszynowy: {
      id: "school:rozbiorka:specyfikacja_broni_karabin_maszynowy",
      name: "Specyfikacja broni: karabin maszynowy",
      description:
        "Kiedy postać używa broni zasięgowej (dwuręcznej lub jednoręcznej), zyskuje bonusy jeśli znajduje się dostatecznie blisko celu. Jeśli dystans dzielący ją od celu strzału podstawowego lub zdolności „Genialny Strzał” jest równy lub mniejszy niż 3+1/20 INT j., obrażenia tych akcji ofensywnych wzrastają o +1, a ich szansa na trafienie krytyczne o +3%. Każda trafiona akcja typu strzał (wykonano rzut na obrażenia) zapewnia ładunek „Salwy Maszynowej” – kiedy postać uzyska 3 ładunki tego efektu, może zużyć je i wydać 2 punkty Energii, by móc wyprowadzić dodatkowy darmowy strzał podstawowy w zasięgu 3+1/20 INT. Postać może posiadać maksymalnie 3 ładunki „Salwy Maszynowej”. Postać traci wszystkie ładunki w ciągu 1 minuty poza walką.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    ladunek_improwizowany: {
      id: "school:rozbiorka:ladunek_improwizowany",
      name: "Ładunek Improwizowany",
      description:
        'Możesz stworzyć na prędce „Projekt: Granat”, korzystając z twoich wolnych zasobów. Tak stworzony granat korzysta z wszelkich bonusów, jednak jest bardziej niestabilny - przy rzucie, wynik 92-100 powoduje wybuch w ręce. Za dopłatą 1 Energii, możesz stworzyć Boom-bota zamiast Granatu. Przy niepowodzeniu, nie pobiera Punktu Przygotowania.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: 1 Złomu, 1 Energii, 1 Punkt przygotowania\nSzansa: "Majsterkowanie"+5',
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    profesjonalne_miny: {
      id: "school:rozbiorka:profesjonalne_miny",
      name: "Profesjonalne Miny",
      description:
        "Zwiększa życie Miny Pełzającej o +3. Waga Miny Pełzającej zmniejsza się do 2 j.",
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
