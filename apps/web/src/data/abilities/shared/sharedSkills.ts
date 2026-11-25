export const sharedSkills = {
  determinacja: {
    name: "Determinacja",
    description:
      "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” [maksymalnie 7 ładunków]. Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
    isPassive: true,
    puCost: null,
    krag: null,
    school: null,
  },
  magiaWZylach: {
    name: "Magia w Żyłach",
    description:
      "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z roli], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
    isPassive: true,
    puCost: null,
    krag: null,
    school: null,
  },
  trollowaRegeneracja: {
    name: "Trollowa regeneracja",
    description:
      "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punkty Życia (1d2-1 jeśli troll jest nieprzytomny).",
    isPassive: true,
    puCost: null,
    krag: null,
    school: null,
  },
  wolaNieumarlego: {
    name: "Wola Nieumarłego",
    description:
      "kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących punktów Życia. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.",
    isPassive: true,
    puCost: null,
    krag: null,
    school: null,
  },
  wezoweCialo: {
    name: "Wężowe ciało",
    description:
      "istota nie posiada nóg. Zyskuje efekty z suplementu istoty pełzającej.",
    isPassive: true,
    puCost: null,
    krag: null,
    school: null,
  },
} as const;
