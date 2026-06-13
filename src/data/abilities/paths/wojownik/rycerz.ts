import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_RYCERZ_ABILITIES = {
  swiety_wojownik: {
    id: "path:wojownik:rycerz:swiety_wojownik",
    name: "Święty Wojownik",
    description:
      "Obok Gniewu zyskujesz zasób Energii równy 5+1/5 poziomu. Możesz wykupywać zdolności 1 Kręgu Paladyna oraz zdolności wybranego 2 Kręgu Paladyna. Możesz za darmo wybrać 2 zdolności 1 Kręgu Paladyna.",
    isPassive: true,
    puCost: 0,
  },
  giermek: {
    id: "path:wojownik:rycerz:giermek",
    name: "Giermek",
    description:
      "Zwiększa Ducha (SPT) o 5. Rozpoczynasz z umiejętnością Koncentracja (1).",
    isPassive: true,
    puCost: 0,
  },
  tarcza_pomsty: {
    id: "path:wojownik:rycerz:tarcza_pomsty",
    name: "Tarcza Pomsty",
    description:
      "Użycie Grzmotnięcia Tarczą zmniejsza czas rzucania Tarczy Światłości o 0,5 tury w tej lub kolejnej turze. Użycie Tarczy Światłości zwiększa obrażenia kolejnego Grzmotnięcia Tarczą w tej lub kolejnej turze o +1/15 CHA.",
    isPassive: true,
    puCost: 0,
  },
  samotna_walka: {
    id: "path:wojownik:rycerz:samotna_walka",
    name: "Samotna walka",
    description:
      "Zwiększa Żywotność (STA) o 4. Jeśli w promieniu 5 j. nie ma żadnego sprzymierzeńca, twoja szansa na sukces ataków podstawowych rośnie o 5, a szansa na trafienie krytyczne rośnie o 3%.",
    isPassive: true,
    puCost: 0,
  },
  duma_komandora: {
    id: "path:wojownik:rycerz:duma_komandora",
    name: "Duma Komandora",
    description:
      "Zwiększa Charyzmę (CHA) o 4. Za każdym razem, kiedy wykonujesz Okrzyk, zwiększasz dodatkowo szansę na sukces kolejnej akcji wszystkim sojusznikom w promieniu do 12 j. (nie sobie) o 5 oraz przywracasz im 1 punkt Energii.",
    isPassive: true,
    puCost: 0,
  },
  ferwor: {
    id: "path:wojownik:rycerz:ferwor",
    name: "Ferwor",
    description:
      "Jeśli użyłeś 6 Gniewu w ciągu tury, twoja kolejna zdolność lecząca wyprowadzona na sojusznika ma czas rzucania skrócony o 0,5 tury.",
    isPassive: true,
    puCost: 0,
  },
  heroiczny_cios_krzyzowca: {
    id: "path:wojownik:rycerz:heroiczny_cios_krzyzowca",
    name: "Heroiczny Cios Krzyżowca",
    description:
      "Wyprowadzasz darmową akcję typu Uderzenie o szansie WS+MBB+10, koszcie 6 Energii i 6 Gniewu oraz obrażeniach 1d12+1/20 STR+1/20 CHA. Zadanie obrażeń Heroicznym Ciosem zmniejsza koszt następnego użycia o 1 Energii, a zadanie obrażeń atakiem wzmocnionym Ciosem Krzyżowca zmniejsza koszt następnego użycia o 1 Gniewu.",
    isPassive: false,
    puCost: 0,
  },
  obronca_krolestwa: {
    id: "path:wojownik:rycerz:obronca_krolestwa",
    name: "Obrońca Królestwa",
    description:
      "Możesz używać jednocześnie jednej broni dwuręcznej do walki w zwarciu i tarczy. Obrażenia broni dwuręcznej pozostają niezmienione. Szansa na blok zapewniana przez tarczę rośnie o 1+1/10 SPT.",
    isPassive: true,
    puCost: 0,
  },
  czempion: {
    id: "path:wojownik:rycerz:czempion",
    name: "Czempion",
    description:
      "Twoja Energia rośnie o 5. Zasięg Okrzyków rośnie o 1/20 SPT. Po użyciu zdolności Paladyna, twój kolejny atak podstawowy zignoruje 2 punkty Pancerza celu.",
    isPassive: true,
    puCost: 0,
  },
  pelne_uswiecenie: {
    id: "path:wojownik:rycerz:pelne_uswiecenie",
    name: "Pełne Uświęcenie",
    description:
      "Możesz wykupywać zdolności 3 Kręgu z jednej z ksiąg Paladyna, zależnie od wyboru Kręgu 2 przy Świętym Wojowniku. Otrzymujesz 2 PU.",
    isPassive: true,
    puCost: 0,
  },
  szpica: {
    id: "path:wojownik:rycerz:szpica",
    name: "Szpica",
    description:
      "Jeśli wykonujesz Szarżę wobec celu, który nie sąsiaduje z żadnym z twoich sojuszników, zadajesz dodatkowo 1+1/20 CHA obrażeń, a twoja szansa na trafienie krytyczne wobec tej akcji jest zwiększona o 3%.",
    isPassive: true,
    puCost: 0,
  },
  dowodzenie: {
    id: "path:wojownik:rycerz:dowodzenie",
    name: "Dowodzenie",
    description:
      "Za każdym razem, kiedy wykonujesz jeden ze swoich Okrzyków, regenerujesz 1 punkt Energii.",
    isPassive: true,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
