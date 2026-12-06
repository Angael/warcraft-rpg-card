import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_WALKA = {
  id: ABILITY_SCHOOL_ID.walka,
  name: "Walka",
  abilities: {
    nieczyste_zagrywki: {
      id: "school:walka:nieczyste_zagrywki",
      name: "Nieczyste zagrywki",
      description:
        "Umożliwia wykonanie w jednej turze więcej niż jednej akcji danego typu. Każda kolejna akcja tego samego typu ma swoją szansę na sukces zmniejszoną o 10 (kumulujące się). Nie dotyczy akcji darmowych.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    sprint: {
      id: "school:walka:sprint",
      name: "Sprint",
      description: `Kolejna akcja „Bieg” (w tej turze) wymaga jedynie 0,5 tury. Można użyć raz na turę.

Typ: natychmiastowe
Czas rzucania: darmowe
Koszt: 3 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    mistrz_zwarcia: {
      id: "school:walka:mistrz_zwarcia",
      name: "Mistrz zwarcia",
      description: "Znosi karę za strzał w zwarciu.",
      requirements: ["umiejętność „Mistrzostwo Broni Strzeleckiej (3)”"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    postawa_defensywna: {
      id: "school:walka:postawa_defensywna",
      name: "Postawa defensywna",
      description: `Zwiększa szansę na sukces umiejętności reakcji o 5 na jedną turę. Daje na ten okres dodatkową akcję reakcji. Można użyć raz na turę.

Typ: natychmiastowe
Czas rzucania: darmowe
Koszt: 2 Energii
Szansa: WS + MBB + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    miedzy_oczy: {
      id: "school:walka:miedzy_oczy",
      name: "Między oczy",
      description: `Wykonujesz dokładny strzał ze swojej broni zasięgowej, zadając dotkliwe obrażenia. Może zadawać obrażenia krytyczne, a i szansa na zadanie obrażeń krytycznych rośnie o 7. Zasięg równy zasięgowy broni zasięgowej Łotra. Można użyć raz na turę. Dla innych zdolności i efektów liczy się jako strzał podstawowy.

Typ: strzał
Obrażenia: 1d6+1/10 PER (broń jednoręczna) | 1d8+1/8 PER (broń dwuręczna)
Koszt: 2 Energii (broń jednoręczna) | 4 Energii (broń dwuręczna)
Czas rzucania: 0,5 tury
Szansa: BS + MBS`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    walka_lamacz_mieczy: {
      id: "school:walka:walka_lamacz_mieczy",
      name: "Łamacz Mieczy",
      description:
        "Zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje 0,5 tury zamiast całej tury.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    wieksza_parada: {
      id: "school:walka:wieksza_parada",
      name: "Większa Parada",
      description:
        "Sukces akcji Parada zwiększa obrażenia od kolejnego ataku podstawowego o +2.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    pchniecie: {
      id: "school:walka:pchniecie",
      name: "Pchnięcie",
      description: `Twój kolejny atak podstawowy przebije cel, mogąc zadać obrażenia przeciwnikowi znajdującemu się za nim. Atak zada dodatkowe obrażenia. Można użyć raz na turę.

Typ: wzmocnienie ataku, przebicie (1)
Obrażenia dodatkowe: 1+1/20 AGY
Czas rzucania: darmowe
Koszt: 2 Energii (broń jednoręczna) | 3 Energii (broń dwuręczna)
Szansa: pewna`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    walka_kontratak: {
      id: "school:walka:walka_kontratak",
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    smialy_atak: {
      id: "school:walka:smialy_atak",
      name: "Śmiały atak",
      description: `Pasywna: Twoje trafienie krytyczne we wroga (wykonany był rzut na obrażenia) powoduje, że możesz wykonać w niego w tej turze darmowy atak podstawowy. Nie może aktywować się więcej niż 1 raz w przeciągu tury.
Aktywna: postać może podnieść skuteczność swoich ataków do początku kolejnej tury. Po aktywacji tej zdolności, szansa na sukces ataków i strzałów podstawowych rośnie o +5, a ich obrażenia o +1, Odwaga postaci rośnie o +10, ale szansa na sukces „Uniku” i „Parady spadają o -10.

Typ: Wzmocnienie
Czas rzucania: darmowe
Koszt: 1 Energii lub 1 Kondycji
Szansa: pewne`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    smiala_inicjacja: {
      id: "school:walka:smiala_inicjacja",
      name: "Śmiała Inicjacja",
      description:
        "Kiedy wykonujesz we wroga akcję „Szarża”, możesz oddać w niego 1 darmowy strzał podstawowy przy użyciu swojej zasięgowej broni jednoręcznej.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    rzut_kosci: {
      id: "school:walka:rzut_kosci",
      name: "Rzut kości",
      description: `Na początku tury losujesz 1 losowy efekt, który utrzymuje się do początku następnej tury (rzut 1d4).
1. Generuje 2 punkty Energii
2. Podnosi szansę na trafienie krytyczne o 5%
3. Otrzymujesz dodatkową akcję reakcji
4. Na koniec tury możesz wykonać dodatkową akcję Ruch (pojedyncza)`,
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    taniec_miecza: {
      id: "school:walka:taniec_miecza",
      name: "Taniec Miecza",
      description: `Przemieszczasz się 2 jednostki do przodu i wyprowadzasz atak we wszystkich pobliskich wrogów. Możesz w ten sposób ominąć 1 wroga (nie generując ataku okazji) i przeniknąć sprytnymi ruchami na pole za nim. Każdy zraniony cel liczy się jako 1 atak na poczet zdolności pasywnej „Szybki Atak”.

Typ: translokacja, uderzenie
Obrażenia: 1d6+1/20 AGY
Koszt: 5 Energii
Czas rzucania: 1 tura
Szansa: WS + MBB`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    naplyw_adrenaliny: {
      id: "school:walka:naplyw_adrenaliny",
      name: "Napływ Adrenaliny",
      description: `Na początku 3 kolejnych tur, zregenerujesz dodatkowo 2 punkt Energii. Można użyć tylko, jeśli znajdujesz się poniżej 50% maksymalnych punktów Życia. Można użyć raz na godzinę.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    ekspercki_kontratak: {
      id: "school:walka:ekspercki_kontratak",
      name: "Ekspercki Kontratak",
      description: `Usuwa koszt Kondycji Kontrataku. Jeśli Kontratak wykonano przy pomocy broni jednoręcznej w zakresie trafienia krytycznego, zadaje on 150% obrażeń (zdolność „Krytyczne Podejście” nie wpływa na kontrataki).`,
      requirements: [
        "umiejętność „Spostrzegawczość (2)”, zdolności „Krytyczne Podejście”, „Kontratak”",
      ],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
