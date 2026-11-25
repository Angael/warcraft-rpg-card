import type { AlchemyRecipeDefinition } from "@/types/alchemy";

const I = {
  korzen_ziemny: "ingredient:korzen_ziemny",
  ziolo_pokoju: "ingredient:ziolo_pokoju",
  korzen_zyciodajny: "ingredient:korzen_zyciodajny",
  dusichwast: "ingredient:dusichwast",
  rog_wrzosca: "ingredient:rog_wrzosca",
  sine_ziele: "ingredient:sine_ziele",
  krolewski_mago_kwiat: "ingredient:krolewski_mago_kwiat",
  dziki_zelaznokwiat: "ingredient:dziki_zelaznokwiat",
  platki_marzen: "ingredient:platki_marzen",
  felwzrost: "ingredient:felwzrost",
  krew_krolow: "ingredient:krew_krolow",
  sloneczna_trawa: "ingredient:sloneczna_trawa",
  lisi_kwiat: "ingredient:lisi_kwiat",
  zloty_kolec: "ingredient:zloty_kolec",
  czarny_lotos: "ingredient:czarny_lotos",
  czubek_lodowy: "ingredient:czubek_lodowy",
  ognik_kwiecisty: "ingredient:ognik_kwiecisty",
  fioletowy_lotos: "ingredient:fioletowy_lotos",
  duchowy_grzyb: "ingredient:duchowy_grzyb",
} as const;

const R = {
  mniejsza_mikstura_leczaca: "recipe:1:mniejsza_mikstura_leczaca",
  mniejsza_mikstura_energii: "recipe:1:mniejsza_mikstura_energii",
  mikstura_leczenia: "recipe:2:mikstura_leczenia",
  mikstura_energii: "recipe:2:mikstura_energii",
  mikstura_silnych_rak: "recipe:2:mikstura_silnych_rak",
  mikstura_szybkich_nog: "recipe:2:mikstura_szybkich_nog",
  mikstura_wyostrzenia_wzroku: "recipe:2:mikstura_wyostrzenia_wzroku",
} as const;

