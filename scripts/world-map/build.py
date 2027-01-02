"""
Why: turns points of the game world (where creatures, quests and travel points are) into the land of the handbook's
world map: coasts, regions with shared borders, mountains (inland places with nothing in them), lakes, rivers, roads.
Nothing is traced from a picture. The output is committed; run this only to change the map.
Use:
  python -m venv v && v/bin/pip install numpy scipy scikit-image
  v/bin/python scripts/world-map/build.py <TDB_full_world.sql> <dir with UiMap.csv and AreaTable.csv>
Sources: the world database of a TrinityCore release (github.com/TrinityCore/TrinityCore/releases) and the tables from
wago.tools/db2. Places and their coordinates are read from apps/web/src/wiki/map/worldMapData.ts.
"""
import csv, json, re, sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from skimage.graph import route_through_array

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "apps/web/src/wiki/map/worldMapShapes.ts"
DATA = ROOT / "apps/web/src/wiki/map/worldMapData.ts"
W, H = 3000, 2000
rng = np.random.default_rng(20041123)

# ---------- Where each game map lies on ours ----------
# The world map of the game places its continents by these boxes: [left, top, right, bottom] of the picture for
# [min x, min y, max x, max y] of the world. x grows to the north, y to the west.
def frame(box, region, scale=None, shift=(0, 0)):
    l, t, r, b = box
    x0, y0, x1, y1 = region
    s = scale or (b - t) * H / (x1 - x0)
    cx, cy = (l + r) / 2 * W + shift[0], (t + b) / 2 * H + shift[1]
    return (s, cx + (y0 + y1) / 2 * s, cy + (x0 + x1) / 2 * s)

def nested(parent, scale, at, to):
    """A map drawn inside another: its point `at` lies at `to` of the parent."""
    s, ox, oy = parent
    return (s * scale, ox - to[1] * s + at[1] * s * scale, oy - to[0] * s + at[0] * s * scale)

KAL = frame((.071, .304, .284, .787), (-12800, -9600, 12267, 6933))
EAST = frame((.775, .279, .995, .73), (-15058, -14456, 12538, 8475), .0395, (-25, -10))
PAN = frame((.37, .677, .606, .961), (-5333, -7467, 7467, 8533), None, (0, -10))
FRAMES = {
    "kalimdor": KAL,
    "azuremyst": nested(KAL, 1, (-3200, -12000), (6715, 5600)),
    "wschodnie": EAST,
    "quelthalas": nested(EAST, 1, (6131, -7006), (3600, -4474)),
    "tol_barad": nested(EAST, .85, (-1333, 1067), (-2816, 3653)),
    "northrend": frame((.348, .002, .638, .311), (-3200, -9600, 12267, 11200), .0385, (0, -6)),
    "pandaria": PAN,
    "grom": nested(PAN, .62, (6769, 5586), (5406, 5355)),
    "strzaskane": frame((.504, .299, .678, .56), (-6400, -3200, 8000, 11200)),
    "zandalar": frame((.465, .478, .623, .775), (-7467, -4267, 8000, 8000), .04),
    "kul_tiras": frame((.63, .351, .805, .614), (-5333, -5867, 8000, 7467), .041),
    "smocze": frame((.647, .091, .896, .34), (-9581, -13733, 8938, 14044), .031, (55, 0)),
    "kezan": (.05, 2130 + 1500 * .05, 1620 - 8250 * .05),
    "zaginione": (.032, 2010 + 2300 * .032, 1520 + 1700 * .032),
}
# The game's map id: [frame, spacing of its points (yards), use quest points too]
SOURCES = {
    1: ("kalimdor", 300, False), 0: ("wschodnie", 270, False), 654: ("wschodnie", 270, True),
    571: ("northrend", 330, False), 870: ("pandaria", 430, True), 1220: ("strzaskane", 300, True),
    1642: ("zandalar", 430, True), 1643: ("kul_tiras", 330, True), 2444: ("smocze", 620, True),
    732: ("tol_barad", 300, True), 1064: ("grom", 400, True), 530: (None, 270, False), 648: (None, 300, True),
}
def frame_of(game_map, x, y):
    if game_map == 530:
        if y < -9500 and -8000 < x < 1000: return "azuremyst"
        if y < -4600 and x > 5600: return "quelthalas"
        return None
    if game_map == 648: return "kezan" if x < -5000 else "zaginione"
    return SOURCES[game_map][0]

