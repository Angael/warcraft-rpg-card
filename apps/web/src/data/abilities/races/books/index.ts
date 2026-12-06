import { RACE_AQIR_BOOK } from "@/data/abilities/races/books/aqir";
import { RACE_ARAKKOA_BOOK } from "@/data/abilities/races/books/arakkoa";
import { RACE_CENTAURY_BOOK } from "@/data/abilities/races/books/centaury";
import { RACE_DRAENEI_BOOK } from "@/data/abilities/races/books/draenei";
import { RACE_ETERYCZNI_BOOK } from "@/data/abilities/races/books/eteryczni";
import { RACE_FURBOLGI_BOOK } from "@/data/abilities/races/books/furbolgi";
import { RACE_GNOLLE_BOOK } from "@/data/abilities/races/books/gnolle";
import { RACE_GNOMY_BOOK } from "@/data/abilities/races/books/gnomy";
import { RACE_GOBLINY_BOOK } from "@/data/abilities/races/books/gobliny";
import { RACE_GRUMMLE_BOOK } from "@/data/abilities/races/books/grummle";
import { RACE_HOZENI_BOOK } from "@/data/abilities/races/books/hozeni";
import { RACE_JINYU_BOOK } from "@/data/abilities/races/books/jinyu";
import { RACE_KOBOLDY_BOOK } from "@/data/abilities/races/books/koboldy";
import { RACE_KOLCOBESTIE_BOOK } from "@/data/abilities/races/books/kolcobestie";
import { RACE_KRASNOLUDY_BOOK } from "@/data/abilities/races/books/krasnoludy";
import { RACE_KROLESTWO_GILNEAS_BOOK } from "@/data/abilities/races/books/krolestwo_gilneas";
import { RACE_LUDZIE_BOOK } from "@/data/abilities/races/books/ludzie";
import { RACE_MOGU_BOOK } from "@/data/abilities/races/books/mogu";
import { RACE_MURLOKI_BOOK } from "@/data/abilities/races/books/murloki";
import { RACE_NAGI_BOOK } from "@/data/abilities/races/books/nagi";
import { RACE_NIEUMARLI_BOOK } from "@/data/abilities/races/books/nieumarli";
import { RACE_NIFFENI_BOOK } from "@/data/abilities/races/books/niffeni";
import { RACE_NOCNE_ELFY_BOOK } from "@/data/abilities/races/books/nocne_elfy";
import { RACE_OGRY_BOOK } from "@/data/abilities/races/books/ogry";
import { RACE_ORKOWIE_BOOK } from "@/data/abilities/races/books/orkowie";
import { RACE_PANDARENI_BOOK } from "@/data/abilities/races/books/pandareni";
import { RACE_PLEMIE_MROCZNEJ_WLOCZNI_BOOK } from "@/data/abilities/races/books/plemie_mrocznej_wloczni";
import { RACE_PLEMIONA_TROLLI_BOOK } from "@/data/abilities/races/books/plemiona_trolli";
import { RACE_SAUROKOWIE_BOOK } from "@/data/abilities/races/books/saurokowie";
import { RACE_SETHRAKOWIE_BOOK } from "@/data/abilities/races/books/sethrakowie";
import { RACE_SMOCZY_SLUZEBNICY_BOOK } from "@/data/abilities/races/books/smoczy_sluzebnicy";
import { RACE_TAURENI_BOOK } from "@/data/abilities/races/books/taureni";
import { RACE_TOL_VIR_BOOK } from "@/data/abilities/races/books/tol_vir";
import { RACE_TORTOLLANIE_BOOK } from "@/data/abilities/races/books/tortollanie";
import { RACE_TROLLE_ZANDALARI_BOOK } from "@/data/abilities/races/books/trolle_zandalari";
import { RACE_TUSKARROWIE_BOOK } from "@/data/abilities/races/books/tuskarrowie";
import { RACE_VRYKULE_BOOK } from "@/data/abilities/races/books/vrykule";
import { RACE_VULPERA_BOOK } from "@/data/abilities/races/books/vulpera";
import { RACE_WYSOKIE_ELFY_BOOK } from "@/data/abilities/races/books/wysokie_elfy";
import { RACE_ZARODNIKOWCE_BOOK } from "@/data/abilities/races/books/zarodnikowce";
import { RACE_ID } from "@/domain/character/v1IdentityIds";

