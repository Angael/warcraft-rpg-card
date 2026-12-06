import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_STRZELECTWO = {
  id: ABILITY_SCHOOL_ID.strzelectwo,
  name: "Strzelectwo",
  abilities: {
    duchowy_strzal: {
      id: "school:strzelectwo:duchowy_strzal",
      name: "Duchowy strzał",
      description: `Pocisk stworzony z siły duchowej Łowcy, które zadaje obrażenia pojedynczemu wrogowi.

Typ: pocisk
Obrażenia: 1d6+1/10 SPT [Magia Tajemna]
Czas rzucania: 0,5 tury
Zasięg: zasięg strzału podstawowego
Koszt: 3 Energii
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    rykoszet: {
      id: "school:strzelectwo:rykoszet",
      name: "Rykoszet",
      description: `Twój kolejny strzał podstawowy ma szansę odbić się od pierwotnego celu i uderzyć w dodatkowy cel w zasięgu – wymaga to jednak osiągnięcia 3 stopni sukcesu na rzucie na sukces strzału. Obrażenia odbitego strzału są tożsame z pierwotnym (rzut na obrażenia), jednak jego szansa na trafienie krytyczne jest zmniejszona o połowę.

Typ: wzmocnienie strzału
Czas rzucania: darmowe
Koszt: 1 Energii, 1 Punkt Przygotowania
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wielostrzal: {
      id: "school:strzelectwo:wielostrzal",
      name: "Wielostrzał",
      description: `Wystrzeliwujesz obok siebie 2 strzały – każdą w inny cel w zasięgu. Akcja „Celowanie” może wpływać na tę zdolność.

Typ: strzał
Obrażenia: 1d8+1/10 PER
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Szansa: BS+MBS-10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ostrozne_celowanie: {
      id: "school:strzelectwo:ostrozne_celowanie",
      name: "Ostrożne celowanie",
      description: "Podnosi bonus za celowanie z 10 do 15.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    aspekt_sokola: {
      id: "school:strzelectwo:aspekt_sokola",
      name: "Aspekt Sokoła",
      description: `Podnosi szansę na sukces umiejętności „Spostrzegawczość” o 10. Zwiększa szansę na trafienie Strzałem podstawowym o 5.

Typ: stan
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    duchowe_mistrzostwo: {
      id: "school:strzelectwo:duchowe_mistrzostwo",
      name: "Duchowe Mistrzostwo",
      description:
        "Trafienie celu strzałem podstawowym, zwiększa szansę na sukces kolejnego „Duchowego Strzału” o 5, a jego obrażenia o +1 (może się kumulować maksymalnie 3 razy).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    mierzony_strzal: {
      id: "school:strzelectwo:mierzony_strzal",
      name: "Mierzony strzał",
      description:
        "Kiedy zadajesz obrażenia strzałem podstawowym poprzedzonym celowaniem, odzyskujesz 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    staly_grunt: {
      id: "school:strzelectwo:staly_grunt",
      name: "Stały Grunt",
      description:
        "Jeśli nie wykonałeś w ciągu tury akcji „Ruch”, „Szarża”, Bieg” lub zdolności typu „Translokacja”, zyskujesz ładunek „Stałego Gruntu”. Kiedy zbierzesz 5 ładunków, możesz je zużyć, by wykonać 1 darmowy strzał podstawowy. Możesz mieć maksymalnie 7 ładunków. Walkę zaczynasz z 2 ładunkami.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    zadlo_wiwerny: {
      id: "school:strzelectwo:zadlo_wiwerny",
      name: "Żądło Wiwerny",
      description: `Strzelasz we wroga pocisk z usypiającym jadem, który przy trafieniu powoduje test na Uśpienie celu.

Typ: strzał, uśpienie (10)
Czas rzucania: 1 tura
Zasięg: zasięg strzału podstawowego
Obrażenia: 1d8+1/10 PER [fizyczne]
Koszt: 4 Energii
Szansa: BS + MBS + 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    szybki_ostrzal: {
      id: "school:strzelectwo:szybki_ostrzal",
      name: "Szybki ostrzał",
      description: `Wystrzeliwujesz we wroga 4 pociski. Zużywa 4 strzały. Zasięg równy strzałowi podstawowemu.

Typ: strzał, grad (4)
Obrażenia: 1d8+1/10 PER [fizyczne]
Czas rzucania: 1 tura
Koszt: 6 Energii
Szansa: BS+MBS+5
Zasięg: zasięg strzału podstawowego`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wybuchowy_pocisk: {
      id: "school:strzelectwo:wybuchowy_pocisk",
      name: "Wybuchowy Pocisk",
      description: `Przygotowujesz do wystrzału specjalny wybuchowy pocisk, który natychmiastowo zada celowi oraz wszystkim istotom na obszarze rozbłysku wokół niego 1d6+3 obrażeń. Wytworzenie wybuchowego pocisku wymaga 1x Żółtego prochu i 1x strzały, bełtu lub pocisku do broni palnej.

Typ: strzał, obszarowe (3), natychmiastowe
Czas rzucania: 0,5 tury
Zasięg: zasięg strzału podstawowego
Obrażenia: 1d6+3 [fizyczne]
Koszt: 4 Energii
Szansa: BS + MBS`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    zabojczy_strzal: {
      id: "school:strzelectwo:zabojczy_strzal",
      name: "Zabójczy Strzał",
      description: `Potężny strzał, który zadaje dotkliwe obrażenia wszystkim celom w linii. Zadanie obrażeń za pomocą „Duchowego strzału” zmniejsza koszt następnego użycia tej umiejętności o 1.

Typ: strzał, przeszycie
Obrażenia: 1d10+1/10 PER [fizyczne]
Czas rzucania: darmowa
Zasięg: zasięg strzału podstawowego
Koszt: 10 Energii
Szansa: BS + MBS + 5`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    znak_lowcy: {
      id: "school:strzelectwo:znak_lowcy",
      name: "Znak Łowcy",
      description: `Wybierasz sobie swoją zwierzynę. Obrażenia Twoje i twojego Zwierzęcego Towarzysza będą niwelować 1/15 PER pancerza. Znak łowcy nie może obejmować więcej niż 1 cel na raz. Twój „Duchowy Strzał” – jeśli jest wymierzony w cel „Znaku Łowcy” – zadaje obrażenia równe 1d8+1/10 SPT (zamiast 1d6). Utrzymuje się 10 tur. (licząc od kolejnej tury Łowcy, do końca ostatniej tury).

Typ: klątwa
Czas rzucania: 1 tura
Koszt: 4 Energii
Szansa: BS + MBS + 10`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    ciagly_ogien: {
      id: "school:strzelectwo:ciagly_ogien",
      name: "Ciągły Ogień",
      description:
        "Jeśli wykonałeś lub próbowałeś wykonać strzał podstawowy 3 tury pod rząd, w czwartej turze i każdej kolejnej (o ile wymagania pozostają spełnione) (po kolejnym strzale / próbie; maksymalnie raz na turę) możesz wystrzelić dodatkowe 2 strzały podstawowe jako darmową akcję. Szansa na trafienie tych strzałów, jak również ich szansa na trafienie krytyczne, są równe jedynie połowie tych wartości dla zwykłego strzału podstawowego, jak również z obrażeniami zmniejszonymi o -1. Strzały te nie mogą być wzmocnione zdolnościami i efektami typu „Wzmocnienie strzału”.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    celne_oko: {
      id: "school:strzelectwo:celne_oko",
      name: "Celne oko",
      description:
        "Celowanie zwiększa obrażenia kolejnego strzału podstawowego o dodatkowe 1/20 PER. Trafienie krytyczne strzału podstawowego w cel „Znaku Łowcy” przywraca również 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    strzaly_mocy: {
      id: "school:strzelectwo:strzaly_mocy",
      name: "Strzały Mocy",
      description:
        "Strzały podstawowe mogą przeszyć pierwszy trafiony cel. Jeśli strzał osiągnął co najmniej 3 stopnie sukcesu, może trafić kolejny cel linii. Taki strzał liczy się jako posiadający efekt Przeszycie (1). Dodatkowo trafiony cel może wykonywać reakcje, jakby był trafiony zwyczajnym strzałem podstawowym. Wykonywany jest jeden rzut na obrażenia na oba potencjalne cele.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    potrojny_wielostrzal: {
      id: "school:strzelectwo:potrojny_wielostrzal",
      name: "Potrójny Wielostrzał",
      description:
        "Możesz zwiększyć ilość celów „Wielostrzału” do trzech, dopłacając do jego kosztu 1 punkt Energii. Awanse (4): Trafienie krytyczne może oddziaływać na obrażenia „Wielostrzału”.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    strzal_w_tyl_glowy: {
      id: "school:strzelectwo:strzal_w_tyl_glowy",
      name: "Strzał w tył głowy",
      description:
        "Podczas użycia Ataku Okazji, możesz wykonać strzał podstawowy (zamiast ataku podstawowego) w cel.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
