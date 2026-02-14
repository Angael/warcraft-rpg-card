export const GAME_TOOLTIPS = {
  gniew:
    "Gniew zaczyna się od 0. Rośnie o 1 po każdym udanym ataku oraz o 1 na początku każdej tury w walce.",
  zycie:
    "Określa ilość obrażeń, jakie postać może przyjąć. Spadek do 0 powoduje utratę przytomności. Spadek do –(10+1/2 maksymalnego Życia), zwanego Progiem Śmierci, powoduje śmierć bohatera gracza. Życie regeneruje się naturalnie w tempie 1 punktu na 8 godzin.",
  energia:
    "Zasoby wewnętrznej siły postaci. Wykorzystywana do rzucania większości Zdolności. Na początku każdej tury regenerujesz 1 punkt Energii.",
  pancerz:
    "Ochrona, jaka jest zapewniana postaci. Może być wynikiem zdolności lub zbroi, którą przyodziewa bohater. Zmniejsza obrażenia od większości obrażeń (poza przebijającymi i prawdziwymi).",
  um: "Jest to biegłość, z jaką bohater posługuje się szeroko rozumianą magią. Składa się z wartości bazowej, która wynika z cech postaci (Bazowe Umiejętności Magiczne - BUM), jak również ze Sztuki Magicznej (która odzwierciedla szkolenie, jakie odbyła postać).",
  wspolczynnikDoswiadczenia:
    "Odzwierciedla łatwość przyswajania nowej wiedzy przez postać. Wartość otrzymanego na koniec sesji doświadczenia mnożymy przez współczynnik doświadczenia.",
  odpornoscNaMagie:
    "Odporność jednostki przeciwko obrażeniom magicznym. Chroni przed obrażeniami „Przebijającymi”, ale nie przed „Prawdziwymi”.",
  szybkosc:
    "Inicjatywa Bohatera. Na początku walki przez rzut 1d20+Szybkość decydujemy o kolejności akcji postaci – postacie wykonują swoje tury od najwyższej do najniższej Inicjatywy.",
  ruchSzarzaBieg:
    "Odległości, jakie Bohater jest w stanie pokonać przez wykonanie danej akcji.",
  zasiegStrzalu:
    "Promień, w jakim Bohater może zadawać obrażenia swoją bronią zasięgową (łukiem, kuszą, strzelbą czy różdżką).",
  zasiegRzutu:
    "Promień, w jakim Bohater może zadawać obrażenia swoją bronią miotaną.",
  kondycja:
    "Odporność Bohatera na zmęczenie. Akcje Szarża, Bieg oraz niektóre zdolności wymagają zużycia Kondycji. Regenerujesz 1 punkt Kondycji za minutę odpoczynku.",
  obciazenie:
    "Waga wyposażenia, jaka nie przeszkadza Bohaterowi w funkcjonowaniu. Każda nadliczbowa jednostka zmniejsza szansę na sukces wszystkich akcji o 5.",
  odwaga:
    "Odporność Bohatera na straszne widoki i sytuacje. Rzut na Odwagę wykonuje się, gdy zostaniesz objęty celem zdolności ze słowem kluczowym „Strach”.",
  punktyPrzeznaczenia:
    "Los się do Ciebie nie uśmiechnął? Punkty przeznaczenia mogą to odmienić! Możesz zużyć punkt przeznaczenia, by przerzucić wynik dowolnego rzutu kostką. Punkty Przeznaczenia odnawiają się co sesję.",
  punktyPrzygotowania:
    "Określają zdolność Bohatera do organizacji swojego czasu na dodatkowe czynności. Niektóre zdolności wymagają zużycia Punktów Przygotowania. Punkty przygotowania regenerują się o świcie każdego dnia.",
  szalenstwo:
    "Podczas swoich podróży, psychika Bohatera może zostać zraniona równie mocno, co jego ciało. Śmierć przyjaciela? Utrata członów drużyny? Niewytłumaczalne zdarzenia? Spotkania z istotami, których moc przekracza wyobrażenia Bohatera? Wiele mroku kryje się w świecie. Postać może w takich sytuacjach musieć wykonać test na Szaleństwo, według tabeli.",
  ws: "Walka wręcz (WS) odzwierciedla umiejętności postaci w walce bronią białą, jak i bez broni.",
  bs: "Strzelectwo (BS) określa sprawność postaci w posługiwaniu się broniami zasięgowymi, takimi jak: łuk, kusza czy strzelba. Odzwierciedla też celność rzutów istoty.",
  str: "Siła (STR) pozwala postaci na fizyczną manipulację innymi obiektami – nie ważne czy jest to podniesienie pióra i kartki papieru, czy odcięcie głowy plugawego ghoula. Każde stworzenie, które potrafi fizycznie wpływać na otaczający je świat, musi mieć przynajmniej 1 Siły. Siła zwiększa obrażenia zadawane przez ataki w walce wręcz. Ponadto określa ilość ekwipunku, który postać będzie w stanie unieść.",
  agy: "Zręczność (AGY) jest tym, co pozwala na wykonywanie zwinnych ruchów, unikanie niebezpieczeństw kryjących się w straszliwym świecie, a także na zwinną manipulację przedmiotami. Każda istota, która potrafi się poruszać, musi mieć przynajmniej 1 Zręczności. Zręczność zwiększa szybkość postaci w walce, pozwala jej pokonywać większe odległości, a także daje szansę uniknięcia zatrważających niebezpieczeństw.",
  sta: "Żywotność (STA) determinuje ogólne zdrowie postaci. Determinuje jej wytrzymałość i odporność na niebezpieczeństwa. Każda żywa istota ma przynajmniej 1 Żywotności. Żywotność zwiększa maksymalną pulę zdrowia postaci.",
  int: "Inteligencja (INT) określa zdolność jednostki do myślenia, uczenia się i rozumienia otaczającego ją świata. Każda istota, która jest świadoma i zdolna do dokonywania jakichkolwiek decyzji, musi mieć przynajmniej 1 Inteligencji. Inteligencja zwiększa efektywność wykonywania wielu profesji, których sztuki są zbyt trudno do pojęcia dla prostych umysłów. Osoba inteligenta uczy się o wiele szybciej, przez co zdobywa podczas podróży więcej doświadczenia. Zwiększa ona również szansę na pojęcie tajemnic świata nadprzyrodzonego, dlatego jest niezwykle ceniona przez wszystkich użytkowników magii.",
  spt: "Duch (SPT) określa zasoby Energii danej osoby. Pozwala na skupienie w najtrudniejszych nawet warunkach, a także na przetrwanie nieszczęść, jakie nieraz zsyła na nas świat. Duch zwiększa maksymalną ilość Energii, które mogą być wykorzystywane do wykonywania specjalnych umiejętności, a także rzucania zaklęć. Jest niezwykle ceniony przez uzdrowicieli i kapłanów, gdyż świadczy o bliskości osoby z mocami wyższymi, dając jej w ten sposób więcej łask.",
  per: "Percepcja (PER) to zdolność do postrzegania świata fizycznego. Istota, która ma 0 Percepcji, nie jest w stanie odbierać ze środowiska żadnych bodźców fizycznych i jest całkowicie ślepa – jej zmysły nie funkcjonują. Percepcja daje szansę na dostrzeżenie zbliżającego się zagrożenia i znalezienie ukrytych przedmiotów. Pozwala również na znalezienie słabszych punktów przeciwnika i zadanie mu dokładnych, morderczych ciosów.",
  cha: "Charyzma (CHA) to umiejętność do interakcji z innymi istotami, zarówno z pojedynczymi istotami, jak i całością społeczeństwa. Osoby charyzmatyczne mają zdolności przywódcze, mogą podporządkowywać innych do swojej woli. Każda istota, która jest w jakikolwiek sposób wchodzić w interakcję z innymi istotami musi mieć przynajmniej 1 Charyzmy.",
} as const;
