import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_HARMONIA_ZYWIOLOW = {
  id: ABILITY_SCHOOL_ID.harmonia_zywiolow,
  name: "Harmonia Żywiołów",
  abilities: {
    moc_duchow: {
      id: "school:harmonia_zywiolow:moc_duchow",
      name: "Moc Duchów",
      description:
        "Szaman zyskuje o 1 mniej PU przy awansie na kolejne poziomy. W zamian, zyskuje pulę Punktów Umiejętności [3+poziom] do wykorzystania na zdolności aktywne z dostępnych dla siebie Ksiąg. Zdolności poznane w ten sposób reprezentują moc wspierających Szamana Duchów, a nie jego własną siłę. Szaman może, podczas rytualnej modlitwy [zajmującej co najmniej 1 godzinę w całkowitym skupieniu], wymieniać dowolnie te zdolności aktywne.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    rytual_komunikacji: {
      id: "school:harmonia_zywiolow:rytual_komunikacji",
      name: "Rytuał Komunikacji",
      description: `[Wymagania: SPT >= 25]
Szaman ma możliwość komunikowania się z duchami pobliskich żywiołów. Wypełniając 30-minutowy Rytuał, może poprosić o przybycie pobliskiego ducha danego Żywiołu. Duch nie musi stawić się na wezwanie.
Typ: przywołanie
Koszt: 1 Punkt Przygotowania
Czas rzucania: 30 minut
Szansa: pewne`,
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    blaganie_do_zywiolow: {
      id: "school:harmonia_zywiolow:blaganie_do_zywiolow",
      name: "Błaganie do Żywiołów",
      description: `[Wymagania: poziom 5, SPT >=40]
Zbliżasz się coraz bardziej do Duchów Żywiołów. Zyskujesz możliwość wezwania ich na pomoc z konkretną prośbą. Zyskujesz możliwość zamiany zdolności z puli zapewnianej przez „Moc Duchów” o łącznej wartości do 3 PU. Po użyciu, nie można użyć ponownie tej zdolności do kolejnego wschodu Słońca.
Typ: natychmiastowe
Koszt: 4 Energii
Czas rzucania: 0,5 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    harmonia_zywiolow_zaklinanie: {
      id: "school:harmonia_zywiolow:harmonia_zywiolow_zaklinanie",
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    piesn_zywiolow: {
      id: "school:harmonia_zywiolow:piesn_zywiolow",
      name: "Pieśń Żywiołów",
      description: `Zwiększa szansę na trafienie krytyczne twojego kolejnego ataku podstawowego o 25.
Typ: wzmocnienie ataku
Czas rzucania: darmowe
Koszt: 1 Punkt Przygotowania
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    harmonia_zywiolow_zasoby_rytualne: {
      id: "school:harmonia_zywiolow:harmonia_zywiolow_zasoby_rytualne",
      name: "Zasoby Rytualne",
      description:
        "Masz możliwość przesunięcia jednego ze swoich Punktów Przygotowania do Puli Rytualnej. Można użyć raz na dzień. Wymaga to skupienia się i poświęcenia na tą czynność 30 minut [spędzonych na medytacji]. Po osiągnięciu poziomu 20, zyskujesz możliwość używania tej zdolności maksymalnie 2 razy na dzień. Pula Rytualna: specjalne Punkty Przygotowania, które nie resetują się na początku każdego dnia. Można posiadać maksymalnie 15 Punktów Przygotowania w tej Puli. Punkty z tej puli nie mogą być używane do zasilenia zdolności o czasie rzucania krótszym niż 30 minut.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    moc_i_sila: {
      id: "school:harmonia_zywiolow:moc_i_sila",
      name: "Moc i Siła",
      description:
        "Użycie zdolności zwiększa obrażenia od twojego następnego ataku podstawowego o 1+1/20 SPT. Może się kumulować maksymalnie 4 razy. Porażka na trafienie nie zużywa ładunków, ale udana reakcja celu tak.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    znak_zywiolow: {
      id: "school:harmonia_zywiolow:znak_zywiolow",
      name: "Znak Żywiołów",
      description:
        "Co czwarta (4) użyta zdolność sprawia, że twój kolejny atak podstawowy (jeśli trafi) przywróci Ci 1d4 Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    zly_urok: {
      id: "school:harmonia_zywiolow:zly_urok",
      name: "Zły urok",
      description: `Zamienia cel w żabę o rozmiarze odpowiadającym przemienionej istocie. Przemieniony cel może się jedynie przemieszczać z prędkością [2/-/5]. Może używać reakcji, jednak ma szansę na ich sukces zmniejszoną o 20. Nie może wykonywać akcji ofensywnych, używać zdolności czy mówić. Może wykonywać interakcje z przedmiotami, o ile nie wymagają one chwytnych dłoni. Otrzymanie obrażeń przez cel zniesie efekt przemiany. W momencie rzucenia zdolności i na koniec każdej swojej tury, cel wykonuje rzut na „Koncentrację”. Jeśli powiedzie, efekty zaklęcia zostają zniesione.
Zaklęcie to działa dużo skutecznej na prostaczków (brana jest pod uwagę różnica INT rzucającego i celu, jak również poziom celu). Poniższa tabelka przedstawia zmienne i ich wpływ:
INT (celu)
INT(rzucającego)
Efekt
Maksymalne Życie (celu)
poziom (rzucającego)
Efekt
≥2
Brak modyfikatorów do rzutu na „Koncentrację”
≥ 15
Cel rzuca na „Koncentrację” 2 razy i wybiera lepszy wynik
> 0,5 i < 2
Cel zyskuje karę do rzutu na „Koncentrację” o wartości -10
> 3 i < 15
Cel wykonuje pojedynczy rzut na „Koncentrację”
≤ 0,5
Cel zyskuje karę do rzutu na „Koncentrację” o wartości -20
≤3
Cel rzuca na „Koncentrację” 2 razy i wybiera gorszy wynik
Jeśli zdolność użyta została poza walką na celu niespodziewającym się tego, cel wykonuje jedynie rzut wstępny na „Koncentrację”, a następnie powtarza rzut jedynie co minutę (zamiast co turę). Przez cel niespodziewający się rozumiemy taki, który nie ma obecnie powodów do niepokoju o swój dobrostan –przykładowo będzie to strażnik stojący spokojnie na nocnej warcie, ale nie gwardzista wyczekujący intruzów w czasie oblężenia.
Typ: przemiana
Czas rzucania: 1 tura
Koszt: 6 Energii
Zasięg: 6+1/20 INT
Czas działania: 2+1/10 INT minut
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    duch_wilka: {
      id: "school:harmonia_zywiolow:duch_wilka",
      name: "Duch Wilka",
      description: `Szaman przemienia się w Ducha Wilka. W tej formie nie może rozmawiać, ani używać zdolności. Obrażenia ataków podstawowych w tej formie to 1d8 + 1/20 INT + 1/20 SPT, a zasięg ruchów to 5/7/12. W turze wejścia w tą formę, postać może wykonać pojedynczą akcję „Ruch” jako akcję darmową, która nie generuje ataków okazji. W tej formie możesz wykonywać akcję typu atak wielokrotnie w trakcie tury. Wyjście z formy Ducha Wilka zajmuje 0,5 tury [akcja „Inne”]. Będąc w formie Ducha Wilka, możesz przedłużyć jej czas działania bez wychodzenia z niej, dopłacając jedynie koszt Energii.
Typ: transformacja
Czas rzucania: 1 tura
Koszt: 6 Energii
Czas działania: 10 minut
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    harmonia_zywiolow_przywolanie_zywiolaka: {
      id: "school:harmonia_zywiolow:harmonia_zywiolow_przywolanie_zywiolaka",
      name: "Przywołanie Żywiołaka",
      description: `Prosisz Duchy Żywiołów o przybycie. Wybierasz, którego z nich chcesz wezwać. Utrzymuje się przez 10 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury). Żywiołak będzie silniejszy, jeśli poznasz tajniki 3 Kręgu z danej księgi. Żywiołak wspiera Cię według twoich poleceń. Można kontrolować jednego z Żywiołaków tej zdolności na raz. Możesz odwołać przywołanego Żywiołaka [0,5 tury]. Dostępne Duchy Żywiołów to:
1. Żywiołak Powietrza
2. Żywiołak Wody
3. Żywiołak Ognia
4. Żywiołak Ziemi
Typ: przywołanie
Koszt: 6 Energii
Czas rzucania: 1 Tura
Zasięg: 3+1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    pierwotne_wyladowanie: {
      id: "school:harmonia_zywiolow:pierwotne_wyladowanie",
      name: "Pierwotne wyładowanie",
      description: `Wystrzeliwujesz moc samej esencji żywiołów w wybranego wroga. Zdolność ta liczy się jako zdolność każdej księgi Żywiołu. Otrzymuje również dodatkowe efekty, w zależności od twojej bliskości z danym żywiołem [posiadasz odpowiedni talent poziomu 10-tego]:
• Mistrzostwo Żywiołów: Ogień – zwiększa kostkę obrażeń do 1d12.
• Mistrzostwo Żywiołów: Powietrze – zwiększa zasięg zdolności o 5 j.
• Mistrzostwo Żywiołów: Ziemia – zdolność obejmuje teraz obszar 2x2 [obszarowe (2)]
• Mistrzostwo Żywiołów: Woda – zdolność nakłada Spowolnienie [1,1] oraz leczy za 1d4+1 sojuszników w odległości 3 j. od celu/obszaru
Typ: pocisk
Obrażenia: 1d10+1/10 INT
Czas rzucania: 1 tura
Koszt: 3 Energii
Zasięg: 10+1/20 PER
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    totemiczna_synergia: {
      id: "school:harmonia_zywiolow:totemiczna_synergia",
      name: "Totemiczna Synergia",
      description:
        "Możesz wykonać akcję typu Zdolność 2 razy na turę w przypadku, gdy obie zdolności mają przywołać Totem.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    orez_zywiolow: {
      id: "school:harmonia_zywiolow:orez_zywiolow",
      name: "Oręż Żywiołów",
      description:
        "Podwaja czas działania „Kruszyskalnego Oręża”, „Oręża Ognistego Języka” i „Oręż Fal Oceanów”.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    prowokujaca_oslona: {
      id: "school:harmonia_zywiolow:prowokujaca_oslona",
      name: "Prowokująca Osłona",
      description:
        "Kiedy rzucasz na siebie „Tarczę Błyskawic”, „Tarczę Orzeźwiających Wód” lub „Tarczę Ziemi”, wszyscy wrogowie na obszarze rozbłysku wokół Ciebie zostają sprowokowani (2).",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    pocisk_zywiolow: {
      id: "school:harmonia_zywiolow:pocisk_zywiolow",
      name: "Pocisk Żywiołów",
      description: `Wystrzeliwujesz pocisk z Żywiołu, z którym jesteś najbardziej związany [posiadasz odpowiedni talent poziomu 10-tego]. Jeśli jesteś związany z więcej niż 1 Żywiołem, możesz wybrać, jaki efekt wybierasz, lub wybrać efekt łączony. Zdolności liczą się jako pochodzące z księgi żywiołu zawartego w opisie. Można użyć raz na 10 tur. Każdy wybrany talent „Mistrzostwa Żywiołów” skraca czas odnowienia o 1 turę.
Typ: pocisk [lub natychmiastowe, jeśli zaznaczono w opisie efektu]
Czas rzucania: 0,5 tury
Koszt: 6 Energii
Zasięg: 10+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
