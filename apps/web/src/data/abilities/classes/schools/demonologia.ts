import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_DEMONOLOGIA = {
  id: ABILITY_SCHOOL_ID.demonologia,
  name: "Demonologia",
  abilities: {
    demoniczny_pocisk: {
      id: "school:demonologia:demoniczny_pocisk",
      name: "Demoniczny Pocisk",
      description: `Pocisk Demonicznej Energii, który zadaje dodatkowo 1d4 punkty obrażeń, za każde 2 demony, przez Ciebie kontrolowane.

Typ: pocisk
Obrażenia: 1d4+1/20 INT [Fel]
Koszt: 3 Energii
Czas rzucania: 1 tura
Zasięg: 8+1/20 PER
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    przywolanie_impow: {
      id: "school:demonologia:przywolanie_impow",
      name: "Przywołanie Impów",
      description: `Otwierasz portal do Wirującej Pustki i przywołujesz 1d4 Impów. Impy utrzymują się przez 2 tury. Po rzuceniu szansy na sukces możesz dopłacić 2 Energii i zużyć dodatkowe 0,5 tury, by przywołać o 2 Impów więcej.

Typ: przywołanie
Koszt: 2 Energii
Czas rzucania: 0,5 tury
Zasięg: 4+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    oko_kilrogga: {
      id: "school:demonologia:oko_kilrogga",
      name: "Oko Kilrogga",
      description: `Przywołujesz Oko Kilrogga, które jest twoim zwiadowcą. Jego wzrok jest twoim wzrokiem. Możesz kontrolować na raz maksymalnie 1 Oko. Kontrola Oka to akcja darmowa. Odwołanie Oka przed czasem zajmuje 0,5 tury (akcja Inna).

Typ: przywołanie
Koszt: 2 Energii + 1 Energii na początku każdej tury
Czas przywołania: 10 minut (60 tur)
Czas rzucania: 1 tura
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ponury_pakt: {
      id: "school:demonologia:ponury_pakt",
      name: "Ponury Pakt",
      description: `Odsyłasz przyjaznego Demona z powrotem do Wirującej Pustki. Otrzymujesz osłonę o wartości aktualnego życia Demona. Osłona utrzymuje się przez okres 5 tur (licząc od kolejnej tury czarnoksiężnika, do końca ostatniej tury). Demon nie mógł wykonać akcji w tej turze.

Typ: natychmiastowe
Koszt: 2 Energii
Zasięg: 6+1/20 INT
Czas rzucania: 0,5 tury
Szansa: UM+15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    demoniczne_przejscie: {
      id: "school:demonologia:demoniczne_przejscie",
      name: "Demoniczne Przejście",
      description: `Czarnoksiężnik otwiera portal do pobliskiego punktu. Przez owe przejście może przejść każdy (działa w obie strony). Użycie portalu w celu przejścia przez niego zajmuje 0,5 tury. Osoba przechodząca przez portal musi wykonać rzut na Koncentrację. Jeśli go nie zda, zostaje otumaniona od nadmiaru Energii Fel zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. Przez najbliższe 3 tury (począwszy od tej) jej szansa na sukces wszystkich akcji zostanie zmniejszona o 5. Portal utrzymuje się do końca walki. Może być otwarte na raz maksymalnie jedno Demoniczne Przejście.

Typ: portal
Czas rzucania: darmowa
Koszt: 4 Energii
Zasięg pierwszego portalu: 5+1/20 INT
Zasięg drugiego portalu: 12+1/10 INT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    demoniczna_sila: {
      id: "school:demonologia:demoniczna_sila",
      name: "Demoniczna Siła",
      description: `Wzmacnia przywołane przez Ciebie demony, zwiększając ich szanse na sukces w tej turze o 10. Można użyć raz na turę.

Typ: wzmocnienie
Koszt: 3 Energii
Czas rzucania: darmowa
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    imp_lozja: {
      id: "school:demonologia:imp_lozja",
      name: "Imp-lozja",
      description: `Ciskasz pocisk magicznej energii, który zadaje prawdziwe obrażenia. Przywołuje Impy w liczbie równej zadanym obrażeniom (nie więcej niż 4 Impy). Impy utrzymują się przez 2 tury. Impy pojawiają się przy celu trafienia. Jeśli cel uniknie trafienia, następuje rzut na przywołanie samych Impów w odległości maksymalnego zasięgu zdolności.

Typ: pocisk, prawdziwe, przywołanie
Obrażenia: 1d4+1/20 INT [Fel]
Koszt: 4 Energii
Czas rzucania: 1 tura
Zasięg: 6+1/20 INT
Szansa: UM`,
      requirements: ["zdolność „Przywołanie Impów”"],
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    przywolanie_pomniejszego_demona: {
      id: "school:demonologia:przywolanie_pomniejszego_demona",
      name: "Przywołanie Pomniejszego Demona",
      description: `Przywołujesz Pomniejszego Demona, który będzie Ci towarzyszył, aż do odwołania lub do uśnięcia / utraty przytomności przez Czarnoksiężnika. Można kontrolować jednego Pomniejszego Demona na raz. Demon jest losowy, zależny od rzutu (1d6). Rzut w zakresie 01-15 przy próbie przywołania pozwala na wybór Demona. Możesz rzucać tę zdolność przez 1 minutę – po tym czasie możesz wybrać, jaki Demon się ukaże. Po zniknięciu Demona, Maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się. 1. Szef Impów 2. Sukkub 3. Strażnik Gniewu 4. Strażnik Spaczenia 5. Ogar Spaczenia 6. Wędrowiec Pustki

Typ: przywołanie
Czas rzucania: 1 tura / 1 minuta
Czas przywołania: do odwołania (1 tura (Akcja typu „Inne”)) lub do snu / utraty przytomności
Koszt: zmniejsza maksymalną Energię na czas przywołania o 3
Zasięg: 3
Szansa: UM + 15`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    ponury_rumak: {
      id: "school:demonologia:ponury_rumak",
      name: "Ponury Rumak",
      description: `Przywołujesz Ponurego Rumaka, które może być twoim Wierzchowcem. Jego wzrok jest twoim wzrokiem. Demon nie pozwala innym istotom, by go ujeżdżały, chyba, że Czarnoksiężnik wydał mu inne polecenie. Po zniknięciu Demona, Maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się.

Typ: przywołanie
Koszt: zmniejsza maksymalną Energię na czas przywołania o 3
Czas przywołania: do odwołania (1 tura (Akcja typu „Inne”)) lub do snu / utraty przytomności
Czas rzucania: 1 minuta
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    rytual_komunikacji_z_wirujaca_otchlania: {
      id: "school:demonologia:rytual_komunikacji_z_wirujaca_otchlania",
      name: "Rytuał Komunikacji z Wirującą Otchłanią",
      description: `Doświadczenie w Mocy Fel i kontaktach z Demonami umożliwia Ci komunikację z Wirującą Otchłanią. Po 30 minutowym przygotowaniu, możesz wysłać wiadomość głosową prosto do Wymiaru Wirującej Otchłani. Możesz próbować nadać ją do konkretnego Demona lub „w eter”. Demon, który usłyszy wiadomość może odpowiedzieć Ci, a nawet wdać się w konwersację.

Typ: natychmiastowe
Koszt: 2 Punkty Przygotowania, 15 Energii + brak regeneracji Energii w czasie komunikacji
Czas rzucania: 30 minut
Szansa: pewne`,
      requirements: ["umiejętność podstawowa Mistycyzm (3), poziom 10"],
      isPassive: false,
      puCost: 0,
      krag: 2,
    },
    wybuchowa_imp_reza: {
      id: "school:demonologia:wybuchowa_imp_reza",
      name: "Wybuchowa Imp-reza",
      description: `Wysyłasz jednego z przywołanych przez siebie Impów, by wysadził się w cel, zadając mu obrażenia. Można użyć raz na turę. Powoduje zniknięcie użytego Impa w przypadku powodzenia zdolności. Imp nie mógł wykonać innej akcji w tej turze.

Typ: pocisk
Obrażenia: 1d8+1/10 INT [Fel]
Koszt: 3 Energii
Czas rzucania: darmowe
Zasięg: 3 jednostki od Impa
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    przyzwanie_poteznego_infernala: {
      id: "school:demonologia:przyzwanie_poteznego_infernala",
      name: "Przyzwanie Potężnego Infernala",
      description: `Na wybrany punkt spada z Niebios Potężny Infernal, zadając obrażenia obszarowe i mając szansę na ogłuszenie. Przywołuje Potężnego Infernala na okres 1d4+1/20 INT tur. Jest on pod twoją kontrolą. Można kontrolować jedynie jednego Potężnego Infernala na raz. Potem będzie ci towarzyszył, aż do powrotu do Wirującej Pustki.

Typ: przywołanie, pocisk, obszarowe (3), ogłuszenie (10)
Obrażenia: 1d10+2+1/10 INT [Fel]
Koszt: 10 Energii
Czas rzucania: 1 Tura
Zasięg: 10+1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    przywolanie_impa_kawalerzysty: {
      id: "school:demonologia:przywolanie_impa_kawalerzysty",
      name: "Przywołanie Impa Kawalerzysty",
      description: `Przywołujesz Impa Kawalerzystę, który w momencie przywołania wykona wykonać w dowolny cel w swoim zasięgu ruchów akcję „Szarża”. Za każdym razem, gdy któryś z twoich Impów trafia cel, obniża to koszt użycia następnego „Przywołania Impa Kawalerzysty” o 1. Imp utrzymuje się 2 tury (licząc od kolejnej tury czarnoksiężnika, do końca ostatniej tury). Można użyć maksymalnie raz na 3 tury.

Typ: przywołanie
Koszt: 5 Energii
Czas rzucania: darmowe
Zasięg: 3+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    przywolanie_wiekszego_demona: {
      id: "school:demonologia:przywolanie_wiekszego_demona",
      name: "Przywołanie Większego Demona",
      description: `Czarnoksiężnik sięga swoją mocą do samych czeluści Wirującej Pustki, by wezwać Większego Demona, który będzie towarzyszył mu przez okres 10 minut. Wybierasz jednego z poniższych Demonów: 1. Imp-ulsywna Matka 2. Inkwizytor 3. Mroczny Patrzący 4. Imp-erator 5. Strażnik Zagłady

Typ: przywołanie
Koszt: 15 Energii, 1 Kamień Życia
Czas rzucania: 1 tura
Zasięg: 3+1/20 INT
Szansa: pewne`,
      requirements: ["poziom 15"],
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    mistrzostwo_przywolania_pomniejszego_demona: {
      id: "school:demonologia:mistrzostwo_przywolania_pomniejszego_demona",
      name: "Mistrzostwo Przywołania Pomniejszego Demona",
      description:
        "Wiedza Czarnoksiężnika pozwala mu przywoływać Pomniejsze Demony z ich pełną siłą. Każdy ze standardowych Pomniejszych Demonów otrzymuje dodatkowe bonusy: 1. Szef Impów – zwiększa Maksymalne Życie o +4, a jego Energię o +2. Szansa na sukces ataku i strzału podstawowego tego demona rośnie o +10, jeśli swoje bonusy zapewnia mu „Odwaga w liczbie”. 2. Sukkub – zwiększa Maksymalne Życie o +4, zasięg ruchów o +1/+1/+3, jak również szansę na trafienie ataku podstawowego o +5. Zwiększa szansę na sukces „Uwiedzenia” do 70% (zamiast 55%). 3. Strażnik Gniewu – zwiększa Maksymalne Życie o +7, Pancerz o +1, a szanse na sukces ataku podstawowego o +10. „Natarcie Legionu” pozwala na wyprowadzenie 3 darmowych ataków podstawowych (zamiast 2), a kara do obrażeń nakładana przez tą zdolność zmniejsza się do -1. 4. Strażnik Spaczenia – zwiększa Maksymalne Życie o +8, Pancerz o +1, obrażenia ataku podstawowego o +2, a szansę na trafienie krytyczne o +6%. Trafienie ataku podstawowego w zakresie połowy wartości trafienia krytycznego zadaje 200% obrażeń (zamiast 150%). 5. Ogar Spaczenia – zwiększa Maksymalne Życie o +6, Odporność na Magię o +2 a szansę na trafienie ataku podstawowego o +5. Szansa na sukces „Łowcy Magów” rośnie do 45% (zamiast 30%), a próg dodatkowych efektów wzrasta do 01-15 (zamiast 01-10). Po udanym pożarciu zaklęcia wroga, kolejny atak podstawowy Ogara Spaczenia (w tej lub kolejnej turze) może zadać swojemu celowi +1d4+1 punktów obrażeń [Fel]. 6. Wędrowiec Pustki – zwiększa Maksymalne Życie o +12, wartość bloku do 20% (zamiast 15%), jak również obrażenia ataku podstawowego do 1d6+2 (zamiast 1d4+1). Dodatkowo, wiedza na temat mieszkańców Wirującej Otchłani pozwala Czarnoksiężnikowi przywoływać jako swoje Pomniejsze Demony dodatkowe istoty, które poszerzają pulę wyboru. Przy losowaniu przyzwanego Pomniejszego Demona postać rzuca 1d10 i wybiera z całości puli: 7. Biesun 8. Mo’arg Inżynier 9. Bestia Spaczenia 10. Nietoperz Spaczenia",
      requirements: [
        "zdolność „Ekspertyza Przywołania Pomniejszego Demona; poziom: 14",
      ],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
