import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_HARPUNNIKA = {
  id: ABILITY_SCHOOL_ID.ksiega_harpunnika,
  name: "Księga Harpunnika",
  abilities: {
    rzut_harpunem: {
      id: "school:ksiega_harpunnika:rzut_harpunem",
      name: "Rzut Harpunem",
      description: `Rzucasz swoim harpunem w cel. Zadajesz mu dotkliwe obrażenia przy trafieniu. Po trafieniu możesz zdecydować czy wyrywasz harpun z celu (zadaje dodatkowe obrażenia i wraca do twojej ręki), czy naprężasz łańcuch i ciągniesz przykuty cel w swoją stronę. Jeśli złapany cel chce wyrwać się z Harpuna, cel i postać wykonują test przeciwstawny na Siłę (d100+STR) – jeśli cel ma więcej stopni sukcesu, uwalnia się on z uścisku. Harpun pozostaje w celu do momentu wyrwania przez rzucającego lub do uwolnienia się przez cel. Cel nie może poruszać się w stronę przeciwną do rzucającego. Można wykonać akcje „przyciągania” 2 razy w ciągu tury. Akcja rzutu:

Typ: strzał
Obrażenia wstępne: równe obrażeniom Harpuna
Czas rzucania: 0,5 tury
Zasięg rzutu: 5+1/20 STR
Koszt (baza): 1 Kondycji (wstępne) + 1 za każdy przeciwstawny rzut na utrzymanie celu
Szansa na trafienie: 60+poziom
Akcja wyrwania:
Typ: Inne
Obrażenia wyrwania: 1d4+1/20 STR [prawdziwe]
Czas wyrywania: 0,5 tury
Koszt (wyrwanie): 2 Gniewu, 1 Energii
Szansa: 91%
Akcja przyciągnięcia:
Typ: Inne
Zasięg przyciągnięcia: 1+1/20 STR
Czas rzucania: 0,5 tury
Koszt przyciągnięcia: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    poskromienie_wroga: {
      id: "school:ksiega_harpunnika:poskromienie_wroga",
      name: "Poskromienie Wroga",
      description: `Harpunnik wykorzystuje swoją determinację, by zwiększyć obrażenia kolejnego ataku podstawowego jaki wyprowadzi z sukcesem we wroga. Koszt zdolności jest zależny od twojej klasy.

Typ: wzmocnienie ataku
Obrażenia: +1d4-1+1/20 PER
Czas rzucania: darmowy
Koszt: 3 Energii (Wojownik)/4 Energii (inna klasa)
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zasoby_morz: {
      id: "school:ksiega_harpunnika:zasoby_morz",
      name: "Zasoby Mórz",
      description:
        "Zyskujesz dodatkowy zasób – Energię lub Gniew (w zależności od obecnie posiadanego zasobu). Jego maksymalna wartość jest równa 6+1/5 SPT. Bazowo twoja Energia jest pełna i na początku każdej tury generujesz 1 punkt Energii. Poza walką Gniew zawsze wynosi 0. Harpunnik generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataków podstawowych, a także na początku każdej tury walki. Utrzymanie Stopy na Pokładzie (aktywna/pasywna) Aktywna: Możesz wykonać darmowy test na „Wytrzymałość”, który sprawia, że trudniej przesunąć Cię z miejsca. Przeciwko kolejnej akcji lub efektowi, który ma Cię odrzucić (w tej lub kolejnej turze), wykonujesz 2 rzuty przeciwstawne i wybierasz korzystniejszą wartość, a jeśli akcja odrzucająca nie zakłada, że można oprzeć się jej efektowi, zyskujesz możliwość wykonania rzutu na „Wytrzymałość”-10 (bez dodatkowej kostki), by oprzeć się jej efektowi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    mistrzowski_rzut: {
      id: "school:ksiega_harpunnika:mistrzowski_rzut",
      name: "Mistrzowski Rzut",
      description: `” Możesz zwiększyć obrażenia kolejnego „Heroicznego Rzutu” (wykonanego w tej lub kolejnej turze).

Typ: wzmocnienie
Obrażenia: +1d4-1+1/20 PER
Czas rzucania: darmowy
Koszt: 2 Energii
Szansa: pewne`,
      requirements: ["zdolność „Heroiczny Rzut; STR + AGY >/= 60"],
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    furia_pogromcy: {
      id: "school:ksiega_harpunnika:furia_pogromcy",
      name: "Furia Pogromcy",
      description: `Możesz wejść w stan furii zrównoważonej z ekstremalną koncentracją. W czasie trwania efektu wyprowadzenie ataku podstawowego w cel duży lub większy z sukcesem (wykonano rzut na obrażenia) zwiększa obrażenia kolejnej zdolności o +1/20 STR + 1/20 PER (efekt nie kumuluje się). Efekt trwa 3 tury (wliczając turę rzucenia).

Typ: wzmocnienie
Czas rzucania: darmowy
Koszt: 2 Energii, 2 Gniewu, 4 Kondycji
Szansa: pewne`,
      requirements: ["zdolność „Heroiczny Rzut (aktywna)”; STR + AGY >/= 60"],
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    harpun_i_tarcza: {
      id: "school:ksiega_harpunnika:harpun_i_tarcza",
      name: "Harpun i Tarcza",
      description:
        "Wykonanie z sukcesem ataku podstawowego (niezależnie od reakcji celu) zwiększa obrażenia kolejnego „Grzmotnięcia Tarczą” o +1/20 STR. Szansa na trafienie krytyczne wpływa na „Grzmotnięcie Tarczą” sprawiając jednak, że zamiast zadawać 150% obrażeń, przywraca Wojownikowi +1 Energii, jak również zwiększa wartość Pancerza Wojownika o +1 do początku kolejnej tury.",
      requirements: ["bonus „Upór Pogromcy”, zdolność „Podstawy Obrony”"],
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
  },
} satisfies AbilitySchoolDefinition;