# Our region: the game's zones in it, by name.
ZONES = {
    "teldrassil": "Teldrassil,Darnassus,Shadowglen", "azuremyst": "Azuremyst Isle,The Exodar,Ammen Vale",
    "bloodmyst": "Bloodmyst Isle", "darkshore": "Darkshore", "felwood": "Felwood", "moonglade": "Moonglade",
    "winterspring": "Winterspring", "hyjal": "Mount Hyjal", "azshara": "Azshara", "ashenvale": "Ashenvale",
    "stonetalon": "Stonetalon Mountains", "durotar": "Durotar,Orgrimmar,Echo Isles,Valley of Trials",
    "barrens": "Northern Barrens,Southern Barrens,The Barrens", "desolace": "Desolace",
    "mulgore": "Mulgore,Thunder Bluff,Camp Narache", "dustwallow": "Dustwallow Marsh", "feralas": "Feralas",
    "needles": "Thousand Needles", "tanaris": "Tanaris,Caverns of Time", "ungoro": "Un'Goro Crater",
    "silithus": "Silithus,Ahn'Qiraj: The Fallen Kingdom", "uldum": "Uldum",
    "quelthalas": "Eversong Woods,Silvermoon City,Sunstrider Isle,Isle of Quel'Danas", "ghostlands": "Ghostlands", "zulaman": "-",
    "plaguelands_east": "Eastern Plaguelands,Light's Hope Chapel", "plaguelands_west": "Western Plaguelands",
    "tirisfal": "Tirisfal Glades,Undercity,Deathknell", "silverpine": "Silverpine Forest",
    "gilneas": "Gilneas,Gilneas City,Ruins of Gilneas", "hillsbrad": "Hillsbrad Foothills",
    "alterac": "-", "hinterlands": "The Hinterlands", "arathi": "Arathi Highlands", "wetlands": "Wetlands",
    "twilight": "Twilight Highlands", "dun_morogh": "Dun Morogh,Ironforge,New Tinkertown,Coldridge Valley",
    "loch_modan": "Loch Modan", "badlands": "Badlands", "searing_gorge": "Searing Gorge",
    "burning_steppes": "Burning Steppes", "redridge": "Redridge Mountains",
    "elwynn": "Elwynn Forest,Stormwind City,Northshire", "westfall": "Westfall", "duskwood": "Duskwood",
    "deadwind": "Deadwind Pass", "swamp": "Swamp of Sorrows", "blasted_lands": "Blasted Lands",
    "stranglethorn": "Northern Stranglethorn,The Cape of Stranglethorn,Stranglethorn Vale",
    "tol_barad": "Tol Barad,Tol Barad Peninsula",
    "borean": "Borean Tundra", "sholazar": "Sholazar Basin", "dragonblight": "Dragonblight",
    "wintergrasp": "Wintergrasp", "icecrown": "Icecrown,Hrothgar's Landing", "storm_peaks": "The Storm Peaks",
    "crystalsong": "Crystalsong Forest", "zuldrak": "Zul'Drak", "grizzly": "Grizzly Hills", "fjord": "Howling Fjord",
    "azsuna": "Azsuna,Eye of Azshara", "valsharah": "Val'sharah,The Dreamgrove",
    "highmountain": "Highmountain,Thunder Totem,Trueshot Lodge", "stormheim": "Stormheim", "suramar": "Suramar",
    "broken_shore": "Broken Shore", "zuldazar": "Zuldazar,Dazar'alor", "nazmir": "Nazmir", "voldun": "Vol'dun",
    "stormsong": "Stormsong Valley", "tiragarde": "Tiragarde Sound,Boralus", "drustvar": "Drustvar",
    "mechagon": "Mechagon Island", "kunlai": "Kun-Lai Summit", "townlong": "Townlong Steppes",
    "dread_wastes": "Dread Wastes", "vale": "Vale of Eternal Blossoms",
    "jade_forest": "The Jade Forest", "four_winds": "Valley of the Four Winds,The Veiled Stair",
    "krasarang": "Krasarang Wilds", "timeless_isle": "Timeless Isle", "thunder_isle": "Isle of Thunder",
    "waking_shores": "The Waking Shores", "ohnahran": "Ohn'ahran Plains,Amirdrassil", "azure_span": "The Azure Span",
    "thaldraszus": "Thaldraszus,Valdrakken", "forbidden_reach": "The Forbidden Reach",
    "goblin_isles": "The Lost Isles,Kezan",
}
REGIONS = list(ZONES)
region_of_zone = {name: i for i, names in enumerate(ZONES.values()) for name in names.split(",")}

