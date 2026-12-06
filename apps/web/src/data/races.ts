import {
  ORIGIN_ID,
  type OriginId,
  RACE_ID,
  type RaceId,
} from "@/domain/character/v1IdentityIds";
import { type Size } from "@/types/enums";

export const RACE_NAME: Record<RaceId, string> = {
  [RACE_ID.ludzie]: "Ludzie",
  [RACE_ID.krasnoludy]: "Krasnoludy",
  [RACE_ID.gnomy]: "Gnomy",
  [RACE_ID.krolestwo_gilneas]: "Królestwo Gilneas",
  [RACE_ID.draenei]: "Draenei",
  [RACE_ID.nocne_elfy]: "Nocne Elfy",
  [RACE_ID.wysokie_elfy]: "Wysokie Elfy",
  [RACE_ID.orkowie]: "Orkowie",
  [RACE_ID.taureni]: "Taureni",
  [RACE_ID.ogry]: "Ogry",
  [RACE_ID.plemiona_trolli]: "Plemiona Trolli",
  [RACE_ID.plemie_mrocznej_wloczni]: "Plemię Mrocznej Włóczni",
  [RACE_ID.gobliny]: "Gobliny",
  [RACE_ID.nieumarli]: "Nieumarli",
  [RACE_ID.pandareni]: "Pandareni",
  [RACE_ID.tuskarrowie]: "Tuskarrowie",
  [RACE_ID.tortollanie]: "Tortollanie",
  [RACE_ID.sethrakowie]: "Sethrakowie",
  [RACE_ID.trolle_zandalari]: "Trolle Zandalari",
  [RACE_ID.arakkoa]: "Arakkoa",
  [RACE_ID.aqir]: "Aqir",
  [RACE_ID.mogu]: "Mogu",
  [RACE_ID.tol_vir]: "Tol'vir",
  [RACE_ID.murloki]: "Murloki",
  [RACE_ID.nagi]: "Nagi",
  [RACE_ID.jinyu]: "Jinyu",
  [RACE_ID.hozeni]: "Hozeni",
  [RACE_ID.furbolgi]: "Furbolgi",
  [RACE_ID.smoczy_sluzebnicy]: "Smoczy Służebnicy",
  [RACE_ID.vrykule]: "Vrykule",
  [RACE_ID.centaury]: "Centaury",
  [RACE_ID.kolcobestie]: "Kolcobestie",
  [RACE_ID.gnolle]: "Gnolle",
  [RACE_ID.koboldy]: "Koboldy",
  [RACE_ID.eteryczni]: "Eteryczni",
  [RACE_ID.vulpera]: "Vulpera",
  [RACE_ID.saurokowie]: "Saurokowie",
  [RACE_ID.grummle]: "Grummle",
  [RACE_ID.zarodnikowce]: "Zarodnikowce",
  [RACE_ID.niffeni]: "Niffeni",
};

/**
 * Starting size per race, from the "BONUSY RASOWE › Rozmiar" line of each race
 * in the 10.1.0 handbook. Races whose size is only stated per origin use the
 * size most of their origins share; origins that differ are listed in
 * ORIGIN_SIZE. Nieumarli state no size (risen humans/elves) → Średni.
 * Applied once at creation only; the player may change it afterwards.
 */
export const RACE_SIZE: Record<RaceId, Size> = {
  [RACE_ID.ludzie]: "Średni",
  [RACE_ID.krasnoludy]: "Średni",
  [RACE_ID.gnomy]: "Mały",
  [RACE_ID.krolestwo_gilneas]: "Średni",
  [RACE_ID.draenei]: "Duży",
  [RACE_ID.nocne_elfy]: "Średni",
  [RACE_ID.wysokie_elfy]: "Średni",
  [RACE_ID.orkowie]: "Średni",
  [RACE_ID.taureni]: "Duży",
  [RACE_ID.ogry]: "Duży",
  [RACE_ID.plemiona_trolli]: "Średni",
  [RACE_ID.plemie_mrocznej_wloczni]: "Średni",
  [RACE_ID.gobliny]: "Mały",
  [RACE_ID.nieumarli]: "Średni",
  [RACE_ID.pandareni]: "Średni",
  [RACE_ID.tuskarrowie]: "Średni",
  [RACE_ID.tortollanie]: "Średni",
  [RACE_ID.sethrakowie]: "Średni",
  [RACE_ID.trolle_zandalari]: "Średni",
  [RACE_ID.arakkoa]: "Średni",
  [RACE_ID.aqir]: "Średni",
  [RACE_ID.mogu]: "Duży",
  [RACE_ID.tol_vir]: "Duży",
  [RACE_ID.murloki]: "Mały",
  [RACE_ID.nagi]: "Średni",
  [RACE_ID.jinyu]: "Średni",
  [RACE_ID.hozeni]: "Średni",
  [RACE_ID.furbolgi]: "Duży",
  [RACE_ID.smoczy_sluzebnicy]: "Średni",
  [RACE_ID.vrykule]: "Duży",
  [RACE_ID.centaury]: "Duży",
  [RACE_ID.kolcobestie]: "Średni",
  [RACE_ID.gnolle]: "Średni",
  [RACE_ID.koboldy]: "Mały",
  [RACE_ID.eteryczni]: "Średni",
  [RACE_ID.vulpera]: "Mały",
  [RACE_ID.saurokowie]: "Średni",
  [RACE_ID.grummle]: "Mały",
  [RACE_ID.zarodnikowce]: "Mały",
  [RACE_ID.niffeni]: "Mały",
};

/** Origins whose handbook size differs from their race's RACE_SIZE. */
export const ORIGIN_SIZE: Partial<Record<OriginId, Size>> = {
  [ORIGIN_ID.aqir__nerubianie]: "Duży",
  [ORIGIN_ID.smoczy_sluzebnicy__drakonidzi]: "Duży",
  [ORIGIN_ID.smoczy_sluzebnicy__smocze_pomioty]: "Duży",
};

export const getStartingSize = (
  raceId: RaceId,
  originId: OriginId | null | undefined,
): Size => (originId && ORIGIN_SIZE[originId]) || RACE_SIZE[raceId];
