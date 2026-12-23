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

// ---------- Liederliste und Suche ----------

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

const suchtexte = new Map(LIEDER.map((lied) => [lied, vereinfache(lied.titel + " " + lied.text)]));

function zeigeListe() {
  const gesucht = vereinfache($("suche").value);
  const treffer = LIEDER
    .filter((lied) => suchtexte.get(lied).includes(gesucht))
    .sort((a, b) => a.titel.localeCompare(b.titel, "de"));

  $("liste").replaceChildren(...treffer.map((lied) => {
    const link = document.createElement("a");
    link.href = "#lied/" + lied.id;
    link.textContent = lied.titel;
    const zeile = document.createElement("li");
    zeile.append(link);
    return zeile;
  }));
  $("keine-treffer").hidden = treffer.length > 0;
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

function zeigeLied() {
  const halbtoene = einstellungen.transponiert[aktuellesLied.id] || 0;
  const tonart = neueTonart(aktuellesLied.tonart, halbtoene);
  const akkordName = (akkord) => transponiere(akkord, halbtoene, tonart.mitB);

  $("lied-titel").textContent = aktuellesLied.titel;
  $("lied-text").style.fontSize = einstellungen.schrift + "px";
  $("lied-text").replaceChildren(...aktuellesLied.text.trim().split(/\n\s*\n/).map((strophe) => {
    const absatz = document.createElement("section");
    for (const zeile of strophe.split("\n")) {
      const div = document.createElement("div");
      div.className = "zeile";
      for (const wort of zeile.trim().split(/\s+/)) div.append(baueWort(wort, akkordName), " ");
      absatz.append(div);
    }
    return absatz;
  }));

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

// ---------- Zwischen Liste und Lied wechseln ----------

// Die Adresse bestimmt die Ansicht. Dadurch klappt auch die Zurück-Geste am Handy.
let listenPosition = 0;

function zeigeAnsicht() {
  const id = location.hash.replace("#lied/", "");
  aktuellesLied = LIEDER.find((lied) => lied.id === id) || null;

  $("ansicht-liste").hidden = aktuellesLied !== null;
  $("ansicht-lied").hidden = aktuellesLied === null;
  document.title = aktuellesLied ? aktuellesLied.titel : "Weihnachtslieder";

  if (aktuellesLied) zeigeLied();
  window.scrollTo(0, aktuellesLied ? 0 : listenPosition);
}

// ---------- Knöpfe verbinden ----------

$("suche").addEventListener("input", zeigeListe);
$("liste").addEventListener("click", () => { listenPosition = window.scrollY; });
$("tiefer").addEventListener("click", () => aendereTonart(-1));
$("hoeher").addEventListener("click", () => aendereTonart(1));
$("original").addEventListener("click", () => setzeTonart(0));
$("kleiner").addEventListener("click", () => aendereSchrift(-SCHRIFT.schritt));
$("groesser").addEventListener("click", () => aendereSchrift(SCHRIFT.schritt));
window.addEventListener("hashchange", zeigeAnsicht);

zeigeListe();
zeigeAnsicht();
