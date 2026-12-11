import type { CraftingFile } from "../src/content.ts";

const data: CraftingFile = {
  recipes: [
    {
      recipe: {
        id: "recipe:mikstura_prawdziwego_spokoju",
        kind: "recipe",
        name: "Mikstura Prawdziwego Spokoju",
        page: 422,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po wypiciu użytkownik zapada w minutowy trans. Po przebudzeniu otrzymuje 1 PU. Mikstura działa na każdego tylko 1 raz w życiu.",
        category: "mikstura",
        ingredients: ["1x Czarny Lotos"],
        fields: {
          Wymagania: "zdolności „Specyficzne Wywary”",
        },
        puCost: 0,
        refs: ["ingredient:czarny_lotos"],
        alchemy: {
          circle: 0,
          imageSrc: "/potions/mikstura_prawdziwego_spokoju.webp",
          ingredients: [
            {
              ingredientId: "ingredient:czarny_lotos",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_wewnetrznej_spojnosci",
        kind: "recipe",
        name: "Mikstura Wewnętrznej Spójności",
        page: 422,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Pozwala ponownie wybrać dostępne dla użytkownika talenty. Użycie wiąże się z wymazaniem niektórych wspomnień, co skutkuje utratą 50 punktów doświadczenia. Jeśli po zmianie talentu tracisz dostęp do określonych zdolności, odzyskujesz PU wydane na te zdolności.",
        category: "mikstura",
        ingredients: ["1x Płatki marzeń", "1x Krew Królów"],
        fields: {
          Wymagania: "zdolności „Specyficzne Wywary”",
        },
        puCost: 0,
        refs: ["ingredient:platki_marzen", "ingredient:krew_krolow"],
        alchemy: {
          circle: 0,
          imageSrc: "/potions/mikstura_wewnetrznej_spojnosci.webp",
          ingredients: [
            {
              ingredientId: "ingredient:platki_marzen",
              amount: 1,
            },
            {
              ingredientId: "ingredient:krew_krolow",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_plonacej_bramy_t",
        kind: "recipe",
        name: "Mikstura Płonącej Bramy (T)",
        page: 422,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "W miejscu rozlania tworzy się portal do wirującej pustki z którego wychodzi 1d4 losowo wybranych pomniejszych demonów. Przeważnie demony są skłonne wykonywać polecenia użytkownika mikstury, jednak nie wiąże ich ku temu żadna siła.",
        category: "mikstura",
        ingredients: ["2x Fioletowy Lotos", "1x Felwzrost"],
        fields: {
          Wymagania: "zdolności „Specyficzne Wywary”",
        },
        puCost: 0,
        refs: ["ingredient:felwzrost", "ingredient:fioletowy_lotos"],
        alchemy: {
          circle: 0,
          imageSrc: "/potions/mikstura_plonacej_bramy.webp",
          ingredients: [
            {
              ingredientId: "ingredient:fioletowy_lotos",
              amount: 2,
            },
            {
              ingredientId: "ingredient:felwzrost",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_niewidzialnosci",
        kind: "recipe",
        name: "Mikstura Niewidzialności",
        page: 422,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Na 10 minut stajesz się Niewidzialny – liczy się tako jako efekt Ukrycia Magicznego.",
        category: "mikstura",
        ingredients: ["1x Duchowy grzyb", "1x Zioło pokoju"],
        fields: {
          Wymagania: "zdolności „Specyficzne Wywary”",
        },
        puCost: 0,
        refs: ["ingredient:ziolo_pokoju", "ingredient:duchowy_grzyb"],
        alchemy: {
          circle: 0,
          imageSrc: "/potions/mikstura_niewidzialnosci.webp",
          ingredients: [
            {
              ingredientId: "ingredient:duchowy_grzyb",
              amount: 1,
            },
            {
              ingredientId: "ingredient:ziolo_pokoju",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_pustynnego_zaru_t",
        kind: "recipe",
        name: "Mikstura Pustynnego Żaru (T)",
        page: 422,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Utworzona mikstura świeci światłem równym pochodni przez tydzień po przygotowaniu, a rozlana podpali łatwopalne materiały takie jak papier czy drewno. Po wypiciu wszystkie ataki użytkownika zadają dodatkowe 1d4 obrażeń (Ogień) przez 2 tury. Z każdym wzmocnionym atakiem użytkownik otrzymuje 1 własnych obrażeń [[prawdziwych|keyword:prawdziwe]]. Miksturą można również cisnąć, aby trafionemu celowi zadać 2d12 obrażeń (Ogień).",
        category: "mikstura",
        ingredients: ["1x Ognik Kwiecisty", "1x Róg Wrzośca"],
        fields: {
          Wymagania: "zdolności „Specyficzne Wywary”",
        },
        puCost: 0,
        refs: ["ingredient:rog_wrzosca", "ingredient:ognik_kwiecisty"],
        alchemy: {
          circle: 0,
          imageSrc: "/potions/mikstura_pustynnego_zaru.webp",
          ingredients: [
            {
              ingredientId: "ingredient:ognik_kwiecisty",
              amount: 1,
            },
            {
              ingredientId: "ingredient:rog_wrzosca",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_zlodowacenia_t",
        kind: "recipe",
        name: "Mikstura Zlodowacenia (T)",
        page: 422,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Utworzona mikstura jest lodowata w dotyku i może zamrozić niewielkie ilości okolicznej wody przez tydzień po utworzeniu. Rozbita tworzy wybuch mrozu, który powoduje spętanie wszystkich celów na obszarze (5). Spętaniu można oprzeć się za pomocą zdania testu na „Wytrzymałość” -10. Cały obszar pokrywa się lodem tworząc trudny teren który będzie utrzymywał się przez 4 tury. Każda jednostka przebyta po trudnym terenie wymaga 2j. ruchu.",
        category: "mikstura",
        ingredients: ["1x Czubek Lodowy", "1x Róg Wrzośca"],
        fields: {
          Wymagania: "zdolności „Specyficzne Wywary”",
        },
        puCost: 0,
        refs: ["ingredient:rog_wrzosca", "ingredient:czubek_lodowy"],
        alchemy: {
          circle: 0,
          imageSrc: "/potions/mikstura_zlodowacenia.webp",
          ingredients: [
            {
              ingredientId: "ingredient:czubek_lodowy",
              amount: 1,
            },
            {
              ingredientId: "ingredient:rog_wrzosca",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_wewnetrznego_ciepla",
        kind: "recipe",
        name: "Mikstura Wewnętrznego Ciepła",
        page: 422,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Mikstura jest przyjemnie ciepła w dotyku niezależnie od otoczenia. Wypicie rozgrzewa użytkownika dając bonus +35 do testów na oparcie się zimnemu klimatowi. Efekt utrzymuje się przez 2 doby.",
        category: "mikstura",
        ingredients: ["1x Ognik Kwiecisty", "1x Zioło pokoju"],
        fields: {
          Wymagania: "zdolności „Specyficzne Wywary”",
        },
        puCost: 0,
        refs: ["ingredient:ziolo_pokoju", "ingredient:ognik_kwiecisty"],
        alchemy: {
          circle: 0,
          imageSrc: "/potions/mikstura_wewnetrznego_ciepla.webp",
          ingredients: [
            {
              ingredientId: "ingredient:ognik_kwiecisty",
              amount: 1,
            },
            {
              ingredientId: "ingredient:ziolo_pokoju",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:chlodnik",
        kind: "recipe",
        name: "Chłodnik",
        page: 422,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Mikstura jest przyjemnie chłodna w dotyku niezależnie od otoczenia. Wypicie schładza użytkownika dając bonus +35 do testów na oparcie się gorącemu klimatowi. Efekt utrzymuje się przez 2 doby.",
        category: "mikstura",
        ingredients: ["1x Czubek Lodowy", "1x Zioło pokoju"],
        fields: {
          Wymagania: "zdolności „Specyficzne Wywary”",
        },
        puCost: 0,
        refs: ["ingredient:ziolo_pokoju", "ingredient:czubek_lodowy"],
        alchemy: {
          circle: 0,
          imageSrc: "/potions/chlodnik.webp",
          ingredients: [
            {
              ingredientId: "ingredient:czubek_lodowy",
              amount: 1,
            },
            {
              ingredientId: "ingredient:ziolo_pokoju",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mniejsza_mikstura_leczaca",
        kind: "recipe",
        name: "Mniejsza Mikstura Lecząca",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po wypiciu przywraca 1d6+1/20 INT Życia.",
        category: "mikstura",
        ingredients: ["2x Korzeń Życiodajny"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:korzen_zyciodajny"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mniejsza_mikstura_leczaca.webp",
          ingredients: [
            {
              ingredientId: "ingredient:korzen_zyciodajny",
              amount: 2,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mniejsza_mikstura_energii",
        kind: "recipe",
        name: "Mniejsza Mikstura Energii",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po wypiciu przywraca 1d4+1/20 INT Energii.",
        category: "mikstura",
        ingredients: ["2x Korzeń Ziemny"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:korzen_ziemny"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mniejsza_mikstura_energii.webp",
          ingredients: [
            {
              ingredientId: "ingredient:korzen_ziemny",
              amount: 2,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_banki_wodnej",
        kind: "recipe",
        name: "Mikstura Bańki Wodnej",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Umożliwia oddychanie pod wodą na 1 godzinę.",
        category: "mikstura",
        ingredients: ["2x Dusichwast"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:dusichwast"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mikstura_banki_wodnej.webp",
          ingredients: [
            {
              ingredientId: "ingredient:dusichwast",
              amount: 2,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_mgly_t",
        kind: "recipe",
        name: "Mikstura Mgły (T)",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Obejmuje obszar (3) mgłą, która zmniejsza zarówno szansę na trafienie celów w jej obszarze jak i trafienie celów poza nią, znajdując się wewnątrz jej zasięgu o 15.",
        category: "mikstura",
        ingredients: ["1x Sine Ziele", "1x Korzeń Ziemny"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:korzen_ziemny", "ingredient:sine_ziele"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mikstura_mgly.webp",
          ingredients: [
            {
              ingredientId: "ingredient:sine_ziele",
              amount: 1,
            },
            {
              ingredientId: "ingredient:korzen_ziemny",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_stalowego_zoladka",
        kind: "recipe",
        name: "Mikstura Stalowego Żołądka",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Zwiększa szanse na sukces „Koncentracji” przy przechodzeniu przez portale, jak i opieraniu się innym efektom wywołującym efekt podobny do choroby lokomocyjnej o 30.",
        category: "mikstura",
        ingredients: ["1x Korzeń ziemny", "1x Zioło Pokoju"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:korzen_ziemny", "ingredient:ziolo_pokoju"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mikstura_stalowego_zoladka.webp",
          ingredients: [
            {
              ingredientId: "ingredient:korzen_ziemny",
              amount: 1,
            },
            {
              ingredientId: "ingredient:ziolo_pokoju",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_fotosyntezy",
        kind: "recipe",
        name: "Mikstura Fotosyntezy",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Jeśli jesteś oświetlony przez Słońce, regenerujesz 2 Życia na początku każdej tury przez 6 tur.",
        category: "mikstura",
        ingredients: ["2x Korzeń Życiodajny"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:korzen_zyciodajny"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mikstura_fotosyntezy.webp",
          ingredients: [
            {
              ingredientId: "ingredient:korzen_zyciodajny",
              amount: 2,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_lewitacji",
        kind: "recipe",
        name: "Mikstura Lewitacji",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Na okres 2 minut unosisz się 20 cm nad ziemią. Spowalnia upadek i znosi od niego obrażenia.",
        category: "mikstura",
        ingredients: ["1x Królewski Mago-Kwiat", "1x Zioło Pokoju"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:ziolo_pokoju", "ingredient:krolewski_mago_kwiat"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mikstura_lewitacji.webp",
          ingredients: [
            {
              ingredientId: "ingredient:krolewski_mago_kwiat",
              amount: 1,
            },
            {
              ingredientId: "ingredient:ziolo_pokoju",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_eksplozji_t",
        kind: "recipe",
        name: "Mikstura Eksplozji (T)",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Zadaje pojedynczemu celowi obrażenia magiczne od ognia – 2d8+2. Jeśli cel wykona reakcję „Unik” od rzutu i odniesie sukces, otrzyma połowę obrażeń od mikstury (a nie uniknie ich całkowicie).",
        category: "mikstura",
        ingredients: ["1x Królewski Mago-Kwiat", "1x Róg Wrzośca"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:rog_wrzosca", "ingredient:krolewski_mago_kwiat"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mikstura_eksplozji.webp",
          ingredients: [
            {
              ingredientId: "ingredient:krolewski_mago_kwiat",
              amount: 1,
            },
            {
              ingredientId: "ingredient:rog_wrzosca",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_lepkiego_smaru_t",
        kind: "recipe",
        name: "Mikstura Lepkiego Smaru (T)",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po rozbiciu, zalewa obszar (3) w lepkim smarze. Wszystkie istoty znajdujące się w zasięgu w momencie rozbicia zostają Spowolnione [2,4].",
        category: "mikstura",
        ingredients: ["1x Róg Wrzośca", "1x Korzeń ziemny"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:korzen_ziemny", "ingredient:rog_wrzosca"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mikstura_lepkiego_smaru.webp",
          ingredients: [
            {
              ingredientId: "ingredient:rog_wrzosca",
              amount: 1,
            },
            {
              ingredientId: "ingredient:korzen_ziemny",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_sliskiego_smaru_t",
        kind: "recipe",
        name: "Mikstura Śliskiego Smaru (T)",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po rozbiciu, zalewa obszar (3) w śliskim smarze. Wszystkie istoty znajdujące się w zasięgu w momencie rozbicia zostają muszą wykonać darmowy test na wytrzymałość. W przypadku porażki, zostają powalone.",
        category: "mikstura",
        ingredients: ["1x Róg Wrzośca", "1x Dusichwast"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:dusichwast", "ingredient:rog_wrzosca"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mikstura_sliskiego_smaru.webp",
          ingredients: [
            {
              ingredientId: "ingredient:rog_wrzosca",
              amount: 1,
            },
            {
              ingredientId: "ingredient:dusichwast",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:srodek_usypiajacy",
        kind: "recipe",
        name: "Środek Usypiający",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po spożyciu wywołuje test na Uśpienie (10).",
        category: "mikstura",
        ingredients: ["2x Sine ziele"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:sine_ziele"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/srodek_usypiajacy.webp",
          ingredients: [
            {
              ingredientId: "ingredient:sine_ziele",
              amount: 2,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:prosta_trucizna",
        kind: "recipe",
        name: "Prosta Trucizna",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po spożyciu pojawiają się efekty zatrucia:\n- 10 minut: Obniża szansę na wszystkie akcje o 15.\n- Po 20 minutach: Wywołuje test na „Wytrzymałość” - jego niezdanie powoduje utratę przytomności na 10 minut. Zdanie testu lub wybudzenie się ze snu wywołuje obniżenie szans na wszystkie akcje o 30 na 10 minut.\n- Po 30 minutach: 5d10 obrażeń [[prawdziwych|keyword:prawdziwe]]\n\nEfekt można oczyścić do momentu otrzymania obrażeń.",
        category: "mikstura",
        ingredients: ["1x Róg wrzośca", "1x Dziki żelazno-kwiat"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:rog_wrzosca", "ingredient:dziki_zelazno_kwiat"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/prosta_trucizna.webp",
          ingredients: [
            {
              ingredientId: "ingredient:rog_wrzosca",
              amount: 1,
            },
            {
              ingredientId: "ingredient:dziki_zelazno_kwiat",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:srodek_przeczyszczajacy",
        kind: "recipe",
        name: "Środek Przeczyszczający",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po spożyciu powoduje biegunkę zmniejszającą szansę na sukces wszystkich akcji o 10 na godzinę.",
        category: "mikstura",
        ingredients: ["1x Róg Wrzośca", "1x Sine Ziele"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:rog_wrzosca", "ingredient:sine_ziele"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/srodek_przeczyszczajacy.webp",
          ingredients: [
            {
              ingredientId: "ingredient:rog_wrzosca",
              amount: 1,
            },
            {
              ingredientId: "ingredient:sine_ziele",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_magicznego_oczyszczenia_t",
        kind: "recipe",
        name: "Mikstura Magicznego Oczyszczenia (T)",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Obejmuje cel efektami oczyszczenia.",
        category: "mikstura",
        ingredients: ["1x Krew królów", "1x Zioło Pokoju"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:ziolo_pokoju", "ingredient:krew_krolow"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/mikstura_magicznego_oczyszczenia.webp",
          ingredients: [
            {
              ingredientId: "ingredient:krew_krolow",
              amount: 1,
            },
            {
              ingredientId: "ingredient:ziolo_pokoju",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:butelka_magicznego_pylu_t",
        kind: "recipe",
        name: "Butelka Magicznego Pyłu (T)",
        page: 423,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Butelka jest wypełniona magicznym pyłem, rzucona we wroga sprawi, że będzie on delikatnie świecił w ciemności otrzymując karę -30 na „Ukrycie” jak i uniemożliwi mu wejście w Ukrycie Magiczne. Pył można wysypać z butelki, aby otrzymać 1j. Magicznego Pyłu.",
        category: "mikstura",
        ingredients: ["2x Królewski Mago-Kwiat"],
        fields: {
          Krąg: "1",
        },
        puCost: 0.5,
        refs: ["ingredient:krolewski_mago_kwiat"],
        alchemy: {
          circle: 1,
          imageSrc: "/potions/butelka_magicznego_pylu.webp",
          ingredients: [
            {
              ingredientId: "ingredient:krolewski_mago_kwiat",
              amount: 2,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_leczaca",
        kind: "recipe",
        name: "Mikstura Lecząca",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po wypiciu przywraca 1d8+2+1/15 INT Życia.",
        category: "mikstura",
        ingredients: ["1x Mniejsza Mikstura Lecząca", "1x Dziki żelazno-kwiat"],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: [
          "ingredient:dziki_zelazno_kwiat",
          "recipe:mniejsza_mikstura_leczaca",
        ],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/mikstura_leczenia.webp",
          ingredients: [
            {
              recipeId: "recipe:mniejsza_mikstura_leczaca",
              amount: 1,
            },
            {
              ingredientId: "ingredient:dziki_zelazno_kwiat",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_energii",
        kind: "recipe",
        name: "Mikstura Energii",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po wypiciu przywraca 1d6+1+1/15 INT Energii.",
        category: "mikstura",
        ingredients: [
          "1x Mniejsza Mikstura Energii",
          "1x Królewski Mago-Kwiat",
        ],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: [
          "ingredient:krolewski_mago_kwiat",
          "recipe:mniejsza_mikstura_energii",
        ],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/mikstura_energii.webp",
          ingredients: [
            {
              recipeId: "recipe:mniejsza_mikstura_energii",
              amount: 1,
            },
            {
              ingredientId: "ingredient:krolewski_mago_kwiat",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_silnych_rak",
        kind: "recipe",
        name: "Mikstura Silnych Rąk",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Zwiększa Siłę (STR) postaci o 15 na 1d4+1/20 INT tur. Po zakończeniu działania użytkownik otrzymuje obrażenia prawdziwe równe (1d4 x ilość tur działania Mikstury)",
        category: "mikstura",
        ingredients: ["1x Dziki Żelazno-kwiat", "1x Korzeń Życiodajny"],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: [
          "ingredient:korzen_zyciodajny",
          "ingredient:dziki_zelazno_kwiat",
        ],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/mikstura_silnych_rak.webp",
          ingredients: [
            {
              ingredientId: "ingredient:dziki_zelazno_kwiat",
              amount: 1,
            },
            {
              ingredientId: "ingredient:korzen_zyciodajny",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_szybkich_nog",
        kind: "recipe",
        name: "Mikstura Szybkich Nóg",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Zwiększa Zwinność (AGY) postaci o 15 na 1d4+1/20 INT tur. Po zakończeniu działania użytkownik traci 0,5 tury oraz 2 punkty kondycji. Jeżeli punkty kondycji użytkownika spadną poniżej 0, otrzymuje 1d10 x każdy niestracony punkt kondycji obrażeń [[prawdziwych|keyword:prawdziwe]].",
        category: "mikstura",
        ingredients: ["1x Lisi Kwiat", "1x Korzeń Życiodajny"],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: ["ingredient:korzen_zyciodajny", "ingredient:lisi_kwiat"],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/mikstura_szybkich_nog.webp",
          ingredients: [
            {
              ingredientId: "ingredient:lisi_kwiat",
              amount: 1,
            },
            {
              ingredientId: "ingredient:korzen_zyciodajny",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_wyostrzenia_wzroku",
        kind: "recipe",
        name: "Mikstura Wyostrzenia Wzroku",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Zwiększa Percepcję (PER) postaci o 15 na 1d4+1/20 INT tur. Po zakończeniu działania szansa na sukces wszystkich reakcji użytkownika spada o 30 na 2 tury.",
        category: "mikstura",
        ingredients: ["1x Lisi Kwiat", "1x Zioło Pokoju"],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: ["ingredient:ziolo_pokoju", "ingredient:lisi_kwiat"],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/mikstura_wyostrzenia_wzroku.webp",
          ingredients: [
            {
              ingredientId: "ingredient:lisi_kwiat",
              amount: 1,
            },
            {
              ingredientId: "ingredient:ziolo_pokoju",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:butelka_feromonow_t",
        kind: "recipe",
        name: "Butelka Feromonów (T)",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Zmniejsza szanse wszystkich akcji istot ze zmysłem węchu na obszarze (3) o 10 na 1/20 INT tur. Miksturę można również wypić, by zyskać +10 szansy na umiejętności podstawowe której bazą jest Charyzma (CHA) na 1/20 INT godzin.",
        category: "mikstura",
        ingredients: ["1x Płatki Marzeń", "1x Krew Królów"],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: ["ingredient:platki_marzen", "ingredient:krew_krolow"],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/butelka_feromonow.webp",
          ingredients: [
            {
              ingredientId: "ingredient:platki_marzen",
              amount: 1,
            },
            {
              ingredientId: "ingredient:krew_krolow",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:piorun_w_kolbie_t",
        kind: "recipe",
        name: "Piorun w Kolbie (T)",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Przy rozbiciu, zadaje obrażenia prawdziwe równe 1d10+2+1/10 INT na obszarze (7). [W wodzie obrażenia zwiększone są do 150%.]",
        category: "mikstura",
        ingredients: ["1x Królewski Mago-Kwiat", "1x Felwzrost"],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: ["ingredient:krolewski_mago_kwiat", "ingredient:felwzrost"],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/piorun_w_kolbie.webp",
          ingredients: [
            {
              ingredientId: "ingredient:krolewski_mago_kwiat",
              amount: 1,
            },
            {
              ingredientId: "ingredient:felwzrost",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:niestabilna_mikstura_t",
        kind: "recipe",
        name: "Niestabilna Mikstura (T)",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Wywołuje 1 z 6 efektów (1d6):\n1. Wybuch – zadaje celowi i na rozbłysku wokół niego 1d10+1/10 INT obrażeń.\n2. Wyładowania Chaosu – zadaje celowi 1d6+1 prawdziwych obrażeń. Na początku swojej kolejnej tury, cel będzie musiał zdać darmowy test na „Koncentrację”, lub otrzymać je ponownie.\n3. Implozja – zadaje 1d8 prawdziwych obrażeń oraz przywołuje Impa, który będzie atakował najbliższy sobie cel.\n4. Krystalizacja – usuwa wszystkie pozytywne i negatywne efekty magiczne obejmujące cel. Zadaje 1d6 prawdziwych obrażeń za każdy zniesiony efekt.\n5. Macka – cel otrzymuje 1d6 obrażeń [[prawdziwych|keyword:prawdziwe]] oraz zostaje Spętany.\n6. Sprzężenie magiczne – rzucający otrzymuje 1d4+2 prawdziwych obrażeń.",
        category: "mikstura",
        ingredients: ["3x Felwzrost"],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: ["ingredient:felwzrost"],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/niestabilna_mikstura.webp",
          ingredients: [
            {
              ingredientId: "ingredient:felwzrost",
              amount: 3,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_zmiany_aparycji",
        kind: "recipe",
        name: "Mikstura Zmiany Aparycji",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Na 10 minut przybierasz wygląd innej istoty. Otrzymanie obrażeń nie przerywa efektu. Istota musi być (mniej więcej) tego samego rozmiaru co ty.",
        category: "mikstura",
        ingredients: ["1x Słoneczna trawa", "1x Płatki Marzeń"],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: ["ingredient:platki_marzen", "ingredient:sloneczna_trawa"],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/mikstura_zmiany_aparycji.webp",
          ingredients: [
            {
              ingredientId: "ingredient:sloneczna_trawa",
              amount: 1,
            },
            {
              ingredientId: "ingredient:platki_marzen",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_zmiany_rozmiaru",
        kind: "recipe",
        name: "Mikstura Zmiany Rozmiaru",
        page: 424,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Na 10 minut zmieniasz swój rozmiar o jeden większy lub mniejszy (zmniejszenie/zwiększenie o ok. metr wysokości, zachowując proporcje ciała)",
        category: "mikstura",
        ingredients: ["1x Płatki Marzeń", "1x Duchowy Grzyb"],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: ["ingredient:platki_marzen", "ingredient:duchowy_grzyb"],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/mikstura_zmiany_rozmiaru.webp",
          ingredients: [
            {
              ingredientId: "ingredient:platki_marzen",
              amount: 1,
            },
            {
              ingredientId: "ingredient:duchowy_grzyb",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:butelka_skrystalizowanej_magii_t",
        kind: "recipe",
        name: "Butelka Skrystalizowanej Magii (T)",
        page: 425,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Magia wielu roślin krystalizuje się w postaci kryształu. Rzucona we wroga wypełni go magiczną esencją – wykrycie ich z użyciem „Wyczucia Aury” będzie łatwiejsze o 15, oraz możliwe nawet z odległości kilku kilometrów. Kryształ można usunąć z butelki otrzymując 1 Kryształ magiczny.",
        category: "mikstura",
        ingredients: [
          "2x Słoneczna Trawa",
          "2x Krew Królów",
          "2x Królewski Mago-Kwiat",
        ],
        fields: {
          Krąg: "2",
        },
        puCost: 1,
        refs: [
          "ingredient:krolewski_mago_kwiat",
          "ingredient:krew_krolow",
          "ingredient:sloneczna_trawa",
        ],
        alchemy: {
          circle: 2,
          imageSrc: "/potions/butelka_skrystalizowanej_magii.webp",
          ingredients: [
            {
              ingredientId: "ingredient:sloneczna_trawa",
              amount: 2,
            },
            {
              ingredientId: "ingredient:krew_krolow",
              amount: 2,
            },
            {
              ingredientId: "ingredient:krolewski_mago_kwiat",
              amount: 2,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:wieksza_mikstura_leczenia",
        kind: "recipe",
        name: "Większa Mikstura Leczenia",
        page: 425,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po wypiciu przywraca 1d12+3+1/10 INT Życia.",
        category: "mikstura",
        ingredientVariants: [
          ["1x Mikstura Leczenia", "1x Krew królów"],
          [
            "1x Mniejsza mikstura leczenia",
            "1x Krew królów",
            "1x Dziki Żelazno-kwiat",
          ],
        ],
        fields: {
          Krąg: "3",
        },
        puCost: 1,
        refs: [
          "ingredient:dziki_zelazno_kwiat",
          "ingredient:krew_krolow",
          "recipe:mikstura_leczaca",
          "recipe:mniejsza_mikstura_leczaca",
        ],
        alchemy: {
          circle: 3,
          imageSrc: "/potions/wieksza_mikstura_leczenia.webp",
          ingredients: [
            {
              recipeId: "recipe:mikstura_leczaca",
              amount: 1,
            },
            {
              ingredientId: "ingredient:krew_krolow",
              amount: 1,
            },
          ],
          alternativeIngredients: [
            [
              {
                recipeId: "recipe:mniejsza_mikstura_leczaca",
                amount: 1,
              },
              {
                ingredientId: "ingredient:krew_krolow",
                amount: 1,
              },
              {
                ingredientId: "ingredient:dziki_zelazno_kwiat",
                amount: 1,
              },
            ],
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:wieksza_mikstura_energii",
        kind: "recipe",
        name: "Większa Mikstura Energii",
        page: 425,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Po wypiciu przywraca 1d10+2+1/10 INT Energii.",
        category: "mikstura",
        ingredientVariants: [
          ["1x Mikstura Energii", "1x Słoneczna trawa"],
          [
            "1x Mniejsza mikstura Energii",
            "1x Słoneczna trawa",
            "1x Królewski Mago-Kwiat",
          ],
        ],
        fields: {
          Krąg: "3",
        },
        puCost: 1,
        refs: [
          "ingredient:krolewski_mago_kwiat",
          "ingredient:sloneczna_trawa",
          "recipe:mikstura_energii",
          "recipe:mniejsza_mikstura_energii",
        ],
        alchemy: {
          circle: 3,
          imageSrc: "/potions/wieksza_mikstura_energii.webp",
          ingredients: [
            {
              recipeId: "recipe:mikstura_energii",
              amount: 1,
            },
            {
              ingredientId: "ingredient:sloneczna_trawa",
              amount: 1,
            },
          ],
          alternativeIngredients: [
            [
              {
                recipeId: "recipe:mniejsza_mikstura_energii",
                amount: 1,
              },
              {
                ingredientId: "ingredient:sloneczna_trawa",
                amount: 1,
              },
              {
                ingredientId: "ingredient:krolewski_mago_kwiat",
                amount: 1,
              },
            ],
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_kwasu_spaczenia_t",
        kind: "recipe",
        name: "Mikstura Kwasu Spaczenia (T)",
        page: 425,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Oblewa obszar (4) kwasem, który zadaje prawdziwe obrażenia 1d10+1/10 INT kwas będzie utrzymywał się przed 1d6 tur i zadawał obrażenia każdemu kto wejdzie na jego obszar, lub zakończy w nim turę.",
        category: "mikstura",
        ingredients: ["2x Felwzrost", "1x Sine Ziele"],
        fields: {
          Krąg: "3",
        },
        puCost: 1,
        refs: ["ingredient:sine_ziele", "ingredient:felwzrost"],
        alchemy: {
          circle: 3,
          imageSrc: "/potions/mikstura_kwasu_spaczenia.webp",
          ingredients: [
            {
              ingredientId: "ingredient:felwzrost",
              amount: 2,
            },
            {
              ingredientId: "ingredient:sine_ziele",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_promienia_t",
        kind: "recipe",
        name: "Mikstura Promienia (T)",
        page: 425,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Uwalnia z fiolki ogromną Energię. Wszyscy wrogowie w linii (5 j.) otrzymują 2d10+2+1/10 INT obrażeń.",
        category: "mikstura",
        ingredients: ["2x Królewski Mago-Kwiat", "1x Złoty kolec"],
        fields: {
          Krąg: "3",
        },
        puCost: 1,
        refs: ["ingredient:krolewski_mago_kwiat", "ingredient:zloty_kolec"],
        alchemy: {
          circle: 3,
          imageSrc: "/potions/mikstura_promienia.webp",
          ingredients: [
            {
              ingredientId: "ingredient:krolewski_mago_kwiat",
              amount: 2,
            },
            {
              ingredientId: "ingredient:zloty_kolec",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_brutalnej_sily",
        kind: "recipe",
        name: "Mikstura Brutalnej Siły",
        page: 425,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Zwiększa Siłę (STR) użytkownika o 5+Poziom na 1d4+1+1/20 INT. Dodatkowo kiedy osoba pod wpływem mikstury wykonuje test na atletykę, wykonuje 2 rzuty i wybiera lepszy wynik. Po zakończeniu działania użytkownik otrzymuje obrażenia równe 1d10 x ilość tur działania mikstury.",
        category: "mikstura",
        ingredients: ["1x Mikstura Silnych Rąk", "1x Krew Królów"],
        fields: {
          Krąg: "3",
        },
        puCost: 1,
        refs: ["ingredient:krew_krolow", "recipe:mikstura_silnych_rak"],
        alchemy: {
          circle: 3,
          imageSrc: "/potions/mikstura_brutalnej_sily.webp",
          ingredients: [
            {
              recipeId: "recipe:mikstura_silnych_rak",
              amount: 1,
            },
            {
              ingredientId: "ingredient:krew_krolow",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_ekstremalnej_gibkosci",
        kind: "recipe",
        name: "Mikstura Ekstremalnej Gibkości",
        page: 425,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Zwiększa Zwinność (AGY) użytkownika o 5+Poziom na 1d4+1+1/20 INT. Dodatkowo kiedy osoba pod wpływem mikstury wykonuje test na akrobatykę, wykonuje 2 rzuty i wybiera lepszy wynik. Po zakończeniu działania użytkownik traci 0,5 tury jak i wartość Kondycji równą 2 + ilość tur działania mikstury.",
        category: "mikstura",
        ingredients: ["1x Mikstura Szybkich Nóg", "1x Krew królów"],
        fields: {
          Krąg: "3",
        },
        puCost: 1,
        refs: ["ingredient:krew_krolow", "recipe:mikstura_szybkich_nog"],
        alchemy: {
          circle: 3,
          imageSrc: "/potions/mikstura_ekstremalnej_gibkosci.webp",
          ingredients: [
            {
              recipeId: "recipe:mikstura_szybkich_nog",
              amount: 1,
            },
            {
              ingredientId: "ingredient:krew_krolow",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mikstura_sokolego_oka",
        kind: "recipe",
        name: "Mikstura Sokolego Oka",
        page: 425,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Zwiększa Percepcję (PER) użytkownika o 5+Poziom na 1d4+1+1/20 INT. Dodatkowo kiedy osoba pod wpływem mikstury wykonuje test na spostrzegawczość, wykonuje 2 rzuty i wybiera lepszy wynik. Po zakończeniu działania szansa na sukces reakcji użytkownika zmniejsza się o 30 jak i nie zadaje on obrażeń krytycznych przez 2 tury.",
        category: "mikstura",
        ingredients: ["1x Mikstura wyostrzonego wzroku", "1x Krew królów"],
        fields: {
          Krąg: "3",
        },
        puCost: 1,
        refs: ["ingredient:krew_krolow", "recipe:mikstura_wyostrzenia_wzroku"],
        alchemy: {
          circle: 3,
          imageSrc: "/potions/mikstura_sokolego_oka.webp",
          ingredients: [
            {
              recipeId: "recipe:mikstura_wyostrzenia_wzroku",
              amount: 1,
            },
            {
              ingredientId: "ingredient:krew_krolow",
              amount: 1,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:silna_trucizna",
        kind: "recipe",
        name: "Silna Trucizna",
        page: 425,
        parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
        text: "Działa analogicznie do Prostej Trucizny, zapewniając dodatkowe efekty:\n- 10 minut: Zwiększa karę na wszystkie akcje o -30.\n- 20 minut: Test na pozostanie przytomnym staje się trudniejszy o -20.\n- 30 minut: Zwiększa obrażenia do 10d10 obrażeń [[prawdziwych|keyword:prawdziwe]].\n\nEfekt można oczyścić za pomocą Większego oczyszczenia do 5 minut przed otrzymaniem obrażeń.",
        category: "mikstura",
        ingredients: ["2x Złoty Kolec"],
        fields: {
          Krąg: "3",
        },
        puCost: 1,
        refs: ["ingredient:zloty_kolec"],
        alchemy: {
          circle: 3,
          imageSrc: "/potions/silna_trucizna.webp",
          ingredients: [
            {
              ingredientId: "ingredient:zloty_kolec",
              amount: 2,
            },
          ],
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_chleb",
        kind: "recipe",
        name: "Chleb",
        page: 432,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_chleb.avif",
            page: 432,
            width: 129,
            height: 131,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Nie traci przydatności do spożycia. Stanowi składnik do bardziej skomplikowanych przepisów.",
        category: "gotowanie",
        ingredients: ["1x Mąka"],
        fields: {
          Typ: "Pieczenie",
          "Czas przygotowania": "30 minut",
        },
        puCost: 0.25,
        aliases: ["chleb", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_ser",
        kind: "recipe",
        name: "Ser",
        page: 432,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_ser.avif",
            page: 432,
            width: 89,
            height: 91,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Nie traci przydatności do spożycia. Stanowi składnik do bardziej skomplikowanych przepisów.",
        category: "gotowanie",
        ingredients: ["2x Mleko"],
        fields: {
          Typ: "Gotowanie",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 0.25,
        aliases: ["ser", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_czekolada",
        kind: "recipe",
        name: "Czekolada",
        page: 433,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_czekolada.avif",
            page: 433,
            width: 66,
            height: 66,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Nie traci przydatności do spożycia. Stanowi składnik do bardziej skomplikowanych przepisów.",
        category: "gotowanie",
        ingredients: ["1x Kakao", "1x Mleko", "1x Miód"],
        fields: {
          Typ: "Gotowanie",
          "Czas przygotowania": "30 minut",
        },
        puCost: 0.25,
        aliases: ["czekolada", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_zapiekane_miesiwo",
        kind: "recipe",
        name: "Zapiekane Mięsiwo",
        page: 433,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_zapiekane_miesiwo.avif",
            page: 433,
            width: 70,
            height: 66,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Przydatność do spożycia wynosi tydzień. Stanowi składnik do bardziej skomplikowanych przepisów.",
        category: "gotowanie",
        ingredients: ["1x Porcja Mięsa", "1x Przyprawy Wytrawne"],
        fields: {
          Typ: "Pieczenie, Konserwowanie",
          "Czas przygotowania": "30 minut",
        },
        puCost: 0.25,
        aliases: ["zapiekane mięsiwo", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_zeberka_z_szasz_ykiem",
        kind: "recipe",
        name: "Żeberka z Szaszłykiem",
        page: 433,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_zeberka_z_szasz_ykiem.avif",
            page: 433,
            width: 124,
            height: 124,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "+1 do STR/STA. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: ["2x Porcja Mięsa", "1x Przyprawy Wytrawne"],
        fields: {
          Typ: "Pieczenie, Konserwowanie",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 0.5,
        aliases: ["żeberka z szaszłykiem", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_aromatyczna_potrawka",
        kind: "recipe",
        name: "Aromatyczna Potrawka",
        page: 433,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_aromatyczna_potrawka.avif",
            page: 433,
            width: 68,
            height: 66,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "+1 do SPT/PER/AGY. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "1x Porcja Mięsa",
          "1x Warzywa",
          "1x Przyprawy Wytrawne",
          "1x Przyprawy Ostre",
        ],
        fields: {
          Typ: "Smażenie, Gotowanie, Konserwowanie",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 0.5,
        aliases: ["aromatyczna potrawka", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_ciasto_z_owocami",
        kind: "recipe",
        name: "Ciasto z Owocami",
        page: 433,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_ciasto_z_owocami.avif",
            page: 433,
            width: 66,
            height: 68,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "+1 do CHA/INT. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Mąka",
          "1x Miód",
          "1x Słodkie Owoce",
          "1x Przyprawy Słodkie",
        ],
        fields: {
          Typ: "Pieczenie",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 0.5,
        aliases: ["ciasto z owocami", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_lekkostrawna_sa_atka",
        kind: "recipe",
        name: "Lekkostrawna Sałatka",
        page: 433,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_lekkostrawna_sa_atka.avif",
            page: 433,
            width: 64,
            height: 64,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "+1 do AGY/Maksymalnego Życia. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: ["2x Warzywa", "1x Przyprawy Wytrawne"],
        fields: {
          Typ: "",
          "Czas przygotowania": "10 minut",
        },
        puCost: 0.5,
        aliases: ["lekkostrawna sałatka", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_wykwintny_dojrzewajacy_ser",
        kind: "recipe",
        name: "Wykwintny, dojrzewający ser",
        page: 433,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_wykwintny_dojrzewajacy_ser.avif",
            page: 433,
            width: 67,
            height: 70,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Nie traci przydatności do spożycia. Zapewnia 1% Współczynnika Doświadczenia na koniec obecnej sesji [zwiększa się o 1% za każdy miesiąc starzenia sera, max. 12%]",
        category: "gotowanie",
        ingredients: ["2x Mleko", "1x Przyprawy Wytrawne"],
        fields: {
          Typ: "Gotowanie",
          "Czas przygotowania": "2 godziny",
        },
        puCost: 0.5,
        aliases: ["wykwintny, dojrzewający ser", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_batonik",
        kind: "recipe",
        name: "Batonik",
        page: 434,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_batonik.avif",
            page: 434,
            width: 64,
            height: 63,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Nie traci przydatności do spożycia. Jeśli twoja Kondycja spadnie do 0, zapewnia +1 Kondycji. Może aktywować się do 3 razy. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "1x Czekolada",
          "1x Miód",
          "1x Suszone Owoce",
          "1x Przyprawy Słodkie",
        ],
        fields: {
          Typ: "Gotowanie",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 0.5,
        aliases: ["batonik", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_ragna_sos",
        kind: "recipe",
        name: "Ragna-sos",
        page: 434,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_ragna_sos.avif",
            page: 434,
            width: 38,
            height: 42,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Nie traci przydatności do spożycia. Pierwsza po spożyciu użyta zdolność typu „Okrzyk” wywołuje falę ognia, zadając 1 prawdziwych obrażeń wrogom w zasięgu 2 j. Po aktywacji, przez następną turę nie możesz korzystać ze zdolności „Okrzyk”. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Warzywa",
          "1x Przyprawy Ostre",
          "1x Miód",
          "1x Przyprawy Wytrawne",
        ],
        fields: {
          Typ: "Gotowanie, dodatek (wytrawne)",
          "Czas przygotowania": "30 minut",
        },
        puCost: 0.5,
        aliases: ["ragna-sos", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_magiczny_lukier",
        kind: "recipe",
        name: "Magiczny Lukier",
        page: 434,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_magiczny_lukier.avif",
            page: 434,
            width: 64,
            height: 63,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Nie traci przydatności do spożycia. Pierwsza po spożyciu użyta zdolność typu „Translokacja” zapewnia Ochronę (5) na 2 tury. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Miód",
          "1x dowolne Ziele z Księgi Tajemnic Alchemicznych",
        ],
        fields: {
          Typ: "Gotowanie, dodatek (słodkie)",
          "Czas przygotowania": "30 minut",
        },
        puCost: 0.5,
        aliases: ["magiczny lukier", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_owocowy_aromat",
        kind: "recipe",
        name: "Owocowy Aromat",
        page: 434,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_owocowy_aromat.avif",
            page: 434,
            width: 64,
            height: 66,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Nie traci przydatności do spożycia. Pierwsza po spożyciu użyta zdolność typu „Transformacja” lub „Przemiana” rzucona w zakresie 92-95 może liczyć się jako sukces, a 96-100 ignoruje efekty z Tabeli Pecha. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: ["1x Miód", "3x Słodkie Owoce", "1x Butelka Destylatu"],
        fields: {
          Typ: "Gotowanie, dodatek (słodkie)",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 0.5,
        aliases: ["owocowy aromat", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_zupa_rybna_a_la_mogu",
        kind: "recipe",
        name: "Zupa Rybna a’la Mogu",
        page: 434,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_zupa_rybna_a_la_mogu.avif",
            page: 434,
            width: 129,
            height: 129,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "+1 do dwóch wybranych Cech, -1 CHA. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Porcja Mięsa (ryba)",
          "1x Warzywa",
          "2x Przyprawy Wytrawne",
        ],
        fields: {
          Typ: "Gotowanie, konserwowanie",
          "Czas przygotowania": "1,5 godziny",
        },
        puCost: 1,
        aliases: ["zupa rybna a’la mogu", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_zupa_grzybowa_z_zangarmarsh",
        kind: "recipe",
        name: "Zupa Grzybowa z Zangarmarsh",
        page: 435,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_zupa_grzybowa_z_zangarmarsh.avif",
            page: 435,
            width: 126,
            height: 127,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "+5 do Wyczucia Aury. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: ["1x Duchowy Grzyb", "1x Chleb", "2x Przyprawy Wytrawne"],
        fields: {
          Typ: "Gotowanie, konserwowanie",
          "Czas przygotowania": "1,5 godziny",
        },
        puCost: 1,
        aliases: ["zupa grzybowa z zangarmarsh", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_fel_tastyczna_kanapka",
        kind: "recipe",
        name: "Fel-tastyczna Kanapka",
        page: 435,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_fel_tastyczna_kanapka.avif",
            page: 435,
            width: 125,
            height: 127,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Zwiększa pierwsze zadawane obrażenia od [Fel] w każdej turze o 1. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Chleb",
          "1x Zapiekane Mięsiwo (ze spaczonego zwierzęcia)",
          "1x Ser",
          "1x Przyprawy Wytrawne",
        ],
        fields: {
          Typ: "",
          "Czas przygotowania": "5 minut",
        },
        puCost: 1,
        aliases: ["fel-tastyczna kanapka", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_s_tyr_nik",
        kind: "recipe",
        name: "S-Tyr-nik",
        page: 435,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_s_tyr_nik.avif",
            page: 435,
            width: 63,
            height: 66,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Zwiększa pierwsze zadawane obrażenia od [Moc Święta] w każdej turze o 1. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Ser",
          "1x Miód",
          "1x Słoneczna Trawa",
          "1x Przyprawy Słodkie",
        ],
        fields: {
          Typ: "pieczenie",
          "Czas przygotowania": "30 minut",
        },
        puCost: 1,
        aliases: ["s-tyr-nik", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_smazona_nie_podejrzana_macka",
        kind: "recipe",
        name: "Smażona (nie podejrzana) Macka",
        page: 435,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_smazona_nie_podejrzana_macka.avif",
            page: 435,
            width: 64,
            height: 66,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Zwiększa pierwsze zadawane obrażenia od [Cień] w każdej turze o 1. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Porcja Mięsa (głowonóg lub istota pustki)",
          "1x Dusichwast",
          "1x Przyprawy Wytrawne",
          "1x Przyprawy Ostre",
        ],
        fields: {
          Typ: "smażenie, konserwowanie",
          "Czas przygotowania": "30 minut",
        },
        puCost: 1,
        aliases: ["smażona (nie podejrzana) macka", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_napar_z_owocow_many",
        kind: "recipe",
        name: "Napar z Owoców Many",
        page: 435,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_napar_z_owocow_many.avif",
            page: 435,
            width: 78,
            height: 78,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Zwiększa pierwsze zadawane obrażenia od [Magia Tajemna] w każdej turze o 1. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Owoce (z miejsca nasyconego magią)",
          "1x Królewski Mago-kwiat",
          "1x Przyprawy Słodkie",
        ],
        fields: {
          Typ: "gotowanie",
          "Czas przygotowania": "10 minut",
        },
        puCost: 1,
        aliases: ["napar z owoców many", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_rybne_ciastka_w_zio_ach",
        kind: "recipe",
        name: "Rybne Ciastka w Ziołach",
        page: 435,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_rybne_ciastka_w_zio_ach.avif",
            page: 435,
            width: 71,
            height: 68,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Zwiększa pierwsze zadawane obrażenia od [Natura] w każdej turze o 1. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Porcja Mięsa (ryba)",
          "2x Ryż",
          "1x Przyprawy Wytrawne",
          "1x dowolne Ziele z Księgi Tajemnic Alchemicznych",
        ],
        fields: {
          Typ: "gotowanie, pieczenie, konserwowanie",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 1,
        aliases: ["rybne ciastka w ziołach", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_krwawa_polewka_na_kosciach",
        kind: "recipe",
        name: "Krwawa Polewka na Kościach",
        page: 435,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_krwawa_polewka_na_kosciach.avif",
            page: 435,
            width: 78,
            height: 82,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Zwiększa pierwsze zadawane obrażenia od [Śmierć] albo [Krew] w każdej turze o 1. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "1x Porcja Mięsa",
          "2x Kości (z 2x porcjowania)",
          "1x Krew (250 ml)",
          "2x Przyprawy Wytrawne",
          "1x Duchowy Grzyb",
        ],
        fields: {
          Typ: "gotowanie, konserwowanie",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 1,
        aliases: ["krwawa polewka na kościach", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_piorunujacy_napitek",
        kind: "recipe",
        name: "Piorunujący Napitek",
        page: 436,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_piorunujacy_napitek.avif",
            page: 436,
            width: 78,
            height: 77,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Nie traci przydatności do spożycia, lecz powoduje rzut na Mocną Głowę. Zwiększa pierwsze zadawane obrażenia od [Błyskawica] w każdej turze o 1. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "1x Piwo",
          "1/2 Butelki Destylatu",
          "1x Owoce",
          "1x Róg Wrzośca",
          "1x Przyprawy Słodkie",
        ],
        fields: {
          Typ: "gotowanie",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 1,
        aliases: ["piorunujący napitek", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_filet_na_ostro",
        kind: "recipe",
        name: "Filet na Ostro",
        page: 436,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_filet_na_ostro.avif",
            page: 436,
            width: 82,
            height: 78,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Zwiększa pierwsze zadawane obrażenia od [Ogień] w każdej turze o 1. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Porcja Mięsa (ryba)",
          "1/4 Butelki Destylatu",
          "2x Warzywa",
          "1x Ognik Kwiecisty",
          "4x Przyprawy Ostre",
        ],
        fields: {
          Typ: "smażenie",
          "Czas przygotowania": "1 godzina",
        },
        puCost: 1,
        aliases: ["filet na ostro", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_nadziewane_pierozki_po_pandarensku",
        kind: "recipe",
        name: "Nadziewane Pierożki po pandareńsku",
        page: 436,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_nadziewane_pierozki_po_pandarensku.avif",
            page: 436,
            width: 94,
            height: 92,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Po zjedzeniu, wykonujesz test na „Wytrzymałość”. Jeśli go zdasz, otrzymujesz bonus +3 do wszystkich akcji. Jeśli nie zdasz, zyskujesz karę -3 do wszystkich akcji. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "1x Zapiekane Mięsiwo",
          "1x Warzywa",
          "2x Przyprawy Wytrawne",
          "3x Przyprawy Ostre",
        ],
        fields: {
          Typ: "Gotowanie, konserwowanie",
          "Czas przygotowania": "1,5 godziny",
        },
        puCost: 1,
        aliases: ["nadziewane pierożki po pandareńsku", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_makaron_taunka_po_gadzetonsku",
        kind: "recipe",
        name: "Makaron Taunka po gadżetońsku",
        page: 436,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_makaron_taunka_po_gadzetonsku.avif",
            page: 436,
            width: 127,
            height: 124,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Rozpoczynasz walkę posiadając 2 [[Osłony|keyword:oslona]]. Jeśli korzystasz z Tarczy, zapewnia +1% Bloku. Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Mąka",
          "2x Jajko",
          "1x Warzywa",
          "2x Przyprawy Wytrawne",
          "1x Przyprawy Ostre",
        ],
        fields: {
          Typ: "Gotowanie, smażenie, konserwowanie",
          "Czas przygotowania": "1,5 godziny",
        },
        puCost: 1,
        aliases: ["makaron taunka po gadżetońsku", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_pyszny_czekoladowy_tort",
        kind: "recipe",
        name: "Pyszny Czekoladowy Tort",
        page: 436,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_pyszny_czekoladowy_tort.avif",
            page: 436,
            width: 127,
            height: 126,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "+1 generacji Energii/Gniewu w pierwszych 3 turach walki (w których brakuje ci danego zasobu). Efekt trwa do końca dnia.",
        category: "gotowanie",
        ingredients: [
          "2x Mąka",
          "2x Jajko",
          "2x Czekolada",
          "2x Przyprawy Słodkie",
        ],
        fields: {
          Typ: "Gotowanie, pieczenie",
          "Czas przygotowania": "1,5 godziny",
        },
        puCost: 1,
        aliases: ["pyszny czekoladowy tort", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gotowanie_fala_fel",
        kind: "recipe",
        name: "Fala-Fel",
        page: 436,
        images: [
          {
            src: "/wiki/images/recipe/gotowanie_fala_fel.avif",
            page: 436,
            width: 94,
            height: 94,
          },
        ],
        parentId: "table:przepisy_kucharskie",
        text: "Po spożyciu, możesz jednokrotnie użyć zdolności „Stożek Płomieni Spaczenia” z księgi Zniszczenia Czarnoksiężnika (objętej efektem pasywnym zdolności „Fala Fel”).",
        category: "gotowanie",
        ingredients: [
          "3x Warzywa",
          "1x Felwzrost",
          "1x Przyprawy Ostre",
          "1x Przyprawy Wytrawne",
        ],
        fields: {
          Typ: "Gotowanie, pieczenie, konserwowanie",
          "Czas przygotowania": "30 minut",
        },
        puCost: 1,
        aliases: ["fala-fel", "przepis kucharski"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_rozwoj",
        kind: "recipe",
        name: "Zaklęcie: Rozwój",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "Zwiększa losową statystykę o 2.",
        category: "zaklęcie",
        fields: {
          Koszt: "3x Magiczny Pył;",
        },
        ingredients: ["3x Magiczny Pył"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_sila_ziemi",
        kind: "recipe",
        name: "Zaklęcie: Siła Ziemi",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+1 Energii [maksymalnej]",
        category: "zaklęcie",
        fields: {
          Koszt: "3x Magiczny Pył, 1x Korzeń Ziemny",
        },
        ingredients: ["3x Magiczny Pył", "1x Korzeń Ziemny"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_ziolowa_sila",
        kind: "recipe",
        name: "Zaklęcie: Ziołowa siła",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+2 Życia [maksymalnego]",
        category: "zaklęcie",
        fields: {
          Koszt: "3x Magiczny Pył, 1x Korzeń Ziemny, 1x Korzeń Życiodajny",
        },
        ingredients: [
          "3x Magiczny Pył",
          "1x Korzeń Ziemny",
          "1x Korzeń Życiodajny",
        ],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_broni_eter",
        kind: "recipe",
        name: "Zaklęcie broni: Eter",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "sukces akcji zwiększa szansę na sukces kolejnej akcji o 5.",
        category: "zaklęcie",
        fields: {
          Koszt: "3x Magiczny Pył, 1x Ziele Pokoju",
        },
        ingredients: ["3x Magiczny Pył", "1x Ziele Pokoju"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_peleryny_ukrycie",
        kind: "recipe",
        name: "Zaklęcie peleryny: Ukrycie",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+3 do „Ukrycia”, +5 do „Kuglarstwa”, +1 AGY",
        category: "zaklęcie",
        fields: {
          Koszt: "3x Magiczny Pył, 1x Korzeń Ziemny",
        },
        ingredients: ["3x Magiczny Pył", "1x Korzeń Ziemny"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_pancerza_wytrzymalosc_kypari",
        kind: "recipe",
        name: "Zaklęcie pancerza: Wytrzymałość Kypari",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "kiedy masz otrzymać obrażenia krytyczne, twój pancerz zwiększa się o 2 do początku twojej następnej tury [efekt nie może się kumulować].",
        category: "zaklęcie",
        fields: {
          Koszt: "3x Magiczny Pył, 1x Kryształ Kypari [70 srebra]",
        },
        ingredients: ["3x Magiczny Pył", "1x Kryształ Kypari [70 srebra]"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_broni_przyplyw_mocy",
        kind: "recipe",
        name: "Zaklęcie broni: Przypływ mocy",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "utrata przytomności lub śmierć wroga w promieniu 10 j. regeneruje 1 punkt Energii.",
        category: "zaklęcie",
        fields: {
          Koszt: "3x Magiczny Pył, 1x Felwzrost",
        },
        ingredients: ["3x Magiczny Pył", "1x Felwzrost"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_dalszy_rozwoj",
        kind: "recipe",
        name: "Zaklęcie: Dalszy Rozwój",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "Zwiększa losową statystykę o 2.",
        category: "zaklęcie",
        fields: {
          "Wymagania przedmiotu": "„Zaklęcie: Rozwój”;",
          Koszt: "2x Magiczny Kryształ, 2x Magiczny Pył;",
        },
        ingredients: ["2x Magiczny Kryształ", "2x Magiczny Pył"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_moc_ziemi",
        kind: "recipe",
        name: "Zaklęcie: Moc Ziemi",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+2 Energii [maksymalnej]",
        category: "zaklęcie",
        fields: {
          "Wymagania przedmiotu": "„Zaklęcie: Siła Ziemi”;",
          Koszt: "2x Magiczny Kryształ, 1x Korzeń Ziemny, 1x Płatki Marzeń",
        },
        ingredients: [
          "2x Magiczny Kryształ",
          "1x Korzeń Ziemny",
          "1x Płatki Marzeń",
        ],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_ziolowa_moc",
        kind: "recipe",
        name: "Zaklęcie: Ziołowa Moc",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+2 Życia [maksymalnego]",
        category: "zaklęcie",
        fields: {
          "Wymagania przedmiotu": "„Zaklęcie: Ziołowa Siła”;",
          Koszt:
            "2x Magiczny Kryształ, 1x Dziki Żelaznokwiat, 1x Korzeń Życiodajny, 1x Zioło Pokoju",
        },
        ingredients: [
          "2x Magiczny Kryształ",
          "1x Dziki Żelaznokwiat",
          "1x Korzeń Życiodajny",
          "1x Zioło Pokoju",
        ],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_peleryny_niewidka",
        kind: "recipe",
        name: "Zaklęcie peleryny: Niewidka",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+3 do „Ukrycia”, +5 do „Kuglarstwa”, +1 AGY",
        category: "zaklęcie",
        fields: {
          "Wymagania przedmiotu": "„Zaklęcie peleryny: Ukrycie”",
          Koszt: "2x Magiczny Kryształ, 1x Korzeń Ziemny, 1x Krew Królów",
        },
        ingredients: [
          "2x Magiczny Kryształ",
          "1x Korzeń Ziemny",
          "1x Krew Królów",
        ],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_broni_rozbicie",
        kind: "recipe",
        name: "Zaklęcie broni: Rozbicie",
        page: 458,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+1% na trafienie krytyczne. Skuteczne trafienie krytyczne bronią (wykonano rzut na obrażenia) zmniejsza pancerz celu o 1 na 2 tury (użytkownika broni). Efekt nie kumuluje się.",
        category: "zaklęcie",
        fields: {
          Koszt: "2x Magiczny Kryształ, 1x Róg Wrzośca",
        },
        ingredients: ["2x Magiczny Kryształ", "1x Róg Wrzośca"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_najwiekszy_rozwoj",
        kind: "recipe",
        name: "Zaklęcie: Największy Rozwój",
        page: 459,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "Zwiększa losową statystykę o 2. Musisz wybrać statystykę, której nie daje jeszcze zaklinany przedmiot.",
        category: "zaklęcie",
        puCost: 2,
        fields: {
          Koszt: "3x Magiczny Kryształ; 1x magiczny pył",
        },
        ingredients: ["3x Magiczny Kryształ", "1x magiczny pył"],
        requirements: ["„Zaklęcie pancerza: Dalszy Rozwój”"],
        requirementRules: [null],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_wszechpotega_ziemi",
        kind: "recipe",
        name: "Zaklęcie: Wszechpotęga Ziemi",
        page: 459,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+2 Energii [maksymalnej]",
        category: "zaklęcie",
        puCost: 1,
        fields: {
          "Wymagania przedmiotu": "„Zaklęcie pancerza: Moc Ziemi”;",
          Koszt: "3x Magiczny Kryształ, 3x Korzeń Ziemny, 1x Płatki Marzeń",
        },
        ingredients: [
          "3x Magiczny Kryształ",
          "3x Korzeń Ziemny",
          "1x Płatki Marzeń",
        ],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_ziolowa_wszechpotega",
        kind: "recipe",
        name: "Zaklęcie: Ziołowa Wszechpotęga",
        page: 459,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+3 Życia [maksymalnego]",
        category: "zaklęcie",
        puCost: 1,
        fields: {
          "Wymagania przedmiotu": "„Zaklęcie: Ziołowa Siła”;",
          Koszt:
            "3x Magiczny Kryształ, 1x Dziki Żelaznokwiat, 3x Korzeń Życiodajny, 1x Zioło Pokoju",
        },
        ingredients: [
          "3x Magiczny Kryształ",
          "1x Dziki Żelaznokwiat",
          "3x Korzeń Życiodajny",
          "1x Zioło Pokoju",
        ],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zaklecie_peleryny_niewidzialnosc",
        kind: "recipe",
        name: "Zaklęcie peleryny: Niewidzialność",
        page: 459,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "+1 AGY, możesz za 0,5 tury natychmiastowo wejść w Ukrycie magiczne na 5 tur/30 sekund. Można użyć raz na godzinę.",
        category: "zaklęcie",
        puCost: 1,
        fields: {
          "Wymagania przedmiotu": "„Zaklęcie peleryny: Niewidka”",
          Koszt:
            "3x Magiczny Kryształ, 1x Korzeń Ziemny, 2x Krew Królów, 1x Słoneczna Trawa;",
        },
        ingredients: [
          "3x Magiczny Kryształ",
          "1x Korzeń Ziemny",
          "2x Krew Królów",
          "1x Słoneczna Trawa",
        ],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:nad_zaklecie_puls_esencji_swiata",
        kind: "recipe",
        name: "Nad-zaklęcie: Puls Esencji Świata",
        page: 459,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "Potężne zaklęcie, korzystające z energii samej tytanicznej esencji śpiącej pod powierzchnią Azeroth. Efekt zależny jest od elementu ekwipunku na jakim jest użyte. Wymaga Azerytu, który jest niesamowicie rzadkim minerałem. Można zakląć ekwipunek dowolnej rzadkości, nie niszcząc poprzedniego wzmocnienia. Zaklęcie powoduje zmianę rzadkości przedmiotu na „Relikt”.\n\nEfekt [broń do walki wręcz]: trzymający otrzymuje bonus +1 do wszystkich statystyk (łącznie z WS i BS). Możesz aktywować moc świata w broni, by na twoje 3 najbliższe tury broń rozbłysnęła świetlistym powidokiem, umożliwiając wykonywanie ataków podstawowych tą bronią w cele w zasięgu do 4j. (o ile między wami nie znajduje się żadna istota średnia lub większa).\n\nEfekt [broń do walki zasięgowej]: trzymający otrzymuje bonus +1 do wszystkich statystyk (łącznie z WS i BS). Możesz aktywować moc świata w broni, by na twoje 3 najbliższe tury broń rozbłysnęła świetlistym powidokiem, powodując, że każdy oddany strzał podstawowy tą bronią będzie miał Przebicie (1) zadające obrażenia magiczne [Światło, Natura] o wartości połowy obrażeń strzału.\n\nEfekt [pancerz]: Moc świata zapewnia dodatkowe 0,25 pancerza, oraz +1 do wybranej cechy (o ile bonus do tej statystyki zapewniany przez ekwipunek nie przekracza +3).\n\nEfekt [tarcza]: Zapewnia 0,5 pancerza. Rzut na blok w zakresie 01-05 zwiększa szansę na blok o 5% do początku twojej kolejnej tury.\n\nEfekt [przedmiot trzymany nie będący bronią]: Zwiększa UM o 5. Rzuty 92 i 93 na sukces zdolności nie liczą się już jako pewna porażka.\n\nEfekt [peleryna i „inne”]: Zapewnia +1 do dwóch wybranych cech (łącznie z BS i WS, o ile bonus do tej statystyki zapewniany przez ekwipunek nie przekracza +3). Efekty leczące istotę noszącą przedmiot zwiększone są o 1.",
        category: "zaklęcie",
        puCost: 3,
        fields: {
          Koszt: "1x Serce Magii, 2x Azeryt, 2x Złoty Kolec",
        },
        ingredients: ["1x Serce Magii", "2x Azeryt", "2x Złoty Kolec"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:nad_zaklecie_rozerwanie_mocy_fel",
        kind: "recipe",
        name: "Nad-zaklęcie: Rozerwanie Mocy Fel",
        page: 460,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "Potężne zaklęcie, korzystające z krwi potężnych demonów z legendarnej planety Argus. Efekt zależny jest od elementu ekwipunku na jakim jest użyte. Można zakląć ekwipunek dowolnej rzadkości, nie niszcząc poprzedniego wzmocnienia. Zaklęcie powoduje zmianę rzadkości przedmiotu na „Relikt”.\n\nEfekt [broń]: przy skutecznym ataku (wykonano rzut na obrażenia), zadaje celowi dodatkowo 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]], jednak posiadacz broni również otrzymuje równowartość obrażeń prawdziwych z tego efektu.\n\nEfekt [pancerz]: na koniec każdej tury walki otrzymujesz 1 obrażeń prawdziwych, następnie otrzymujesz 1d4+1 [[Osłony|keyword:oslona]].\n\nEfekt [tarcza]: skuteczny blok powoduje wybuch energii Fel na rozbłysku wokół posiadacza tarczy, zadający obrażenia prawdziwe, zależne od poziomu postaci wykonującej blok, zadaje jednak 1 obrażeń prawdziwych dzierżącemu tarczę.\n\nEfekt [przedmiot trzymany nie będący bronią]: dopóki trzymasz przedmiot, możesz używać zdolności Czarnoksiężnika „Zaczerpnięcie Życia”. Jeśli już ją posiadasz, zwiększa generację Energii z tej zdolności o 1.\n\nEfekt [peleryna i „inne”]: nosząc przedmiot, posiadasz Ochronę (10), lecz otrzymujesz na koniec każdej tury walki 1d4-1 obrażeń prawdziwych.",
        category: "zaklęcie",
        puCost: 3,
        fields: {
          Koszt: "1x Serce Magii, 2x Fiolka z krwią Eredara, 2x Złoty Kolec",
          Obrażenia:
            "Poziom 1-5: 1d4; Poziom 6-10: 1d6; Poziom 11-15: 1d8; Poziom 16-20: 1d10; Poziom 21-25: 1d12",
        },
        ingredients: [
          "1x Serce Magii",
          "2x Fiolka z krwią Eredara",
          "2x Złoty Kolec",
        ],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:nad_zaklecie_objecia_natury",
        kind: "recipe",
        name: "Nad-zaklęcie: Objęcia Natury",
        page: 460,
        parentId: "abilitySchool:ksiega_zaklinania",
        text: "Potężne zaklęcie, wykorzystujące esencję samej przyrody, dzięki mocy zielonych smoków – opiekunów natury na Azeroth. Efekt zależny jest od elementu ekwipunku na jakim jest użyte. Można zakląć ekwipunek dowolnej rzadkości, nie niszcząc poprzedniego wzmocnienia. Zaklęcie powoduje zmianę rzadkości przedmiotu na „Relikt”.\n\nEfekt [broń]: jeśli wykonasz trafienie krytyczne, możesz zamiast pomnożyć obrażenia, podjąć się próby chwilowego uśpienia go – wykonuje test na Uśpienie (10). Po uśpieniu, cel staje się odporny na ten efekt na kolejne 4 tury.\n\nEfekt [pancerz]: przy otrzymaniu trafienia krytycznego, możesz sprawić by obrażenia nie zostały pomnożone, oraz odzyskujesz 1d4 Życia. Efektu można użyć raz na 6 tur. [dodatkowe elementy pancerza wzmacniają efekt, skracając czas odnowienia o 1 turę oraz zwiększając leczenie o +1 za każdy element]\n\nEfekt [tarcza]: przed rzutem na blok, możesz wybrać by rzucać dwukrotnie i wybrać lepszy wynik (może aktywować się raz na kolejkę inicjatywy). Skuteczny blok trafienia krytycznego resetuje ten limit.\n\nEfekt [przedmiot trzymany niebędący bronią]: dopóki trzymasz przedmiot, możesz używać zdolności „Orzeźwienie” druida. Jeśli już ją posiadałeś, skraca czas odnowienia tej zdolności o turę.\n\nEfekt [peleryna i „inne”]: możesz wydać 4 Energii, by wykonać nadliczbową reakcję, z bonusem +5 do szansy. Można użyć raz na kolejkę inicjatywy. [dodatkowe elementy ekwipunku dodają dodatkowe użycie]",
        category: "zaklęcie",
        puCost: 3,
        fields: {
          Koszt:
            "1x Serce Magii, 1x łuska zielonego smoka, 1x Płatki Marzeń, 1x Słoneczna Trawa, 1x Lisi Kwiat, 1x Królewski Mago-Kwiat, 1 Sine Ziele",
        },
        ingredients: [
          "1x Serce Magii",
          "1x łuska zielonego smoka",
          "1x Płatki Marzeń",
          "1x Słoneczna Trawa",
          "1x Lisi Kwiat",
          "1x Królewski Mago-Kwiat",
          "1x Sine Ziele",
        ],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:flara",
        kind: "recipe",
        name: "Flara",
        page: 461,
        images: [
          {
            src: "/wiki/images/recipe/flara.avif",
            page: 461,
            width: 544,
            height: 306,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Oświetla obszar (5), odsłaniając wszystkie ukryte cele znajdujące się na nim.",
        category: "technologia",
        puCost: 0.5,
        fields: {
          Składniki: "części (6 srebra)",
          "Czas budowy": "30 minut",
          Waga: "0,25 j.",
          "Użycie i wystrzał": "0,5 tury",
          Zasięg: "10 j.",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:granat",
        kind: "recipe",
        name: "Granat",
        page: 461,
        images: [
          {
            src: "/wiki/images/recipe/granat.avif",
            page: 461,
            width: 527,
            height: 335,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Materiał wybuchowy. Zadaje obrażenia o wartości 1d10+2 na obszarze (3). Można unikać, by otrzymać połowę obrażeń. Nie zadaje obrażeń krytycznych.",
        category: "technologia",
        puCost: 1,
        fields: {
          Składniki: "części (8 srebra)",
          "Czas budowy": "30 minut",
          Waga: "0,5 j. za sztukę",
          "Użycie i rzut": "0,5 tury",
          Rzut: "96-100 powoduje wybuch w ręce",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:bomba_miedziowa",
        kind: "recipe",
        name: "Bomba Miedziowa",
        page: 462,
        images: [
          {
            src: "/wiki/images/recipe/bomba_miedziowa.avif",
            page: 462,
            width: 407,
            height: 409,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Liczy się jako materiał wybuchowy\n\n### Wariant 1. (z lontem)\n\n- Wymaga dodatkowo: lont\n- Detonacja: 0,5 tury + 0,5 tury za 2 centymetry lontu\n\n### Wariant 2. (czasowa)\n\n- Wymaga dodatkowo: zapalnik czasowy [Projekt: Zegar]\n- Detonacja: wedle ustawienia (maksymalnie do 24 godzin)",
        category: "technologia",
        puCost: 1,
        fields: {
          Składniki: "3x miedź, części (1 złota)",
          "Czas budowy": "2 godziny",
          Waga: "10 j.",
          Obrażenia: "2d10+1/5 INT na obszarze (7)",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mina_pelzajaca",
        kind: "recipe",
        name: "Mina Pełzająca",
        page: 462,
        images: [
          {
            src: "/wiki/images/recipe/mina_pelzajaca.avif",
            page: 462,
            width: 590,
            height: 532,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "po aktywacji, Mina udaje się w tempie swojego Ruchu we wskazane miejsce w zasięgu 10 j. by się w nim zakopać. Zakopana mina nie może być celem akcji, oraz otrzymuje 50% obrażeń (przed redukcją przez Pancerz). Wykrycie jej wymaga testu na „Spostrzegawczość-20”. Gdy ktoś się zbliży na zasięg 4 j. do zakopanej miny, natychmiast wykopie się i zacznie wykonywać do niego akcje „Ruch”, dokonując ostatecznie wybuchu gdy do niego dojdzie. Mina zniszczona przed dotarciem do celu, wybucha w miejscu destrukcji. Można unikać, by otrzymać połowę obrażeń. Nie zadaje obrażeń krytycznych.",
        category: "technologia",
        puCost: 1,
        fields: {
          Składniki: "1x Granat, 2x żelazo",
          "Czas budowy": "45 minut",
          Waga: "3 j.",
          Życie: "12 [liczy się jako materiał wybuchowy, jak i konstrukt]",
          Pancerz: "5",
          Obrażenia: "1d12+3, obszarowe (3)",
          Aktywacja: "0,5 tury (rzut 92-100 powoduje wybuch)",
          "Zasięg ruchu": "4/-/-",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:zegar",
        kind: "recipe",
        name: "Zegar",
        page: 462,
        images: [
          {
            src: "/wiki/images/recipe/zegar.avif",
            page: 462,
            width: 415,
            height: 371,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Pozwala odmierzać czas.\n\nMożna ustawić w nim opcję budzika w przeciągu najbliższych 24 godzin [0,5 tury].\n\nMożna podłączyć go do generatora impulsu i dokonać detonacji Bomby Miedziowej lub innego ładunku [0,5 tury]. Możesz ustawić czas wybuchu na maksymalnie 24 godziny do przodu.",
        category: "technologia",
        puCost: 0.5,
        fields: {
          Składniki: "części (20 srebra)",
          "Czas budowy": "10 minut",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:boom_bot",
        kind: "recipe",
        name: "Boom-bot",
        page: 463,
        images: [
          {
            src: "/wiki/images/recipe/boom_bot.avif",
            page: 463,
            width: 381,
            height: 351,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Materiał wybuchowy. Zadaje obrażenia o wartości 1d10+2 na obszarze (3); chybienie podczas rzutu powoduje upadek Boom-bota na ziemie. Będzie on starał się podbiec do pierwotnego celu i się wysadzić, na co ma 50% szansy. Nie może zadawać obrażeń krytycznych.",
        category: "technologia",
        puCost: 0.5,
        fields: {
          Składniki: "1x Granat, 2x miedź",
          "Czas budowy": "30 minut",
          Waga: "0,5 j.",
          "Użycie i rzut": "0,5 tury",
          Rzut: "96-100 powoduje wybuch w ręce",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:miotacz_mikstur_3000",
        kind: "recipe",
        name: "Miotacz Mikstur 3000",
        page: 463,
        images: [
          {
            src: "/wiki/images/recipe/miotacz_mikstur_3000.avif",
            page: 463,
            width: 496,
            height: 383,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "zamiast pociskami, broń ta miota cieczami. Została zaprojektowana do strzelania miksturami alchemicznymi, przenosząc ich efekty na odległości niemożliwe do osiągnięcia przy pomocy rzutu.\n- Zasięg broni to standardowy zasięg strzału. W przypadku fiolek o działaniu obszarowym, centrum obszaru musi znajdować się w zasięgu.\n- Szansa na trafienie to BS + MBS. W przypadku niepowodzenia, oblane zostaje pole o 1 j. bliżej Ciebie względem pierwotnego celu za każdy stopień porażki.\n- Strzał z Miotacza Mikstur 3000 zajmuje 0,5 tury i jest akcją typu strzał.\n- Pojedynczy strzał powoduje wystrzelenie zawartości jednej fiolki.\n- Załadowanie Miotacza Mikstur zajmuje 0,5 tury i jest zaliczane jako Inna akcja. Możesz załadować na raz od 1 do maksymalnie 3 mikstur. Przy strzale wybierasz, którą z załadowanych mikstur używasz do strzału.\n- Rzut o wartości 100 podczas strzału powoduje zniszczenie broni i potrzebę jej naprawy lub odbudowy.\n\n### Tryb Niestandardowy\n\nInżynier może podpiąć Miotacz Mikstur do standardowej broni zasięgowej dwuręcznej (strzelby lub kuszy). Masa ich się kumuluje, ale dzięki temu mogą być na raz trzymane.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "zwyczajny",
          Składniki:
            "5x żelazo, części (80 srebra), 1x Lisi kwiat, 1x Kryształ Magiczny",
          "Czas budowy": "4 godziny",
          Waga: "4 j.",
          Typ: "broń zasięgowa dwuręczna, niestandardowa",
          "Obrażenia przy strzale": "-",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:strzelba_ognia",
        kind: "recipe",
        name: "Strzelba Ognia",
        page: 463,
        images: [
          {
            src: "/wiki/images/recipe/strzelba_ognia.avif",
            page: 463,
            width: 446,
            height: 326,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Strzelba pobiera energię magiczną od rzucającego i zamienia ją w ogień. Każdy strzał podstawowy zużywa 1 Energii.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "przedmiot magiczny",
          Składniki:
            "4x żelazo, 4x miedź, części (1 złoto), 1x Pył Magiczny, 1x Królewski Mago-Kwiat",
          "Czas budowy": "3 godziny",
          Waga: "2,5 j.",
          Typ: "broń zasięgowa dwuręczna, strzelba",
          "Obrażenia przy strzale": "1d10+3",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:gogle_cud",
        kind: "recipe",
        name: "Gogle Cud",
        page: 464,
        images: [
          {
            src: "/wiki/images/recipe/gogle_cud.avif",
            page: 464,
            width: 559,
            height: 500,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Wzmocnione magicznie gogle pozwalają dostrzec ukryte elementy i ślady magii. Zwiększają szansę na „Spostrzegawczość” o 10, jak również na „Wyczucie Aury o 15”. Można ich używać przez maksymalnie 15 minut na 6 godzin, gdyż potem przyprawiają użytkownika o zawroty głowy i mdłości.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "przedmiot magiczny",
          Składniki:
            "1x żelazo, 2x miedź, , części (10 srebra), 2x Pył Magiczny",
          "Czas budowy": "30 minut",
          Waga: "0,5 j.",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:granatnik_g08l1n",
        kind: "recipe",
        name: "Granatnik G08L1N",
        page: 464,
        images: [
          {
            src: "/wiki/images/recipe/granatnik_g08l1n.avif",
            page: 464,
            width: 339,
            height: 279,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "zamiast pociskami, broń ta miota granatami (zwyczajnymi lub Boom-botami).\n- Zasięg broni to standardowy zasięg strzału+2. Centrum obszaru musi znajdować się w zasięgu.\n- Szansa na trafienie to BS + MBS. W przypadku niepowodzenia, granat upada na pole o 1 j. bliżej Ciebie względem pierwotnego celu za każdy stopień porażki.\n- Strzał z Granatnika zajmuje 0,5 tury i jest akcją typu strzał.\n- Pojedynczy strzał powoduje wystrzelenie 1 granatu.\n- Załadowanie Granatnika zajmuje 0,5 tury i jest zaliczane jako akcja typu „Inne”. Możesz załadować na raz 1 granat.\n- Rzut o wartości 100 podczas strzału powoduje zniszczenie broni i potrzebę jej naprawy lub odbudowy.\n\n### Tryb Niestandardowy\n\nInżynier może podpiąć Granatnik do standardowej broni zasięgowej dwuręcznej (strzelby lub kuszy). Masa ich się kumuluje, ale dzięki temu mogą być na raz trzymane.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "zwyczajny",
          Składniki:
            "5x żelazo, części (75 srebra), 2x Lisi kwiat, 2x Kryształ Magiczny",
          "Czas budowy": "3 godziny",
          Waga: "4 j.",
          Typ: "broń zasięgowa dwuręczna, niestandardowa",
          "Obrażenia przy strzale": "-",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:ostrze_lancuchowe",
        kind: "recipe",
        name: "Ostrze Łańcuchowe",
        page: 464,
        images: [
          {
            src: "/wiki/images/recipe/ostrze_lancuchowe.avif",
            page: 464,
            width: 935,
            height: 246,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Wirujące ostrza broni pozwalają jej wygenerować siłę cięcia bez względu na siłę posiadacza. Aktywacja siły obrotowej ostrza wymaga użycia Magii - wtłoczenie 1 Energii jest akcją darmową i aktywuje ostrze na okres 3 tur. Uderzenie nieaktywnym ostrzem zadaje 1d4+1/20 STR obrażeń.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "przedmiot magiczny",
          Składniki:
            "3x żelazo, 4x miedź, części (1 złota, 20 srebra), 1x Magiczny Kryształ",
          "Czas budowy": "4 godziny",
          Waga: "3 j.",
          Typ: "broń jednoręczna do walki w zwarciu",
          Obrażenia: "1d6+3",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mega_goracy_pret",
        kind: "recipe",
        name: "Mega Gorący Pręt",
        page: 465,
        images: [
          {
            src: "/wiki/images/recipe/mega_goracy_pret.avif",
            page: 465,
            width: 626,
            height: 460,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Wierzchowiec zasilany magią i produkujący potworne zanieczyszczenia atmosfery. Może pomieścić 4 istoty średnie [istoty małe liczą się jako 0,5 średniej, duże jako 2 średnie]. Jako pojazd mechaniczny, nie może wykonywać żadnych reakcji. Nie może również wykonywać żadnych samodzielnych akcji i jest odporny na strach.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "przedmiot magiczny / wierzchowiec",
          Składniki:
            "12x żelazo, 14x miedź, , części (1 złota, 80 srebra), 2x Kryształ Magiczny",
          "Czas budowy": "12 godzin",
          Życie: "60",
          Pancerz: "3",
          Waga: "80 j.",
          "Zasięg ruchów":
            "8/-/24 [Bieg może być użyty, jeśli w poprzedniej turze cały czas wykonywano ruch po prostej.]",
          Kondycja: "niewyczerpana",
          "Udźwig dodatkowy na sprzęt": "30 j.",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:motorower",
        kind: "recipe",
        name: "Motorower",
        page: 465,
        images: [
          {
            src: "/wiki/images/recipe/motorower.avif",
            page: 465,
            width: 500,
            height: 500,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Wierzchowiec zasilany magią i produkujący potworne zanieczyszczenia atmosfery. Może udźwignąć max. 2 istoty małe i średnie [o zbliżonej łącznej masie do 200 kg]. Jako pojazd mechaniczny, nie może wykonywać żadnych reakcji. Nie może również wykonywać żadnych samodzielnych akcji i jest odporny na strach.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "przedmiot magiczny / wierzchowiec",
          Składniki:
            "4x żelazo, 6x miedź, części (80 srebra), 1x Kryształ Magiczny",
          "Czas budowy": "8 godzin",
          Życie: "40",
          Pancerz: "2",
          Waga: "20 j.",
          "Zasięg ruchów":
            "8/-/24 [Bieg może być użyty, jeśli w poprzedniej turze cały czas wykonywano ruch w linii prostej.]",
          Kondycja: "niewyczerpana",
          "Udźwig dodatkowy na sprzęt": "8 j.",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:mechaniczna_reka",
        kind: "recipe",
        name: "Mechaniczna Ręka",
        page: 466,
        images: [
          {
            src: "/wiki/images/recipe/mechaniczna_reka.avif",
            page: 466,
            width: 517,
            height: 384,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Mechaniczna ręka, którą można zastąpić utraconą kończynę. Zmniejsza szansę na sukces testów na sukces umiejętności podstawowych opartych na Zręczności (AGY) o 5. Kiedy twoje Życie ma spaść poniżej 0, zyskujesz Osłonę o wartości 2d6 (dodatkowa ręka zwiększa wartość o kolejne 2d6), która wchłonie obrażenia. [[Osłona|keyword:oslona]] trwa do końca kolejnej tury właściciela ręki. Jeśli zostanie zniszczona, ręka wymagać będzie naprawy [4 godziny i części o koszcie 30 srebra].",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "zwyczajny",
          Składniki:
            "4x żelazo, 14x miedź, , części (80 srebra), 2x Pył Magiczny",
          "Czas budowy": "6 godzin",
          Waga: "1 j.",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:rozkladana_barykada",
        kind: "recipe",
        name: "Rozkładana Barykada",
        page: 466,
        images: [
          {
            src: "/wiki/images/recipe/rozkladana_barykada.avif",
            page: 466,
            width: 529,
            height: 350,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "Metalowe pudełko zapakowane metalowymi płytami. Za 0,5 tury można postawić ją na polu obok postaci i włączyć, by pudełko otworzyło się i utworzyło z płyt metalową osłonę. Rozłożona Barykada zmniejsza szansę na trafienie celu schowanego za nią przy pomocy strzałów i pocisków, które są wystrzelone w strefie zasłoniętej barykadą [strefa ochrony to stożek z linią środkową jako półprostą biegnącą od postaci przechodząca przez barykadę, kąty między tą półprostą, a bokami stożka wynoszą 45 stopni], o 15.\n\nBarykada zajmuje pole, przez co nikt nie może na nie wejść dopóki nie zostanie ona zniszczona lub ponownie złożona.\n\nBarykada posiada 20 punktów Życia i 5 punktów Pancerza.\n\nJeśli barykada zostanie zniszczona, wymaga naprawy o koszcie części 1 srebrna moneta za każdy nadliczbowy punkt obrażeń i 1 godziny czasu, potrzebnego na jej zaaplikowanie.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "przedmiot magiczny",
          Składniki: "4x żelazo, części (30 srebra), 1x Pył Magiczny",
          "Czas budowy": "2 godziny",
          Waga: "5 j.",
          Typ: "Inne",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:modul_eureka",
        kind: "recipe",
        name: "Moduł Eureka",
        page: 467,
        images: [
          {
            src: "/wiki/images/recipe/modul_eureka.avif",
            page: 467,
            width: 473,
            height: 422,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "### Efekt (pasywny)\n\nZa każdym razem, gdy zdasz test na umiejętność podstawową, Wspomagacz Zwojów otrzymuje 1 ładunek. Uzupełnienie 1j. pyłu magicznego zapewnia 10 ładunków. Po 8 godzinach snu z nałożonym modułem, otrzymujesz 4 ładunki. Moduł ma pojemność 15 ładunków.\n\nAby Moduł funkcjonował prawidłowo, musi zostać nałożony na głowę (jako część pancerza „głowa”, liczy się jako typ pancerza „płytowy”. Jeśli postać nie ma dostępu do tego typu pancerza, może go nosić zyskując karę -4 AGY). Może również być doczepiony do pancerza, co wymaga 1 sztuki żelaza oraz 15 minut czasu.\n\n### Efekt (aktywny)\n\nMożesz zużyć 10 ładunków, by aktywować moduł, zapewniający bonus +15 do testów na Umiejętności Podstawowe, których bazą jest Inteligencja (INT). Bonus znika po 10 minutach.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "zwyczajny",
          Składniki: "2x żelazo, 1x miedź, części (75 srebra)",
          Waga: "0,5 j.",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:rakietowe_buty",
        kind: "recipe",
        name: "Rakietowe Buty",
        page: 467,
        parentId: "abilitySchool:ksiega_technologii",
        text: "Buty można aktywować (0,5 tury), aby wznosić się w powietrze. Postać może swobodnie przemieszczać się będąc w powietrzu (akcja „Ruch” o zasięgu 4). Będąc w powietrzu nie można wykonywać żadnych akcji ofensywnych. W pełni naładowane buty wystarczą na 30 minut lotu.\n\nButy można naładować 1 kryształem magicznym (do pełna, 30 minut lotu), pyłem magicznym (1 pył zapewnia paliwa na 10 minut lotu) lub innym paliwem magicznym lub kopalnym, wedle uznania Mistrza Gry. Załadowanie dowolnego paliwa to akcja typu „Inne” trwająca 0,5 tury.",
        category: "technologia",
        puCost: 1,
        pageEnd: 468,
        images: [
          {
            src: "/wiki/images/recipe/rakietowe_buty.avif",
            page: 467,
            width: 404,
            height: 510,
          },
        ],
        fields: {
          Klasa: "przedmiot magiczny",
          Składniki:
            "3x żelazo, 3x miedź, części (1 złota), 1x kryształ magiczny",
          Waga: "0,5 j.",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:tarcza_pola",
        kind: "recipe",
        name: "Tarcza Pola",
        page: 467,
        images: [
          {
            src: "/wiki/images/recipe/tarcza_pola.avif",
            page: 467,
            width: 437,
            height: 536,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "### Efekt (pasywny)\n\n- Pochłanianie mocy - po udanym bloku, Tarcza emanuje pochłoniętą Energią, zapewniając 3/+1 [[osłony|keyword:oslona]] użytkownikowi oraz +1 Odporności na magię do końca kolejnej tury.\n\n### Efekt (aktywny)\n\n- Pole Siłowe - możesz wytworzyć pole siłowe (pierścień 5x5, wycentrowany na użytkowniku), które będzie odpychać wszystkie istoty próbujące w nią wejść, jak i z niej wyjść. Istoty próbujące wejść lub wyjść z pola muszą zdać darmowy test na „Wytrzymałość – jeśli nie zdadzą, ich ruch zostaje przerwany. Pole utrzymuje się do końca kolejnej tury, lub do momentu zablokowania ruchów 3 istot – wówczas zostaje wyczerpane i zniszczone. Jeśli w momencie postawienia pola znajdują się tam istoty, wykonują one test od razu. Jeśli istota nie może zostać odepchnięta, otrzymuje 1d6+2 obrażeń [[prawdziwych|keyword:prawdziwe]]. Można użyć raz na 10 tur.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "przedmiot magiczny",
          Składniki: "3x żelazo, 1x miedź, części (1 złota), 2x pył magiczny",
          Waga: "1,5 j.",
          Typ: "inne",
          Szansa: "pewne",
          "Czas rzucania": "0,5 tury",
          Koszt: "4 Energii/Gniewu",
          "Czas trwania": "2 tury",
          "Szansa na blok": "15%",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:ostateczny_gnomi_scyzoryk",
        kind: "recipe",
        name: "Ostateczny Gnomi Scyzoryk",
        page: 468,
        images: [
          {
            src: "/wiki/images/recipe/ostateczny_gnomi_scyzoryk.avif",
            page: 468,
            width: 492,
            height: 542,
          },
        ],
        parentId: "abilitySchool:ksiega_technologii",
        text: "### Efekt (pasywny)\n\n- Klucz Łukowy – podczas korzystania ze scyzoryka, posiadasz bonus +20 do Majsterkowania.\n- Młotek Kowalski – zyskujesz możliwość wykonywania metalowych, niemagicznych przedmiotów użytkowych, takich jak łomy, podkowy, wiaderka itp. Wykonanie takich przedmiotów zajmuje około 30 minut.\n- Zestaw Jubilerski – zyskujesz możliwość wytworzenia Kryształu Magicznego z 3 j. pyłu magicznego. Otrzymujesz również bonus +20 do Rękodzielnictwa w przypadku prac jubilerskich.\n- Drapaczka do pleców – podrap się tam, gdzie Gnom nie sięga!\n\n### Efekt (aktywny)\n\n- Goblińskie kable rozruchowe – możesz za 0,5 tury (akcja „inne”) wytworzyć wyładowanie, które może uruchomić różne mechanizmy, ale również pobudzić nieprzytomnego towarzysza. Użycie na nieprzytomnym celu, ustawia jego Życie na 1. Jeśli cel nie zostanie uzdrowiony za wartość, jakiej brakowało mu do 1 punktu Życia w przeciągu kolejnych 3 tur, Życie celu zostaje ustawione na 0.\n- Żyromatyczny Mikroregulator – pozwala na zmianę rozmiaru metalowego przedmiotu o maksymalnej wadze 0,5 j. od połowy do dwukrotności pierwotnego rozmiaru.\n- Kręci-cosik - możesz za 0,5 tury (akcja „inne”) aktywować Kręci-cosik, który zacznie wydawać dźwięki, oraz wibrować w celu rozproszenia przeciwników. Po aktywacji, wszyscy przeciwnicy na obszarze rozbłysku otrzymują karę -5 do kolejnej akcji. Do tego, może służyć jako małe wiertło lub korkociąg.",
        category: "technologia",
        puCost: 1,
        fields: {
          Klasa: "zwyczajny",
          Składniki: "4x żelazo, części (1 złota), 3x pył magiczny",
          Waga: "0,3 j.",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:mechaniczno_magiczne_ostrza_zagady",
        kind: "recipe",
        name: "Mechaniczno Magiczne Ostrza Zagłady",
        page: 537,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "kiedy zaaplikowano, zmienia modyfikator obrażeń ataków podstawowych i strzałów podstawowych Towarzysza na odpowiedni modyfikator z Inteligencji (INT).",
        category: "ulepszenie",
        fields: {
          Efekt:
            "kiedy zaaplikowano, zmienia modyfikator obrażeń ataków podstawowych i strzałów podstawowych Towarzysza na odpowiedni modyfikator z Inteligencji (INT).",
          Wytworzenie:
            "składniki metalowe o koszcie 15 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie: "nałożenie zajmuje 5 minut. Można zdjąć z Towarzysza.",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:miotacz_trucizny_smierci",
        kind: "recipe",
        name: "Miotacz Trucizny Śmierci",
        page: 537,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca może użyć swoje 0,5 tury (typ „Inne”), by aktywować zamontowany na Towarzyszu miotacz. Miotacz nakłada natychmiastowo na wszystkie istoty na obszarze stożka [[klątwę|keyword:klatwa_x]], która zadaje istotom na początku ich 2 kolejnych tur 1d4+1/20 INT obrażeń [[prawdziwych|keyword:prawdziwe]]. Można użyć raz na godzinę.",
        category: "ulepszenie",
        fields: {
          Wytworzenie:
            "składniki metalowe o koszcie 20 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie:
            "nałożenie zajmuje 2 minuty. Można zdjąć z Towarzysza.",
          Typ: "„Inne”",
          Odnowienie: "godzinę",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:dramatyczne_operacje_na_ukadzie_nerwowym",
        kind: "recipe",
        name: "Dramatyczne Operacje Na Układzie Nerwowym",
        page: 537,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Operacja Łowcy sprawia, że Towarzysz staje się pozbawiony wszelkich wyższych funkcji umysłowych. Zwiększa szansę na sukces jego akcji ofensywnych o 10, lecz zmniejsza szansę na sukces jego akcji reakcji o 5. Dodatkowo staje się całkowicie odporny na efekty [[strachu|keyword:strach_x]].",
        category: "ulepszenie",
        fields: {
          Efekt:
            "Operacja Łowcy sprawia, że Towarzysz staje się pozbawiony wszelkich wyższych funkcji umysłowych. Zwiększa szansę na sukces jego akcji ofensywnych o 10, lecz zmniejsza szansę na sukces jego akcji reakcji o 5. Dodatkowo staje się całkowicie odporny na efekty strachu.",
          Wytworzenie:
            "2 Punkty Przygotowania, 3 godziny – przeprowadzenie operacji na Towarzyszu",
          Zaaplikowanie:
            "tożsame z wytworzeniem. Nie można usunąć efektu z Towarzysza",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:generator_wyadowania_zniszczenia",
        kind: "recipe",
        name: "Generator Wyładowania Zniszczenia",
        page: 537,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca może użyć swoje 0,5 tury (typ „Inne”), by aktywować zamontowany na Towarzyszu generator elektryczny. Generator wywołuje natychmiastowo na obszarze rozbłysku wokół Towarzysza wyładowanie elektryczne, które zadaje wszystkim istotom 2d4+4 obrażeń prawdziwych, jednak prąd rani też Towarzysza, zadając mu 1d4+2 [[obrażenia prawdziwe|keyword:prawdziwe]]. Można użyć raz na godzinę.",
        category: "ulepszenie",
        fields: {
          Wytworzenie:
            "składniki metalowe o koszcie 20 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie:
            "nałożenie zajmuje 2 minuty. Można zdjąć z Towarzysza.",
          Typ: "„Inne”",
          Odnowienie: "godzinę",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:antyorganiczna_bomba_unicestwienia_i_latajacych_flakow",
        kind: "recipe",
        name: "Antyorganiczna Bomba Unicestwienia I Latających Flaków",
        page: 537,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca może użyć swoje 0,5 tury (typ „Inne”), by aktywować zamontowaną w Towarzyszu bombę. Bomba eksploduje, zadając Towarzyszowi 4d6+6 obrażeń [[prawdziwych|keyword:prawdziwe]] i 3d6+4 obrażeń natychmiastowych wszystkim celom na obszarze (5) ze środkiem w punkcie Towarzysza. Po aktywacji Ulepszenie znika i trzeba je wykonać od nowa.",
        category: "ulepszenie",
        fields: {
          Wytworzenie:
            "składniki metalowe o koszcie 25 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie:
            "nałożenie zajmuje 10 minut. Można zdjąć z Towarzysza.",
          Typ: "„Inne”",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:mega_osona_chroniaca_przed_zagada",
        kind: "recipe",
        name: "Mega Osłona Chroniąca Przed Zagładą",
        page: 537,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca może użyć swoje 0,5 tury (typ „Inne”), by aktywować zamontowany na Towarzyszu generator osłony. Towarzysz zyskuje osłonę o wartości 2d6+1/10 INT Życia, która utrzymuje się przez 3 tury Łowcy. (licząc od kolejnej tury łowcy, do końca ostatniej tury). Można użyć raz na godzinę.",
        category: "ulepszenie",
        fields: {
          Wytworzenie:
            "składniki metalowe o koszcie 20 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie: "nałożenie zajmuje 5 minut. Można zdjąć z Towarzysza.",
          Typ: "„Inne”",
          Odnowienie: "godzinę",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:turbo_silnik_ostatecznej_predkosci",
        kind: "recipe",
        name: "Turbo Silnik Ostatecznej Prędkości",
        page: 537,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca może użyć swoje 0,5 tury (typ „Inne”), by aktywować zamontowany na Towarzyszu silnik. W tej turze, Towarzysz może użyć jako akcji darmowej 1 akcji „Bieg” lub „Szarża”. Akcja „Bieg” zapewniana przez to Ulepszenie nie generuje ataków okazji, a akcja „Szarża” zapewnia dodatkowo +1d4 bonusu do obrażeń przy trafieniu. Można użyć raz na godzinę.",
        category: "ulepszenie",
        fields: {
          Wytworzenie:
            "składniki metalowe o koszcie 20 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie: "nałożenie zajmuje 5 minut. Można zdjąć z Towarzysza.",
          Typ: "„Inne”",
          Odnowienie: "godzinę",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:pene_opancerzenie_ciezkiego_metalu",
        kind: "recipe",
        name: "Pełne Opancerzenie Ciężkiego Metalu",
        page: 537,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "kiedy zaaplikowano, zwiększa Pancerz Towarzysza o +1, lecz zmniejsza maksymalną kondycję Towarzysza o 4.",
        category: "ulepszenie",
        fields: {
          Efekt:
            "kiedy zaaplikowano, zwiększa Pancerz Towarzysza o +1, lecz zmniejsza maksymalną kondycję Towarzysza o 4.",
          Wytworzenie:
            "składniki metalowe o koszcie 20 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie: "nałożenie zajmuje 5 minut. Można zdjąć z Towarzysza.",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:dozownik_niestabilnych_i_bardzo_niebezpiecznych_stymulantow",
        kind: "recipe",
        name: "Dozownik Niestabilnych I Bardzo Niebezpiecznych Stymulantów",
        page: 537,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca może użyć swoje 0,5 tury (typ „Inne”), by aktywować zamontowany na Towarzyszu dozownik. Towarzysz może w tej turze powtarzać akcje jednego typu i otrzymuje +10% szansy na trafienie krytyczne. Towarzysz otrzymuje na [[klątwę|keyword:klatwa_x]], która zadaje mu na koniec tej i kolejnej tury 1d4+1 obrażeń [[prawdziwych|keyword:prawdziwe]].",
        category: "ulepszenie",
        fields: {
          Wytworzenie:
            "składniki metalowe o koszcie 20 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie:
            "nałożenie zajmuje 2 minuty. Można zdjąć z Towarzysza.",
          Typ: "„Inne”",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:mutagen_odrazajace_macki",
        kind: "recipe",
        name: "Mutagen: Odrażające Macki",
        page: 538,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "kiedy zaaplikowano, z tkanek Towarzysza zaczynają wyrastać liczne macki. Zmniejsza Maksymalne Życie Towarzysza o 4. Raz na turę Towarzysz może wykonać darmowy atak podstawowy swoimi mackami, które mają szanse na sukces zmniejszoną o 10, zasięgiem 3 j. [o ile nic nie stoi na drodze między Towarzyszem na celem], z obrażeniami równymi 1d6+2. Kiedy Towarzysz jest obok Łowcy, Łowca zyskuje +5+1/10 INT bonusu do testów na „Zastraszanie”.",
        category: "ulepszenie",
        fields: {
          Efekt:
            "kiedy zaaplikowano, z tkanek Towarzysza zaczynają wyrastać liczne macki. Zmniejsza Maksymalne Życie Towarzysza o 4. Raz na turę Towarzysz może wykonać darmowy atak podstawowy swoimi mackami, które mają szanse na sukces zmniejszoną o 10, zasięgiem 3 j. [o ile nic nie stoi na drodze między Towarzyszem na celem], z obrażeniami równymi 1d6+2. Kiedy Towarzysz jest obok Łowcy, Łowca zyskuje +5+1/10 INT bonusu do testów na „Zastraszanie”.",
          Wytworzenie:
            "2 Punkty Przygotowania, 1 godzina – przeprowadzenie zabiegu na Towarzyszu",
          Zaaplikowanie:
            "tożsame z wytworzeniem. Nie można usunąć efektu z Towarzysza",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:mutagen_przerost_taki_ze_az_skora_peka",
        kind: "recipe",
        name: "Mutagen: Przerost Taki, Że Aż Skóra Pęka",
        page: 538,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "kiedy zaaplikowano, ciało Towarzysza zaczyna nienaturalnie rosnąć. Zwiększa rozmiar twojego Towarzysza do „duży”, co zwiększa jego Maksymalne Życie o 1+1/10 INT Łowcy. W związku tym, że pokrycie ciała Towarzysza nie rozrasta się jednak w odpowiednim tempie do przerostu innych tkanek, zmniejsza Pancerz Towarzysza o 1. Tego Mutagenu możesz użyć na Towarzyszu dodatkowo 1 raz [liczy się jakby Towarzysz objęty był 2 osobnymi Przełomowymi Ulepszeniami], co podwaja zapewniany bonus do Życia [sumarycznie 2+1/5 INT], zwiększa rozmiar do „Bardzo duży”, zwiększa zasięg ataków podstawowych o 1,5 j., a strzałów podstawowych o +2 j., jednak zmniejsza dodatkowo zasięg ruchów Towarzysza o -1/-1/-1.",
        category: "ulepszenie",
        fields: {
          Efekt:
            "kiedy zaaplikowano, ciało Towarzysza zaczyna nienaturalnie rosnąć. Zwiększa rozmiar twojego Towarzysza do „duży”, co zwiększa jego Maksymalne Życie o 1+1/10 INT Łowcy. W związku tym, że pokrycie ciała Towarzysza nie rozrasta się jednak w odpowiednim tempie do przerostu innych tkanek, zmniejsza Pancerz Towarzysza o 1. Tego Mutagenu możesz użyć na Towarzyszu dodatkowo 1 raz [liczy się jakby Towarzysz objęty był 2 osobnymi Przełomowymi Ulepszeniami], co podwaja zapewniany bonus do Życia [sumarycznie 2+1/5 INT], zwiększa rozmiar do „Bardzo duży”, zwiększa zasięg ataków podstawowych o 1,5 j., a strzałów podstawowych o +2 j., jednak zmniejsza dodatkowo zasięg ruchów Towarzysza o -1/-1/-1.",
          Wytworzenie:
            "2 Punkty Przygotowania, 1 godziny – przeprowadzenie zabiegu na Towarzyszu",
          Zaaplikowanie:
            "tożsame z wytworzeniem. Nie można usunąć efektu z Towarzysza",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:operacja_hybrydyzacja",
        kind: "recipe",
        name: "Operacja – Hybrydyzacja",
        page: 538,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca przeprowadza operację, w wyniku której doszywa do ciała Towarzysza fragmenty innych zwierząt. Możesz wybrać jeden z typów Towarzysza (nie typ, którego okazem jest twój Towarzysz), a Towarzysz otrzyma bonusy: -  Typ ofensywny: twój Towarzysz otrzymuje zdolność „Furia” Towarzysza typu ofensywnego. Liczy się ona zarówno do ataków, jak i strzałów podstawowych. Zwiększa maksymalne Życie Towarzysza o +2, jak również jego Kondycję o +1. -  Typ defensywny: twój Towarzysz otrzymuje zdolność „Ryk” Towarzysza typu defensywnego. Zwiększa maksymalne Życie Towarzysza o +4. -  Typ przebiegły: twój Towarzysz otrzymuje zdolność „Trujące ataki” Towarzysza typu przebiegłego. Zwiększa zasięg ruchów Towarzysza o +1/+1/+3. Dodatkowo, nadliczbowe części ciała pozwalają na atakowanie większej liczby celów: kiedy Towarzysz wykonuje atak podst. w cel, może wykonać dodatkowy (darmowy) atak podst. w inny cel w swoim zasięgu, który znajduje się nie dalej niż 1,5 j. od pierwotnego celu, jednak z karą -20 na sukces. Jeśli Towarzysz wykonuje strzał podstawowy w inny cel, może wykonać jako akcję darmową kolejny strzał podstawowy w inny cel w zasięgu, będący nie dalej niż 2,5 j. od celu pierwotnego, jednak z karą -30 na sukces. Masz możliwość przeprowadzenia „Operacji – Hybrydyzacji” dodatkowy raz, by zapewnić mu dodatkowe części ciała z brakującego mu jeszcze typu. Otrzymujesz ten bonus, jednak nie zyskujesz możliwości wykonywania dodatkowych ataków lub strzałów. Przeprowadzenie „Operacji Hybrydyzacji” dodatkowy raz liczy się jako 1 Przełomowe Ulepszenie, nie jako 2 jak pierwotne przeprowadzenie.",
        category: "ulepszenie",
        fields: {
          Efekt:
            "Łowca przeprowadza operację, w wyniku której doszywa do ciała Towarzysza fragmenty innych zwierząt. Możesz wybrać jeden z typów Towarzysza (nie typ, którego okazem jest twój Towarzysz), a Towarzysz otrzyma bonusy: -  Typ ofensywny: twój Towarzysz otrzymuje zdolność „Furia (pasywna)” Towarzysza typu ofensywnego. Liczy się ona zarówno do ataków, jak i strzałów podstawowych. Zwiększa maksymalne Życie Towarzysza o +2, jak również jego Kondycję o +1. -  Typ defensywny: twój Towarzysz otrzymuje zdolność „Ryk (aktywna)” Towarzysza typu defensywnego. Zwiększa maksymalne Życie Towarzysza o +4. -  Typ przebiegły: twój Towarzysz otrzymuje zdolność „Trujące ataki (pasywna)” Towarzysza typu przebiegłego. Zwiększa zasięg ruchów Towarzysza o +1/+1/+3. Dodatkowo, nadliczbowe części ciała pozwalają na atakowanie większej liczby celów: kiedy Towarzysz wykonuje atak podst. w cel, może wykonać dodatkowy (darmowy) atak podst. w inny cel w swoim zasięgu, który znajduje się nie dalej niż 1,5 j. od pierwotnego celu, jednak z karą -20 na sukces. Jeśli Towarzysz wykonuje strzał podstawowy w inny cel, może wykonać jako akcję darmową kolejny strzał podstawowy w inny cel w zasięgu, będący nie dalej niż 2,5 j. od celu pierwotnego, jednak z karą -30 na sukces. Masz możliwość przeprowadzenia „Operacji – Hybrydyzacji” dodatkowy raz, by zapewnić mu dodatkowe części ciała z brakującego mu jeszcze typu. Otrzymujesz ten bonus, jednak nie zyskujesz możliwości wykonywania dodatkowych ataków lub strzałów. Przeprowadzenie „Operacji Hybrydyzacji” dodatkowy raz liczy się jako 1 Przełomowe Ulepszenie, nie jako 2 jak pierwotne przeprowadzenie.",
          Wytworzenie:
            "2 Punkty Przygotowania, 3 godziny – przeprowadzenie operacji na Towarzyszu",
          Zaaplikowanie:
            "tożsame z wytworzeniem. Nie można usunąć efektu z Towarzysza. Operacja jest na tyle skomplikowana, że liczy się Towarzyszowi, jako zaaplikowanie aż dwóch „Przełomowych Ulepszeń” [jeśli została przeprowadzona dwukrotnie, liczy się sumarycznie jako 3 „Przełomowe Ulepszenia”].",
          "Szczegóły efektu":
            "Łowca przeprowadza operację, w wyniku której doszywa do ciała Towarzysza fragmenty innych zwierząt. Możesz wybrać jeden z typów Towarzysza (nie typ, którego okazem jest twój Towarzysz), a Towarzysz otrzyma bonusy: -  Typ ofensywny: twój Towarzysz otrzymuje zdolność „Furia (pasywna)” Towarzysza typu ofensywnego. Liczy się ona zarówno do ataków, jak i strzałów podstawowych. Zwiększa maksymalne Życie Towarzysza o +2, jak również jego Kondycję o +1. -  Typ defensywny: twój Towarzysz otrzymuje zdolność „Ryk (aktywna)” Towarzysza typu defensywnego. Zwiększa maksymalne Życie Towarzysza o +4. -  Typ przebiegły: twój Towarzysz otrzymuje zdolność „Trujące ataki (pasywna)” Towarzysza typu przebiegłego. Zwiększa zasięg ruchów Towarzysza o +1/+1/+3. Dodatkowo, nadliczbowe części ciała pozwalają na atakowanie większej liczby celów: kiedy Towarzysz wykonuje atak podst. w cel, może wykonać dodatkowy (darmowy) atak podst. w inny cel w swoim zasięgu, który znajduje się nie dalej niż 1,5 j. od pierwotnego celu, jednak z karą -20 na sukces. Jeśli Towarzysz wykonuje strzał podstawowy w inny cel, może wykonać jako akcję darmową kolejny strzał podstawowy w inny cel w zasięgu, będący nie dalej niż 2,5 j. od celu pierwotnego, jednak z karą -30 na sukces. Masz możliwość przeprowadzenia „Operacji – Hybrydyzacji” dodatkowy raz, by zapewnić mu dodatkowe części ciała z brakującego mu jeszcze typu. Otrzymujesz ten bonus, jednak nie zyskujesz możliwości wykonywania dodatkowych ataków lub strzałów. Przeprowadzenie „Operacji Hybrydyzacji” dodatkowy raz liczy się jako 1 Przełomowe Ulepszenie, nie jako 2 jak pierwotne przeprowadzenie.",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:mutagen_zombestia",
        kind: "recipe",
        name: "Mutagen: Zombestia",
        page: 538,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "zaaplikowanie tego mutagenu wprowadza towarzysza w stan nie-śmierci. Dla wyczucia aury i innych efektów liczy się jako Nieumarły. Zwiększa Maksymalne Życie Towarzysza o +3. Towarzysz umiera, kiedy jego życie spadnie do 0. Możesz poświęcić 1 Punkt Przygotowania, by wskrzesić Zombestię . Dodatkowo, neoromantyczne energie Zombestii sprawiają, że wartość leczenia otrzymywana przez cele ataków i strzałów Zombestii jest zmniejszona o -2 (efekt utrzymuje się do początku kolejnej tury Zombestii).",
        category: "ulepszenie",
        fields: {
          Efekt:
            "zaaplikowanie tego mutagenu wprowadza towarzysza w stan nie-śmierci. Dla wyczucia aury i innych efektów liczy się jako Nieumarły. Zwiększa Maksymalne Życie Towarzysza o +3. Towarzysz umiera, kiedy jego życie spadnie do 0. Możesz poświęcić 1 Punkt Przygotowania, by wskrzesić Zombestię (szansa: pewne; czas rzucania: 1 minuta). Dodatkowo, neoromantyczne energie Zombestii sprawiają, że wartość leczenia otrzymywana przez cele ataków i strzałów Zombestii jest zmniejszona o -2 (efekt utrzymuje się do początku kolejnej tury Zombestii).",
          Wytworzenie:
            "2 Punkty Przygotowania, 1 godziny – przeprowadzenie zabiegu na Towarzyszu",
          Zaaplikowanie:
            "tożsame z wytworzeniem. Nie można usunąć efektu z Towarzysza",
          Szansa: "pewne",
          "Czas rzucania": "1 minuta",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:mutagen_podatnosc_tkanek",
        kind: "recipe",
        name: "Mutagen: Podatność Tkanek",
        page: 538,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "po zaaplikowaniu, tkanki Towarzysza stają się niezwykle łatwe do modyfikacji. Zmniejsza maksymalne Życie Towarzysza o 2. Zwiększa limit „Przełomowych Ulepszeń”, jakimi objąć można Towarzysza o 3.",
        category: "ulepszenie",
        fields: {
          Efekt:
            "po zaaplikowaniu, tkanki Towarzysza stają się niezwykle łatwe do modyfikacji. Zmniejsza maksymalne Życie Towarzysza o 2. Zwiększa limit „Przełomowych Ulepszeń”, jakimi objąć można Towarzysza o 3.",
          Wytworzenie:
            "2 Punkty Przygotowania, 1 godziny – przeprowadzenie zabiegu na Towarzyszu",
          Zaaplikowanie:
            "tożsame z wytworzeniem. Nie można usunąć efektu z Towarzysza",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:celownik_ostatecznego_trafiania_mocarnego_celowania",
        kind: "recipe",
        name: "Celownik Ostatecznego Trafiania, Mocarnego Celowania",
        page: 539,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca może ustawić jako akcję darmową  istotę (w zasięgu maksymalnie 10 j. od Łowcy) za preferowany cel akcji ofensywnych swojego Towarzysza. Przez najbliższe 3 tury Towarzysz może używać raz na turę „Celowania” jako akcji darmowej, która może objąć również atak podst., a wartość bonusu z Celowania rośnie do +10+1/10 INT Łowcy. Można użyć raz na godzinę.",
        category: "ulepszenie",
        fields: {
          Wytworzenie:
            "składniki metalowe o koszcie 20 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie:
            "nałożenie zajmuje 2 minuty. Można zdjąć z Towarzysza.",
          Typu: "„Inne”",
          Odnowienie: "godzinę",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:ognista_boom_zuka",
        kind: "recipe",
        name: "Ognista Boom-Zuka",
        page: 539,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca może użyć swoje 0,5 tury (typ „Inne”), by aktywować zamontowany na Towarzyszu system specjalnych pocisków. Zasięg systemu (względem Towarzysza) wynosi 10+1/10 INT j., a maksymalny zasięg między Towarzyszem na Łowcą nie może być większy niż 10 j. Wykonaj 3 rzuty na sukces wystrzelenia każdego z pocisków – szansa na sukces równa 60+poziom (Łowcy). Pociski mogą być wystrzelone w jeden lub w różne cele w zasięgu. Każdy pocisk zadaje 1d8+1/15 INT punktów obrażeń magicznych [Ogień]. Można użyć raz na godzinę.",
        category: "ulepszenie",
        fields: {
          Wytworzenie:
            "składniki metalowe o koszcie 20 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie:
            "nałożenie zajmuje 2 minuty. Można zdjąć z Towarzysza.",
          Typ: "„Inne”",
          Odnowienie: "godzinę",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:mutagen_obslizge_cielsko",
        kind: "recipe",
        name: "Mutagen: Obślizgłe Cielsko",
        page: 539,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "po zaaplikowaniu mutagenu, ciało Towarzysza zaczyna wydzielać gęsty śluz. Każda istota, która wchodzi na obszar rozbłysku wokół Towarzysza, otrzymuje [[spowolnienie|keyword:spowolnienie_x_y]] (1,1). Dodatkowo, bariera śluzowa chroni częściowo Towarzysza przed efektami magii, zwiększając Odporność na Magię o 1.",
        category: "ulepszenie",
        fields: {
          Efekt:
            "po zaaplikowaniu mutagenu, ciało Towarzysza zaczyna wydzielać gęsty śluz. Każda istota, która wchodzi na obszar rozbłysku wokół Towarzysza, otrzymuje spowolnienie (1,1). Dodatkowo, bariera śluzowa chroni częściowo Towarzysza przed efektami magii, zwiększając Odporność na Magię o 1.",
          Wytworzenie:
            "2 Punkty Przygotowania, 1 godziny – przeprowadzenie zabiegu na Towarzyszu",
          Zaaplikowanie:
            "tożsame z wytworzeniem. Nie można usunąć efektu z Towarzysza",
        },
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:matryca_giga_wzmocnienia_sojusznikow",
        kind: "recipe",
        name: "Matryca Giga Wzmocnienia Sojuszników",
        page: 539,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Łowca może użyć swoje 0,5 tury (typ „Inne”), by włączyć specjalny generator zamontowany na Towarzyszy. Wszystkie przyjazne Łowcy istoty (poza Towarzyszem, jednak Łowca się wlicza) w zasięgu 10 j. od Towarzysza otrzymują bonus od szansy na sukces akcji ofensywnych o wartości +10. Dodatkowo, rzuty w zakresie krytycznych porażek sojuszników dalej pozostają porażką, jednak nie niosą za sobą dodatkowych negatywnych efektów z tabeli. Efekt utrzymuje się do końca kolejnej tury Łowcy.",
        category: "ulepszenie",
        fields: {
          Wytworzenie:
            "składniki metalowe o koszcie 20 srebra, 1 Punkt Przygotowania, 1 godzina",
          Zaaplikowanie:
            "nałożenie zajmuje 2 minuty. Można zdjąć z Towarzysza.",
          Typ: "„Inne”",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:operacja_implantacja_kolca_jadowego",
        kind: "recipe",
        name: "Operacja - Implantacja Kolca Jadowego",
        page: 539,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Towarzysz ma możliwość za 0,5 tury użyć doczepionego kolca, by zadać 1d4+1 obrażeń [[prawdziwych|keyword:prawdziwe]] i nałożyć [[klątwę|keyword:klatwa_x]], zadającą 1 obrażeń [[prawdziwych|keyword:prawdziwe]] na początku kolejnych 2 tur celu. Jeśli towarzysz wyprowadził atak podstawowy lub [[paradę|skill:parada]] w zakresie 01-15, kolejne użycie jest akcją darmową.",
        category: "ulepszenie",
        fields: {
          Efekt:
            "Towarzysz ma możliwość za 0,5 tury użyć doczepionego kolca, by zadać 1d4+1 obrażeń prawdziwych i nałożyć klątwę, zadającą 1 obrażeń prawdziwych na początku kolejnych 2 tur celu. Jeśli towarzysz wyprowadził atak podstawowy lub paradę w zakresie 01-15, kolejne użycie jest akcją darmową.",
          Wytworzenie:
            "składniki o koszcie 15 srebra, 2 Punkty Przygotowania, 1 godzina",
          Zaaplikowanie:
            "tożsame z wytworzeniem. Nie można usunąć efektu z Towarzysza",
        },
        ingredients: ["składniki o koszcie 15 srebra"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_szalonego_naukowca_ciag_dalszy:wzmocnienie_doczepiany_ogon",
        kind: "recipe",
        name: "Wzmocnienie - Doczepiany Ogon",
        page: 539,
        parentId:
          "supplement:suplement_szalonego_naukowca_przelomowe_ulepszenia",
        text: "Możesz doczepić towarzyszowi dodatkowy ogon. Gdy go posiada, otrzymuje dodatkową reakcję na turę, +5 szansy na [[Paradę|skill:parada]] oraz -5 szansy na [[Unik|skill:unik]]. Towarzysz może również odrzucić ogon w miejscu gdzie się aktualnie znajduje, by nie wywoływać ataków okazji w tej turze.",
        category: "ulepszenie",
        fields: {
          Efekt:
            "Możesz doczepić towarzyszowi dodatkowy ogon. Gdy go posiada, otrzymuje dodatkową reakcję na turę, +5 szansy na Paradę oraz -5 szansy na Unik. Towarzysz może również odrzucić ogon w miejscu gdzie się aktualnie znajduje, by nie wywoływać ataków okazji w tej turze.",
          Wytworzenie:
            "składniki metalowe o koszcie 10 srebra, 1 Punkt Przygotowania, 1 godzina czasu",
          Zaaplikowanie:
            "nałożenie zajmuje 2 minuty. Można zdjąć z Towarzysza.",
        },
        ingredients: ["składniki metalowe"],
      },
      abilities: [],
    },
    {
      recipe: {
        id: "recipe:suplement_magicznych_wynalazkow:super_chodziwo_fr33z",
        kind: "recipe",
        name: "Super Chłodziwo Fr33Z",
        page: 547,
        images: [
          {
            src: "/wiki/images/recipe/suplement_magicznych_wynalazkow_super_chodziwo_fr33z.avif",
            page: 547,
            width: 467,
            height: 384,
          },
        ],
        parentId: "supplement:suplement_magicznych_wynalazkow",
        text: "",
        category: "artefakt",
        fields: {
          Klasa: "artefakt",
          Waga: "4 j.",
          "Efekt (pasywny)":
            "Zaczynasz walkę z 1 dodatkowym ładunkiem „Lodowych Sopli”. Ładunek ten nie liczy się do maksymalnego limitu ładunków i może zostać wyzwolony, by spowodować dodatkową instancję obrażeń, niezależnie od stopni sukcesu. Ładunek ten odnawia się, gdy wydasz kumulatywnie 10 Energii na inne akcje w walce.",
          "Efekt (aktywny)":
            "Możesz uruchomić Tryb Subzero i zużyć do 6 ładunków „Lodowych Sopli”, by za każdy zużyty ładunek, zamrozić wybrane przez Ciebie pole w zasięgu do 10j., aby sprawić, że przez kolejne 10 tur przejście przez nie wywoływać będzie darmowy test na „Akrobatykę”. W przypadku porażki, istota natychmiast zostaje powalona i kończy ruch. Jeśli postać zaczyna turę na oblodzonym polu, wyjście z niego nie powoduje testu (postać nie przechodzi przez pole, na którym już się znajdowała). Jeśli podczas użycia na danym polu znajduje się istota, musi zdać test na „Wytrzymałość”, albo zostanie spętana.",
        },
        ingredients: [
          "4x żelazo",
          "części (90 srebra)",
          "1x Kryształ Magiczny",
        ],
      },
      abilities: [
        {
          id: "ability:suplement_magicznych_wynalazkow_super_chodziwo_fr33z:tryb_subzero",
          kind: "ability",
          name: "Tryb Subzero",
          page: 547,
          text: "Możesz uruchomić Tryb Subzero i zużyć do 6 ładunków „Lodowych Sopli”, by za każdy zużyty ładunek, zamrozić wybrane przez Ciebie pole w zasięgu do 10j., aby sprawić, że przez kolejne 10 tur przejście przez nie wywoływać będzie darmowy test na „Akrobatykę”. W przypadku porażki, istota natychmiast zostaje powalona i kończy ruch. Jeśli postać zaczyna turę na oblodzonym polu, wyjście z niego nie powoduje testu (postać nie przechodzi przez pole, na którym już się znajdowała). Jeśli podczas użycia na danym polu znajduje się istota, musi zdać test na „Wytrzymałość”, albo zostanie spętana.",
          activation: "aktywna",
          fields: {},
          mechanicsCurated: {
            cost: [],
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
    {
      recipe: {
        id: "recipe:suplement_magicznych_wynalazkow:generator_pomieni_fl4m3",
        kind: "recipe",
        name: "Generator Płomieni Fl4M3",
        page: 547,
        images: [
          {
            src: "/wiki/images/recipe/suplement_magicznych_wynalazkow_generator_pomieni_fl4m3.avif",
            page: 547,
            width: 480,
            height: 389,
          },
        ],
        parentId: "supplement:suplement_magicznych_wynalazkow",
        text: "",
        category: "artefakt",
        fields: {
          Klasa: "artefakt",
          Waga: "4 j.",
          "Efekt (pasywny)":
            "Zwiększa szansę na trafienie krytyczne postaci o +2%. Bonus zwiększa się o +1, gdy wydasz kumulatywnie 10 Energii na inne akcje w walce. (kumuluje się do 3 razy). Przy 3 ładunkach, zwiększa obrażenia od zdolności aktywnych z księgi Ognia o +2. Ładunki znikają po minucie bez używania Energii.",
          "Efekt (aktywny)":
            "Możesz aktywować Awaryjny Ogień Krzyżowy – wyzwalasz potężną wiązkę płomieni w 4 kierunkach, wycentrowane na tobie (użytkownik nie otrzymuje obrażeń), zadając obrażenia wszystkim celom w linii. W przypadku niepowodzenia rzutu na tę zdolność, generator bucha płomieniami wokół, zadając obrażenia wszystkim celom na obszarze (3), wycentrowanym na użytkowniku. Można użyć raz na 4 tury.",
        },
        ingredients: [
          "4x żelazo",
          "części (90 srebra)",
          "1x Kryształ Magiczny",
        ],
      },
      abilities: [
        {
          id: "ability:suplement_magicznych_wynalazkow_generator_pomieni_fl4m3:awaryjny_ogien_krzyzowy",
          kind: "ability",
          name: "Awaryjny Ogień Krzyżowy",
          page: 547,
          text: "Możesz aktywować Awaryjny Ogień Krzyżowy – wyzwalasz potężną wiązkę płomieni w 4 kierunkach, wycentrowane na tobie (użytkownik nie otrzymuje obrażeń), zadając obrażenia wszystkim celom w linii. W przypadku niepowodzenia rzutu na tę zdolność, generator bucha płomieniami wokół, zadając obrażenia wszystkim celom na obszarze (3), wycentrowanym na użytkowniku. Można użyć raz na 4 tury.",
          activation: "aktywna",
          fields: {
            Typ: "inne, przeszycie",
            "Czas rzucania": "1 tura",
            Szansa: "91%",
            Koszt: "6 energii",
            Obrażenia: "1d10+3",
            Zasięg: "5j.",
            Odnowienie: "4 tury",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 6,
              },
            ],
            range: {
              base: 5,
            },
            castTime: {
              turns: 1,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      recipe: {
        id: "recipe:suplement_magicznych_wynalazkow:arkano_amplifikator_m4n4",
        kind: "recipe",
        name: "Arkano-Amplifikator M4N4",
        page: 547,
        images: [
          {
            src: "/wiki/images/recipe/suplement_magicznych_wynalazkow_arkano_amplifikator_m4n4.avif",
            page: 547,
            width: 346,
            height: 412,
          },
        ],
        parentId: "supplement:suplement_magicznych_wynalazkow",
        text: "",
        category: "artefakt",
        fields: {
          Klasa: "artefakt",
          Waga: "4 j.",
          "Efekt (pasywny)":
            "Podwaja generację Energii ze źródeł innych niż naturalna regeneracja Energii. Zwiększa UM o 5. Premia do UM zwiększa się o +1 do końca trwania walki, gdy wydasz kumulatywnie 10 Energii na inne akcje w walce (kumuluje się do 5 razy). Przy 5 ładunkach, naturalna regeneracja Energii zostaje podwojona. Ładunki znikają po minucie bez używania Energii.",
          "Efekt (aktywny)":
            "Możesz aktywować Kwantową Relokalizację – dowolnie zamienić miejscami wszystkie istoty w zasięgu 6 j. Efektowi można się oprzeć, zdając darmowy test na „Koncentrację” (Typ: inne, Czas rzucania: 1 tura, Szansa: pewne, Koszt: 2 energii za każdą zamienioną miejscami parę istot). Można użyć raz na 10 tur.",
        },
        ingredients: [
          "4x żelazo",
          "części (90 srebra)",
          "1x Kryształ Magiczny",
        ],
      },
      abilities: [
        {
          id: "ability:suplement_magicznych_wynalazkow_arkano_amplifikator_m4n4:kwantowa_relokalizacja",
          kind: "ability",
          name: "Kwantowa Relokalizacja",
          page: 547,
          text: "Możesz aktywować Kwantową Relokalizację – dowolnie zamienić miejscami wszystkie istoty w zasięgu 6 j. Efektowi można się oprzeć, zdając darmowy test na „[[Koncentrację|skill:koncentracja]]”. Można użyć raz na 10 tur.",
          activation: "aktywna",
          fields: {
            Odnowienie: "10 tur",
            Typ: "inne",
            "Czas rzucania": "1 tura",
            Koszt: "2 energii za każdą zamienioną miejscami parę istot",
            Zasięg: "6 j.",
            Szansa: "pewne",
          },
          mechanicsCurated: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
          },
          mechanics: {
            range: {
              base: 6,
            },
            castTime: {
              turns: 1,
            },
            cooldown: {
              every: 10,
              unit: "turn",
            },
          },
        },
      ],
    },
  ],
  ingredients: [
    {
      id: "ingredient:korzen_ziemny",
      kind: "ingredient",
      name: "Korzeń Ziemny",
      page: 426,
      images: [
        {
          src: "/wiki/images/ingredient/korzen_ziemny.avif",
          page: 426,
          width: 209,
          height: 194,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Pospolite zioło, które rośnie na terenach górskich i wyżynnych. Przez mało ciekawy wygląd oraz małe wymagania jakości gleby, przez większość uważany za zwykły chwast.",
      fields: {
        Pospolitość: "60",
        Teren: "Tereny górskie i wyżyny: +30",
      },
      alchemy: {
        commonness: 60,
        imageSrc: "/ingredients/korzen_ziemny.webp",
        whereToFind: ["Tereny górskie i wyżyny: +30"],
      },
    },
    {
      id: "ingredient:ziolo_pokoju",
      kind: "ingredient",
      name: "Zioło pokoju",
      page: 426,
      images: [
        {
          src: "/wiki/images/ingredient/ziolo_pokoju.avif",
          page: 426,
          width: 209,
          height: 203,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Zioło, które znaleźć można na rozległych łąkach z dala od cywilizacji. Zbierane jest częściej ze względów estetycznych, niż swoich właściwości.",
      fields: {
        Pospolitość: "60",
        Teren: "Tereny łąk i polan: +30",
      },
      alchemy: {
        commonness: 60,
        imageSrc: "/ingredients/ziolo_pokoju.webp",
        whereToFind: ["Tereny łąk i polan: +30"],
      },
    },
    {
      id: "ingredient:korzen_zyciodajny",
      kind: "ingredient",
      name: "Korzeń Życiodajny",
      page: 426,
      images: [
        {
          src: "/wiki/images/ingredient/korzen_zyciodajny.avif",
          page: 426,
          width: 205,
          height: 177,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Pospolite lecznicze zioło, które rośnie w pobliżu rzek i jezior. Jeden z podstawowych składników niemal każdej mikstury leczniczej.",
      fields: {
        Pospolitość: "50",
        Teren: "Okolice zbiorników wodnych: +40",
      },
      alchemy: {
        commonness: 50,
        imageSrc: "/ingredients/korzen_zyciodajny.webp",
        whereToFind: ["Okolice zbiorników wodnych: +40"],
      },
    },
    {
      id: "ingredient:dusichwast",
      kind: "ingredient",
      name: "Dusichwast",
      page: 426,
      images: [
        {
          src: "/wiki/images/ingredient/dusichwast.avif",
          page: 426,
          width: 223,
          height: 191,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Popularny wodorost rosnący wewnątrz oraz na obrzeżach zbiorników wodnych. Cieszy się złą sławą wśród rybaków i wędkarzy, zaplątując się w haczyki.",
      fields: {
        Pospolitość: "50",
        Teren: "Okolice zbiorników wodnych: +30",
      },
      alchemy: {
        commonness: 50,
        imageSrc: "/ingredients/dusichwast.webp",
        whereToFind: ["Okolice zbiorników wodnych: +30"],
      },
    },
    {
      id: "ingredient:rog_wrzosca",
      kind: "ingredient",
      name: "Róg Wrzośca",
      page: 426,
      images: [
        {
          src: "/wiki/images/ingredient/rog_wrzosca.avif",
          page: 426,
          width: 226,
          height: 190,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Korzeń rośliny rosnącej w pobliżu drzew na większości świata. Z powodu obfitego rozkwitu w pobliżu wiosek Kolcobestii, wiele osób błędnie twierdzi, iż to ich kolce są nasionami tej rośliny.",
      fields: {
        Pospolitość: "50",
        Teren: "Okolice lasów lub wiosek Kolcobestii: +30",
      },
      alchemy: {
        commonness: 50,
        imageSrc: "/ingredients/rog_wrzosca.webp",
        whereToFind: ["Okolice lasów lub wiosek Kolcobestii: +30"],
      },
    },
    {
      id: "ingredient:sine_ziele",
      kind: "ingredient",
      name: "Sine Ziele",
      page: 426,
      images: [
        {
          src: "/wiki/images/ingredient/sine_ziele.avif",
          page: 426,
          width: 223,
          height: 203,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Zioło o nieprzyjemnym zapachu oraz małych walorach wizualnych. Znane jest w rośnięcia w kuriozalny sposób, przez który jest trudniejsze do spostrzeżenia dla wysokich osób. Prawdopodobnie jest to wywołane przez ewolucję na terenach zamieszkiwanych przez trolle Zandalaru.",
      fields: {
        Pospolitość: "45",
        Teren: "Kiedy szuka istota mała lub mniejsza: +15",
      },
      alchemy: {
        commonness: 45,
        imageSrc: "/ingredients/sine_ziele.webp",
        whereToFind: ["Kiedy szuka istota mała lub mniejsza: +15"],
      },
    },
    {
      id: "ingredient:krolewski_mago_kwiat",
      kind: "ingredient",
      name: "Królewski Mago-kwiat",
      page: 426,
      images: [
        {
          src: "/wiki/images/ingredient/krolewski_mago_kwiat.avif",
          page: 426,
          width: 230,
          height: 193,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Stosunkowo rzadki kwiat, który zawiera w sobie Energię Tajemną. Można go spotkać praktycznie w każdym ekosystemie, dzięki czemu stał się podstawą receptur na wiele z magicznych mikstur.",
      fields: {
        Pospolitość: "40",
        Teren: "Brak",
      },
      alchemy: {
        commonness: 40,
        imageSrc: "/ingredients/krolewski_mago_kwiat.webp",
      },
    },
    {
      id: "ingredient:dziki_zelazno_kwiat",
      kind: "ingredient",
      name: "Dziki Żelazno-kwiat",
      page: 426,
      images: [
        {
          src: "/wiki/images/ingredient/dziki_zelazno_kwiat.avif",
          page: 426,
          width: 233,
          height: 192,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Pnącze spotykane najczęściej na zboczach gór i pagórków. Znane z dodawania sił po spożyciu, jest poszukiwane przez nawet najmniej zaawansowane rasy. Z tego powodu, przeważnie trzeba wspinać się po stromych zboczach aby zerwać chociaż listek.",
      fields: {
        Pospolitość: "40",
        Teren: "Zerwanie wymaga zdania testu: Atletyka",
      },
      alchemy: {
        commonness: 40,
        imageSrc: "/ingredients/dziki_zelaznokwiat.webp",
        harvestChecks: ["Zerwanie wymaga zdania testu: Atletyka"],
      },
    },
    {
      id: "ingredient:platki_marzen",
      kind: "ingredient",
      name: "Płatki Marzeń",
      page: 427,
      images: [
        {
          src: "/wiki/images/ingredient/platki_marzen.avif",
          page: 427,
          width: 241,
          height: 198,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Kiedyś możliwe do zdobycia jedynie poprzez zabijanie groźnych roślinnych bestii, z czasem rozsiały się na wielu kontynentach Azeroth. Wciąż przesiąknięte dziką mocą starożytnych istot, są składnikiem wielu potężnych mikstur.",
      fields: {
        Pospolitość: "40",
        Teren: "Spokojne lasy, legowiska dzikich zwierząt: +25",
      },
      alchemy: {
        commonness: 40,
        imageSrc: "/ingredients/platki_marzen.webp",
        whereToFind: ["Spokojne lasy, legowiska dzikich zwierząt: +25"],
      },
    },
    {
      id: "ingredient:felwzrost",
      kind: "ingredient",
      name: "Felwzrost",
      page: 427,
      images: [
        {
          src: "/wiki/images/ingredient/felwzrost.avif",
          page: 427,
          width: 236,
          height: 223,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Rzadka roślina, która rośnie na terenach skażonych demoniczną Energią Fel oraz w miejscach, gdzie życie straciło wiele osób. Jest cenna dzięki ogromnym (oraz nieprzewidywalnym) pokładom energii Fel.",
      fields: {
        Pospolitość: "30",
        Teren: "Tereny dawnych wojen z demonami: +30",
      },
      alchemy: {
        commonness: 30,
        imageSrc: "/ingredients/felwzrost.webp",
        whereToFind: ["Tereny dawnych wojen z demonami: +30"],
      },
    },
    {
      id: "ingredient:krew_krolow",
      kind: "ingredient",
      name: "Krew Królów",
      page: 427,
      images: [
        {
          src: "/wiki/images/ingredient/krew_krolow.avif",
          page: 427,
          width: 221,
          height: 209,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Rzadka roślina rosnąca na spokojnych terenach, daleko od cywilizacji. Legendy głoszą, że czasami spontanicznie wyrasta na grobach szlachetnych mężów.",
      fields: {
        Pospolitość: "25",
        Teren: "Zielone tereny oddalone od miast: +15",
      },
      alchemy: {
        commonness: 25,
        imageSrc: "/ingredients/krew_krolow.webp",
        whereToFind: ["Zielone tereny oddalone od miast: +15"],
      },
    },
    {
      id: "ingredient:sloneczna_trawa",
      kind: "ingredient",
      name: "Słoneczna Trawa",
      page: 427,
      images: [
        {
          src: "/wiki/images/ingredient/sloneczna_trawa.avif",
          page: 427,
          width: 236,
          height: 212,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Silnie nasycona roślina rosnąca na otwartych przestrzeniach, w pobliżu miejsc, gdzie wyzwolono duże ilości magii lub ogólnej okolicy żył magii. Dla przeciętnej osoby jest niemal niemożliwa do odróżnienia od zwykłej, pożółkniętej trawy.",
      fields: {
        Pospolitość: "25",
        Teren: "Zerwanie wymaga zdania testu: Wyczucie aury",
      },
      alchemy: {
        commonness: 25,
        imageSrc: "/ingredients/sloneczna_trawa.webp",
        harvestChecks: ["Zerwanie wymaga zdania testu: Wyczucie aury"],
      },
    },
    {
      id: "ingredient:lisi_kwiat",
      kind: "ingredient",
      name: "Lisi Kwiat",
      page: 427,
      images: [
        {
          src: "/wiki/images/ingredient/lisi_kwiat.avif",
          page: 427,
          width: 241,
          height: 220,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Niepozorna roślina przepełniona dużą ilością Energii natury. Naturalnie rośnie niemal wyłącznie na dużych wyspach o ciepłym klimacie, jednak przez mnogość swoich zastosowań, jest regularnie transportowany między kontynentami, w trakcie czego gubi nasiona.",
      fields: {
        Pospolitość: "25",
        Teren: "Ciepłe wyspy oraz okolice portów: +25",
      },
      alchemy: {
        commonness: 25,
        imageSrc: "/ingredients/lisi_kwiat.webp",
        whereToFind: ["Ciepłe wyspy oraz okolice portów: +25"],
      },
    },
    {
      id: "ingredient:zloty_kolec",
      kind: "ingredient",
      name: "Złoty Kolec",
      page: 427,
      images: [
        {
          src: "/wiki/images/ingredient/zloty_kolec.avif",
          page: 427,
          width: 237,
          height: 177,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Kolczasta roślina o perfekcyjnie złocistym kolorze. Jest tępiona przez większość cywilizacji gdyż jej kolce są zdolne do wstrzykiwania jadu niefortunnym osobom, które się na nią natkną. Przy jej zrywaniu potrzeba wyjątkowej precyzji, gdyż ukłucie nie tylko sprawia ogromny ból, ale również marnuje jad dla którego jest zbierana.",
      fields: {
        Pospolitość: "20",
        Teren: "Zerwanie wymaga zdania testu: Rękodzielnictwo",
      },
      alchemy: {
        commonness: 20,
        imageSrc: "/ingredients/zloty_kolec.webp",
        harvestChecks: ["Zerwanie wymaga zdania testu: Rękodzielnictwo"],
      },
    },
    {
      id: "ingredient:czarny_lotos",
      kind: "ingredient",
      name: "Czarny Lotos",
      page: 427,
      images: [
        {
          src: "/wiki/images/ingredient/czarny_lotos.avif",
          page: 427,
          width: 218,
          height: 209,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Jedna z najrzadszych roślin na Azeroth. Znalezienie jej poza świetną ekspertyzą wymaga dużej ilości szczęścia. Będąc owiana licznymi legendami, jest zbyt rzadka aby określić które z nich są prawdziwe.\n\n*Czarny Lotos jest zawsze otoczony innymi roślinami, kiedy znajdziesz go w trakcie poszukiwań, możesz wybrać aby użyć tego samego wyniku rzutu na pomyślność poszukiwań aby zebrać dodatkowy gatunek roślin.",
      fields: {
        Pospolitość: "1*",
        Teren: "Brak",
      },
      alchemy: {
        commonness: 1,
        imageSrc: "/ingredients/czarny_lotos.webp",
      },
    },
    {
      id: "ingredient:czubek_lodowy",
      kind: "ingredient",
      name: "Czubek Lodowy",
      page: 428,
      images: [
        {
          src: "/wiki/images/ingredient/czubek_lodowy.avif",
          page: 428,
          width: 218,
          height: 192,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Roślina rosnąca w śniegu, jedynie tam gdzie nie roztapia się przez cały rok. Według plotek wnętrze jej kwiatów chłodzi powietrze dookoła nawet dobę po zerwaniu.",
      fields: {
        Pospolitość: "40",
        Teren: "Teren permanentnie zaśnieżony",
      },
      alchemy: {
        commonness: 40,
        imageSrc: "/ingredients/czubek_lodowy.webp",
        whereToFind: ["Wymagania: Teren permanentnie zaśnieżony"],
      },
    },
    {
      id: "ingredient:ognik_kwiecisty",
      kind: "ingredient",
      name: "Ognik Kwiecisty",
      page: 428,
      images: [
        {
          src: "/wiki/images/ingredient/ognik_kwiecisty.avif",
          page: 428,
          width: 218,
          height: 193,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Roślina rosnąca wyłącznie na pustyniach, najłatwiejsza do znalezienia w nocy, dzięki delikatnemu połyskowi jaki roślina emituje w zupełnej ciemności. Delikatny blask przeważnie opisywany jest jako podobny do rozgrzanego metalu.",
      fields: {
        Pospolitość: "40",
        Teren: "Teren pustynny",
      },
      alchemy: {
        commonness: 40,
        imageSrc: "/ingredients/ognik_kwiecisty.webp",
        whereToFind: ["Wymagania: Teren pustynny"],
      },
    },
    {
      id: "ingredient:fioletowy_lotos",
      kind: "ingredient",
      name: "Fioletowy Lotos",
      page: 428,
      images: [
        {
          src: "/wiki/images/ingredient/fioletowy_lotos.avif",
          page: 428,
          width: 216,
          height: 198,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Bardzo rzadka, silnie magiczna roślina. Najczęściej spotykana w pobliżu starożytnych miejsc zamieszkiwania elfów, tytanów lub trolli w lesie Felwood. Wyrasta na skutek mutacji naturalnego lotosu pod wpływem energii Fel.",
      fields: {
        Pospolitość: "40",
        Teren: "Las Felwood (lub inne miejsce nasączone energią Fel)",
      },
      alchemy: {
        commonness: 40,
        imageSrc: "/ingredients/fioletowy_lotos.webp",
        whereToFind: [
          "Wymagania: Las Felwood (lub inne miejsce nasączone energią Fel)",
        ],
      },
    },
    {
      id: "ingredient:duchowy_grzyb",
      kind: "ingredient",
      name: "Duchowy Grzyb",
      page: 428,
      images: [
        {
          src: "/wiki/images/ingredient/duchowy_grzyb.avif",
          page: 428,
          width: 218,
          height: 164,
        },
      ],
      parentId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
      text: "Grzyb rosnący wyłącznie pod ziemią, łatwy do odnalezienia dzięki faktowi, że świeci własnym światłem. Przez swój wygląd, wiąże się z nim wiele legend, lecz prawdopodobnie to zwykły grzyb.",
      fields: {
        Pospolitość: "40",
        Teren: "Jaskinie",
      },
      alchemy: {
        commonness: 40,
        imageSrc: "/ingredients/duchowy_grzyb.webp",
        whereToFind: ["Wymagania: Jaskinie"],
      },
    },
  ],
};

export default data;
