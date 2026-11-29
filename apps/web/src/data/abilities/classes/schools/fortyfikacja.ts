import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_FORTYFIKACJA = {
  id: ABILITY_SCHOOL_ID.fortyfikacja,
  name: "Fortyfikacja",
  abilities: {
    cios_techniczny: {
      id: "school:fortyfikacja:cios_techniczny",
      name: "Cios Techniczny",
      description:
        "Postać wyprowadza dokładne uderzenie we wroga w zwarciu. Obrażenia zdolności rosną o +1 za każdy nadliczbowy stopień sukcesu osiągnięty w rzucie na szansę zdolności.\n\nTyp: uderzenie\nObrażenia: obrażenia ataku podstawowego + 1\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    podstawy_obrony: {
      id: "school:fortyfikacja:podstawy_obrony",
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    pole_prowokujace: {
      id: "school:fortyfikacja:pole_prowokujace",
      name: "Pole Prowokujące",
      description:
        "Postać otacza się aurą technologicznego pola, które sprawia, że wrogowie będą preferować ją za cel swoich ataków. Każda istota w zasięgu w momencie użycia zostaje sprowokowana. Efekt aktywuje się dodatkowo na początku kolejnej tury Majstra.\n\nTyp: natychmiastowe, prowokacja (1), efekt powtórny (1)\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 3+1/20 INT\nSzansa: Majsterkowanie + 10",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    mechanizm_stacja_fortyfikacji: {
      id: "school:fortyfikacja:mechanizm_stacja_fortyfikacji",
      name: "Mechanizm: Stacja fortyfikacji",
      description:
        "Postać rozstawia maszynę, która wzmacnia możliwości defensywne sojuszników w zasięgu (włączając Majstra). Mechanizm ma 20 punktów Życia, 4 punkty Pancerza i ma rozmiar „średni”. Po upływie czasu działania Mechanizmu kończy się zasilanie efektu stacji (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nZasięg: 3 j.\nKoszt: 2 Energii, 1 Złom\nSzansa: Majsterkowanie + 15\nCzas działania: 5 tur\nEfekt: zwiększa wartość Pancerza sojuszników w zasięgu o +1 do początku następnej tury Majstra.\nSzansa na aktywację efektu: 67% Zasięg efektu: 3+1/20 INT\nZasięg efektu: 3+1/20 INT",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ekspertyza_w_tworzeniu_barykad: {
      id: "school:fortyfikacja:ekspertyza_w_tworzeniu_barykad",
      name: "Ekspertyza w tworzeniu barykad",
      description:
        "„Projekt: Rozkładana Barykada” tworzony przez Majstra wymaga kosztu części zredukowanego do 5 srebra (zamiast 30 srebra). Czas budowy Rozkładanej Barykady zostaje skrócony do 1 godziny, a czas naprawy do 30 minut. Waga Rozkładanej Barykady stworzonej przez Majstra jest zredukowana o -2 j..\n\nKRĄG II",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    ekspertyza_obrony: {
      id: "school:fortyfikacja:ekspertyza_obrony",
      name: "Ekspertyza obrony",
      description:
        "Postać może czerpać korzyści z dzierżenia dwóch tarcz, by zwiększyć swoje możliwości defensywne – kiedy postać wykonuje akcję „blok”, a szanse na sukces bloku tarcz różnią się, postać wybiera z której tarczy korzysta. Tarcza dzierżona przez Majstra staje się bronią jednoręczną o obrażeniach 1d4+1/20 INT. Jeśli postać nie przemieściła się w ciągu tury lub zakończyła turę na polu przyległym do Rozkładanej Barykady, a dzierży 2 tarcze, jej szansa na blok do końca kolejnej tury wzrasta do wartości średniej z obu tarcz z bonusem +5%. Postać dzierżąca 2 tarcze liczy się dla sojuszników chroniących się za nią, jako „Rozstawiana Barykada”, zapewniając im strefę ochrony od strzałów i pocisków, jak również umożliwia korzystanie z innych efektów wymagających znajdowania się za Barykadą.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    ufortyfikowane_stacje: {
      id: "school:fortyfikacja:ufortyfikowane_stacje",
      name: "Ufortyfikowane stacje",
      description:
        "Mechanizmy z Ksiąg Majstra zyskują dodatkowo +5 punktów Życia. Kiedy Mechanizm ma otrzymać obrażenia od akcji ofensywnej, która ma objąć więcej niż 1 cel, Majster może wykonać jako darmowa reakcja o koszcie 1 Energii rzut na „Majsterkowanie” z karą -10 – jeśli Majster osiągnie sukces, Mechanizm otrzymuje tylko połowę obrażeń od akcji ofensywnej. Efekt darmowej reakcji może się aktywować nie częściej niż raz na turę na każdy z aktywnych Mechanizmów.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    barykada_kuloodporna: {
      id: "school:fortyfikacja:barykada_kuloodporna",
      name: "Barykada kuloodporna",
      description:
        "Kiedy sprzymierzona postać znajdująca się na polu przyległym do Rozkładanej Barykady wykonuje „Unik” przeciwko akcji typu „strzał” lub „pocisk”, może wybrać by zamiast przemieścić się na inne pole, móc pozostać na zajmowanym polu. Postać znajdująca się w strefie ochrony Rozkładanej Barykady może wybrać, by użyć „Uniku” jako darmowej reakcji, jednak szansa na sukces takiego użycia „Uniku” jest zredukowany o -20 (jednak nie więcej niż do połowy standardowej szansy na sukces tej reakcji).",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    generacja_pedu: {
      id: "school:fortyfikacja:generacja_pedu",
      name: "Generacja Pędu",
      description:
        "Ataki podstawowe wyprowadzone przy użyciu broni dwuręcznej do walki w zwarciu zadają od teraz obrażenia równe 1d12+1/10 STR. Kiedy postać trafia atakiem podstawowym lub „Ciosem Technicznym” z wykorzystaniem broni dwuręcznej (wykonano rzut na obrażenia), może wydać 2 punkty Energii, by skrócić czas rzucania kolejnej zdolności typu pocisk lub natychmiastowe o 0,5 tury.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    wojna_okopowa: {
      id: "school:fortyfikacja:wojna_okopowa",
      name: "Wojna okopowa",
      description:
        "Kiedy Majster znajduje się na polu przyległym do Rozkładanej Barykady, zasięg jego strzału podstawowego i zdolności typu „strzał” i „pocisk” wzrasta o +1, a ich obrażenia o +1. Kiedy postać wykonuje akcję „Celowanie” na polu przyległym do „Rozkładanej Barykady” może zapłacić 1 punkt Kondycji, by wykonać ją jako akcję darmową, która zwiększa dodatkowo szansę na trafienie krytyczne kolejnego strzału podstawowego o +2 %.\n\nKRĄG III",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    technologia_opancerzenia: {
      id: "school:fortyfikacja:technologia_opancerzenia",
      name: "Technologia opancerzenia",
      description:
        "Postać zyskuje możliwość korzystania z pancerzy lekkich. Zwiększa Maksymalne Życie postaci o +1/5 INT.",
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    przelamanie_defensywy: {
      id: "school:fortyfikacja:przelamanie_defensywy",
      name: "Przełamanie defensywy",
      description:
        "Jeśli wróg zniweczył „Cios Techniczny” Majstra przy pomocy „Parady” lub „bloku”, Majster ma szansę przełamać się przez część defensywny celu. Jeśli rzut na szansę na sukces zdolności osiągnął więcej stopni sukcesu niż wrogi rzut na „Paradę”/„blok”, wróg otrzymuje połowę standardowych obrażeń od tej akcji ofensywnej (zamiast całkowicie negować obrażenia od tej akcji ofensywnej). Awanse (4): zwiększa szansę na sukces „Ciosu Technicznego” o +1/5 INT.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    projekt_mech_plecak: {
      id: "school:fortyfikacja:projekt_mech_plecak",
      name: "Projekt: Mech-Plecak",
      description:
        "Postać konstruuje wyjątkowe urządzenie, które może przyczepić do swoich pleców. Wytworzenie tego Mechanizmu wymaga 3 godzin czasu i 4 j. Złomu. Mechanizm waży bazowo 2 j.. Przy wytworzeniu postać może określić plan ogólny Mech-Plecaka (wybierz 1 z poniższych):\n- Mechaniczne ramiona – postać zyskuje 2 mechaniczne ramiona (najczęściej zakończone masywnymi szczypcami), które liczą się jako bronie jednoręczne do walki w zwarciu. Obrażenia ataku podstawowego ramieniem wynoszą 1d8+1/15 INT. Po zaatakowaniu celu w walce wręcz atakiem podstawowym, postać może wykonać dodatkowy atak podstawowy jednym z mechanicznych ramion.\n- Platforma strzelnicza – postać zyskuje dostęp do mechanizmu, do którego jest w stanie przytwierdzić broń zasięgową i móc z niej strzelać tak, jakby była trzymana w ręce Majstra. Broń zapewnia bonusy do cech i efektów tak, jak przedmioty ze standardowego ekwipunku postaci, a zasięg jej strzału podstawowego jest zwiększony o +1/20 INT.\n- Urządzenia zakłócające – plecak generuje zakłócenia wokół postaci, jak również jest w stanie wytworzyć pole kamuflażu. Postać zyskuje efekt Ochrona (10), jak również bonus do Ukrycia o wartości +5+1/5 INT. Kiedy postać staje się celem akcji ofensywnej typu „Strzał” lub „Pocisk”, a nie posiada już dostępnej reakcji pozwalającej wykonać „Unik”, postać może zapłacić 3 punkty Energii, by móc wykonać w danej turze nadliczbową reakcję. Efekt może nastąpić maksymalnie raz na turę, nie częściej niż 1/20 INT razy na minutę. Awanse (4): kiedy postać otrzymuje obrażenia, które miałyby sprowadzić, że straciłaby przytomność, może\n\naktywować mechanizm wbudowany w Mech-Plecak, by otrzymać Osłonę o wartości (1+1/15 INT)d4 + 10, która utrzymuje się do początku kolejnej tury Majstra. Aktywacja tego efektu jest darmową reakcją, która doprowadza do całkowitego zniszczenia Mech-Plecaka.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    energia_w_defensywie: {
      id: "school:fortyfikacja:energia_w_defensywie",
      name: "Energia w defensywie",
      description:
        "Po sukcesie akcji „blok” postać może wybrać, by zregenerować 1 punkt Energii lub 1 punkt Kondycji.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    tryby_generatora_personalnego: {
      id: "school:fortyfikacja:tryby_generatora_personalnego",
      name: "Tryby generatora personalnego",
      description:
        "Postać zyskuje bonusy zależne od aktualnego poziomu Energii: Poziom Energii 100%: zwiększa zasięg ruchów postaci o +1/+2/+3; postać jest odporna na efekt „spowolnienie”; postać zyskuje +10 bonusu do testów na „Wytrzymałość” w celu przeciwdziałania „Ogłuszeniu”. Poziom Energii 67% i wyższy: zwiększa obrażenia ataku podstawowego postaci o +1/20 STA; zwiększa wartość osłony „Bariery Energii” o +1/20 SPT; obrażenia, zasięg i szansa na trafienie krytyczne zdolności „Genialny Strzał” rosną o +1/15 SPT. Poziom Energii pomiędzy wyższy niż 33% i niższy niż 67%: redukuje koszt „Genialnego Strzału” i „Ciosu Technicznego” o 1 punkt Energii, jak również zwiększa ich szansę na sukces o +5. Szansa na aktywację efektów Mechanizmów z Ksiąg Majstra wzrasta o +5%. Poziom Energii 33% i niższy: na koniec tury postać regeneruje 1d4+1 punkt Energii; szansa na sukces ataków podstawowych, strzałów podstawowych i wszystkich zdolności jest mniejsza o -10, a szansa na trafienie krytyczne postaci o -5%.",
      isPassive: true,
      puCost: 4,
      krag: 3,
    },
    zasieki: {
      id: "school:fortyfikacja:zasieki",
      name: "Zasieki",
      description:
        "Kiedy wróg wchodzi na pole przyległe do Rozstawianej Barykady stworzonej przez Majstra, musi wykonać on darmowy rzut na „Unik” (nie wywołujący przemieszczenia) – jeśli nie zda, otrzymuje natychmiastowe obrażenia prawdziwe o wartości 1d4-1+1/5 poziomu Majstra.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    uderzenie_pneumatyczne: {
      id: "school:fortyfikacja:uderzenie_pneumatyczne",
      name: "Uderzenie Pneumatyczne",
      description:
        "Postać wyprowadza potężne uderzenie, zadając obrażenia fizyczne głównemu celowi w zasięgu ataku podstawowego, jak również wszystkim wrogom na obszarze rozbłysku wokół Majstra (obrażenia dla głównego celu nie kumulują się). Główny cel musi wykonać rzut na Wytrzymałość – jeśli go nie zda, zostanie ogłuszony. Można użyć nie częściej niż raz na 4 tury.\n\nTyp: uderzenie, ogłuszenie (0), rozbłysk\nObrażenia (główny cel): 2d6+1/10 STR+1/15 INT (broń dwuręczna) / 2d4+1/20 STR+1/15 INT (broń jednoręczna)\nObrażenia: (obszar rozbłysku): 2d4+1/15 INT\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii, 3 Kondycji\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
