import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_MAG_DALARANU_ABILITIES = {
  autorytet_kirin_tor: {
    id: "path:mag:mag_dalaranu:autorytet_kirin_tor",
    name: "Autorytet Kirin Tor",
    description:
      "Twoja Maksymalna Energia zwiększa się o 1+1/10 CHA. Zwiększa Współczynnik Doświadczenia o 1/5 CHA%.",
    isPassive: true,
    puCost: 0,
  },
  ksiega_zaklec: {
    id: "path:mag:mag_dalaranu:ksiega_zaklec",
    name: "Księga Zaklęć",
    description:
      "Zaczynasz grę z Księgą, którą możesz używać trzymając w drugiej dłoni. Księga zapewnia 1+1/5 poziomu INT oraz CHA. Dodatkowo daje możliwość korzystania z wybranych zdolności aktywnych z ksiąg Maga, które zapisane są w księdze, bez potrzeby ich wykupywania. Zdolności z księgi mogą być warte 4+1/5 poziomu PU. Możesz zmienić zaklęcie zapisane w księdze za koszt 1 Punktu Przygotowania za każdy PU wartości zdolności.",
    isPassive: true,
    puCost: 0,
  },
  nauczyciel: {
    id: "path:mag:mag_dalaranu:nauczyciel",
    name: "Nauczyciel",
    description:
      "Mag i jego towarzysze mogą jednorazowo, każdy z osobna, zwiększyć swoją Inteligencję o 3 za 50 punktów Doświadczenia. Podnosi „Wiedzę o Świecie” na poziom wyżej. Zapewnia +3 STA.",
    isPassive: true,
    puCost: 0,
  },
  pycha_magow: {
    id: "path:mag:mag_dalaranu:pycha_magow",
    name: "Pycha Magów",
    description:
      "Mag i jego towarzysze mogą jednorazowo, każdy z osobna, zwiększyć swoją Charyzmę o 3 za 50 punktów Doświadczenia. Podnosi „Zastraszanie” na poziom wyżej. Zapewnia +3 CHA.",
    isPassive: true,
    puCost: 0,
  },
  mistrzostwo_pociskow: {
    id: "path:mag:mag_dalaranu:mistrzostwo_pociskow",
    name: "Mistrzostwo Pocisków",
    description:
      "Obrażenia zdolności typu „Pocisk” rzucanych przez Maga rosną o 1/15 CHA. Stają się one dodatkowo trudniejsze do uniknięcia za pomocą „Bloku” oraz „Uniku” o 10.",
    isPassive: true,
    puCost: 0,
  },
  przewaga: {
    id: "path:mag:mag_dalaranu:przewaga",
    name: "Przewaga",
    description:
      "Zwiększa zasięg zdolności ofensywnych Maga o 1/10 CHA. Zwiększa zasięg strzału podstawowego o 1+1/10 CHA.",
    isPassive: true,
    puCost: 0,
  },
  ksiega_wiekszej_magii: {
    id: "path:mag:mag_dalaranu:ksiega_wiekszej_magii",
    name: "Księga Większej Magii",
    description:
      "Możesz zapisać w Księdze więcej zaklęć, o wartości dodatkowych 2 PU. Zwiększa szansę na sukces zdolności zapisanych w Księdze o +5.",
    isPassive: true,
    puCost: 0,
  },
  dekonstrukcja: {
    id: "path:mag:mag_dalaranu:dekonstrukcja",
    name: "Dekonstrukcja",
    description:
      "Skraca czas rzucania Kuli Ognia, Lodowego Pocisku i Tajemnego Wybuchu do 0,5 tury. Możesz zużyć 1 Punkt Przygotowania, by skrócić czas rzucania dowolnej zdolności o 0,5 tury, raz na turę. Jeśli czas rzucania zostaje skrócony do 0, akcja liczy się jako darmowa i nie zużywa limitu akcji danego typu.",
    isPassive: true,
    puCost: 0,
  },
  wirtuoz_magii: {
    id: "path:mag:mag_dalaranu:wirtuoz_magii",
    name: "Wirtuoz Magii",
    description:
      "Zwiększa Odporność na Magię Maga o 1. Jeśli w promieniu 3 j. od Maga nie ma innej istoty poza istotami przywołanymi przez Maga, może on użyć reakcji, by zmniejszyć obrażenia dowolnego ataku magicznego typu Pocisk lub Natychmiastowe o 1d6+1/10 INT.",
    isPassive: true,
    puCost: 0,
  },
  aura_wiedzy: {
    id: "path:mag:mag_dalaranu:aura_wiedzy",
    name: "Aura Wiedzy",
    description:
      "Zwiększasz szansę na sukces akcji ofensywnych sojuszników, nie swoich, w zasięgu 5 j. o 1+1/10 CHA oraz ich szansę na trafienie krytyczne o 3.",
    isPassive: true,
    puCost: 0,
  },
  magister_cytadeli: {
    id: "path:mag:mag_dalaranu:magister_cytadeli",
    name: "Magister Cytadeli",
    description:
      "Podnosisz swój maksymalny poziom do 27 i podnosisz swój Współczynnik Doświadczenia o 7%. Możesz poświęcić 2 Punkty Przygotowania i 4 godziny czasu, by wyedukować chętną istotę, co zwiększa trwale jej Współczynnik Doświadczenia o 5%. Efektu można użyć raz na danej istocie.",
    isPassive: true,
    puCost: 0,
  },
  arcymag: {
    id: "path:mag:mag_dalaranu:arcymag",
    name: "Arcymag",
    description:
      "Zadanie: posiadaj 40 punktów Inteligencji i Charyzmy, nie licząc ekwipunku. Nagroda: zyskujesz dostęp do zdolności Kręgu 3 ze wszystkich Ksiąg Maga. Możesz zapisać w swojej Księdze zaklęcia o dodatkowej wartości 4 PU.",
    isPassive: true,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