export const ALCHEMY_RECIPES = {
  mikstura_prawdziwego_spokoju: {
    id: "recipe:0:mikstura_prawdziwego_spokoju",
    name: "Mikstura Prawdziwego Spokoju",
    circle: 0,
    puCost: 0,
    throwable: false,
    ingredients: [{ ingredientId: I.czarny_lotos, amount: 1 }],
    effect: `Po wypiciu użytkownik zapada w minutowy trans. Po przebudzeniu otrzymuje 1 PU. 
Mikstura działa na każdego tylko 1 raz w życiu.`,
  },
  mikstura_wewnetrznej_spojnosci: {
    id: "recipe:0:mikstura_wewnetrznej_spojnosci",
    name: "Mikstura Wewnętrznej Spójności",
    circle: 0,
    puCost: 0,
    throwable: false,
    ingredients: [
      { ingredientId: I.platki_marzen, amount: 1 },
      { ingredientId: I.krew_krolow, amount: 1 },
    ],
    effect: `Pozwala ponownie wybrać dostępne dla użytkownika talenty. Użycie wiąże się z wymazaniem niektórych wspomnień, co skutkuje utratą 50 punktów doświadczenia. 
Jeśli po zmianie talentu tracisz dostęp do określonych zdolności, odzyskujesz PU wydane na te zdolności.`,
  },
  mikstura_plonacej_bramy: {
    id: "recipe:0:mikstura_plonacej_bramy",
    name: "Mikstura Płonącej Bramy",
    circle: 0,
    puCost: 0,
    throwable: true,
    ingredients: [
      { ingredientId: I.fioletowy_lotos, amount: 2 },
      { ingredientId: I.felwzrost, amount: 1 },
    ],
    effect: `W miejscu rozlania tworzy się portal do wirującej pustki z którego wychodzi 1d4 losowo wybranych pomniejszych demonów. 
Przeważnie demony są skłonne wykonywać polecenia użytkownika mikstury, jednak nie wiąże ich ku temu żadna siła`,
  },
  mikstura_niewidzialnosci: {
    id: "recipe:0:mikstura_niewidzialnosci",
    name: "Mikstura Niewidzialności",
    circle: 0,
    puCost: 0,
    throwable: false,
    ingredients: [
      { ingredientId: I.duchowy_grzyb, amount: 1 },
      { ingredientId: I.ziolo_pokoju, amount: 1 },
    ],
    effect:
      "Na 10 minut stajesz się Niewidzialny – liczy się tako jako efekt Ukrycia Magicznego. (patrz: TABELA UKRYCIA)",
  },
  mikstura_pustynnego_zaru: {
    id: "recipe:0:mikstura_pustynnego_zaru",
    name: "Mikstura Pustynnego Żaru",
    circle: 0,
    puCost: 0,
    throwable: true,
    ingredients: [
      { ingredientId: I.ognik_kwiecisty, amount: 1 },
      { ingredientId: I.rog_wrzosca, amount: 1 },
    ],
    effect: `Utworzona mikstura świeci światłem równym pochodni przez tydzień po przygotowaniu, a rozlana podpali łatwopalne materiały takie jak papier czy drewno. 
Po wypiciu wszystkie ataki użytkownika zadają dodatkowe 1d4 obrażeń (Ogień) przez 2 tury. Z każdym wzmocnionym atakiem użytkownik  trzymuje 1 własnych obrażeń prawdziwych. 
Miksturą można również cisnąć, aby trafionemu celowi zadać 2d12 obrażeń (Ogień).`,
  },
  mikstura_zlodowacenia: {
    id: "recipe:0:mikstura_zlodowacenia",
    name: "Mikstura Zlodowacenia",
    circle: 0,
    puCost: 0,
    throwable: true,
    ingredients: [
      { ingredientId: I.czubek_lodowy, amount: 1 },
      { ingredientId: I.rog_wrzosca, amount: 1 },
    ],
    effect: `Utworzona mikstura jest lodowata w dotyku i może zamrozić niewielkie ilości okolicznej wody przez tydzień po utworzeniu. 
Rozbita tworzy wybuch mrozu, który powoduje spętanie wszystkich celów na obszarze (5). 
Spętaniu można oprzeć się za pomocą zdania testu na „Wytrzymałość” -10. 
Cały obszar pokrywa się lodem tworząc trudny teren który będzie utrzymywał się przez 4 tury. 
Każda jednostka przebyta po trudnym terenie wymaga 2j. ruchu`,
  },
  mikstura_wewnetrznego_ciepla: {
    id: "recipe:0:mikstura_wewnetrznego_ciepla",
    name: "Mikstura Wewnętrznego Ciepła",
    circle: 0,
    puCost: 0,
    throwable: false,
    ingredients: [
      { ingredientId: I.ognik_kwiecisty, amount: 1 },
      { ingredientId: I.ziolo_pokoju, amount: 1 },
    ],
    effect: `Mikstura jest przyjemnie ciepła w dotyku niezależnie od otoczenia. 
Wypicie rozgrzewa użytkownika dając bonus +35 do testów na oparcie się zimnemu klimatowi. Efekt utrzymuje się przez 2 doby.`,
  },
  chlodnik: {
    id: "recipe:0:chlodnik",
    name: "Chłodnik",
    circle: 0,
    puCost: 0,
    throwable: false,
    ingredients: [
      { ingredientId: I.czubek_lodowy, amount: 1 },
      { ingredientId: I.ziolo_pokoju, amount: 1 },
    ],
    effect: `Mikstura jest przyjemnie chłodna w dotyku niezależnie od otoczenia. Wypicie schładza użytkownika dając bonus +35 do testów na oparcie się gorącemu klimatowi. 
Efekt utrzymuje się przez 2 doby.`,
  },
  mniejsza_mikstura_leczaca: {
    id: R.mniejsza_mikstura_leczaca,
    name: "Mniejsza Mikstura Lecząca",
    circle: 1,
    puCost: 0.5,
    throwable: false,
    ingredients: [{ ingredientId: I.korzen_zyciodajny, amount: 2 }],
    effect: `Po wypiciu przywraca 1d6+1/20 INT Życia.`,
  },
  mniejsza_mikstura_energii: {
    id: R.mniejsza_mikstura_energii,
    name: "Mniejsza Mikstura Energii",
    circle: 1,
    puCost: 0.5,
    throwable: false,
    ingredients: [{ ingredientId: I.korzen_ziemny, amount: 2 }],
    effect: `Po wypiciu przywraca 1d4+1/20 INT Energii.`,
  },
  mikstura_banki_wodnej: {
    id: "recipe:1:mikstura_banki_wodnej",
    name: "Mikstura Bańki Wodnej",
    circle: 1,
    puCost: 0.5,
    throwable: false,
    ingredients: [{ ingredientId: I.dusichwast, amount: 2 }],
    effect: "Umożliwia oddychanie pod wodą na 1 godzinę",
  },
  mikstura_mgly: {
    id: "recipe:1:mikstura_mgly",
    name: "Mikstura Mgły",
    circle: 1,
    puCost: 0.5,
    throwable: true,
    ingredients: [
      { ingredientId: I.sine_ziele, amount: 1 },
      { ingredientId: I.korzen_ziemny, amount: 1 },
    ],
    effect: `Obejmuje obszar (3) mgłą, która zmniejsza zarówno szansę na trafienie celów w jej obszarze jak i trafienie celów poza nią, znajdując się wewnątrz jej zasięgu o 15.`,
  },
  mikstura_stalowego_zoladka: {
    id: "recipe:1:mikstura_stalowego_zoladka",
    name: "Mikstura Stalowego Żołądka",
    circle: 1,
    puCost: 0.5,
    throwable: false,
    ingredients: [
      { ingredientId: I.korzen_ziemny, amount: 1 },
      { ingredientId: I.ziolo_pokoju, amount: 1 },
    ],
    effect: `Zwiększa szanse na sukces „Koncentracji” przy przechodzeniu przez portale, jak i opieraniu się innym efektom wywołującym efekt podobny do choroby lokomocyjnej o 30.`,
  },
  mikstura_fotosyntezy: {
    id: "recipe:1:mikstura_fotosyntezy",
    name: "Mikstura Fotosyntezy",
    circle: 1,
    puCost: 0.5,
    throwable: false,
    ingredients: [{ ingredientId: I.korzen_zyciodajny, amount: 2 }],
    effect: `Jeśli jesteś oświetlony przez Słońce, regenerujesz 2 Życia na początku każdej tury przez 6 tur.`,
  },
  mikstura_lewitacji: {
    id: "recipe:1:mikstura_lewitacji",
    name: "Mikstura Lewitacji",
    circle: 1,
    puCost: 0.5,
    throwable: false,
    ingredients: [
      { ingredientId: I.krolewski_mago_kwiat, amount: 1 },
      { ingredientId: I.ziolo_pokoju, amount: 1 },
    ],
    effect: `Na okres 2 minut unosisz się 20 cm nad ziemią.
Spowalnia upadek i znosi od niego obrażenia.`,
  },
  mikstura_eksplozji: {
    id: "recipe:1:mikstura_eksplozji",
    name: "Mikstura Eksplozji",
    circle: 1,
    puCost: 0.5,
    throwable: true,
    ingredients: [
      { ingredientId: I.krolewski_mago_kwiat, amount: 1 },
      { ingredientId: I.rog_wrzosca, amount: 1 },
    ],
    effect: `Zadaje pojedynczemu celowi obrażenia magiczne od ognia – 2d8+2. 
      Jeśli cel wykona reakcję „Unik” od rzutu i odniesie sukces, otrzyma połowę obrażeń od mikstury (a nie uniknie ich całkowicie).`,
  },
  mikstura_lepkiego_smaru: {
    id: "recipe:1:mikstura_lepkiego_smaru",
    name: "Mikstura Lepkiego Smaru",
    circle: 1,
    puCost: 0.5,
    throwable: true,
    ingredients: [
      { ingredientId: I.rog_wrzosca, amount: 1 },
      { ingredientId: I.korzen_ziemny, amount: 1 },
    ],
    effect: `Po rozbiciu, zalewa obszar (3) w lepkim smarze. Wszystkie istoty znajdujące się w zasięgu w momencie rozbicia zostają Spowolnione [2,4].`,
  },
  mikstura_sliskiego_smaru: {
    id: "recipe:1:mikstura_sliskiego_smaru",
    name: "Mikstura Śliskiego Smaru",
    circle: 1,
    puCost: 0.5,
    throwable: true,
    ingredients: [
      { ingredientId: I.rog_wrzosca, amount: 1 },
      { ingredientId: I.dusichwast, amount: 1 },
    ],
    effect: `Po rozbiciu, zalewa obszar (3) w śliskim smarze.
Wszystkie istoty znajdujące się w zasięgu w momencie rozbicia zostają muszą wykonać darmowy test na wytrzymałość. W przypadku porażki, zostają powalone.`,
  },
  srodek_usypiajacy: {
    id: "recipe:1:srodek_usypiajacy",
    name: "Środek Usypiający",
    circle: 1,
    puCost: 0.5,
    throwable: false,
    ingredients: [{ ingredientId: I.sine_ziele, amount: 2 }],
    effect: `Po spożyciu wywołuje test na Uśpienie (10).`,
  },
  prosta_trucizna: {
    id: "recipe:1:prosta_trucizna",
    name: "Prosta Trucizna",
    circle: 1,
    puCost: 0.5,
    throwable: false,
    ingredients: [
      { ingredientId: I.rog_wrzosca, amount: 1 },
      { ingredientId: I.dziki_zelaznokwiat, amount: 1 },
    ],
    effect: `Po spożyciu pojawiają się efekty zatrucia:

10 minut: Obniża szansę na wszystkie akcje o 15.
Po 20 minutach: Wywołuje test na „Wytrzymałość” - jego niezdanie powoduje utratę przytomności na 10 minut. Zdanie testu lub wybudzenie się ze snu wywołuje obniżenie szans na wszystkie akcje o 30 na 10 minut.
Po 30 minutach: 5d10 obrażeń prawdziwych

Efekt można oczyścić do momentu otrzymania obrażeń.`,
  },
  srodek_przeczyszczajacy: {
    id: "recipe:1:srodek_przeczyszczajacy",
    name: "Środek Przeczyszczający",
    circle: 1,
    puCost: 0.5,
    throwable: false,
    ingredients: [
      { ingredientId: I.rog_wrzosca, amount: 1 },
      { ingredientId: I.sine_ziele, amount: 1 },
    ],
    effect: `Po spożyciu powoduje biegunkę zmniejszającą szansę na sukces wszystkich akcji o 10 na godzinę.`,
  },
  mikstura_magicznego_oczyszczenia: {
    id: "recipe:1:mikstura_magicznego_oczyszczenia",
    name: "Mikstura Magicznego Oczyszczenia",
    circle: 1,
    puCost: 0.5,
    throwable: true,
    ingredients: [
      { ingredientId: I.krew_krolow, amount: 1 },
      { ingredientId: I.ziolo_pokoju, amount: 1 },
    ],
    effect: "Obejmuje cel efektami oczyszczenia.",
  },
  butelka_magicznego_pylu: {
    id: "recipe:1:butelka_magicznego_pylu",
    name: "Butelka Magicznego Pyłu",
    circle: 1,
    puCost: 0.5,
    throwable: true,
    ingredients: [{ ingredientId: I.krolewski_mago_kwiat, amount: 2 }],
    effect: `Butelka jest wypełniona magicznym pyłem, rzucona we wroga sprawi, że będzie on delikatnie świecił w ciemności otrzymując karę -30 na „Ukrycie” jak i uniemożliwi mu wejście w Ukrycie Magiczne. 
Pył można wysypać z butelki, aby otrzymać 1j. Magicznego Pyłu.`,
  },
  mikstura_leczenia: {
    id: R.mikstura_leczenia,
    name: "Mikstura Lecząca",
    circle: 2,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: R.mniejsza_mikstura_leczaca, amount: 1 },
      { ingredientId: I.dziki_zelaznokwiat, amount: 1 },
    ],
    effect: `Po wypiciu przywraca 1d8+2+1/15 INT Życia.`,
  },
  mikstura_energii: {
    id: R.mikstura_energii,
    name: "Mikstura Energii",
    circle: 2,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: R.mniejsza_mikstura_energii, amount: 1 },
      { ingredientId: I.krolewski_mago_kwiat, amount: 1 },
    ],
    effect: `Po wypiciu przywraca 1d6+1+1/15 INT Energii`,
  },
  mikstura_silnych_rak: {
    id: R.mikstura_silnych_rak,
    name: "Mikstura Silnych Rąk",
    circle: 2,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: I.dziki_zelaznokwiat, amount: 1 },
      { ingredientId: I.korzen_zyciodajny, amount: 1 },
    ],
    effect: `Zwiększa Siłę (STR) postaci o 15 na 1d4+1/20 INT tur.
Po zakończeniu działania użytkownik otrzymuje obrażenia prawdziwe równe (1d4 x ilość tur działania Mikstury)`,
  },
  mikstura_szybkich_nog: {
    id: R.mikstura_szybkich_nog,
    name: "Mikstura Szybkich Nóg",
    circle: 2,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: I.lisi_kwiat, amount: 1 },
      { ingredientId: I.korzen_zyciodajny, amount: 1 },
    ],
    effect: `Zwiększa Zwinność (AGY) postaci o 15 na 1d4+1/20 INT tur.
Po zakończeniu działania użytkownik traci 0,5 tury oraz 2 punkty kondycji. Jeżeli punkty kondycji użytkownika spadną poniżej 0, otrzymuje 1d10 x każdy niestracony punkt kondycji obrażeń prawdziwych.`,
  },
  mikstura_wyostrzenia_wzroku: {
    id: R.mikstura_wyostrzenia_wzroku,
    name: "Mikstura Wyostrzenia Wzroku",
    circle: 2,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: I.lisi_kwiat, amount: 1 },
      { ingredientId: I.ziolo_pokoju, amount: 1 },
    ],
    effect: `Zwiększa Percepcję (PER) postaci o 15 na 1d4+1/20 INT tur.
Po zakończeniu działania szansa na sukces wszystkich reakcji użytkownika spada o 30 na 2 tury. `,
  },
  butelka_feromonow: {
    id: "recipe:2:butelka_feromonow",
    name: "Butelka Feromonów",
    circle: 2,
    puCost: 1,
    throwable: true,
    ingredients: [
      { ingredientId: I.platki_marzen, amount: 1 },
      { ingredientId: I.krew_krolow, amount: 1 },
    ],
    effect: `Zmniejsza szanse wszystkich akcji istot ze zmysłem węchu na obszarze (3) o 10 na 1/20 INT tur.
Miksturę można również wypić, by zyskać +10 szansy na umiejętności podstawowe której bazą jest Charyzma (CHA) na 1/20 INT godzin.`,
  },
  piorun_w_kolbie: {
    id: "recipe:2:piorun_w_kolbie",
    name: "Piorun w Kolbie",
    circle: 2,
    puCost: 1,
    throwable: true,
    ingredients: [
      { ingredientId: I.krolewski_mago_kwiat, amount: 1 },
      { ingredientId: I.felwzrost, amount: 1 },
    ],
    effect: `Przy rozbiciu, zadaje obrażenia prawdziwe równe 1d10+2+1/10 INT na obszarze (7). [W wodzie obrażenia zwiększone są do 150%.]`,
  },
  niestabilna_mikstura: {
    id: "recipe:2:niestabilna_mikstura",
    name: "Niestabilna Mikstura",
    circle: 2,
    puCost: 1,
    throwable: true,
    ingredients: [{ ingredientId: I.felwzrost, amount: 3 }],
    effect: `Wywołuje 1 z 6 efektów (1d6):
1. Wybuch – zadaje celowi i na rozbłysku wokół niego 1d10+1/10 INT obrażeń.
2. Wyładowania Chaosu – zadaje celowi 1d6+1 prawdziwych obrażeń. Na początku swojej kolejnej tury, cel będzie musiał zdać darmowy test na „Koncentrację”, lub otrzymać je ponownie.
3. Implozja – zadaje 1d8 prawdziwych obrażeń oraz przywołuje Impa, który będzie atakował najbliższy sobie cel.
4. Krystalizacja – usuwa wszystkie pozytywne i negatywne efekty magiczne obejmujące cel. Zadaje 1d6 prawdziwych obrażeń za każdy zniesiony efekt.
5. Macka – cel otrzymuje 1d6 obrażeń prawdziwych oraz zostaje Spętany.
6. Sprzężenie magiczne – rzucający otrzymuje 1d4+2 prawdziwych obrażeń.`,
  },
  mikstura_zmiany_aparycji: {
    id: "recipe:2:mikstura_zmiany_aparycji",
    name: "Mikstura Zmiany Aparycji",
    circle: 2,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: I.sloneczna_trawa, amount: 1 },
      { ingredientId: I.platki_marzen, amount: 1 },
    ],
    effect: `Na 10 minut przybierasz wygląd innej istoty. Otrzymanie obrażeń nie przerywa efektu. 
Istota musi być (mniej więcej) tego samego rozmiaru co ty.`,
  },
  mikstura_zmiany_rozmiaru: {
    id: "recipe:2:mikstura_zmiany_rozmiaru",
    name: "Mikstura Zmiany Rozmiaru",
    circle: 2,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: I.platki_marzen, amount: 1 },
      { ingredientId: I.duchowy_grzyb, amount: 1 },
    ],
    effect: `Na 10 minut zmieniasz swój rozmiar o jeden większy lub mniejszy (zmniejszenie/zwiększenie o ok. metr wysokości, zachowując proporcje ciała)`,
  },
  butelka_skrystalizowanej_magii: {
    id: "recipe:2:butelka_skrystalizowanej_magii",
    name: "Butelka Skrystalizowanej Magii",
    circle: 2,
    puCost: 1,
    throwable: true,
    ingredients: [
      { ingredientId: I.sloneczna_trawa, amount: 2 },
      { ingredientId: I.krew_krolow, amount: 2 },
      { ingredientId: I.krolewski_mago_kwiat, amount: 2 },
    ],
    effect: `Magia wielu roślin krystalizuje się w postaci kryształu. Rzucona we wroga wypełni go magiczną esencją – wykrycie ich z użyciem „Wyczucia Aury” będzie łatwiejsze o 15, oraz możliwe nawet z odległości kilku kilometrów. Kryształ można usunąć z butelki otrzymując 1 Kryształ magiczny.`,
  },
  wieksza_mikstura_leczenia: {
    id: "recipe:3:wieksza_mikstura_leczenia",
    name: "Większa Mikstura Leczenia",
    circle: 3,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: R.mikstura_leczenia, amount: 1 },
      { ingredientId: I.krew_krolow, amount: 1 },
    ],
    effect: `Po wypiciu przywraca 1d12+3+1/10 INT Życia.`,
  },
  wieksza_mikstura_energii: {
    id: "recipe:3:wieksza_mikstura_energii",
    name: "Większa Mikstura Energii",
    circle: 3,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: R.mikstura_energii, amount: 1 },
      { ingredientId: I.sloneczna_trawa, amount: 1 },
    ],
    effect: `Po wypiciu przywraca 1d10+2+1/10 INT Energii.`,
  },
  mikstura_kwasu_spaczenia: {
    id: "recipe:3:mikstura_kwasu_spaczenia",
    name: "Mikstura Kwasu Spaczenia",
    circle: 3,
    puCost: 1,
    throwable: true,
    ingredients: [
      { ingredientId: I.felwzrost, amount: 2 },
      { ingredientId: I.sine_ziele, amount: 1 },
    ],
    effect: `Oblewa obszar (4) kwasem, który zadaje prawdziwe obrażenia 1d10+1/10 INT kwas będzie utrzymywał się przed 1d6 tur i zadawał obrażenia każdemu kto wejdzie na jego obszar, lub zakończy w nim turę.`,
  },
  mikstura_promienia: {
    id: "recipe:3:mikstura_promienia",
    name: "Mikstura Promienia",
    circle: 3,
    puCost: 1,
    throwable: true,
    ingredients: [
      { ingredientId: I.krolewski_mago_kwiat, amount: 2 },
      { ingredientId: I.zloty_kolec, amount: 1 },
    ],
    effect: `Uwalnia z fiolki ogromną Energię. Wszyscy wrogowie w linii (5 j.) otrzymują 2d10+2+1/10 INT obrażeń.`,
  },
  mikstura_brutalnej_sily: {
    id: "recipe:3:mikstura_brutalnej_sily",
    name: "Mikstura Brutalnej Siły",
    circle: 3,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: R.mikstura_silnych_rak, amount: 1 },
      { ingredientId: I.krew_krolow, amount: 1 },
    ],
    effect: `Zwiększa Siłę (STR) użytkownika o 5+Poziom na 1d4+1+1/20 INT. Dodatkowo kiedy osoba pod wpływem mikstury wykonuje test na atletykę, wykonuje 2 rzuty i wybiera lepszy wynik. 
Po zakończeniu działania użytkownik otrzymuje obrażenia równe 1d10 x ilość tur działania mikstury.`,
  },
  mikstura_ekstremalnej_gibkosci: {
    id: "recipe:3:mikstura_ekstremalnej_gibkosci",
    name: "Mikstura Ekstremalnej Gibkości",
    circle: 3,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: R.mikstura_szybkich_nog, amount: 1 },
      { ingredientId: I.krew_krolow, amount: 1 },
    ],
    effect: `Zwiększa Zwinność (AGY) użytkownika o 5+Poziom na 1d4+1+1/20 INT. Dodatkowo kiedy osoba pod wpływem mikstury wykonuje test na akrobatykę, wykonuje 2 rzuty i wybiera lepszy wynik. 
Po zakończeniu działania użytkownik traci 0,5 tury jak i wartość Kondycji równą 2 + ilość tur działania mikstury`,
  },
  mikstura_sokolego_oka: {
    id: "recipe:3:mikstura_sokolego_oka",
    name: "Mikstura Sokolego Oka",
    circle: 3,
    puCost: 1,
    throwable: false,
    ingredients: [
      { ingredientId: R.mikstura_wyostrzenia_wzroku, amount: 1 },
      { ingredientId: I.krew_krolow, amount: 1 },
    ],
    effect: `Zwiększa Percepcję (PER) użytkownika o 5+Poziom na 1d4+1+1/20 INT. Dodatkowo kiedy osoba pod wpływem mikstury wykonuje test na spostrzegawczość, wykonuje 2 rzuty i wybiera lepszy wynik.
Po zakończeniu działania szansa na sukces reakcji użytkownika zmniejsza się o 30 jak i nie zadaje on obrażeń krytycznych przez 2 tury.`,
  },
  silna_trucizna: {
    id: "recipe:3:silna_trucizna",
    name: "Silna Trucizna",
    circle: 3,
    puCost: 1,
    throwable: false,
    ingredients: [{ ingredientId: I.zloty_kolec, amount: 2 }],
    effect: `Działa analogicznie do Prostej Trucizny, zapewniając dodatkowe efekty:
10 minut: Zwiększa karę na wszystkie akcje o -30.
20 minut: Test na pozostanie przytomnym staje się trudniejszy o -20.
30 minut: Zwiększa obrażenia do 10d10 obrażeń prawdziwych.
Efekt można oczyścić za pomocą Większego oczyszczenia do 5 minut przed otrzymaniem obrażeń.`,
  },
} satisfies Record<string, AlchemyRecipeDefinition>;

export const ALCHEMY_RECIPES_BY_ID = Object.fromEntries(
  Object.values(ALCHEMY_RECIPES).map((recipe) => [recipe.id, recipe]),
) as Record<string, AlchemyRecipeDefinition>;
