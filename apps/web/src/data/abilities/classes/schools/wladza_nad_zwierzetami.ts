import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_WLADZA_NAD_ZWIERZETAMI = {
  id: ABILITY_SCHOOL_ID.wladza_nad_zwierzetami,
  name: "Władza Nad Zwierzętami",
  abilities: {
    zwierzecy_towarzysz: {
      id: "school:wladza_nad_zwierzetami:zwierzecy_towarzysz",
      name: "Zwierzęcy Towarzysz",
      description: `Pasywna: Łowca zawsze ma przy swoim boku Zwierzęcego Towarzysza. Posiada odrębną turę na wykonywanie akcji, bezpośrednio przed lub po Łowcy. Można wybrać jednego z trzech podstawowych typów towarzyszy. Dokładny gatunek zwierzęcia z jakim postać rozpoczyna grę jest wyborem gracza – jednak nie może być to zwierzę latające (do ustalenia z Mistrzem Gry).
Gdy Łowca traci przytomność, towarzysz musi zdać test na „Odwagę”, jeśli go nie zda, doznaje efektu „Strachu”. Łowca może porzucić i zmienić towarzysza.
Aktywna: Łowca próbuje oswoić napotkaną bestię. Stanie się ona jego nowym Towarzyszem [zamiast poprzedniego]. Typ nowego towarzysza [ofensywny, defensywny, przebiegły] określa Mistrz Gry.

Typ: natychmiastowe
Czas rzucania: 30 minut
Koszt: wstrzymuje regenerację Energii
Szansa: CHA+15+/-odpowiedni modyfikator (3 rzuty – za każde 10 minut rzucania)`,
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    trik: {
      id: "school:wladza_nad_zwierzetami:trik",
      name: "Trik",
      description: `Polecasz Towarzyszowi wykonać jakąś wyznaczoną akcję.

Typ: komenda
Czas rzucania: 1 tura
Szansa: CHA+30+/-modyfikator za trudność Triku`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    za_przykladem: {
      id: "school:wladza_nad_zwierzetami:za_przykladem",
      name: "Za Przykładem",
      description:
        "Zadanie wrogowi obrażeń krytycznych atakiem podstawowym lub strzałem podstawowym powoduje, że twój Zwierzęcy Towarzysz zaatakuje cel, wykonując w niego darmowy atak podstawowy (jeśli ma taką możliwość).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    oswojenie: {
      id: "school:wladza_nad_zwierzetami:oswojenie",
      name: "Oswojenie",
      description: `[10.1.0: zdolność włączona do „Zwierzęcego Towarzysza” – nie wymaga osobnego wykupienia]
Łowca próbuje oswoić napotkaną bestię. Stanie się ona jego nowym Towarzyszem [zamiast poprzedniego].

Typ: natychmiastowe
Czas rzucania: 30 minut
Koszt: 3 Energii
Szansa: CHA+15+/-odpowiedni modyfikator (3 rzuty – za każde 10 minut rzucania)`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    aspekt_geparda: {
      id: "school:wladza_nad_zwierzetami:aspekt_geparda",
      name: "Aspekt Geparda",
      description: `Zwiększa zasięg wszystkich ruchów twoich i Towarzysza o 1.

Typ: stan
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wylizanie_ran: {
      id: "school:wladza_nad_zwierzetami:wylizanie_ran",
      name: "Wylizanie Ran",
      description: `Przywracasz punkty Życia swojego Zwierzęcego towarzysza do pełna. Można użyć jedynie poza walką.

Typ: natychmiastowe
Czas rzucania: 10 minut
Koszt: wstrzymuje bazową regenerację Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    strzala_z_przyneta: {
      id: "school:wladza_nad_zwierzetami:strzala_z_przyneta",
      name: "Strzała z Przynętą",
      description: `Przygotowujesz strzałę z porcją pokarmu dla twojego zwierzaka. Jeśli strzał podstawowy wzmocniony tą zdolnością trafi w cel, kolejny atak/strzał podstawowy Towarzysza wymierzony w ten cel będzie miał szansę na sukces zwiększoną o 10 oraz obrażenia zwiększone o 1/20 CHA.

Typ: wzmocnienie strzału
Czas rzucania: darmowe
Koszt: 1 Punkt Przygotowania + porcja pokarmu dla Towarzysza
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    rozkaz_zabicia: {
      id: "school:wladza_nad_zwierzetami:rozkaz_zabicia",
      name: "Rozkaz zabicia",
      description: `Zwiększa szansę na trafienie twojego zwierzaka o 20% na kilka tur.

Typ: komenda, wzmocnienie
Czas działania: 3+1/20 CHA tury
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Szansa: CHA+30`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    gniew_bestii: {
      id: "school:wladza_nad_zwierzetami:gniew_bestii",
      name: "Gniew Bestii",
      description:
        "Zwiększa obrażenia zadawane przez Zwierzęcego Towarzysza o 1 i jego szansę na trafienie o 10.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    skoordynowany_atak: {
      id: "school:wladza_nad_zwierzetami:skoordynowany_atak",
      name: "Skoordynowany atak",
      description: `Ty i twój towarzysz razem atakujecie cel, zadając mu obrażenia. Cel musi być w zasięgu ataku/strzału podstawowego zarówno Łowcy jak i Towarzysza. Zdolność może zadawać obrażenia krytyczne, jednak zamiast zadawać 150% obrażeń, jej obrażenia rosną o 1d4+1. Zdolności można użyć nie częściej niż raz na 4 tury. Każde trafienie ataku/strzału podst. twojego Towarzysza (osiągnięto sukces na trafienie, niezależnie od reakcji celu) zmniejsza koszt Energii zdolności o 1.

Typ: komenda, uderzenie/strzał
Obrażenia: 1d10+1d4+1/20 AGY + 1/10 CHA [fizyczne]
Czas rzucania: 1 tura (Zwierzęcy Towarzysz), 0,5 tury (Łowca)
Koszt: 4 Energii
Szansa: 0,5 x (WS + MBB lub BS + MBS) + CHA + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    zwierzak_gruboskorny: {
      id: "school:wladza_nad_zwierzetami:zwierzak_gruboskorny",
      name: "Zwierzak Gruboskórny",
      description:
        "Zwiększa Pancerz zwierzaka o 1 i wartość jego Życia o 5+1/5 Poziomu.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    drapieznik_doskonaly: {
      id: "school:wladza_nad_zwierzetami:drapieznik_doskonaly",
      name: "Drapieżnik doskonały",
      description:
        "Zwiększa zasięg ruchu towarzysza o +1/+1/+1, jak również zapewnia dodatkowy bonus w zależności od typu:  Ofensywny – +3% szansy na trafienie krytyczne (Towarzysza i Łowcy);  Defensywny – +1 punkt pancerza;  Przebiegły – +1 dodatkową reakcję na turę. Awanse (4): Zwiększa Maksymalne Życie Towarzysza o +8. Awanse (8): Zapewnia Towarzyszowi +5 do szansy na sukces ataku/strzału podstawowego. Zwiększa obrażenia ataku/strzału podstawowego Towarzysza o +1. Awanse (12): Zapewnia Towarzyszowi dodatkowy bonus zależny od jego typu:  Ofensywny – zwiększa obrażenia ataku podstawowego o 1d4-1;  Defensywny – zapewnia dodatkowo +1 Pancerza, +5 do szansy na „Paradę”, jak również +4 Życia;  Przebiegły – zwiększa obrażenia „Trujących Ataków” do 4 punktów obrażeń na turę, jak również sprawia, że akcja „Bieg” wzmocniona „Zmianą Pozycji” nie generuje ataków okazji.",
      isPassive: true,
      puCost: 4,
      krag: 3,
    },
    zwierzeta_pod_ochrona: {
      id: "school:wladza_nad_zwierzetami:zwierzeta_pod_ochrona",
      name: "Zwierzęta pod Ochroną",
      description:
        "Zwierzęcy Towarzysz regeneruje 2 punkt Życia za każdym razem, gdy zadaje wrogowi obrażenia atakiem lub strzałem podstawowym. Zwiększa maksymalne Życie Towarzysza o 6.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    rozkaz_szarzy: {
      id: "school:wladza_nad_zwierzetami:rozkaz_szarzy",
      name: "Rozkaz Szarży",
      description: `Zwierzak szarżuje na dużym dystansie, zadając obrażenia wszystkim celom w linii i mając szansę na ich ogłuszenie. Przemieszczenie nie generuje ataków okazji. Można użyć raz na 4 tury.

Typ: komenda, translokacja, przeszycie, ogłuszenie (10),
Obrażenia: 1d10+1/10 AGY [fizyczne]
Czas rzucania: 1 tura (zwierzaka), 0,5 tury (łowcy)
Zasięg: 3+1/20 AGY
Koszt: 5 Energii
Szansa: CHA+15`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    aspekty_bestii: {
      id: "school:wladza_nad_zwierzetami:aspekty_bestii",
      name: "Aspekty Bestii",
      description:
        "Zwierzęcy Towarzysz czerpie również korzyści z aspektu wybranego przez Łowcę. W przypadku Aspektów, które i tak obejmują normalnie Towarzysza, bonus przez nie zapewniany jest podwajany.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    zabkowany_strzal: {
      id: "school:wladza_nad_zwierzetami:zabkowany_strzal",
      name: "Ząbkowany strzał",
      description: `Wzmacniasz swój strzał podstawowy, by pobudzić dzikość Towarzysza. Jeśli strzał trafi w cel [nie zostanie zablokowany lub zniweczy reakcją], Towarzysz wyprowadzi w niego darmowy atak lub strzał podstawowy [o ile jest w zasięgu]. Można użyć maksymalnie raz na turę.

Typ: wzmocnienie strzału
Czas rzucania: darmowe
Koszt: 3 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    sztuczka: {
      id: "school:wladza_nad_zwierzetami:sztuczka",
      name: "Sztuczka",
      description: `[Brak kosztu PU; Wymagania: zdolność „Trik”]
Twój towarzysz może wykonać nagłą sztuczkę w czasie walki. Można użyć zdolności na poniższe sposoby:
- Towarzysz może przeturlać się o 3 j. Jeśli wykonano z sukcesem, towarzysz odzyskuje 0,5 tury. Generuje Ataki Okazji.
- Towarzysz może przemieścić się za istotę, z którą jest w zwarciu. Kolejny atak/strzał podstawowy który Towarzysz wyprowadzi w cel za który się przemieścił, będzie niemożliwy do zniweczenia reakcją.
- Towarzysz może zamienić się z chętnym sojusznikiem [mogącym się przemieścić] w odległości do 2 j. miejscami. Nie generuje Ataków Okazji.
Sztuczki można użyć raz na 3 tury. Nie można użyć, kiedy Łowca jest nieprzytomny.

Typ: translokacja
Czas rzucania: 0,5 tury (Towarzysza), darmowe (Łowcy)
Koszt: darmowe
Szansa: CHA+30`,
      isPassive: false,
      puCost: 0,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