# Land the points miss and water they cover, in world yards: [frame, x, y, radius, land?]
PATCHES = [
    ("kalimdor", 3550, -6900, 700, False), ("kalimdor", 3550, -7700, 620, False), ("kalimdor", 3600, -8500, 560, False),
    ("kalimdor", 3600, -6300, 560, False), ("kalimdor", 3550, -6350, 230, True),
    ("wschodnie", 3800, -4474, 450, True), ("wschodnie", -7000, -350, 600, True), ("wschodnie", -7650, -350, 600, True),
    ("wschodnie", -8500, -1800, 500, True), ("wschodnie", -7900, -3350, 500, True), ("wschodnie", -8900, -3600, 600, True),
    ("wschodnie", -6100, -4500, 450, True), ("wschodnie", -4500, -300, 450, True), ("wschodnie", -5700, 1000, 450, True),
    ("northrend", 5650, 4850, 1050, True), ("northrend", 4750, 4800, 600, True), ("northrend", 6400, 3900, 500, True),
    ("kul_tiras", -1150, -900, 230, False), ("kul_tiras", -100, -350, 200, False), ("kul_tiras", 400, -300, 230, False),
    ("zandalar", -2350, 350, 380, False), ("zandalar", -2700, -100, 400, False),
]
# [frame, x, y, radius north-south, radius east-west]
LAKES = [
    ("wschodnie", 1180, 560, 330, 620), ("wschodnie", 1547, -2450, 330, 300), ("wschodnie", -5200, -3450, 560, 330),
    ("wschodnie", -9400, -2330, 130, 420), ("wschodnie", -10560, -3880, 260, 260), ("wschodnie", -8990, -1180, 130, 190),
    ("wschodnie", -11850, -330, 190, 330), ("wschodnie", 1716, -4585, 170, 230), ("wschodnie", -9400, 440, 90, 170),
    ("quelthalas", 8480, -7720, 260, 210), ("kalimdor", 7780, -2640, 260, 260), ("kalimdor", 6480, -4080, 260, 240),
    ("kalimdor", -1990, -480, 200, 190), ("kalimdor", 1560, 830, 180, 200), ("kalimdor", 2760, -940, 130, 170),
    ("kalimdor", -5900, -3800, 480, 560), ("kalimdor", -950, -2040, 110, 120), ("northrend", 5350, 5000, 260, 420),
    ("northrend", 4900, 2650, 150, 260), ("strzaskane", 4750, 4150, 190, 230), ("pandaria", 250, 1550, 160, 220),
    ("smocze", -600, 3350, 300, 420), ("smocze", -3300, 1600, 320, 420),
]
RIVERS = [
    ("wschodnie", [(3050, -2780), (2500, -2620), (1925, -2621), (1547, -2450), (1250, -2150), (900, -2000)]),
    ("wschodnie", [(-9420, -2300), (-9800, -1750), (-9930, -900), (-9967, -300), (-10180, 300), (-10322, 635), (-10900, 690), (-11450, 760), (-11900, 1100)]),
    ("wschodnie", [(-4700, -3330), (-4300, -3050), (-3700, -2600), (-3300, -1900), (-3100, -1300), (-3200, -800)]),
    ("quelthalas", [(8480, -7720), (8050, -7300), (7990, -6700), (8060, -6240), (7950, -5500)]),
    ("kalimdor", [(3500, -4050), (2816, -3790), (1900, -3800), (900, -3700), (200, -3800), (-500, -3900), (-900, -4300)]),
    ("kalimdor", [(3045, 527), (2900, -300), (2760, -940), (2500, -1700), (2666, -2546), (2300, -3100), (1900, -3800)]),
    ("kalimdor", [(-8600, -1000), (-9100, -950), (-9500, -1080), (-10000, -1000), (-10500, -1050), (-11300, -950)]),
    ("kalimdor", [(-4400, 1000), (-4737, 1078), (-4700, 1700), (-4450, 2300), (-4300, 2900)]),
    ("northrend", [(5050, -1400), (4750, -2200), (4300, -2900), (3800, -3100), (3100, -3000), (2400, -2600)]),
    ("northrend", [(5350, 5000), (5000, 4300), (4300, 4250), (3500, 4300), (2700, 4450)]),
    ("pandaria", [(2300, -700), (1600, -1100), (900, -1300), (200, -1200), (-500, -1000)]),
    ("strzaskane", [(4750, 4150), (3600, 4250), (2800, 4300), (1900, 3900), (1000, 3700), (300, 3300)]),
    ("smocze", [(-600, 3350), (-1100, 2200), (-1900, 1300), (-2700, 1500), (-3300, 1600), (-4200, 2600), (-4600, 4300)]),
    ("kul_tiras", [(2700, 300), (2100, 250), (1600, 100), (1200, -100)]),
]
# Roads run between places (ids of worldMapData), ships between ports.
ROADS = """
orgrimmar razor_hill senjin | orgrimmar splintertree | razor_hill crossroads | crossroads ratchet | crossroads splintertree
splintertree astranaar zoram | astranaar sun_rock | astranaar auberdine | auberdine mathystra | splintertree talonbranch
talonbranch moonglade_nighthaven | talonbranch everlook | splintertree bilgewater | everlook nordrassil | crossroads taurajo
taurajo bloodhoof thunder_bluff | taurajo needles_summit | taurajo mudsprocket theramore | mudsprocket brackenwall
sun_rock nijel | nijel shadowprey | nijel mojache | mojache dire_maul | mojache needles_summit gadgetzan
gadgetzan marshal cenarion_hold ahnqiraj | gadgetzan jaskinie_czasu | gadgetzan steamwheedle | gadgetzan zulfarrak
cenarion_hold ramkahen | ramkahen orsis | ramkahen halls_origination | exodar azure_watch blood_watch
silvermoon fairbreeze tranquillien deatholme | tranquillien zulaman_city | tranquillien lights_hope
lights_hope stratholme | lights_hope andorhal | andorhal hearthglen | andorhal lordaeron brill deathknell
brill scarlet_monastery | lordaeron sepulcher pyrewood miasto_gilneas | sepulcher tarren_mill | andorhal tarren_mill
tarren_mill hillsbrad_ruins | tarren_mill refuge_pointe | refuge_pointe stromgard | refuge_pointe hammerfall
refuge_pointe aerie_peak | aerie_peak revantusk | refuge_pointe dun_modr menethil | dun_modr grim_batol bloodgulch
grim_batol thundermar highbank | dun_modr thelsamar | thelsamar zelazna_kuznia kharanos gnomeregan
thelsamar uldaman new_kargath | new_kargath thorium_point czarna_gora | czarna_gora lakeshire
lakeshire goldshire stormwind | goldshire sentinel_hill | sentinel_hill moonbrook | sentinel_hill raven_hill darkshire
darkshire lakeshire | darkshire karazhan stonard | stonard nethergarde mroczny_portal | raven_hill rebel_camp gromgol booty_bay
rebel_camp zulgurub | stonard atalhakkar
valiance warsong_hold | warsong_hold amber_ledge | valiance taunka wintergarde | amber_ledge river_heart | taunka wyrmrest
wyrmrest wintergarde | wintergarde amberpine conquest_hold | wyrmrest cytadela | conquest_hold westguard valgarde
westguard vengeance | valgarde wildervar | conquest_hold drak_tharon zim_torga gundrak | zim_torga k3 ulduar
cytadela argent_tournament | k3 argent_tournament | taunka fortress_wintergrasp
dawns_blossom nefrytowa_swiatynia pawdon | dawns_blossom tian | pawdon halfhill stoneplow klaxxivess
halfhill mistfall | dawns_blossom halfhill | binan westwind tiger_temple zouchin | binan dawns_blossom
westwind longying niuzao | stoneplow dawnchaser | halfhill zhus_watch | mistfall westwind | klaxxivess longying
azurewing_repose illidari_stand | azurewing_repose lorlathil bradensbrook | lorlathil miasto_suramar | lorlathil thunder_totem
thunder_totem skyhorn | thunder_totem valdisdall greywatch | miasto_suramar meredil | meredil thunder_totem
dazaralor zocalo_zul atal_dazar | dazaralor warbeast rastari | dazaralor zuljan | zuljan zalamar | zuljan vulpera_hideaway
vulpera_hideaway vorrik | vulpera_hideaway akunda | vulpera_hideaway tortaka | dazaralor xibala
boralus tradewinds norwington | boralus bridgeport | norwington brennadam | brennadam shrine_storm | brennadam warfang
bridgeport fallhaven arom | fallhaven drustvar_manor | freehold bridgeport | warfang fort_daelin | bridgeport kennings
ruby_lifeshrine dragonscale | dragonscale wingrest | dragonscale obsidian_citadel | ruby_lifeshrine valdrakken
valdrakken algethar | valdrakken temporal_conflux | ruby_lifeshrine timberstep maruukai teerakai
maruukai ohniri camp_antonidas azure_archives | camp_antonidas theron | ohniri iskaara | theron valdrakken
"""
SHIPS = """stormwind boralus | menethil theramore | orgrimmar warsong_hold | stormwind valiance | booty_bay ratchet
dazaralor bilgewater | boralus menethil | darnassus_port exodar | auberdine darnassus_port | menethil valgarde
booty_bay kezan | pawdon stormwind | steamwheedle kezan | dazaralor orgrimmar | wingrest stormwind"""

