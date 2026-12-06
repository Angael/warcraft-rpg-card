/**
 * Frozen v1 data for the save migrator only. Never regenerate; never import
 * from sheet code.
 * Frozen from the v1 ability catalog (12.2026): v1 abilities with no handbook entry. The v2→v3 migration turns an owned one into a custom ability with this text. Do not edit; delete with the migrator.
 */
import type { V1CatalogAbility } from "../v1/v1CatalogAbilities";

export const UNMAPPED_V1_ABILITIES: Readonly<Record<string, V1CatalogAbility>> =
  {
    "school:poziom_20:3_aspekt_dziczy": {
      name: "3. „Aspekt Dziczy”",
      description:
        "Aktywna: jeśli znajdujesz się pod wpływem zdolności typu „Stan”, możesz użyć efektu tego talentu, by zamiast tego wejść w inny posiadany przez siebie „Stan”. Jest to pewna akcja darmowa o koszcie 2 Energii lub 1 Kondycji.",
      isPassive: false,
      puCost: 3,
    },
    "school:wladza_nad_zwierzetami:oswojenie": {
      name: "Oswojenie",
      description:
        "(10.1.0: zdolność włączona do „Zwierzęcego Towarzysza” – nie wymaga osobnego wykupienia)\nŁowca próbuje oswoić napotkaną bestię. Stanie się ona jego nowym Towarzyszem (zamiast poprzedniego).\n\nTyp: natychmiastowe\nCzas rzucania: 30 minut\nKoszt: 3 Energii\nSzansa: CHA+15+/-odpowiedni modyfikator (3 rzuty – za każde 10 minut rzucania)",
      isPassive: false,
      puCost: 1,
    },
    "school:wzmocnienia_przedmiotow_kleryka_kuzni:nazwa_kowal": {
      name: "Nazwa: Kowal",
      description: "",
      isPassive: true,
      puCost: 3,
    },
    "school:wzmocnienia_przedmiotow_kleryka_kuzni:nazwa_zaklinanie": {
      name: "Nazwa: Zaklinanie",
      description: "",
      isPassive: true,
      puCost: 3,
    },
  };
