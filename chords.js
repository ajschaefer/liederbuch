/*
  DER AKKORDRECHNER
  Verschiebt Akkorde um Halbtöne und schreibt sie auf Deutsch (H statt B, B statt Bb).
  Er weiß nichts von Knöpfen oder vom Bildschirm. Griffbilder und Kapodaster
  können später dieselben Funktionen benutzen.
*/

// Die zwölf Töne, einmal mit Kreuzen und einmal mit b geschrieben.
const TOENE_KREUZ = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "H"];
const TOENE_B     = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "B", "H"];

// In diesen Tonarten schreibt man mit b, in allen anderen mit Kreuz.
const B_TONARTEN = ["F", "B", "Eb", "Ab", "Db", "Dm", "Gm", "Cm", "Fm", "Bm", "Ebm"];

// Zerlegt einen Akkord: "F#m7/C#" wird zu Grundton F#, Zusatz m7, Basston C#.
const AKKORD_MUSTER = /^([A-H][#b]?)([^/]*)(?:\/([A-H][#b]?))?$/;

function tonNummer(ton) {
  const stamm = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 10, H: 11 }[ton[0]];
  if (ton === "Bb") return 10; // internationale Schreibweise, gleicher Ton wie das deutsche B
  const vorzeichen = ton[1] === "#" ? 1 : ton[1] === "b" ? -1 : 0;
  return (stamm + vorzeichen + 12) % 12;
}

function transponiere(akkord, halbtoene, mitB) {
  const teile = akkord.match(AKKORD_MUSTER);
  if (!teile) return akkord; // Unbekanntes bleibt unverändert stehen
  const [, grundton, zusatz, bass] = teile;
  const namen = mitB ? TOENE_B : TOENE_KREUZ;
  const verschiebe = (ton) => namen[(((tonNummer(ton) + halbtoene) % 12) + 12) % 12];
  return verschiebe(grundton) + zusatz + (bass ? "/" + verschiebe(bass) : "");
}

// Liefert die neue Tonart und ob ihre Akkorde mit b geschrieben werden.
function neueTonart(tonart, halbtoene) {
  const mitBGeschrieben = transponiere(tonart, halbtoene, true);
  const mitB = B_TONARTEN.includes(mitBGeschrieben);
  return { name: mitB ? mitBGeschrieben : transponiere(tonart, halbtoene, false), mitB };
}