# ---------- Read ----------
def rows(path, tables):
    current = None
    field = re.compile(r"'(?:[^'\\]|\\.)*'|[^,()]+")
    row = re.compile(r"\(((?:[^()']|'(?:[^'\\]|\\.)*')*)\)")
    for line in open(path, encoding="utf8", errors="replace"):
        start = re.match(r"INSERT INTO `(\w+)` VALUES", line)
        if start: current = start[1]
        elif not line.startswith("("): continue
        if current in tables:
            for match in row.finditer(line): yield current, field.findall(match[1])

sql, tables = sys.argv[1], Path(sys.argv[2])
zone_names = {int(r["ID"]): r["AreaName_lang"] for r in csv.DictReader(open(tables / "AreaTable.csv"))}
map_names = {int(r["ID"]): r["Name_lang"] for r in csv.DictReader(open(tables / "UiMap.csv"))}
quest_zone, quest_points, points = {}, [], []  # points: map, x, y, z, zone id, is from a quest
kept = Path(sql).with_suffix(".points.npy")  # reading the database takes longer than the rest
if not kept.exists():
    for table, f in rows(sql, {"creature", "gameobject", "quest_poi", "quest_poi_points"}):
        if table == "quest_poi": quest_zone[f[0], f[2]] = (int(f[6]), int(f[7]))
        elif table == "quest_poi_points": quest_points.append((f[0], f[1], float(f[3]), float(f[4]), float(f[5])))
        elif int(f[2]) in SOURCES:
            at = 12 if table == "creature" else 10
            points.append((int(f[2]), *map(float, f[at:at + 3]), int(f[3]), 0))
    for quest, index, x, y, z in quest_points:
        game_map, zone = quest_zone.get((quest, index), (None, None))
        if game_map in SOURCES: points.append((game_map, x, y, z, zone, 1))
    np.save(kept, np.array(points))
