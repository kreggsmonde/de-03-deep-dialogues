// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "The Cognitive Traps We Fall Into: Navigating Bias for Smarter Decisions",
    "date": "2026-10-15T18:40:27.346675",
    "duration_sec": 1324.41,
    "duration_min": 22.07,
    "video_file": "podcast_ep1_20261015_182743.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "Die Kunst der Selbstsabotage: Warum wir uns selbst im Weg stehen und wie wir das ändern",
    "date": "2026-10-17T12:04:10.631115",
    "duration_sec": 1498.63,
    "duration_min": 24.98,
    "video_file": "podcast_ep2_20261017_113820.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Die Macht der Gewohnheit: Wie kleine Routinen große Veränderungen bewirken",
    "date": "2026-10-18T05:40:55.656810",
    "duration_sec": 1509.55,
    "duration_min": 25.16,
    "video_file": "podcast_ep3_20261018_051741.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Das Paradox der Wahl: Mehr Optionen, weniger Glück? Psychologische Einblicke in die Entscheidungsfindung",
    "date": "2026-10-19T05:55:43.333544",
    "duration_sec": 1522.1,
    "duration_min": 25.37,
    "video_file": "podcast_ep4_20261019_053203.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "Die Architektur unseres Denkens: Wie wir unsere inneren Überzeugungen neu gestalten",
    "date": "2026-10-20T05:58:48.609272",
    "duration_sec": 1273.39,
    "duration_min": 21.22,
    "video_file": "podcast_ep5_20261020_053531.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "Die Psychologie des Scheiterns: Warum wir Angst davor haben und wie wir es als Sprungbrett nutzen",
    "date": "2026-10-21T05:48:52.596253",
    "duration_sec": 1411.39,
    "duration_min": 23.52,
    "video_file": "podcast_ep6_20261021_053459.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Die unsichtbaren Anker unseres Lebens: Wie limitierende Glaubenssätze unsere Realität formen",
    "date": "2026-10-22T05:59:59.474704",
    "duration_sec": 1308.53,
    "duration_min": 21.81,
    "video_file": "podcast_ep7_20261022_053828.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "Die Kunst der narrativen Konstruktion: Wie unsere Lebensgeschichten unser Sein formen",
    "date": "2026-10-23T05:57:00.351552",
    "duration_sec": 1336.06,
    "duration_min": 22.27,
    "video_file": "podcast_ep8_20261023_053612.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "Die Resilienz des Geistes: Wie wir innere Stärke für stürmische Zeiten aufbauen",
    "date": "2026-10-24T05:30:13.625011",
    "duration_sec": 1420.68,
    "duration_min": 23.68,
    "video_file": "podcast_ep9_20261024_051529.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "Die Kunst des Loslassens: Befreiung von emotionalen Lasten für ein leichteres Leben",
    "date": "2026-10-25T05:48:05.520865",
    "duration_sec": 1413.0,
    "duration_min": 23.55,
    "video_file": "podcast_ep10_20261025_053311.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "Die Weisheit der Stille: Wie bewusste Pausen unsere Wahrnehmung schärfen und Kreativität entfachen",
    "date": "2026-10-26T06:01:23.730348",
    "duration_sec": 1399.58,
    "duration_min": 23.33,
    "video_file": "podcast_ep11_20261026_053819.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "Die Kunst der Selbstreflexion: Den inneren Kompass kalibrieren für authentische Entscheidungen",
    "date": "2026-10-27T06:03:51.227765",
    "duration_sec": 1371.58,
    "duration_min": 22.86,
    "video_file": "podcast_ep12_20261027_055012.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "Die Kunst der inneren Landkarten: Wie wir unsere Wahrnehmung schärfen und die Realität neu gestalten",
    "date": "2026-10-29T06:56:46.325504",
    "duration_sec": 1363.51,
    "duration_min": 22.73,
    "video_file": "podcast_ep13_20261029_063957.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "Die Kunst der inneren Genehmigung: Unabhängigkeit von äußerer Anerkennung meistern",
    "date": "2026-10-30T06:56:41.529884",
    "duration_sec": 1436.23,
    "duration_min": 23.94,
    "video_file": "podcast_ep14_20261030_064000.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "Die Psychologie der Perspektivübernahme: Warum wir die Welt nicht sehen, wie sie ist, sondern wie wir sind",
    "date": "2026-10-31T06:56:23.900491",
    "duration_sec": 1524.62,
    "duration_min": 25.41,
    "video_file": "podcast_ep15_20261031_063025.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "Die Kunst der inneren Entscheidungsfreiheit: Wie wir uns von äußeren Erwartungen lösen und authentisch handeln",
    "date": "2026-11-01T07:18:19.780891",
    "duration_sec": 1308.91,
    "duration_min": 21.82,
    "video_file": "podcast_ep16_20261101_070057.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "Die Kunst der mentalen Alchemie: Blei in Gold verwandeln – Wie wir unsere Denkweise transformieren",
    "date": "2026-11-02T07:19:51.184408",
    "duration_sec": 1312.68,
    "duration_min": 21.88,
    "video_file": "podcast_ep17_20261102_070006.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "Die Kunst der inneren Landkarte: Wie wir unsere Wahrnehmung schärfen und die Realität neu gestalten",
    "date": "2026-11-03T07:41:02.495124",
    "duration_sec": 1390.34,
    "duration_min": 23.17,
    "video_file": "podcast_ep18_20261103_072543.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Die Kunst der kognitiven Ambidextrie: Wie wir Denkstile wechseln, um Probleme tiefer zu durchdringen",
    "date": "2026-11-04T07:28:50.105635",
    "duration_sec": 1341.72,
    "duration_min": 22.36,
    "video_file": "podcast_ep19_20261104_070743.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "Die Kunst der inneren Ausrichtung: Wie wir unseren Fokus schärfen und mentale Klarheit gewinnen",
    "date": "2026-11-05T07:56:49.932404",
    "duration_sec": 1356.65,
    "duration_min": 22.61,
    "video_file": "podcast_ep20_20261105_073622.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "Die Kunst der inneren Monologe: Wie wir unsere Selbstgespräche navigieren und stärken",
    "date": "2026-11-06T07:50:19.966967",
    "duration_sec": 1305.89,
    "duration_min": 21.76,
    "video_file": "podcast_ep21_20261106_073057.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "Die Kunst des klaren Denkens: Den Nebel der Komplexität durchbrechen",
    "date": "2026-11-07T07:04:38.765523",
    "duration_sec": 1293.67,
    "duration_min": 21.56,
    "video_file": "podcast_ep22_20261107_064413.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "Die Kunst der mentalen Entschleunigung: Wie wir im Zeitalter der Hektik innere Ruhe finden",
    "date": "2026-11-08T07:11:43.393181",
    "duration_sec": 1384.03,
    "duration_min": 23.07,
    "video_file": "podcast_ep23_20261108_065048.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "Why We Make Irrational Decisions",
    "date": "2026-11-09T07:43:40.259226",
    "duration_sec": 1396.75,
    "duration_min": 23.28,
    "video_file": "podcast_ep24_20261109_072927.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "Die Kunst der inneren Resonanz: Den eigenen Werten authentisch folgen",
    "date": "2026-11-10T08:08:56.392542",
    "duration_sec": 1353.91,
    "duration_min": 22.57,
    "video_file": "podcast_ep25_20261110_075517.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "Die Illusion der Kontrolle: Warum wir uns ihr hingeben und wie wir wahre Souveränität erlangen",
    "date": "2026-11-11T07:46:42.841314",
    "duration_sec": 1495.54,
    "duration_min": 24.93,
    "video_file": "podcast_ep26_20261111_072339.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "Die Kunst der mentalen Modellbildung: Wie wir uns die Welt erklären und unsere Realität gestalten",
    "date": "2026-11-12T08:13:16.696579",
    "duration_sec": 1353.67,
    "duration_min": 22.56,
    "video_file": "podcast_ep27_20261112_075255.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "Das Spiel der Erwartungen: Wie wir uns von gesellschaftlichem Druck befreien und authentisch leben",
    "date": "2026-11-13T07:47:48.477733",
    "duration_sec": 1420.46,
    "duration_min": 23.67,
    "video_file": "podcast_ep28_20261113_073005.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "The Art of Meaningful Conversation",
    "date": "2026-11-14T07:27:34.926951",
    "duration_sec": 1385.13,
    "duration_min": 23.09,
    "video_file": "podcast_ep29_20261114_071430.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "Die Kunst der mentalen Architektur: Wie wir unsere Denkmuster bewusst gestalten und die Realität neu erschaffen",
    "date": "2026-11-15T07:43:24.279132",
    "duration_sec": 1317.62,
    "duration_min": 21.96,
    "video_file": "podcast_ep30_20261115_072330.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "Die Macht der Imagination: Wie wir mit inneren Bildern unsere Realität gestalten",
    "date": "2026-11-16T07:52:26.342549",
    "duration_sec": 1438.99,
    "duration_min": 23.98,
    "video_file": "podcast_ep31_20261116_072948.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "Die Kunst der inneren Navigation: Kompass statt Karte – Den Weg durch Unsicherheit finden",
    "date": "2026-11-17T08:55:53.859665",
    "duration_sec": 1327.97,
    "duration_min": 22.13,
    "video_file": "podcast_ep32_20261117_084155.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "Die Kunst der mentalen Immunität: Wie wir uns gegen negative Einflüsse wappnen",
    "date": "2026-11-18T08:21:44.695785",
    "duration_sec": 1263.19,
    "duration_min": 21.05,
    "video_file": "podcast_ep33_20261118_080616.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "Die Kunst der mentalen Flexibilität: Wie wir uns dem Wandel hingeben und neue Wege beschreiten",
    "date": "2026-11-19T08:28:52.118905",
    "duration_sec": 1301.59,
    "duration_min": 21.69,
    "video_file": "podcast_ep34_20261119_081253.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "Die Kunst der inneren Alchemie: Blei in Gold verwandeln – Wie wir unsere Denkweise transformieren",
    "date": "2026-11-20T08:14:25.172085",
    "duration_sec": 1519.37,
    "duration_min": 25.32,
    "video_file": "podcast_ep35_20261120_075536.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "Die Kunst der mentalen Gelassenheit: Meistere den Sturm im Inneren",
    "date": "2026-11-21T08:10:15.576854",
    "duration_sec": 1349.88,
    "duration_min": 22.5,
    "video_file": "podcast_ep36_20261121_075337.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "Die Kunst der mentalen Balance: Wie wir innere Stabilität in einer chaotischen Welt finden",
    "date": "2026-11-22T07:55:53.027235",
    "duration_sec": 1364.45,
    "duration_min": 22.74,
    "video_file": "podcast_ep37_20261122_073928.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "Die Kunst der subtilen Überzeugung: Wie wir unsere Argumente unwiderstehlich machen, ohne zu manipulieren",
    "date": "2026-11-23T08:49:08.190635",
    "duration_sec": 1381.34,
    "duration_min": 23.02,
    "video_file": "podcast_ep38_20261123_082736.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "Books That Reshape How We Think",
    "date": "2026-11-24T10:54:13.744969",
    "duration_sec": 1420.37,
    "duration_min": 23.67,
    "video_file": "podcast_ep39_20261124_103541.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "Die Kunst der mentalen Gerüstbauer: Wie wir unsere Überzeugungen stabilisieren und Selbstzweifel abbauen",
    "date": "2026-11-25T09:42:41.209655",
    "duration_sec": 1381.58,
    "duration_min": 23.03,
    "video_file": "podcast_ep40_20261125_092524.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "Die Psychologie der Gewohnheitsschleifen: Wie wir dysfunktionale Muster durchbrechen und bewusste Routinen etablieren",
    "date": "2026-11-26T09:25:17.681123",
    "duration_sec": 1461.6,
    "duration_min": 24.36,
    "video_file": "podcast_ep41_20261126_090244.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "Die Kunst der inneren Landschaftspflege: Den Garten des Geistes kultivieren",
    "date": "2026-11-27T09:42:43.638317",
    "duration_sec": 1453.2,
    "duration_min": 24.22,
    "video_file": "podcast_ep42_20261127_091951.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "Die Kunst der inneren Kompassnadel: Orientierung im Meer der Möglichkeiten finden",
    "date": "2026-11-28T08:51:44.377511",
    "duration_sec": 1338.1,
    "duration_min": 22.3,
    "video_file": "podcast_ep43_20261128_083609.mp4",
    "platform": "None"
  },
  {
    "episode": 44,
    "topic": "Die Kunst der mentalen Entfaltung: Wie wir unser volles Potenzial freisetzen",
    "date": "2026-11-29T08:22:55.815434",
    "duration_sec": 1373.35,
    "duration_min": 22.89,
    "video_file": "podcast_ep44_20261129_081031.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "Die Archäologie des Selbst: Schichten freilegen und verborgene Potenziale entdecken",
    "date": "2026-11-30T09:33:18.771835",
    "duration_sec": 1329.58,
    "duration_min": 22.16,
    "video_file": "podcast_ep45_20261130_091710.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "Navigating Uncertainty in Life",
    "date": "2026-12-01T17:15:39.366037",
    "duration_sec": 1384.01,
    "duration_min": 23.07,
    "video_file": "podcast_ep46_20261201_165320.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "Die Kunst der mentalen Landvermessung: Unser inneres Terrain kartieren und neu gestalten",
    "date": "2026-12-02T22:33:17.847809",
    "duration_sec": 1352.38,
    "duration_min": 22.54,
    "video_file": "podcast_ep47_20261202_221559.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "The Paradox of Choice in the Digital Era",
    "date": "2026-12-04T01:58:41.290298",
    "duration_sec": 1541.62,
    "duration_min": 25.69,
    "video_file": "podcast_ep48_20261204_013734.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "Die Kunst der stillen Rebellion: Wie wir uns von inneren Ketten befreien und authentisch wachsen",
    "date": "2026-12-05T09:00:06.184210",
    "duration_sec": 1380.6,
    "duration_min": 23.01,
    "video_file": "podcast_ep49_20261205_083916.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "Die Kunst der mentalen Resilienz: Innere Stärke im Angesicht ständiger Veränderung",
    "date": "2026-12-06T08:41:07.348467",
    "duration_sec": 1339.99,
    "duration_min": 22.33,
    "video_file": "podcast_ep50_20261206_082447.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "Die Kunst der mentalen Kartografie: Innere Welten erkunden und gestalten",
    "date": "2026-12-07T09:35:11.031471",
    "duration_sec": 1272.58,
    "duration_min": 21.21,
    "video_file": "podcast_ep51_20261207_091610.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "Die Kunst der mentalen Festung: Gedanken als Wächter unserer Realität",
    "date": "2026-12-08T11:46:26.885421",
    "duration_sec": 1253.57,
    "duration_min": 20.89,
    "video_file": "podcast_ep52_20261208_113100.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "Die Kunst der mentalen Ökonomie: Wie wir unsere kognitive Energie klug investieren",
    "date": "2026-12-09T12:31:28.383690",
    "duration_sec": 1303.78,
    "duration_min": 21.73,
    "video_file": "podcast_ep53_20261209_121201.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "Die Kunst der mentalen Ökonomie: Kognitive Energie klug investieren",
    "date": "2026-12-10T15:40:06.279442",
    "duration_sec": 1490.95,
    "duration_min": 24.85,
    "video_file": "podcast_ep54_20261210_152053.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "Die Kunst des bewussten Vergessens: Loslassen, um Raum für Neues zu schaffen",
    "date": "2026-12-11T16:19:18.416942",
    "duration_sec": 1325.45,
    "duration_min": 22.09,
    "video_file": "podcast_ep55_20261211_155824.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "Die Kunst der mentalen Erosion: Wie wir uns selbst untergraben und wie wir das Fundament stärken",
    "date": "2026-12-12T15:27:52.474923",
    "duration_sec": 1438.78,
    "duration_min": 23.98,
    "video_file": "podcast_ep56_20261212_151354.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "Die Kunst der mentalen Archeologie: Schichten unseres Unbewussten freilegen und neu deuten",
    "date": "2026-12-13T14:13:45.496875",
    "duration_sec": 1339.92,
    "duration_min": 22.33,
    "video_file": "podcast_ep57_20261213_140051.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "Die Kunst der inneren Archäologie: Schichten unseres Unbewussten freilegen und neu deuten",
    "date": "2026-12-14T15:21:01.920420",
    "duration_sec": 1347.96,
    "duration_min": 22.47,
    "video_file": "podcast_ep58_20261214_150428.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "Die Kunst der mentalen Tarnung: Wie wir uns vor innerer Selbstsabotage schützen",
    "date": "2026-12-15T20:13:36.534215",
    "duration_sec": 1294.2,
    "duration_min": 21.57,
    "video_file": "podcast_ep59_20261215_195701.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "Die Kunst der inneren Ökonomie: Kognitive Energie klug investieren, statt sie zu verschwenden",
    "date": "2026-12-16T12:16:10.304923",
    "duration_sec": 1359.82,
    "duration_min": 22.66,
    "video_file": "podcast_ep60_20261216_115945.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "Die Kunst der inneren Stille: Wie wir dem Lärm der Gedanken entkommen und Klarheit finden",
    "date": "2026-12-17T07:02:41.993269",
    "duration_sec": 1472.4,
    "duration_min": 24.54,
    "video_file": "podcast_ep61_20261217_064807.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "Die Kunst des unsichtbaren Segels: Wie wir Widerstände in Rückenwind verwandeln",
    "date": "2026-12-18T06:21:34.579233",
    "duration_sec": 1350.14,
    "duration_min": 22.5,
    "video_file": "podcast_ep62_20261218_060455.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "Die Kunst der mentalen Verankerung: Stabilität in turbulenten Zeiten meistern",
    "date": "2026-12-19T06:03:24.708842",
    "duration_sec": 1292.04,
    "duration_min": 21.53,
    "video_file": "podcast_ep63_20261219_055117.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "Building Unbreakable Focus",
    "date": "2026-12-20T06:00:33.063767",
    "duration_sec": 1534.46,
    "duration_min": 25.57,
    "video_file": "podcast_ep64_20261220_054840.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "The Architecture of Good Habits",
    "date": "2026-12-21T06:57:27.779583",
    "duration_sec": 1534.41,
    "duration_min": 25.57,
    "video_file": "podcast_ep65_20261221_064052.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "Die Kunst der mentalen Brückenbauer: Gedankenverbindungen für Klarheit und Wachstum",
    "date": "2026-12-22T07:28:12.193381",
    "duration_sec": 1270.94,
    "duration_min": 21.18,
    "video_file": "podcast_ep66_20261222_071233.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "Die Kunst der selektiven Wahrnehmung: Meistere, worauf dein Geist sich fokussiert",
    "date": "2026-12-23T07:02:59.152202",
    "duration_sec": 1246.85,
    "duration_min": 20.78,
    "video_file": "podcast_ep67_20261223_064753.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "Die Kunst der mentalen Alchemie: Blei in Gold verwandeln – Ihre Gedanken als Werkzeug der Transformation",
    "date": "2026-12-24T07:11:14.013591",
    "duration_sec": 1313.93,
    "duration_min": 21.9,
    "video_file": "podcast_ep68_20261224_065552.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "Die Kunst der mentalen Architekturnutzung: Fundamente für nachhaltigen Erfolg legen",
    "date": "2026-12-25T07:31:43.748301",
    "duration_sec": 1346.11,
    "duration_min": 22.44,
    "video_file": "podcast_ep69_20261225_071511.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "Die Kunst der mentalen Frequenzweiche: Wie wir den Lärm der Ablenkung filtern und tiefen Fokus kultivieren",
    "date": "2026-12-26T07:13:44.637211",
    "duration_sec": 1366.68,
    "duration_min": 22.78,
    "video_file": "podcast_ep70_20261226_065337.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "Die Kunst der mentalen Geräuschunterdrückung: Lärm filtern, Fokus schärfen, innere Ruhe finden",
    "date": "2026-12-27T07:02:29.553062",
    "duration_sec": 1434.96,
    "duration_min": 23.92,
    "video_file": "podcast_ep71_20261227_064547.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "Die Kunst der mentalen Zeitreise: Die Vergangenheit verstehen und die Zukunft gestalten",
    "date": "2026-12-28T07:54:54.117734",
    "duration_sec": 1367.02,
    "duration_min": 22.78,
    "video_file": "podcast_ep72_20261228_073744.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "Die Kunst der mentalen Filterung: Den ständigen Informationsfluss zähmen und Klarheit gewinnen",
    "date": "2026-12-29T08:09:40.184156",
    "duration_sec": 1351.25,
    "duration_min": 22.52,
    "video_file": "podcast_ep73_20261229_074950.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "Die Kunst der mentalen Tarnung: Gedanken als Schutzschild vor Selbstsabotage",
    "date": "2026-12-30T07:46:33.685468",
    "duration_sec": 1343.26,
    "duration_min": 22.39,
    "video_file": "podcast_ep74_20261230_073048.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "Die Kunst der mentalen Entschlackung: Ballast abwerfen für mehr Klarheit und Tatkraft",
    "date": "2026-12-31T07:54:25.804707",
    "duration_sec": 1501.54,
    "duration_min": 25.03,
    "video_file": "podcast_ep75_20261231_073456.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "Die Kunst der inneren Gelassenheit: Meistere den Sturm, finde deinen Anker",
    "date": "2027-01-01T08:04:07.677715",
    "duration_sec": 1360.54,
    "duration_min": 22.68,
    "video_file": "podcast_ep76_20270101_074805.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "Die Kunst der mentalen Entkopplung: Die Freiheit, sich nicht identifizieren zu müssen",
    "date": "2027-01-02T07:40:44.972289",
    "duration_sec": 1462.94,
    "duration_min": 24.38,
    "video_file": "podcast_ep77_20270102_072404.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
