import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_PLUGAWICIEL_KRWI_ABILITIES = {
  oblakana_magia_krwi: {
    id: "path:czarnoksieznik:plugawiciel_krwi:oblakana_magia_krwi",
    name: "Obłąkana Magia Krwi",
    description:
      "zyskujesz dostęp do zdolności z mistycznej Księgi Krwi. Przeliczniki z SPT z księgi zamienione są na INT. Wejście na ścieżkę zapewnia też -4 SPT, -2 STA i +10 Szaleństwa.",
    isPassive: true,
    puCost: 0,
  },
  zasilenie_zyciem: {
    id: "path:czarnoksieznik:plugawiciel_krwi:zasilenie_zyciem",
    name: "Zasilenie Życiem",
    description:
      "za każdym razem gdy zadajesz obrażenia własne lub płacisz Życiem za zdolność, zyskujesz ładunek Zasilenia. Możesz posiadać maksymalnie 10 ładunków. Utrzymują się przez godzinę. Możesz użyć ładunków [akcja darmowa] by wywołać jeden z poniższych efektów: zwiększasz swój zasięg ruchów o +1/+2/+3 do końca swojej tury – koszt: 2 ładunki; kolejna istota przywołana przez Ciebie zyskuje +(3+1/5 poziomu) Życia – koszt: 3 ładunki; twoja kolejna zdolność przywróci ci 50% zadanych obrażeń – koszt: 5 ładunków; zadajesz wszystkim istotom w zasięgu 6 j. 1d10 obrażeń prawdziwych – koszt: 7 ładunków; do początku kolejnej tury wszystkie rzuty kością wykonujesz 2 razy i wybierasz lepszy wynik – koszt: 10 ładunków.",
    isPassive: true,
    puCost: 0,
  },
  wyssanie_krwi: {
    id: "path:czarnoksieznik:plugawiciel_krwi:wyssanie_krwi",
    name: "Wyssanie Krwi",
    description:
      "„Wyssanie Życia” przywraca teraz 100% zadanych obrażeń. Alternatywnie zamiast leczyć się, możesz objąć cel efektem obrażeń w czasie „Słowa Krwi: Karmazynowa Zaraza”.",
    isPassive: true,
    puCost: 0,
  },
  demony_z_krwi: {
    id: "path:czarnoksieznik:plugawiciel_krwi:demony_z_krwi",
    name: "Demony z krwi",
    description:
      "po zadaniu obrażeń w czasie w zasięgu 3 j. od celu możesz przywołać Żałosnego Impa. Efekt może wystąpić (1+1/33 Szaleństwa) razy na turę.",
    isPassive: true,
    puCost: 0,
  },
  rozbryzg: {
    id: "path:czarnoksieznik:plugawiciel_krwi:rozbryzg",
    name: "Rozbryzg",
    description:
      "gdy unieprzytomnisz wroga [istotę organiczną], którego zraniłeś w walce zdolnością z Księgi Krwi, możesz spowodować wybuch jego tkanek. Nieprzytomny cel otrzymuje dwukrotność normalnych obrażeń „Rozbryzgu”, czyli 2 x (1d4+1/10 INT) obrażeń prawdziwych wokół celu. Rozbryzg można aktywować raz na turę, maksymalnie 1/10 Szaleństwa razy na dobę.",
    isPassive: true,
    puCost: 0,
  },
  skaziciel: {
    id: "path:czarnoksieznik:plugawiciel_krwi:skaziciel",
    name: "Skaziciel",
    description:
      "zadanie obrażeń atakiem podstawowym istocie objętej negatywnym efektem wywołanym przez Ciebie zadaje dodatkowe +1/20 SPT obrażeń oraz ma szansę na trafienie krytyczne zwiększoną o 2% za każdy negatywny efekt, którym jest objęta. Zyskujesz dostęp do pancerzy skórzanych, a efekt „Oręża Rytualnego Prałata” obejmuje również gdy nosisz pancerze skórzane.",
    isPassive: true,
    puCost: 0,
  },
  kula_krwi: {
    id: "path:czarnoksieznik:plugawiciel_krwi:kula_krwi",
    name: "Kula Krwi",
    description:
      "masz możliwość przeprowadzenia rytuału, który wyssie z istoty krew i zmagazynuje ją w postaci kuli lewitującej w odległości do 2 j. od postaci i podążającej za jej wolą. Cel musi mieć rozmiar średni lub duży i być żywy [nie Nieumarły, Konstrukt, Demon lub byt Pustki]. Przeprowadzenie rytuału zajmuje 10 minut i ma pewny sukces. Kula znika, kiedy stracisz przytomność, uśniesz lub po upływie 24 godzin. Kula ma 7+poziom postaci punktów Życia. Istota objęta rytuałem otrzymuje obrażenia prawdziwe o wartości Życia Kuli. Możesz kontrolować jedynie 1 kulę na raz. Kula nie może zostać uleczona. Jako akcję [Inną] zajmującą 0,5 tury o pewnym sukcesie możesz wyssać z Kuli 1d8+1/20 SPT Życia i zadać tyle samo obrażeń natychmiastowych, przebijających istocie w zasięgu 10 j. od postaci. Kula znika po wyczerpaniu zapasów zmagazynowanej krwi.",
    isPassive: false,
    puCost: 0,
  },
  demoniczna_krew: {
    id: "path:czarnoksieznik:plugawiciel_krwi:demoniczna_krew",
    name: "Demoniczna Krew",
    description:
      "możesz przeprowadzić rytuał pozbawiający chętnego lub unieruchomionego demona jego przesyconej mocą Fel krwi. Zasady jej wykorzystania są spisane w tabeli.",
    isPassive: false,
    puCost: 0,
  },
  wypalenie_krwi: {
    id: "path:czarnoksieznik:plugawiciel_krwi:wypalenie_krwi",
    name: "Wypalenie krwi",
    description:
      "zadanie w jednej turze obrażeń atakiem podstawowym lub zdolnością z Księgi Krwi, a następnie z Księgi Zniszczenia, powoduje dodatkowe 1/20 INT prawdziwych obrażeń.",
    isPassive: true,
    puCost: 0,
  },
  fel_w_zylach: {
    id: "path:czarnoksieznik:plugawiciel_krwi:fel_w_zylach",
    name: "Fel w żyłach",
    description:
      "zmieniasz całą swoją krew w żyłach w płonący Fel. Wszystkie zadawane oraz otrzymywane przez Ciebie obrażenia wzrastają o 2, otrzymujesz +10% do szansy na trafienie krytyczne. Na koniec tury twoja gorejąca krew zadaje tobie oraz istotom w zasięgu 4 j. od Ciebie 1d6+1/10 INT obrażeń. Efekt trwa 1/20 INT tur. Można użyć jako darmowej akcji, raz na dobę.",
    isPassive: false,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;