points = np.load(kept).tolist()

# ---------- Noise ----------
def noise(size, step, seed):
    r = np.random.default_rng(seed)
    small = nd.zoom(r.standard_normal((size[0] // step + 4, size[1] // step + 4)), 4, order=3)
    big = nd.zoom(small[2:-2, 2:-2], step / 4, order=1)
    return big[:size[0], :size[1]]

def fractal(size, steps, seed): return sum(noise(size, s, seed + s) * a for s, a in steps)

# ---------- Land and regions, one game map after another, on one grid (a cell is one map unit) ----------
land = np.zeros((H, W), bool)
label = np.full((H, W), -1, np.int16)
empty = np.zeros((H, W), np.float32)  # how far from anything, in steps between points
by_frame = {}
for game_map, x, y, z, zone, quest in points:
    name = frame_of(game_map, x, y)
    zone = (map_names if quest else zone_names).get(zone)
    region = region_of_zone.get(zone, -1)
    if not name or quest and zone == "Dalaran": continue  # Dalaran floats over the sea
    s, ox, oy = FRAMES[name]
    px, py = ox - y * s, oy - x * s
    if 0 <= px < W and 0 <= py < H: by_frame.setdefault(name, []).append((px, py, z, region, quest, game_map))
coast_noise = fractal((H, W), [(34, 3.2), (14, 2.0), (6, 1.1)], 7)
warp = [fractal((H, W), [(28, 5), (11, 2.4)], seed) for seed in (31, 57)]
yy, xx = np.mgrid[0:H, 0:W]
whole = (land, label, empty, coast_noise, warp, xx, yy)
for name, listed in by_frame.items():
    p = np.array(listed)
    left, top = np.maximum(p[:, :2].min(0).astype(int) - 60, 0)
    window = np.s_[top:int(p[:, 1].max()) + 60, left:int(p[:, 0].max()) + 60]
    land, label, empty, coast_noise, xx, yy = (whole[i][window] for i in (0, 1, 2, 3, 5, 6))
    warp = [w[window] for w in whole[4]]
    p[:, :2] -= [left, top]
    shape_of = land.shape
    s = FRAMES[name][0]
    _, spacing, use_quests = SOURCES[int(p[0, 5])]
    reach = spacing * s
    dry = p[(p[:, 2] > .5) & (p[:, 4] == 0) | (p[:, 4] == 1) & use_quests]
    grid = np.zeros(shape_of, bool)
    grid[dry[:, 1].astype(int), dry[:, 0].astype(int)] = True
    # Close the gaps between points, then take the shore back to a little outside the last ones.
    near = nd.distance_transform_edt(~grid) < reach
    shape = nd.binary_fill_holes(near)
    inner = nd.distance_transform_edt(shape)
    outline = inner - reach + 2.2 + 20 * s
    outline = nd.gaussian_filter(np.where(shape, outline, -nd.distance_transform_edt(~shape) - reach + 2.2 + 20 * s), 1.6)
    mine = nd.binary_fill_holes(outline + coast_noise > 0)
    parts, count = nd.label(mine)
    sizes = nd.sum_labels(mine, parts, range(1, count + 1))
    hits = nd.sum_labels(grid, parts, range(1, count + 1))
    for i, (size, hit) in enumerate(zip(sizes, hits), 1):
        if size < (330 if name == "wschodnie" else 55) or hit < 3: mine[parts == i] = False
    for frame_name, x, y, radius, is_land in PATCHES:
        if frame_name != name: continue
        px, py = FRAMES[name][1] - y * s, FRAMES[name][2] - x * s
        mine[np.hypot(xx - px, yy - py) + coast_noise < radius * s] = is_land
    # No slits and no little holes: those are gaps between patches, not lakes.
    mine |= nd.binary_closing(mine, iterations=3)
    holes, count = nd.label(nd.binary_fill_holes(mine) & ~mine)
    for i, size in enumerate(nd.sum_labels(holes > 0, holes, range(1, count + 1)), 1):
        if size < 1500: mine[holes == i] = True
    known = p[p[:, 3] >= 0]
    if name == "wschodnie":  # the game joined Alterac with Hillsbrad
        north = (FRAMES[name][2] - top - known[:, 1]) / s > 130
        known[(known[:, 3] == REGIONS.index("hillsbrad")) & north, 3] = REGIONS.index("alterac")
    if name == "quelthalas":  # and it keeps Zul'Aman elsewhere
        x = (FRAMES[name][2] - top - known[:, 1]) / s
        y = (FRAMES[name][1] - left - known[:, 0]) / s
        known[(x < 8300) & (y < -7480), 3] = REGIONS.index("zulaman")
    tree = cKDTree(known[:, :2])
    cells = np.argwhere(mine)
    asked = np.stack([cells[:, 1] + warp[0][mine], cells[:, 0] + warp[1][mine]], 1)
    distance, index = tree.query(asked, k=15)
    votes = known[:, 3].astype(int)[index]
    weight = 1 / (distance + 2)
    score = np.zeros((len(cells), len(REGIONS)), np.float32)
    for k in range(15): score[np.arange(len(cells)), votes[:, k]] += weight[:, k]
    label[mine] = score.argmax(1)
    land |= mine
    everything = np.zeros(shape_of, bool)
    everything[p[:, 1].astype(int), p[:, 0].astype(int)] = True
    empty[mine] = (nd.distance_transform_edt(~everything) / (spacing * s))[mine]
    print(name, "land", int(mine.sum()), "scale", round(s, 4))
land, label, empty, coast_noise, warp, xx, yy = whole

def around(region, by):
    """The window of the grid that holds a whole region."""
    mask = label == region
    rows, columns = np.flatnonzero(mask.any(1)), np.flatnonzero(mask.any(0))
    if not len(rows): sys.exit(f"no land: {REGIONS[region]}")
    return slice(max(0, rows[0] - by), rows[-1] + by + 1), slice(max(0, columns[0] - by), columns[-1] + by + 1)

# One region is one piece on each land: crumbs go to the neighbour around them.
for region in range(len(REGIONS)):
    a, b = around(region, 4)
    near = label[a, b]
    parts, count = nd.label(near == region)
    if count < 2: continue
    sizes = nd.sum_labels(parts > 0, parts, range(1, count + 1))
    for i, size in enumerate(sizes, 1):
        if size > max(420, .12 * sizes.max()): continue
        crumb = parts == i
        ring = near[nd.binary_dilation(crumb, iterations=2) & ~crumb]
        ring = ring[(ring >= 0) & (ring != region)]
        if len(ring) > 6: near[crumb] = np.bincount(ring).argmax()
for _ in range(3):  # rounder borders
    best = np.full((H, W), -1.0, np.float32)
    next_label = label.copy()
    for region in range(len(REGIONS)):
        window = around(region, 12)
        score = nd.gaussian_filter((label[window] == region).astype(np.float32), 2.2)
        better = (score > best[window]) & land[window]
        best[window][better] = score[better]
        next_label[window][better] = region
    label = next_label
label[~land] = -1

# ---------- Lines ----------
def trace(labels):
    """Borders between cells as chains of corners from junction to junction: {(a, b): [chain]}, a < b, -1 is the sea."""
    links = {}
    def add(p, q, a, b):
        links.setdefault(p, []).append((q, a, b)); links.setdefault(q, []).append((p, a, b))
    padded = np.pad(labels, 1, constant_values=-1)
    for j, i in np.argwhere(padded[:, :-1] != padded[:, 1:]):
        a, b = sorted((int(padded[j, i]), int(padded[j, i + 1]))); add((i, j - 1), (i, j), a, b)
    for j, i in np.argwhere(padded[:-1] != padded[1:]):
        a, b = sorted((int(padded[j, i]), int(padded[j + 1, i]))); add((i - 1, j), (i, j), a, b)
    seen, chains = set(), []
    def is_node(p): return len(links[p]) != 2 or len({(a, b) for _, a, b in links[p]}) > 1
    def walk(start, step):
        chain, (q, a, b), p = [start], step, start
        while True:
            seen.add(frozenset((p, q))); chain.append(q)
            if is_node(q) or q == start: return (a, b), chain
            following = next((n for n in links[q] if frozenset((q, n[0])) not in seen), None)
            if not following: return (a, b), chain
            p, (q, _, _) = q, following
    for p in list(links):
        if is_node(p):
            for step in links[p]:
                if frozenset((p, step[0])) not in seen: chains.append(walk(p, step))
    for p in list(links):
        for step in links[p]:
            if frozenset((p, step[0])) not in seen: chains.append(walk(p, step))
    return chains

def smooth(chain, sigma):
    c = np.array(chain, float)
    closed = (c[0] == c[-1]).all()
    if closed: return np.vstack([(s := nd.gaussian_filter1d(c[:-1], sigma, axis=0, mode="wrap")), s[:1]])
    n = len(c)
    if n < 4: return c
    # Point reflection at both ends keeps them where they are.
    pad = min(n - 1, 12)
    full = np.vstack([2 * c[0] - c[pad:0:-1], c, 2 * c[-1] - c[-2:-pad - 2:-1]])
    out = nd.gaussian_filter1d(full, sigma, axis=0)[pad:pad + n]
    out[0], out[-1] = c[0], c[-1]
    return out

def simplify(c, tolerance):
    keep = np.zeros(len(c), bool); keep[[0, -1]] = True
    stack = [(0, len(c) - 1)]
    if (c[0] == c[-1]).all() and len(c) > 4:
        middle = int(np.hypot(*(c - c[0]).T).argmax()); keep[middle] = True
        stack = [(0, middle), (middle, len(c) - 1)]
    while stack:
        a, b = stack.pop()
        if b - a < 2: continue
        d, v = c[b] - c[a], c[a + 1:b] - c[a]
        length = np.hypot(*d)
        off = np.abs(d[0] * v[:, 1] - d[1] * v[:, 0]) / length if length else np.hypot(*v.T)
        k = int(off.argmax())
        if off[k] > tolerance: keep[a + 1 + k] = True; stack += [(a, a + 1 + k), (a + 1 + k, b)]
    return c[keep]

chains = [(pair, simplify(smooth(chain, 1.5), .22)) for pair, chain in trace(label)]
print("lines", len(chains), "points", sum(len(c) for _, c in chains))

# ---------- Water, mountains, roads ----------
def to_map(name, x, y):
    s, ox, oy = FRAMES[name]; return ox - y * s, oy - x * s

water = np.zeros((H, W), bool)
fine = fractal((H, W), [(9, .16), (4, .07)], 99)
for name, x, y, ry, rx in LAKES:
    s = FRAMES[name][0]; cx, cy = to_map(name, x, y)
    water |= (np.hypot((xx - cx) / (rx * s), (yy - cy) / (ry * s)) + fine < 1) & land
lakes = [simplify(smooth(chain, 1.3), .2) for _, chain in trace(np.where(water, 0, -1).astype(np.int16)) if len(chain) > 12]

def meander(line, depth=4, sway=.16):
    line = [np.array(p, float) for p in line]
    for _ in range(depth):
        out = [line[0]]
        for a, b in zip(line, line[1:]):
            d = b - a; out += [(a + b) / 2 + np.array([-d[1], d[0]]) * rng.uniform(-sway, sway), b]
        line = out
    return smooth(np.array(line), 1.4)
rivers = [simplify(meander([to_map(n, *p) for p in line]), .2) for n, line in RIVERS]
river_cells = np.zeros((H, W), bool)
for line in rivers:
    for a, b in zip(line, line[1:]):
        for t in np.linspace(0, 1, int(np.hypot(*(b - a))) + 2):
            x, y = a + (b - a) * t; river_cells[int(y), int(x)] = True

inland = nd.distance_transform_edt(land).astype(np.float32)
rough = nd.gaussian_filter(empty, 1.5) + .12 * fractal((H, W), [(16, 1)], 5)
mountain = (rough > .4) & (inland > 5) & ~nd.binary_dilation(water | river_cells, iterations=4)
mountain = nd.binary_opening(mountain, iterations=1)

places = {}
pattern = r'id: "(\w+)",[^{}]*?at: \["(\w+)", (-?[\d.]+), (-?[\d.]+)\]|(?:port|town|village|fort|ruin|cave|temple|wonder)\(\s*"(\w+)",\s*"[^"]+",\s*"(\w+)",\s*(-?[\d.]+),\s*(-?[\d.]+)'
for m in re.finditer(pattern, DATA.read_text()):
    g = [v for v in m.groups() if v is not None]
    places[g[0]] = to_map(g[1], float(g[2]), float(g[3]))

C = 3  # a road cell
def coarse(a, how): return how(a[:H // C * C, :W // C * C].reshape(H // C, C, W // C, C), axis=(1, 3))
cost = 1 + 7 * coarse(mountain.astype(float), np.mean) + 1.2 * np.clip(noise((H // C, W // C), 6, 3), -.6, 2)
cost = np.maximum(cost, .35) + 30 * coarse((~land).astype(float), np.mean) + 14 * coarse(water.astype(float), np.mean) + 2 * coarse(river_cells.astype(float), np.max)
def routes(listing, cost, reuse, clean):
    drawn, out = np.zeros(cost.shape, bool), []
    for group in listing.replace("\n", "|").split("|"):
        stops = group.split()
        for a, b in zip(stops, stops[1:]):
            if a not in places or b not in places: print("NO PLACE", a if a not in places else b); continue
            (x0, y0), (x1, y1) = places[a], places[b]
            path, _ = route_through_array(np.where(drawn, cost * reuse, cost), (int(y0) // C, int(x0) // C), (int(y1) // C, int(x1) // C), geometric=True)
            # Draw only what is not a road yet.
            piece = []
            for k, (j, i) in enumerate(path):
                piece.append((i, j))
                if drawn[j, i]:
                    if len(piece) > 2: out.append(piece)
                    piece = [(i, j)]
            if len(piece) > 1: out.append(piece)
            for j, i in path: drawn[j, i] = True
    lines = [simplify(smooth(np.array(c, float) * C + C / 2, clean), .3) for c in out]
    return lines, drawn
def join_roads(lines):
    """Smoothing moves a trunk road away from the original grid junction.
    Reconnect branch ends to the earlier road, within one grid cell only.
    Work at output precision so rebuilding from the packed lines gives the same result.
    """
    joined = []
    for line in lines:
        road = np.round(line, 1)
        if joined:
            starts = np.concatenate([r[:-1] for r in joined])
            steps = np.concatenate([np.diff(r, axis=0) for r in joined])
            length2 = (steps * steps).sum(axis=1)
            for end in (0, -1):
                along = ((road[end] - starts) * steps).sum(axis=1) / np.maximum(length2, .01)
                points = starts + steps * np.clip(along, 0, 1)[:, None]
                distance2 = ((points - road[end]) ** 2).sum(axis=1)
                i = distance2.argmin()
                if distance2[i] < C ** 2:
                    road[end] = np.round(points[i], 1)
        joined.append(road)
    return joined

roads, road_cells = routes(ROADS, cost, .25, 1.6)
roads = join_roads(roads)
offshore = nd.distance_transform_edt(~land)
sea_cost = 1 + 60 * coarse(land.astype(float), np.mean) + 5 * np.exp(-coarse(offshore, np.mean) / 14)
ships, _ = routes(SHIPS, sea_cost, .6, 7)

# ---------- What stands where, for the little trees and peaks (cells of 4) ----------
G = 4
busy = np.zeros((H, W), bool)
busy[:H // C * C, :W // C * C] = np.kron(road_cells, np.ones((C, C), bool))
busy |= nd.binary_dilation(water | river_cells, iterations=2)
for x, y in places.values():
    a, b = int(y), int(x)
    busy[a - 5:a + 6, b - 5:b + 6] |= np.hypot(*np.mgrid[-5:6, -5:6]) < 5
def cells(a): return a[G // 2::G, G // 2::G]
ground = np.where(cells(inland) > 2.5, cells(label) + 1, 0) * 3
ground += np.where(ground > 0, np.where(cells(mountain), 1, np.where(cells(busy), 2, 0)), 0)
flat = ground.ravel(); edges = np.flatnonzero(np.diff(flat)) + 1
starts = np.r_[0, edges]; lengths = np.diff(np.r_[starts, len(flat)])
def base36(n):
    digits = ""
    while True:
        n, d = divmod(n, 36); digits = "0123456789abcdefghijklmnopqrstuvwxyz"[d] + digits
        if not n: return digits
ground_text = " ".join(base36(int(flat[a])) + ("" if n == 1 else "." + base36(int(n))) for a, n in zip(starts, lengths))

# ---------- Write ----------
def pack(line):
    """Tenths of a unit, each point relative to the one before."""
    q = np.round(np.asarray(line) * 10).astype(int)
    return " ".join(map(str, np.vstack([q[:1], np.diff(q, axis=0)]).ravel()))
regions = {}
for i, name in enumerate(REGIONS):
    window = around(i, 1)
    mask = label[window] == i
    a, b = window
    deep = nd.distance_transform_edt(mask)
    j, k = np.unravel_index(deep.argmax(), deep.shape)
    gaps = np.flatnonzero(~mask[j])  # the name goes to the middle of the land at its widest
    left, right = gaps[gaps < k].max(), gaps[gaps > k].min()
    regions[name] = [int(v) for v in (b.start + (left + right) / 2, a.start + j, right - left, b.start + 1, a.start + 1, b.stop - 1, a.stop - 1)]
out = f"""/**
 * Generated by scripts/world-map/build.py: do not edit. Lines are tenths of a map unit, each point relative to the one
 * before it (read with worldMap.ts).
 */
export const MAP_SIZE = {{ width: {W}, height: {H} }} as const;

/** Game coordinates (x to the north, y to the west) to the map: `left - y * scale`, `top - x * scale`. */
export const FRAMES = {json.dumps({k: dict(scale=round(s, 5), left=round(x, 1), top=round(y, 1)) for k, (s, x, y) in FRAMES.items()})} as const;

/** In the order the numbers of LINES and GROUND use: [name x, name y, room for it, left, top, right, bottom]. */
export const REGION_SHAPES = {json.dumps(regions)} as const;

/** Each line lies between two regions (-1: the sea). */
export const LINES: readonly (readonly [number, number, string])[] = {json.dumps([[a, b, pack(c)] for (a, b), c in chains])};

export const LAKES: readonly string[] = {json.dumps([pack(c) for c in lakes])};
export const RIVERS: readonly string[] = {json.dumps([pack(c) for c in rivers])};
export const ROADS: readonly string[] = {json.dumps([pack(c) for c in roads])};
export const SHIPS: readonly string[] = {json.dumps([pack(c) for c in ships])};

/** Cells of {G} units in rows, `value.count` in base 36. Value: (region + 1) * 3, plus 1 for mountains, 2 for keep clear. */
export const GROUND = {{ cell: {G}, columns: {W // G}, data: {json.dumps(ground_text)} }} as const;
"""
OUT.write_text(out)
print("KB", len(out) // 1024, "ground", len(ground_text) // 1024, "roads", len(roads))
if len(sys.argv) > 3:
    np.savez(sys.argv[3], label=label, mountain=mountain, water=water)