export const RACE_ABILITY_BOOK_BY_ID = {
  [RACE_ID.ludzie]: RACE_LUDZIE_BOOK,
  [RACE_ID.krasnoludy]: RACE_KRASNOLUDY_BOOK,
  [RACE_ID.gnomy]: RACE_GNOMY_BOOK,
  [RACE_ID.krolestwo_gilneas]: RACE_KROLESTWO_GILNEAS_BOOK,
  [RACE_ID.draenei]: RACE_DRAENEI_BOOK,
  [RACE_ID.nocne_elfy]: RACE_NOCNE_ELFY_BOOK,
  [RACE_ID.wysokie_elfy]: RACE_WYSOKIE_ELFY_BOOK,
  [RACE_ID.orkowie]: RACE_ORKOWIE_BOOK,
  [RACE_ID.taureni]: RACE_TAURENI_BOOK,
  [RACE_ID.ogry]: RACE_OGRY_BOOK,
  [RACE_ID.plemiona_trolli]: RACE_PLEMIONA_TROLLI_BOOK,
  [RACE_ID.gobliny]: RACE_GOBLINY_BOOK,
  [RACE_ID.plemie_mrocznej_wloczni]: RACE_PLEMIE_MROCZNEJ_WLOCZNI_BOOK,
  [RACE_ID.nieumarli]: RACE_NIEUMARLI_BOOK,
  [RACE_ID.pandareni]: RACE_PANDARENI_BOOK,
  [RACE_ID.tuskarrowie]: RACE_TUSKARROWIE_BOOK,
  [RACE_ID.tortollanie]: RACE_TORTOLLANIE_BOOK,
  [RACE_ID.sethrakowie]: RACE_SETHRAKOWIE_BOOK,
  [RACE_ID.trolle_zandalari]: RACE_TROLLE_ZANDALARI_BOOK,
  [RACE_ID.arakkoa]: RACE_ARAKKOA_BOOK,
  [RACE_ID.aqir]: RACE_AQIR_BOOK,
  [RACE_ID.mogu]: RACE_MOGU_BOOK,
  [RACE_ID.tol_vir]: RACE_TOL_VIR_BOOK,
  [RACE_ID.murloki]: RACE_MURLOKI_BOOK,
  [RACE_ID.nagi]: RACE_NAGI_BOOK,
  [RACE_ID.jinyu]: RACE_JINYU_BOOK,
  [RACE_ID.hozeni]: RACE_HOZENI_BOOK,
  [RACE_ID.furbolgi]: RACE_FURBOLGI_BOOK,
  [RACE_ID.smoczy_sluzebnicy]: RACE_SMOCZY_SLUZEBNICY_BOOK,
  [RACE_ID.vrykule]: RACE_VRYKULE_BOOK,
  [RACE_ID.centaury]: RACE_CENTAURY_BOOK,
  [RACE_ID.kolcobestie]: RACE_KOLCOBESTIE_BOOK,
  [RACE_ID.gnolle]: RACE_GNOLLE_BOOK,
  [RACE_ID.koboldy]: RACE_KOBOLDY_BOOK,
  [RACE_ID.eteryczni]: RACE_ETERYCZNI_BOOK,
  [RACE_ID.vulpera]: RACE_VULPERA_BOOK,
  [RACE_ID.saurokowie]: RACE_SAUROKOWIE_BOOK,
  [RACE_ID.grummle]: RACE_GRUMMLE_BOOK,
  [RACE_ID.zarodnikowce]: RACE_ZARODNIKOWCE_BOOK,
  [RACE_ID.niffeni]: RACE_NIFFENI_BOOK,
} as const;
