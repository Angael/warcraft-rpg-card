import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_PAKTOW = {
  id: ABILITY_SCHOOL_ID.ksiega_paktow,
  name: "Księga Paktów",
  abilities: {
    duchowe_transakcje: {
      id: "school:ksiega_paktow:duchowe_transakcje",
      name: "Duchowe Transakcje",
      description:
        "Zyskujesz dodatkowy zasób – Szczodrość Pracodawcy (SP). Możesz posiadać do 1/10 INT + 1/10 PER tego zasobu. Na początku każdego dnia odzyskujesz 1 punkt SP (jeśli INT + PER >/= 70, odzyskujesz zamiast tego 2 punkty SP).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    obrot_kruczkow_prawnych: {
      id: "school:ksiega_paktow:obrot_kruczkow_prawnych",
      name: "Obrót Kruczków Prawnych",
      description:
        "Jeśli na koniec dnia masz przynajmniej 2 niewykorzystane Punkty Przygotowania, otrzymujesz dodatkowo 1 punkt Szczodrości Pracodawcy.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    umowa_pomniejsza_zmiana_wygladu: {
      id: "school:ksiega_paktow:umowa_pomniejsza_zmiana_wygladu",
      name: "Umowa: Pomniejsza Zmiana Wyglądu",
      description:
        "Osoba, która podpisała Umowę może zmienić swój wygląd na kolejne 24 godziny. Nie może zmienić rasy, ani płci. Może zmienić cechy takie jak: fryzurę, zarost, rysy twarzy, stopień umięśnienia (bez wpływu na STR czy STA), wzrost (w zakresie +/- 20 cm), wagę (w zakresie +/- 20 kg), karnacja. Przemiana nie jest Iluzją, a efektem magicznym, który pozostawia na celu aurę mrocznej magii (Cienie) w czasie działania (do wykrycia wymagane „Wyczucie Aury (3)”).",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    umowa_pomniejsze_wsparcie_fortuny: {
      id: "school:ksiega_paktow:umowa_pomniejsze_wsparcie_fortuny",
      name: "Umowa: Pomniejsze Wsparcie Fortuny",
      description:
        "Istota która podpisała Umowę otrzymuje bonus +10 do wszystkich rzutów na „Targowanie” na kolejne 24 godziny. W tym okresie, może wykonać 1 przerzut testu na „Targowanie” bez kosztu Punktów Przeznaczenia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    umowa_nieczysta_tarcza: {
      id: "school:ksiega_paktow:umowa_nieczysta_tarcza",
      name: "Umowa: Nieczysta Tarcza",
      description:
        "Istota która podpisała Umowę otrzymuje ochronę od najcięższych ran. Kiedy życie istoty spada do 1/3 Maksymalnych punktów Życia lub poniżej, automatycznie aktywuje się Osłona o wartości 10 punktów Życia. Efekt może aktywować się raz. Umowa działa przez 24 godziny.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    umowa_obietnica_mniejszej_ochrony: {
      id: "school:ksiega_paktow:umowa_obietnica_mniejszej_ochrony",
      name: "Umowa: Obietnica Mniejszej Ochrony",
      description:
        "Istota podpisuje Umowę, na mocy której Prawnik zobowiązuje się bronić jej i zaleczać jej rany. W czasie trwania Umowy, Czarnoksiężnik może rzucać na tą istotę „Mniejsze Nieczyste Uzdrowienie”. Czarnoksiężnik zobowiązuje się utrzymywać się wartość Życia swego interesanta na jak najwyższym poziomie i postępować najlepiej jak potrafi, by ten uniknął śmierci.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    umowa_mniejszy_usmiech_losu: {
      id: "school:ksiega_paktow:umowa_mniejszy_usmiech_losu",
      name: "Umowa: Mniejszy Uśmiech Losu",
      description:
        "Istota która podpisała Umowę otrzymuje szansę, że los uśmiechnie się do niej bardziej niż zwykle. Kiedy wykonasz rzut na sukces, możesz wybrać by obniżyć wartość rzutu o 5. Efekt może wywołać trafienie krytyczne; może zanegować efekty krytycznej porażki. Efektu można użyć tylko raz, maksymalnie w ciągu kolejnych 24 godzin.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    umowa_zmiana_wygladu: {
      id: "school:ksiega_paktow:umowa_zmiana_wygladu",
      name: "Umowa: Zmiana Wyglądu",
      description:
        "Istota która podpisała Umowę może zmienić swój wygląd na kolejne 24 godziny. Może zmienić cechy takie jak: rasa, płeć, głos, fryzurę, zarost, rysy twarzy, stopień umięśnienia (bez wpływu na STR czy STA), wzrost (w zakresie +/- 50 cm), wagę (w zakresie +/- 50 kg), karnacja. Przemiana nie jest Iluzją, a efektem magicznym, który pozostawia na celu aurę mrocznej magii (Cienie) w czasie działania (do wykrycia wymagane „Wyczucie Aury (3)”).",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    umowa_nieskrepowanie: {
      id: "school:ksiega_paktow:umowa_nieskrepowanie",
      name: "Umowa: Nieskrępowanie",
      description:
        "Istota która podpisała Umowę zyskuje siłę fizyczną i mentalną od Patrona. Przez kolejne 24 godziny, istota może próbować zdjąć z siebie efekt kontroli tłumu jako darmowa akcja/reakcja, z szansą zwiększoną o +10. Można użyć tego efektu 3 razy w ciągu trwania paktu.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    umowa_ochrona_osobista: {
      id: "school:ksiega_paktow:umowa_ochrona_osobista",
      name: "Umowa: Ochrona Osobista",
      description:
        "Istota która podpisała Umowę zobowiązuje się chronić Prawnika, utrzymywać się wartość Życia swego interesanta na jak najwyższym poziomie i postępować najlepiej jak potrafi, by ten uniknął śmierci. W zamian, otrzymuje +5 do wszystkich cech, a efekty leczące rzucone przez podpisującego na Czarnoksiężnika zwiększone są 1. Jeśli podpisujący celowo skrzywdzi Czarnoksiężnika, otrzymuje większą klątwę – poza utratą bonusów, zyskuje -5 do wszystkich cech, a czas trwania Paktu wydłuża się do czasu nieokreślonego.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    umowa_nieodparty_czar: {
      id: "school:ksiega_paktow:umowa_nieodparty_czar",
      name: "Umowa: Nieodparty czar",
      description:
        "Istota która podpisała Umowę wydaje się wyjątkowo charyzmatyczna dla rozmówców. Pakt sprawia, że istota wydaje się swoim rozmówcom (z pierwszego wrażenia) bardziej przyjazna i godna zaufania, oraz otrzymuje bonus +5 do wszystkich umiejętności interpersonalnych (Blefowanie, Odgrywanie & Występy, Przekonywanie & Dyplomacja, Targowanie, Wiedza o Świecie, Zastraszanie & Przesłuchiwanie, Zbieranie Informacji)",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
  },
} satisfies AbilitySchoolDefinition;
