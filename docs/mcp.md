# Warcraft RPG MCP

## Connect

The existing Bun server serves Streamable HTTP at `/mcp`. Set `PUBLIC_URL` to
the canonical HTTPS origin behind a reverse proxy. Forward `/.well-known/*`,
`/mcp`, `/api/*` and the SPA on the same origin. For local development use the
Vite origin and the usual Google sign-in configuration. The server supports
OAuth public clients with dynamic registration, authorization code and S256
PKCE. Registered callbacks must be HTTPS or loopback HTTP. Tokens expire after
30 days. Reconnect for a new token. Clients that require a fixed client ID,
a client secret or refresh tokens can use a manually issued bearer token
if they support custom headers. Browser session cookies alone cannot call MCP.

## Access

Every tool requires an active connection, including handbook search. In
**Integracje MCP** grant only the needed permissions. The connection and the
individual character must both permit a change. Player-created saves default
to read-only. Private saves are excluded from the owner's MCP. This setting
does not change what other players can see at a shared campaign table.

The private text permission covers notes, backstory, phobias, manias and
companion and ability notes. Cloning requires that permission. Party access
shows character summaries and visible allies. Campaign note access includes
only text currently shared with players, even for the GM's own character.
Removing access cannot recall data a client has already seen.

New slots created with both create and edit permissions are unlocked for all
connections with edit permission. Change them to read-only when done.
No MCP tool manages permissions, deletes characters or edits campaigns.

## Examples

- Ask for a build review. Start with `get_game_overview`, `list_characters`
  and `get_character`. Request `section: "all"` for the whole sheet or a
  single field such as `gear`. Use `explain_stat` for the engine breakdown.
- Find sources through `search_handbook`, `search_entries`, `get_entries`
  and `get_related_entries`. Use handbook IDs in choices.
- Ask about the party using a character slug with `get_campaign`,
  `search_campaign_notes` and `get_campaign_note`.
- Start `create_character` with a name, raceId and classId. Repeat with the
  returned originId, pathId and grantChoices. Recommended attributes and
  the default starter kit are preselected. Use `level` for levels 1–25.
  After creation, use `get_progression`, `get_pending_choices` and
  `get_available_upgrades` to finish level-specific picks and purchases.
- Prefer `clone_character` to experiment on a separate cloud slot. The clone
  does not join the campaign or inherit pending XP. Creation, cloning and
  updates default to previews. Set `dryRun: false` explicitly to save.

For example, preview an update using the latest revision from `get_character`.

```json
{
  "slug": "sali",
  "revision": "<revision>",
  "dryRun": true,
  "actions": [
    { "type": "level_up" },
    { "type": "develop", "stat": "STR", "target": 5 }
  ]
}
```

`develop` takes the development to reach: 5, 10, 15 or 20, as on the sheet.

Level changes are manual like the sheet's level selector. The action preserves
current and pending XP. Other actions select paths and talents, resolve grant
choices, train skills, buy available book abilities or write backstory and
scratch notes. The API applies a batch atomically using the sheet's domain
functions and checks the revision before committing. Re-read after a conflict.
Close tabs editing the same character before committing and reopen the card
afterwards. The browser's normal autosave can otherwise replace the change.
Use **Historia zapisów** to restore an earlier version, also an MCP change that
an open tab saved over. The regular cloud history keeps ten versions at least
30 minutes apart. Snapshots around MCP edits taken more often have their own
limit of ten and never push out the regular ones.
