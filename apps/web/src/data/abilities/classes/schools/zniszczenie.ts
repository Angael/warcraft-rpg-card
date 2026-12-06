import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_ZNISZCZENIE = {
  id: ABILITY_SCHOOL_ID.zniszczenie,
  name: "Zniszczenie",
  abilities: {
    adept_magii_upadku: {
      id: "school:zniszczenie:adept_magii_upadku",
      name: "Adept Magii Upadku",
      description: `Zyskujesz możliwość wpływania poprzez Moc Fel na otaczające Cię żywioły. Możesz używać tej zdolności na poniższe sposoby:
- Możesz wpływać na niemagiczny ogień.
- Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.
- Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.
- Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.
- Możesz zmienić kolor płomienia na zielony.
- Możesz wpływać na niemagiczną wodę.
- Możesz sprawić, by woda na polu 1 j. przestała być zdatna do picia. Będzie miała ohydny smak i zapach, a po wypiciu będzie powodować wymioty.
- Możesz wpływać na niemagiczny wiatr.
- Możesz sprawić, by siła podmuchów wiatru w obszarze do 10 j. wokół ciebie osłabła. Znosi słaby wiatr, jak również osłabia efekty silnych wichur.

Typ: natychmiastowe
Koszt: brak
Czas rzucania: 1 tura
Zasięg: 10
Szansa: pewne`,
      requirements: ["INT >= 30"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    inkantacja_do_chaosu: {
      id: "school:zniszczenie:inkantacja_do_chaosu",
      name: "Inkantacja do Chaosu",
      description: `Składasz Energii Fel ofiarę ze swoich myśli. Zdolności tej można użyć w tej samej turze, co innej zdolności lub użyć jej dwukrotnie. Rzucasz na losy z 6 efektów (rzut 1d6):
1. Zadaje wszystkim istotom (w zasięgu 10 j.) i Tobie 1 punkt obrażeń prawdziwych.
2. Zwiększa obrażenia zadawane przez następny atak, strzał podstawowy lub pocisk Twój i twoich sojuszników (maksymalnie 1+1/20 INT istot, w zasięgu 10j. od rzucającego) o 3 w kolejnej turze.
3. Przywraca 3 Energii.
4. Przywołujesz 2 Impy na 2 najbliższych od ciebie wolnych polach.
5. Nakładasz na siebie klątwę. Zadaje Ci ona 1 punkt prawdziwych obrażeń na początku każdej tury przez 4 kolejne tury. Dodatkowo przywracasz najbliższej, innej istocie 3 punkty Życia.
6. Otrzymujesz 1d4 obrażeń prawdziwych, oraz 2d4/+1d4 punkty Osłony, utrzymującej się przez kolejne 2 tury.

Typ: natychmiastowe / wzmocnienie / natychmiastowe / przywołanie / klątwa / natychmiastowe
Koszt: 1 Energii
Szansa: UM + 20
Czas rzucania: 0,5 tury`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pocisk_chaosu: {
      id: "school:zniszczenie:pocisk_chaosu",
      name: "Pocisk Chaosu",
      description: `Potężny pocisk Energii Chaosu, który zadaje dotkliwe obrażenia. Zadajesz sobie obrażenia własne.

Typ: pocisk
Obrażenia: 2d8+1+1/10 INT [Fel]
Koszt: 4 Energii
Czas rzucania: 1 tura
Zasięg: 10+1/10 PER
Szansa: UM + 15
Obrażenia własne: 1d4+1`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    stozek_promieni_spaczenia: {
      id: "school:zniszczenie:stozek_promieni_spaczenia",
      name: "Stożek Promieni Spaczenia",
      description: `Uwalniasz w wybranym kierunku falę niszczącego promieniowania. Cele otrzymują obrażenia.

Typ: natychmiastowe, stożek
Obrażenia: 1d10+1/20 INT [Fel]
Koszt: 4 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    fala_fel: {
      id: "school:zniszczenie:fala_fel",
      name: "Fala Fel",
      description:
        'Jeśli rzut na "Stożek Płomieni Spaczenia" został rzucony w zakresie trafienia krytycznego, kolejny będzie liczył się jako akcja typu "Inne" i zada obrażenia przebijające. Efekt zanika po 1 minucie poza walką.',
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zaczerpniecie_zycia: {
      id: "school:zniszczenie:zaczerpniecie_zycia",
      name: "Zaczerpnięcie Życia",
      description: `Czarnoksiężnik karmi energię Fel swoją siłą życiową. Otrzymuje prawdziwe obrażenia i przywraca sobie Energię. Można użyć maksymalnie 2 razy na turę.

Typ: natychmiastowe
Przywrócona Energia: 1d4+1
Koszt: 3 Życia
Czas rzucania: darmowe
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zniszczenie_zaklinanie: {
      id: "school:zniszczenie:zniszczenie_zaklinanie",
      name: "Zaklinanie",
      description:
        'Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną "Odczarowanie" z tejże księgi.',
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    niestabilnosc_dusz: {
      id: "school:zniszczenie:niestabilnosc_dusz",
      name: "Niestabilność Dusz",
      description:
        "Jeśli twoja akcja ofensywna pozbawia wroga przytomności, wróg ten otrzymuje dodatkowo 2d4 punktów Obrażeń prawdziwych [Fel]. Zabicie wroga lub pozbawienie go przytomności (maksymalnie 1 raz na wroga na dzień) zwiększa obrażenia twojej następnej instancji obrażeń ze zdolności o 1+1/20 INT. Bonus do Obrażeń może kumulować się do maksymalnie 2 razy. Zabicie wroga resetuje na nim limit dzienny.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    ogien_piekielny: {
      id: "school:zniszczenie:ogien_piekielny",
      name: "Ogień Piekielny",
      description: `Zadajesz obrażenia wszystkim celom wokół Ciebie.

Typ: natychmiastowe, rozbłysk
Obrażenia: 1d6+1/10 INT [Fel]
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    niestabilna_teleportacja: {
      id: "school:zniszczenie:niestabilna_teleportacja",
      name: "Niestabilna teleportacja",
      description: `Przenosisz się na dystans. Można użyć będąc Powalonym. Generujesz losowo jeden z 6 efektów (rzut 1d6).
1. Zakrzywienie Czasoprzestrzeni - zmniejsza szansę na trafienie Cię w kolejnej turze o 10.
2. Wyrwa - zadaje obrażenia wszystkim wokół celu teleportacji w wysokości 1d4+1/10 INT.
3. Żart Chaosu - tracisz dodatkowo 2 punkty Energii. Jeśli nie masz Energii, nic się nie dzieje.
4. Pobranie z Otchłani - regenerujesz 2 punkty Życia
5. Zawroty Głowy - zmniejsza szansę na sukces kolejnej akcji ofensywnej o 15.
6. Wybrany z pozostałych efektów.

Typ: translokacja
Zasięg: 4+1/20 INT j.
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    dotyk_spaczenia: {
      id: "school:zniszczenie:dotyk_spaczenia",
      name: "Dotyk Spaczenia",
      description: `Dotykasz wroga swoją dłonią, przelewając w niego czystą Energię Fel.

Typ: dotyk, prawdziwe
Obrażenia: 1d8+1+1/20 INT [Fel]
Czas rzucania: 1 tura
Koszt: 3 Energii
Szansa: UM + 10 (1. test) oraz WS+MBB+10 (2. test)`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    ognisty_deszcz: {
      id: "school:zniszczenie:ognisty_deszcz",
      name: "Ognisty Deszcz",
      description: `Z nieba spadają rozpalone energią Fel głazy. Zadają obrażenia do 2+1/20 INT wybranym celom na obszarze.

Typ: pocisk, obszarowe (5)
Obrażenia: 1d6+1/10 INT [Fel]
Czas rzucania: 1 Tura
Koszt: 5 Energii
Zasięg: 10+1/10 PER
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    wybuch_duszy: {
      id: "school:zniszczenie:wybuch_duszy",
      name: "Wybuch duszy",
      description:
        "Kiedy zabijasz lub pozbawiasz przytomności wroga poprzez twoje zdolności, możesz wywołać jego wybuch. Cel (jeśli żyje) oraz istoty wokół niego (rozbłysk) otrzymują 1d8+1/10 INT obrażeń [Natychmiastowe, Fel].",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    chaotyczny_smiech_demonow: {
      id: "school:zniszczenie:chaotyczny_smiech_demonow",
      name: "Chaotyczny Śmiech Demonów",
      description:
        "Zadanie obrażeń w turze zwiększa obrażenia zadawane przez twoją pierwszą zdolność w kolejnej turze o 1 (może się kumulować do maksymalnego bonusu +3 obrażeń).",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    osmioramienna_gwiazda_chaosu: {
      id: "school:zniszczenie:osmioramienna_gwiazda_chaosu",
      name: "Ośmioramienna Gwiazda Chaosu",
      description: `Ostateczne zaklęcie Chaosu. Czarnoksiężnik wykrzywia granicę czasu i przestrzeni, pobierając z Wirującej Pustki gigantyczne ilości Energii, którą spuszcza na wrogów. Ilość Energii jest zbyt duża, by móc z pewnością określić efekt (rzut 1d8).
1. Wybrany z pozostałych efektów.
2. Płomienie z zewnątrz - zadaje 1d12+3+1/10 INT obrażeń. [Natychmiastowe, Fel]
3. Pierścień Ognia - wytwarza krąg ognia (4x4), którego przekroczenie (oraz rozpoczęcie tury na polu zajętym przez pierścień) zadaje 1d10+1/10INT [Natychmiastowe, Fel] obrażeń. Czas działania ściany to 10 tur.
4. Bicz Dusz - pocisk, który zadaje 1d12+1/10 INT [Fel] obrażeń. Jeśli istota traci przytomność w wyniku działania tej zdolności, zamiast tego umiera. Jeśli Bicz zabije cel, na stałe zwiększa Energię o 1 (kumuluje się maksymalnie 5 razy).
5. Zdradziecki Chaos - ty i wszystkie cele w rozbłysku otrzymujecie 1d10+1/10 INT obrażeń [Natychmiastowe, Fel]
6. Gniew Mrocznego Tytana - ostateczny wybuch Energii Fel. Zadaje 2d20+1/5 INT obrażeń [Natychmiastowe, Fel] na obszarze (10). Obszar zostaje skażony na wieki. Każdy kto rozpoczyna na nim turę otrzymuje 1 punkt prawdziwych obrażeń
7. Ściana Ognia - wytwarza ścianę (6x1) z ognia, której przekroczenie (oraz rozpoczęcie tury na polu zajętej przez ścianę zadaje 1d10+1/10 INT [Fel] obrażeń natychmiastowych. Czas działania ściany to 10 tur.
8. Portal do Pustki - na niebie otwierają się wrota do Wirującej Pustki. Pomniejsze Demony (w liczbie 1d4+1) wylewają się z nich przez 1d4+1/20 INT tur. Nie masz kontroli nad tymi Demonami.

Typ: ? / natychmiastowe / natychmiastowe, pierścień (4) / pocisk / natychmiastowe / natychmiastowe / natychmiastowe / przywołanie
Czas rzucania: 2 tury
Zasięg: 10+1/10 PER
Koszt: 9 Energii
Szansa: UM - 10 (x2) (dowolny z rzutów liczy się do trafienia krytycznego, jeśli oba zostaną rzucone w zakresie trafienia krytycznego, obrażenia zwiększają się o kolejne 50%)`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    niestabilne_wyladowania: {
      id: "school:zniszczenie:niestabilne_wyladowania",
      name: "Niestabilne Wyładowania",
      description:
        "Zdolności ofensywne Czarnoksiężnika (nie w czasie) mogą zadawać obrażenia krytyczne (150%). Zwiększa szansę na trafienie krytyczne Czarnoksiężnika o +3%. Awanse (5): Rzut na sukces zdolności ofensywnej w zakresie połowy wartości trafienia krytycznego zadaje 200% obrażeń (zamiast 150%).",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    mroczny_portal: {
      id: "school:zniszczenie:mroczny_portal",
      name: "Mroczny Portal",
      description: `Potężne zaklęcie translokacji. Rzucający rozrywa strukturę rzeczywistości i otwiera portal do wybranej przez siebie, odwiedzonej już lokacji. Przez owe przejście może przejść każdy (działa w obie strony). Osoba przechodząca przez portal musi wykonać rzut na Koncentrację lub Wytrzymałość (wybór rzucającego). Jeśli go nie zda, jest otumaniona od nadmiaru Energii Magicznej zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. W najbliższym okresie czasu osoba taka, będzie posiadała karę -10 do wszystkich testów. Czas efektu kumuluje się w przypadku kolejnych porażek w teście. Otwarty portal wstrzymuje bazową regenerację Energii. Portalu można użyć raz na dzień.

Typ: portal
Zasięg: 4+1/20 INT j.
Dystans: miejsce, które odwiedził już rzucający
Czas rzucania: 3 tury
Koszt: 10 Energii (otwarcie) oraz 2 Energii za każdą istotę, która przemieszcza się przez Portal
Szansa: UM (3 rzuty - 1 na każdą turę rzucania)
Długość efektu otępienia: (1 x ilość stopni porażki) godzin`,
      requirements: ["”Niestabilna Teleportacja”, INT >/= 55"],
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
