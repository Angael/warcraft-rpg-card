# Patch 9.3 Missing / Intentionally Skipped

This file tracks screenshot items from `w9_3_patchnotes` that were not added to the app because they are either unsupported by the current data model, not implemented in the app yet, or intentionally skipped as handbook clarifications rather than card data.

## Unsupported in current app

- Existing class paths that still do not have in-app path definitions, so their 9.3 notes were not added as selectable path progress:
  - Paladyn `Obrońca`
  - Łowca `Łowca Grubego Zwierza`
  - Łotr `Zawodowiec`
  - Łotr `Szybkostrzelny`
  - Łotr `Przedsiębiorca`
  - Łotr `Bukanier`
  - Kapłan `Wyznawca Świętej Światłości`
  - Mnich `Droga Pokoju`
  - Czarnoksiężnik `Imp-onujący Czarownik`

- Companion/offensive-pet critical-hit adjustments from the screenshots were not patched because the current app does not expose that behavior as a source-defined ability card entry.

- `Plugawiciel Krwi` was added as a path, but its starting `+10 Szaleństwa` is only represented in the path text for now. The current path-grant engine does not have a numeric madness grant.

## Intentionally skipped

- Mechanics-only clarifications that should not be mirrored as card data:
  - rolling `92-100` on `Blok`
  - `strzał w zwarciu` clarification

## Screenshot notes not applied because the handbook text differs

- `Zbawienie` split/rename variants shown in screenshots were not applied because `public/warcraft-rpg-9.3.0.txt` still keeps `Zbawienie` as a single entry with two applications.
- `Zamaszyste Uderzenie` rename variants shown in screenshots were not applied because the 9.3 handbook text still uses the existing name in the source book.
