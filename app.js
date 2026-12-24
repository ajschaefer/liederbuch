/*
  DIE BEDIENUNG
  Verbindet Lieder (songs.js) und Akkordrechner (chords.js) mit dem Bildschirm.
*/

const $ = (id) => document.getElementById(id);

// ---------- Einstellungen, die sich das Handy merkt ----------

const SPEICHERNAME = "liederbuch";
const SCHRIFT = { min: 14, max: 36, schritt: 2 };

// Neue Einstellungen (z. B. Favoriten) einfach hier ergänzen.
const einstellungen = { schrift: 20, transponiert: {} };

try {
  Object.assign(einstellungen, JSON.parse(localStorage.getItem(SPEICHERNAME)));
} catch { /* Speicher gesperrt oder leer: dann gelten die Startwerte */ }

function merken() {
  try {
    localStorage.setItem(SPEICHERNAME, JSON.stringify(einstellungen));
  } catch { /* Ohne Speicher läuft die App trotzdem, sie merkt sich nur nichts */ }
}

// ---------- Startseite, Suche und Listen ----------

// Macht "Fröhliche", "froehliche" und "frohliche" für die Suche vergleichbar.
function vereinfache(text) {
  return text.toLowerCase()
    .replace(/\[[^\]]*\]/g, "")
    .replace(/['’]/g, "")
    .replace(/ß/g, "ss")
    .replace(/ä|ae/g, "a").replace(/ö|oe/g, "o").replace(/ü|ue/g, "u")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const suchtexte = new Map(LIEDER.map((lied) => [lied, vereinfache([lied.titel, lied.interpret, lied.text].filter(Boolean).join(" "))]));

// "Alle Lieder" steht immer oben, danach folgen die Kategorien aus songs.js.
const LISTEN = [
  { id: "alle", name: "Alle Lieder", lieder: LIEDER },
  ...KATEGORIEN.map((kategorie) => ({
    ...kategorie,
    lieder: LIEDER.filter((lied) => lied.kategorie === kategorie.id),
  })),
];

function baueEintrag(ziel, text, anzahl) {
  const link = document.createElement("a");
  link.href = ziel;
  link.append(element("name", text));
  if (anzahl !== undefined) link.append(element("anzahl", anzahl));
  const zeile = document.createElement("li");
  zeile.append(link);
  return zeile;
}

function baueLiederliste(lieder) {
  return [...lieder]
    .sort((a, b) => a.titel.localeCompare(b.titel, "de"))
    .map((lied) => baueEintrag("#lied/" + lied.id, lied.titel));
}

// Ohne Suchwort zeigt die Startseite die Kategorien, mit Suchwort die Treffer aus allen Liedern.
function zeigeStart() {
  const gesucht = vereinfache($("suche").value);
  const treffer = gesucht ? LIEDER.filter((lied) => suchtexte.get(lied).includes(gesucht)) : [];

  $("kategorien").replaceChildren(...LISTEN.map((liste) =>
    baueEintrag("#liste/" + liste.id, liste.name, liste.lieder.length)));
  $("treffer").replaceChildren(...baueLiederliste(treffer));

  $("kategorien").hidden = gesucht !== "";
  $("treffer").hidden = gesucht === "";
  $("keine-treffer").hidden = gesucht === "" || treffer.length > 0;
}

function zeigeListe(liste) {
  $("listen-titel").textContent = liste.name;
  $("liste").replaceChildren(...baueLiederliste(liste.lieder));
}

// ---------- Ein Lied anzeigen ----------

let aktuellesLied = null;

function element(klasse, inhalt = "") {
  const span = document.createElement("span");
  span.className = klasse;
  span.textContent = inhalt;
  return span;
}

// Baut ein Wort. Jeder Akkord sitzt fest über seiner Silbe, auch beim Zeilenumbruch.
function baueWort(wort, akkordName) {
  const span = element("wort-text");
  // "Blät[G]ter" wird zu ["Blät", "G", "ter"]: Text und Akkord wechseln sich ab.
  const teile = wort.split(/\[([^\]]+)\]/);
  if (teile[0]) span.append(teile[0]);
  for (let i = 1; i < teile.length; i += 2) {
    const silbe = element("silbe");
    silbe.append(element("akkord", akkordName(teile[i])), element("text", teile[i + 1] || "\u00a0"));
    span.append(silbe);
  }
  return span;
}

// Baut das Lied mit Text: Strophen mit Akkorden über den Silben.
function baueStrophen(text, akkordName) {
  return text.trim().split(/\n\s*\n/).map((strophe) => {
    const absatz = document.createElement("section");
    for (const zeile of strophe.split("\n")) {
      const div = document.createElement("div");
      div.className = "zeile";
      for (const wort of zeile.trim().split(/\s+/)) div.append(baueWort(wort, akkordName), " ");
      absatz.append(div);
    }
    return absatz;
  });
}

// Baut das Lied ohne Text: Überschriften wie "Refrain" und darunter die Akkorde.
function baueFolge(folge, akkordName) {
  return folge.trim().split(/\n\s*\n/).map((teil) => {
    const absatz = document.createElement("section");
    for (const zeile of teil.split("\n")) {
      if (zeile.endsWith(":")) {
        const titel = document.createElement("h2");
        titel.textContent = zeile.slice(0, -1);
        absatz.append(titel);
      } else {
        const reihe = document.createElement("div");
        reihe.className = "folge";
        for (const akkord of zeile.trim().split(/\s+/)) reihe.append(element("griff", akkordName(akkord)), " ");
        absatz.append(reihe);
      }
    }
    return absatz;
  });
}

function zeigeLied() {
  const halbtoene = einstellungen.transponiert[aktuellesLied.id] || 0;
  const tonart = neueTonart(aktuellesLied.tonart, halbtoene);
  const akkordName = (akkord) => transponiere(akkord, halbtoene, tonart.mitB);

  $("lied-titel").textContent = aktuellesLied.titel;
  $("lied-text").style.fontSize = einstellungen.schrift + "px";
  $("lied-text").replaceChildren(...(aktuellesLied.folge
    ? baueFolge(aktuellesLied.folge, akkordName)
    : baueStrophen(aktuellesLied.text, akkordName)));

  $("lied-interpret").textContent = aktuellesLied.interpret || "";
  $("lied-interpret").hidden = !aktuellesLied.interpret;
  $("lied-hinweis").textContent = aktuellesLied.hinweis || "";
  $("lied-hinweis").hidden = !aktuellesLied.hinweis || halbtoene !== 0; // gilt nur für die Originalgriffe
  $("lied-link").href = aktuellesLied.link || "#";
  $("lied-link").hidden = !aktuellesLied.link;

  const versatz = halbtoene === 0 ? "±0" : (halbtoene > 0 ? "+" : "−") + Math.abs(halbtoene);
  $("tonart").replaceChildren(element("tonart-name", tonart.name), element("tonart-versatz", versatz));
  $("original").disabled = halbtoene === 0;
  $("kleiner").disabled = einstellungen.schrift <= SCHRIFT.min;
  $("groesser").disabled = einstellungen.schrift >= SCHRIFT.max;
}

function aendereTonart(schritt) {
  const bisher = einstellungen.transponiert[aktuellesLied.id] || 0;
  // Zwölf Halbtöne sind eine Oktave, dann ist man wieder bei der Originaltonart.
  setzeTonart((bisher + schritt) % 12);
}

function setzeTonart(halbtoene) {
  if (halbtoene === 0) delete einstellungen.transponiert[aktuellesLied.id];
  else einstellungen.transponiert[aktuellesLied.id] = halbtoene;
  merken();
  zeigeLied();
}

function aendereSchrift(schritt) {
  einstellungen.schrift = Math.min(SCHRIFT.max, Math.max(SCHRIFT.min, einstellungen.schrift + schritt));
  merken();
  zeigeLied();
}

// ---------- Zwischen den Ansichten wechseln ----------

// Die Adresse bestimmt die Ansicht, dadurch klappt auch die Zurück-Geste am Handy:
//   #liste/kinder    eine Kategorie
//   #lied/kurzname   ein Lied
//   alles andere     die Startseite
let herkunft = { ziel: "#", name: "Start" }; // dorthin führt "Zurück" aus einem Lied
const positionen = {}; // wie weit jede Liste gescrollt war

function zeigeAnsicht() {
  const [art, id] = location.hash.slice(1).split("/");
  const liste = art === "liste" ? LISTEN.find((eintrag) => eintrag.id === id) : null;
  aktuellesLied = (art === "lied" && LIEDER.find((lied) => lied.id === id)) || null;

  $("ansicht-start").hidden = Boolean(liste || aktuellesLied);
  $("ansicht-liste").hidden = !liste;
  $("ansicht-lied").hidden = !aktuellesLied;
  document.title = aktuellesLied ? aktuellesLied.titel : liste ? liste.name : "Liederbuch";

  if (aktuellesLied) {
    $("lied-zurueck").href = herkunft.ziel;
    $("lied-zurueck").textContent = "‹ " + herkunft.name;
    zeigeLied();
  } else if (liste) {
    herkunft = { ziel: location.hash, name: liste.name };
    zeigeListe(liste);
  } else {
    herkunft = { ziel: "#", name: "Start" };
    zeigeStart();
  }
  window.scrollTo(0, aktuellesLied ? 0 : positionen[herkunft.ziel] || 0);
}

// Beim Antippen eines Eintrags die Stelle merken. Eine neu geöffnete Kategorie beginnt oben.
function merkePosition(ereignis) {
  const link = ereignis.target.closest("a");
  if (!link) return;
  positionen[herkunft.ziel] = window.scrollY;
  delete positionen[link.hash];
}

// ---------- Knöpfe verbinden ----------

$("suche").addEventListener("input", zeigeStart);
for (const id of ["kategorien", "treffer", "liste"]) $(id).addEventListener("click", merkePosition);
$("tiefer").addEventListener("click", () => aendereTonart(-1));
$("hoeher").addEventListener("click", () => aendereTonart(1));
$("original").addEventListener("click", () => setzeTonart(0));
$("kleiner").addEventListener("click", () => aendereSchrift(-SCHRIFT.schritt));
$("groesser").addEventListener("click", () => aendereSchrift(SCHRIFT.schritt));
window.addEventListener("hashchange", zeigeAnsicht);

zeigeAnsicht();
