- There is no "Inicjatywa", remove it. There is only "szybkość".
- Those two places:
UiTile with <PanelHeader icon={<Shield size={16} />} title="Obrona" />
and
UiTile with <PanelHeader icon={<Shield size={16} />} title="Obrona i Reakcje" />
should be reusing the same component. The version with "i Reakcje" should be used on the battle tab too.

I want you to add additional UiTile above RangeStatsTile on BattleTab titled "Atak".
There i want you to use frontend-design skill from .skills dir to implement display, hopefully in similar design pattern to the rest of likes of <RangeStatsTile /> or <DefenseReactionsTile />, with info on:
- szarża ma +1/20 AGY dmg, i +10 szansy na trafienie i kosztuje 1 kondycji.
- Trafienie Krytyczne: 10+1/5 PER %
- Kara za strzał w zwarciu: Wszystkie akcje typu „Strzał” posiadają karę o wartości -20 na sukces za oddanie strzału w zwarciu
- Przy trafianiu celów większych jest -10 -5 0 +5 +10 w zależności od rozmiaru. Warto to zapisać gdzieś. Sprawdź w source booku.
---
- i want <AttackStatsTile/> and <WeaponLoadoutPanel /> trade functionalities, move them around. The reason is that currently each specific weapon kind of owns showing the chance, the reach, damage, but it's not good, because there are many mechanics that are very specific to a specific weapon type, or no weapon (bear form attack for example, is not a weapon). So I want Uzbrojenie to still show it's damage and description, but not hit chance, reach.
  - I want the AttackStatsTile to be renamed to AttackTile
  - AttackTile should show <SegmentedControl fullWidth .../> with options "Walka Wręcz", "Strzał", "Rzut", "Broń Improwizowana" and behave as a navigation for what info is shown below
  - For "Wręcz" it should show a merged info about 
    - hit chance (currently shown in WeaponLoadoutPanel when specified weapon type is selected), 
    - szarża (chance bonus, damage bonus, full turn cost, 1 kondycji cost) 
  - For strzał it should show info about:
    - hit chance, 
    - reach, 
    - shot penalty in melee, 
    - Celowanie akcja, which takes half a turn, and increases chances for "Strzał podstawowy" by 10.
  - For rzut it should show info about:
    - hit chance, 
    - reach, 
    - shot penalty in melee, 
  - For improwizowana broń it should show info about:
    - hit chance, 
    - reach, 
    - shot penalty in melee,
    - pull info from this (Walka gołą pięścią lub bronią improwizowaną. Obrażenia ataku podstawowego wykonanego gołą pięścią wynoszą 1+1/20 STR. Obrażenia jednoręczną bronią improwizowaną wynoszą 1d6-1+1/20 STR, a dwuręczną bronią improwizowaną 1d10-2+1/10 STR. Szansa na trafienie ataku wyprowadzonego bronią improwizowaną jest zmniejszona o 10.)
  - all those tabs should show info about critical hit chance (150% damage, and chance with equation in tooltip), and size penalty or bonus.
  - Right now uzbrojenie shows 

- I want you to also add another, similar to AttackStatsTile, component that shows this info in a pretty and consistent with previous changes way:
```
Akcje typu „Inne”:
 Celowanie (0,5 tury) – zwiększa szansę na trafienie „Strzału podstawowego” o 10.
 Skupienie (1 tura) – zwiększa szansę na sukces użycia kolejnej zdolności o 10.
 Akcja defensywa (1 tura) – zwiększa liczbę akcji „Reakcji” do początku kolejnej tury o 1.
 Rozbrojenie (1 tura) – wykonujesz test przeciwstawny na WS +MBB z celem akcji (w
zwarciu). Jeśli osiągniesz więcej stopni sukcesu niż oponent, wytrącasz broń z ręki
przeciwnika. Jej podniesienie zajmuje 0,5 tury.
 Użycie przedmiotu – używasz przedmiotu: np. dźwigni, mikstury czy artefaktu. Szczegóły
specyficzne dla poszczególnych typów przedmiotów. Najczęściej jest to 0,5 tury.
 Dobranie / Zmiana broni (0,5 tury) – dobierasz uzbrojenie do swoich rąk (znajdujące się
wcześniej w twoim ekwipunku lub tuż obok Ciebie). Bronie, które trzymałeś do tej pory w
rękach możesz schować do ekwipunku lub upuścić na ziemię.
```

---
- Trafienie krytyczne powinno być w battle pokazane i jaka jest wartość: Trafienie Krytyczne: 10+1/5 PER % (ma mieć tooltip)
- warto napisac co ile tury zajmuje, moze jakas ikonke zegara czy cos
- W lore można by chować renderowanie pustych niewpisanych pól

---
muszę przestać używać localstorage jak używam firestore, bo konflikt jest pojebany.

Apka powinna czekać na firestore i ew ładować localstorage
---

5 determinacj
