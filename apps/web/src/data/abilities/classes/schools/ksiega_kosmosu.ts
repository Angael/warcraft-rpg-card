import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_KOSMOSU = {
  id: ABILITY_SCHOOL_ID.ksiega_kosmosu,
  name: "Księga Kosmosu",
  abilities: {
    wywyzszenie_konstelara: {
      id: "school:ksiega_kosmosu:wywyzszenie_konstelara",
      name: "Wywyższenie Konstelara",
      description:
        "Twoje ciało staje się złożone jedynie z Mocy Tajemnej. Od tej pory nie masz wartości Punktów Życia; za każdym razem, kiedy otrzymujesz obrażenia, zmniejszają one twoją wartość Punktów Energii. Zyskujesz nowy wzór na Energię, który równy jest: 1/5 STA + 1/5 SPT + (poziom x (SPT + STA)) / 20 + 10 (mały) lub 12 (średni) lub 14 (duży). Wszystkie zdolności i efekty, które przywracają punkty Życia, zamiast tego przywracają Ci Energię, jednak jedynie 50% wartości (jeśli efekt przywróciłby Ci 12 Życia, przywróci zamiast tego 6 Energii, minimum 1). Nie musisz (i nie możesz) jeść, pić, spać ani oddychać. Ilekroć umrzesz na Planie Rzeczywistym, twoja esencja wraca do Wymiaru Porządku, skąd może zostać przywołana (1 Punkt Przygotowania, 30 minut czasu) przez Przyjazną Ci postać z Sztuką Magiczną na poziomie 3 (możesz odmówić przywołania). Masz możliwość iluzorycznego zachowania swojej pierwotnej formy organicznej – wejście lub wyjście z formy organicznej zajmuje 0,5 tury. Będąc w formie organicznej, szanse wszystkich akcji oraz reakcji są zmniejszone o 10. Iluzję wyczuć mogą jedynie istoty posiadające „Wyczucie Aury (3)”, zdając specjalny rzut przeciwstawny przeciw Ukryciu + 20 postaci konstelara.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    podroze_przez_wielka_ciemnosc_miedzy_swiatami: {
      id: "school:ksiega_kosmosu:podroze_przez_wielka_ciemnosc_miedzy_swiatami",
      name: "Podróże przez Wielką Ciemność między Światami",
      description:
        "Twoja „Teleportacja” i „Portal” mogą prowadzić do dowolnego znanego Ci miejsca w Stworzeniu. Niezależnie od dystansu, koszt użycia „Portalu” i wymagany przez niego test na „Koncentrację” lub „Wytrzymałość” odpowiadają Stopniowi 1. tej zdolności. Jeśli chcesz objąć tymi zdolnościami inną planetę lub inny wymiar, czas rzucania tych zdolności wydłuża się o minutę.",
      requirements: ["INT >/= 60"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    ucielesnienie_magii_tajemnej: {
      id: "school:ksiega_kosmosu:ucielesnienie_magii_tajemnej",
      name: "Ucieleśnienie Magii Tajemnej",
      description:
        "Zmniejsza koszt Energii wszystkich zdolności (z twojej pierwotnej klasy) o 1. Zwiększa o +1 wartość obrażeń ze zdolności zadających obrażenia od Mocy Tajemnej. Zyskujesz nowy zasób – Kosmiczną Moc (KM), który to zasób jest wykorzystywany do używania niektórych potężnych zdolności z Księgi Kosmosu. Ilość Kosmicznej Mocy równa jest 1/5 INT. Na początku każdego dnia, regenerujesz 1d4+1 punktów KM. KRĄG III (dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 20-tego)",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    plaszcz_mglawicy: {
      id: "school:ksiega_kosmosu:plaszcz_mglawicy",
      name: "Płaszcz Mgławicy",
      description: `Otaczasz się niebiańską opoką, która zapewnia Ci 15% szansy na blok lub zwiększa twoją obecną szansę na blok o +7%.

Typ: natychmiastowe, wzmocnienie
Czas rzucania: 1 tura
Czas działania: 1 godzina
Koszt: 2 KM, 4 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    kolapsar: {
      id: "school:ksiega_kosmosu:kolapsar",
      name: "Kolapsar",
      description: `Wzmacniasz swój następny „Tajemny Wybuch” mocą zapadającej się gwiazdy. Zada ona obrażenia przebijające, które dodatkowo będą wzmocnione o +2d4 obrażeń.

Typ: wzmocnienie, przebijające
Obrażenia: +2d4 [Magia Tajemna]
Czas rzucania: darmowa
Koszt: 1 KM
Szansa: pewne`,
      requirements: ["(mag): zdolność „Tajemny Wybuch"],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    manipulacja_energia_prozni: {
      id: "school:ksiega_kosmosu:manipulacja_energia_prozni",
      name: "Manipulacja Energią Próżni",
      description: `Wytwarzasz obszar zmienionej energii próżni, w którego centrum znajdujesz się (w momencie wytworzenia, obszar nie przesuwa się jednak wraz z ruchami Konstelara). Granice obszaru stanowią niestabilne fluktuacje Magii Tajemnej – każda istota, która pragnie wejść lub opuścić strefę, musi zdać test na Wytrzymałość – jeśli nie zda otrzymuje 3d6+1/20 INT natychmiastowych obrażeń przebijających, jeśli zaś zda otrzymuje połowę tych obrażeń. Sam obszar wewnątrz, może być przez Ciebie zmodyfikowany – przy rzuceniu, wybierz 2 z poniższych efektów, by objąć nimi wnętrze obszaru: - wszystkie istoty zaczynające swoją turę na obszarze strefy, regenerują dodatkowo 1 punkt Energii - wszystkie istoty zaczynające swoją turę na obszarze strefy, tracą 1 punkt Energii (nie dotyczy Konstelara) - wszystkie istoty zaczynające swoją turę na obszarze strefy, zyskują spowolnienie (1,1) (nie dotyczy Konstelara) - na początku każdej kolejki inicjatywy na obszarze strefy dochodzi do wybuchu energii tajemnej. Każda obecna istota musi wykonać test na „Koncentrację” - jeśli nie zda, otrzymuje 2d4 natychmiastowych obrażeń prawdziwych, jeśli zda otrzymuje połowę tej wartości (nie dotyczy Konstelara) - zmniejsza szansę na sukces wszystkich akcji i reakcji (z wyjątkiem reakcji darmowych, jak np. „blok”) istot przebywających na obszarze o -15 (nie dotyczy Konstelara) Jeśli Konstelar opuści obszar zdolności przed jej zakończeniem, zdolność przestaje działać.

Typ: natychmiastowe, obszarowe (33)
Czas rzucania: 1 tura
Czas działania: 1 minuta
Koszt: 2 KM, 6 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    supernowa: {
      id: "school:ksiega_kosmosu:supernowa",
      name: "Supernowa",
      description: `(jeśli wykupiono „Tajemną Eksplozję (aktywna)” koszt wykupienia zdolności jest obniżony o 1 PU) Zbierasz energię kosmosu, by imitować wybuch gwiazdy. Zdolność po użyciu posiada 3 etapy: po użyciu, zadajesz natychmiastowe obrażenia prawdziwe na obszarze rozbłysku. Następnie, do swojej kolejnej tury pokrywasz się oślepiającym światłem dającym Ochronę (10). Na początku kolejnej tury, znikasz, niczym upadła gwiazda – możesz wykonać darmowy test na „Ukrycie”, nawet na otwartym terenie (Ukrycie magiczne, maksymalnie 30 sekund).

Typ: natychmiastowe, rozbłysk, ochrona (10)
Obrażenia: 1d8+1/10 INT [Magia Tajemna]
Czas rzucania: 1 tura
Koszt: 1 KM, 4 Energii
Szansa: UM-5`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
