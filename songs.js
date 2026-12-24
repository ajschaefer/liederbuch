/*
  DEIN LIEDERBUCH
  Nur in dieser Datei stehen Lieder. So ist ein Lied aufgebaut:

    id         Kurzname ohne Leerzeichen und Umlaute, darf nur einmal vorkommen
    titel      So steht das Lied in der Liste
    kategorie  Die id einer Kategorie aus KATEGORIEN, z. B. "kinder"
    tonart     Grundtonart, z. B. "G" oder "Am"
    text       Der Liedtext zwischen zwei `-Zeichen

  Akkorde stehen in eckigen Klammern direkt vor der Silbe: Blät[G]ter
  Eine Leerzeile beginnt eine neue Strophe.
  Bei neueren Songs ist der Text geschützt. Sie haben statt "text":

    folge      Nur die Akkorde. Eine Zeile mit : am Ende ist eine Überschrift.
    interpret  Wer das Lied singt
    link       Die Seite mit dem Songtext
    hinweis    Freiwillig, z. B. zum Kapodaster

  Schreibweise deutsch: H7 (nicht B7), B (nicht Bb). Sonst C#, F#, Eb, Ab.
*/

// Die Kategorien der Startseite, in dieser Reihenfolge. Neue einfach hier ergänzen.
const KATEGORIEN = [
  { id: "weihnachten", name: "Weihnachtslieder" },
  { id: "kinder", name: "Kinderlieder" },
  { id: "volk", name: "Volkslieder" },
  { id: "folk", name: "Folk & Gospel" },
  { id: "pop", name: "Pop & Rock" },
];

const LIEDER = [

  {
    id: "alle-jahre-wieder",
    titel: "Alle Jahre wieder",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Alle Jahre wie[A7]der
[D]kommt das [G]Christus[A7]kind
[D]auf die [G]Erde [D]nie[A7]der,
[D]wo wir [A7]Menschen [D]sind.

[D]Kehrt mit seinem Se[A7]gen
[D]ein in [G]jedes [A7]Haus,
[D]geht auf [G]allen [D]We[A7]gen
[D]mit uns [A7]ein und [D]aus.

[D]Ist auch mir zur Sei[A7]te,
[D]still und [G]uner[A7]kannt,
[D]dass es [G]treu mich [D]lei[A7]te
[D]an der [A7]lieben [D]Hand.
`
  },

  {
    id: "am-weihnachtsbaum",
    titel: "Am Weihnachtsbaum die Lichter brennen",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Am Weihnachtsbaum die Lichter brennen,
wie glänzt er [A7]festlich, lieb und [D]mild,
als spräch' er: [G]Wollt in mir er[D]kennen
getreuer [A7]Hoffnung stilles [D]Bild!

[D]Die Kinder stehn mit hellen Blicken,
das Auge [A7]lacht, es lacht das [D]Herz;
o fröhlich', [G]seliges Ent[D]zücken!
Die Alten [A7]schauen himmel[D]wärts.

[D]Zwei Engel sind hereingetreten,
kein Auge [A7]hat sie kommen [D]sehn;
sie gehn zum [G]Weihnachtstisch und [D]beten
und wenden [A7]wieder sich und [D]gehn.
`
  },

  {
    id: "der-christbaum",
    titel: "Der Christbaum ist der schönste Baum",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
Der [G]Christbaum [D7]ist der [G]schönste Baum,
den wir auf [C]Erden [G]ken[D7]nen.
Im [G]Garten [C]klein, im engsten Raum,
wie [D7]lieblich blüht der [G]Wunderbaum,
wenn [C]seine [G]Lichter brennen,
wenn seine Lichter brennen, ja [D7]bren[G]nen.

Denn [G]sieh, in [D7]dieser [G]Wundernacht
ist einst der [C]Herr ge[G]bo[D7]ren,
der [G]Heiland, [C]der uns selig macht.
Hätt' [D7]er den Himmel [G]nicht gebracht,
wär' [C]alle [G]Welt verloren,
wär' alle Welt verloren, ver[D7]lo[G]ren.

Doch [G]nun ist [D7]Freud' und [G]Seligkeit,
ist jede [C]Nacht voll [G]Ker[D7]zen.
Auch [G]dir, mein [C]Kind, ist das bereit't,
dein [D7]Jesus schenkt dir [G]alles heut',
gern [C]wohnt er [G]dir im Herzen,
gern wohnt er dir im Herzen, im [D7]Her[G]zen.
`
  },

  {
    id: "es-ist-ein-ros-entsprungen",
    titel: "Es ist ein Ros entsprungen",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Es ist ein [C]Ros ent[G]sprungen
[C]aus ei[D7]ner Wurzel [G]zart,
wie uns die [C]Alten [G]sungen,
[C]von Jes[D7]se kam die [G]Art
und [D]hat ein [Em]Blümlein [D]bracht
[G]mitten im [C]kalten [G]Winter
[C]wohl zu [D7]der halben [G]Nacht.

[G]Das Blümlein, [C]das ich [G]meine,
[C]davon [D7]Jesaja [G]sagt,
hat uns ge[C]bracht al[G]leine
[C]Marie, [D7]die reine [G]Magd.
Aus [D]Gottes [Em]ew'gem [D]Rat
[G]hat sie ein [C]Kind ge[G]boren
[C]wohl zu [D7]der halben [G]Nacht.

[G]Das Blüme[C]lein so [G]kleine,
[C]das duf[D7]tet uns so [G]süß;
mit seinem [C]hellen [G]Scheine
[C]vertreibt's [D7]die Finster[G]nis.
Wahr' [D]Mensch und [Em]wahrer [D]Gott,
[G]hilft uns aus [C]allem [G]Leide,
[C]rettet [D7]von Sünd' und [G]Tod.
`
  },

  {
    id: "froehliche-weihnacht-ueberall",
    titel: "Fröhliche Weihnacht überall",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
[D7]Weihnachtston, [G]Weihnachtsbaum,
[D7]Weihnachts[G]duft in [D7]jedem Raum!
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.

[D7]Darum alle [G]stimmet
[C]in den Jubelton,
[D7]denn es kommt das [G]Licht der Welt
von des Va[D7]ters [G]Thron.

[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
[D7]Weihnachtston, [G]Weihnachtsbaum,
[D7]Weihnachts[G]duft in [D7]jedem Raum!
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.

[D7]Licht auf dunklem [G]Wege,
[C]unser Licht bist du;
[D7]denn du führst, die [G]dir vertraun,
ein zur sel'[D7]gen [G]Ruh'.

[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
[D7]Weihnachtston, [G]Weihnachtsbaum,
[D7]Weihnachts[G]duft in [D7]jedem Raum!
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.

[D7]Was wir andern [G]taten,
[C]sei getan für dich,
[D7]dass bekennen [G]jeder muss:
Christkind kam [D7]für [G]mich.

[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
[D7]Weihnachtston, [G]Weihnachtsbaum,
[D7]Weihnachts[G]duft in [D7]jedem Raum!
[G]Fröhliche Weihnacht überall
tönet durch die Lüfte [D7]froher [G]Schall.
`
  },

  {
    id: "ihr-kinderlein-kommet",
    titel: "Ihr Kinderlein, kommet",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Ihr Kinderlein, kommet, o [A7]kommet doch [D]all,
zur Krippe her kommet in [A7]Bethlehems [D]Stall
und [A7]seht, was in dieser hoch[D]heiligen [G]Nacht
der [D]Vater im Himmel für [A7]Freude uns [D]macht!

[D]O seht in der Krippe im [A7]nächtlichen [D]Stall,
seht hier bei des Lichtleins hell[A7]glänzendem [D]Strahl
in [A7]reinlichen Windeln das [D]himmlische [G]Kind,
viel [D]schöner und holder, als [A7]Engelein [D]sind.

[D]Da liegt es, das Kindlein, auf [A7]Heu und auf [D]Stroh,
Maria und Josef be[A7]trachten es [D]froh.
Die [A7]redlichen Hirten knien [D]betend da[G]vor,
hoch [D]oben schwebt jubelnd der [A7]Engelein [D]Chor.
`
  },

  {
    id: "jingle-bells",
    titel: "Jingle Bells",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Dashing through the snow
in a one-horse open [C]sleigh,
o'er the fields we [D7]go,
laughing all the [G]way.
Bells on bobtail ring,
making spirits [C]bright,
what fun it is to [D7]ride and sing
a sleighing song to[G]night!

[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [A7]one-horse open [D7]sleigh, hey!
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [D7]one-horse open [G]sleigh!

[G]A day or two ago
I thought I'd take a [C]ride,
and soon Miss Fannie [D7]Bright
was seated by my [G]side.
The horse was lean and lank,
misfortune seemed his [C]lot,
he got into a [D7]drifted bank
and then we got up[G]sot.

[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [A7]one-horse open [D7]sleigh, hey!
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [D7]one-horse open [G]sleigh!
`
  },

  {
    id: "josef-lieber-josef-mein",
    titel: "Josef, lieber Josef mein",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Josef, lieber Josef mein,
hilf mir wiegen mein Kindelein.
[A7]Gott, der wird dein Lohner sein
im [D]Himmelreich, der [A7]Jungfrau Sohn Ma[D]ria.
Eia! Eia!

[D]Gerne, liebe Maria mein,
helf' ich dir wiegen das Kindelein.
[A7]Gott, der wird mein Lohner sein
im [D]Himmelreich, der [A7]Jungfrau Sohn Ma[D]ria.
Eia! Eia!

[D]Freu dich nun, o Christenschar,
der himmlische König klar
[A7]nahm die Menschheit offenbar,
den [D]uns gebar die [A7]reine Magd Ma[D]ria.
Eia! Eia!
`
  },

  {
    id: "kling-gloeckchen",
    titel: "Kling, Glöckchen, klingelingeling",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!
[A7]Lasst mich ein, ihr Kinder,
ist so kalt der Win[D]ter,
[E7]öffnet mir die [A]Türen,
[E7]lasst mich nicht erfrie[A]ren!
[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!

[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!
[A7]Mädchen, hört, und Bübchen,
macht mir auf das Stüb[D]chen,
[E7]bring' euch viele [A]Gaben,
[E7]sollt euch dran erla[A]ben!
[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!

[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!
[A7]Hell erglühn die Kerzen,
öffnet mir die Her[D]zen,
[E7]will drin wohnen [A]fröhlich,
[E7]frommes Kind, wie se[A]lig!
[D]Kling, Glöckchen, klingelingeling,
[A7]kling, Glöckchen, [D]kling!
`
  },

  {
    id: "kommet-ihr-hirten",
    titel: "Kommet, ihr Hirten",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Kommet, ihr Hirten, ihr Männer [D7]und [G]Fraun,
kommet, das liebliche Kindlein [D7]zu [G]schaun!
Christus, der Herr, ist heute ge[D7]boren,
[G]den Gott zum Heiland euch hat er[D7]koren.
[G]Fürchtet [D7]euch [G]nicht!

[G]Lasset uns sehen in Bethle[D7]hems [G]Stall,
was uns verheißen der himmli[D7]sche [G]Schall!
Was wir dort finden, lasset uns [D7]künden,
[G]lasset uns preisen in frommen [D7]Weisen:
[G]Halle[D7]lu[G]ja!

[G]Wahrlich, die Engel verkündi[D7]gen [G]heut
Bethlehems Hirtenvolk gar gro[D7]ße [G]Freud:
Nun soll es werden Friede auf [D7]Erden,
[G]den Menschen allen ein Wohlge[D7]fallen:
[G]Ehre [D7]sei [G]Gott!
`
  },

  {
    id: "lasst-uns-froh-und-munter-sein",
    titel: "Lasst uns froh und munter sein",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Lasst uns froh und munter sein
[A7]und uns recht von Herzen freun!
[D]Lustig, lustig, traleralera!
Bald ist Nikolausa[A7]bend da,
[D]bald ist Nikolausa[A7]bend [D]da!

[D]Dann stell' ich den Teller auf,
[A7]Nik'laus legt gewiss was drauf.
[D]Lustig, lustig, traleralera!
Bald ist Nikolausa[A7]bend da,
[D]bald ist Nikolausa[A7]bend [D]da!

[D]Wenn ich schlaf', dann träume ich:
[A7]Jetzt bringt Nik'laus was für mich.
[D]Lustig, lustig, traleralera!
Bald ist Nikolausa[A7]bend da,
[D]bald ist Nikolausa[A7]bend [D]da!
`
  },

  {
    id: "leise-rieselt-der-schnee",
    titel: "Leise rieselt der Schnee",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Leise rieselt der Schnee,
[C]still und starr liegt der [G]See,
[D7]weihnachtlich glänzet der [G]Wald:
[Am]Freue dich, [D7]Christkind kommt [G]bald!

[G]In den Herzen ist's warm,
[C]still schweigt Kummer und [G]Harm,
[D7]Sorge des Lebens ver[G]hallt:
[Am]Freue dich, [D7]Christkind kommt [G]bald!

[G]Bald ist heilige Nacht,
[C]Chor der Engel er[G]wacht,
[D7]horch nur, wie lieblich es [G]schallt:
[Am]Freue dich, [D7]Christkind kommt [G]bald!
`
  },

  {
    id: "macht-hoch-die-tuer",
    titel: "Macht hoch die Tür",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Macht hoch die Tür, die Tor macht [A7]weit;
es kommt der [D]Herr der [A7]Herrlich[D]keit,
ein [A7]König [D]aller [E7]König[A]reich,
ein [D]Heiland aller [E7]Welt zu[A]gleich,
der [G]Heil und Leben mit sich [D]bringt;
der[G]halben jauchzt, mit Freuden [D]singt:
Gelobet [G]sei mein [A]Gott,
mein [G]Schöpfer [A7]reich von [D]Rat.

[D]Er ist gerecht, ein Helfer [A7]wert;
Sanftmütig[D]keit ist [A7]sein Ge[D]fährt,
sein [A7]Königs[D]kron' ist [E7]Heilig[A]keit,
sein [D]Zepter ist Barm[E7]herzig[A]keit;
all [G]unsre Not zum End' er [D]bringt,
der[G]halben jauchzt, mit Freuden [D]singt:
Gelobet [G]sei mein [A]Gott,
mein [G]Heiland [A7]groß von [D]Tat.

[D]Komm, o mein Heiland Jesu [A7]Christ,
meins Herzens [D]Tür dir [A7]offen [D]ist.
Ach [A7]zieh mit [D]deiner [E7]Gnade [A]ein,
dein [D]Freundlichkeit auch [E7]uns er[A]schein.
Dein [G]Heil'ger Geist uns führ und [D]leit
den [G]Weg zur ew'gen Selig[D]keit.
Dem Namen [G]dein, o [A]Herr,
sei [G]ewig [A7]Preis und [D]Ehr.
`
  },

  {
    id: "morgen-kommt-der-weihnachtsmann",
    titel: "Morgen kommt der Weihnachtsmann",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Morgen kommt der [G]Weihnachts[D]mann,
[G]kommt mit [D]seinen [A7]Ga[D]ben.
Trommel, [G]Pfeifen [D]und Ge[A7]wehr,
[D]Fahn' und [G]Säbel [D]und noch [A7]mehr,
[D]ja, ein ganzes [G]Krieges[D]heer
[G]möcht' ich [D]gerne [A7]ha[D]ben!

[D]Bring uns, lieber [G]Weihnachts[D]mann,
[G]bring auch [D]morgen, [A7]brin[D]ge
Muske[G]tier und [D]Grena[A7]dier,
[D]Zottel[G]bär und [D]Panther[A7]tier,
[D]Ross und Esel, [G]Schaf und [D]Stier,
[G]lauter [D]schöne [A7]Din[D]ge!

[D]Doch du weißt ja [G]unsern [D]Wunsch,
[G]kennst ja [D]unsre [A7]Her[D]zen.
Kinder, [G]Vater [D]und Ma[A7]ma,
[D]auch so[G]gar der [D]Großpa[A7]pa,
[D]alle, alle [G]sind wir [D]da,
[G]warten [D]dein mit [A7]Schmer[D]zen.
`
  },

  {
    id: "morgen-kinder-wirds-was-geben",
    titel: "Morgen, Kinder, wird's was geben",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
[G]Morgen, Kinder, [D7]wird's was [G]geben,
morgen werden [D7]wir uns [G]freun!
Welch ein Jubel, [D7]welch ein [G]Leben
wird in unserm [D7]Hause [G]sein!
Einmal [C]werden wir noch [G]wach,
heißa, [C]dann ist [D7]Weihnachts[G]tag!

[G]Wie wird dann die [D7]Stube [G]glänzen
von der großen [D7]Lichter[G]zahl,
schöner als bei [D7]frohen [G]Tänzen
ein geputzter [D7]Kronen[G]saal!
Wisst ihr [C]noch, wie vor'ges [G]Jahr
es am [C]Heil'gen [D7]Abend [G]war?

[G]Welch ein schöner [D7]Tag ist [G]morgen!
Neue Freude [D7]hoffen [G]wir.
Unsre guten [D7]Eltern [G]sorgen
lange, lange [D7]schon da[G]für.
O ge[C]wiss, wer sie nicht [G]ehrt,
ist der [C]ganzen [D7]Lust nicht [G]wert.
`
  },

  {
    id: "o-du-froehliche",
    titel: "O du fröhliche",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]O [G]du [D]fröhliche, o [G]du [D]selige,
gnaden[E7]bringende [A]Weih[E7]nachts[A]zeit!
[A7]Welt ging verloren, [D]Christ ist geboren:
[G]Freue, freue [D]dich, o Chris[A7]ten[D]heit!

[D]O [G]du [D]fröhliche, o [G]du [D]selige,
gnaden[E7]bringende [A]Weih[E7]nachts[A]zeit!
[A7]Christ ist erschienen, [D]uns zu versühnen:
[G]Freue, freue [D]dich, o Chris[A7]ten[D]heit!

[D]O [G]du [D]fröhliche, o [G]du [D]selige,
gnaden[E7]bringende [A]Weih[E7]nachts[A]zeit!
[A7]Himmlische Heere [D]jauchzen dir Ehre:
[G]Freue, freue [D]dich, o Chris[A7]ten[D]heit!
`
  },

  {
    id: "o-tannenbaum",
    titel: "O Tannenbaum",
    kategorie: "weihnachten",
    tonart: "G",
    text: `
O [G]Tannenbaum, o Tannenbaum,
wie [D7]grün sind deine Blät[G]ter!
Du grünst nicht [C]nur zur [D7]Sommerzeit,
nein, auch im Winter, [G]wenn es schneit.
O Tannenbaum, o Tannenbaum,
wie [D7]grün sind deine Blät[G]ter!

O [G]Tannenbaum, o Tannenbaum,
du [D7]kannst mir sehr gefal[G]len!
Wie oft hat [C]nicht zur [D7]Weihnachtszeit
ein Baum von dir mich [G]hoch erfreut!
O Tannenbaum, o Tannenbaum,
du [D7]kannst mir sehr gefal[G]len!

O [G]Tannenbaum, o Tannenbaum,
dein [D7]Kleid will mich was leh[G]ren:
Die Hoffnung [C]und Be[D7]ständigkeit
gibt Trost und Kraft zu [G]jeder Zeit.
O Tannenbaum, o Tannenbaum,
dein [D7]Kleid will mich was leh[G]ren.
`
  },

  {
    id: "schneefloeckchen-weissroeckchen",
    titel: "Schneeflöckchen, Weißröckchen",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
Schnee[D]flöckchen, Weiß[A7]röckchen,
wann kommst du ge[D]schneit?
Du wohnst in den [A7]Wolken,
dein [D]Weg ist [A7]so [D]weit.

Komm, [D]setz dich ans [A7]Fenster,
du lieblicher [D]Stern,
malst Blumen und [A7]Blätter,
wir [D]haben [A7]dich [D]gern.

Schnee[D]flöckchen, Weiß[A7]röckchen,
komm zu uns ins [D]Tal.
Dann baun wir den [A7]Schneemann
und [D]werfen [A7]den [D]Ball.
`
  },

  {
    id: "stille-nacht",
    titel: "Stille Nacht",
    kategorie: "weihnachten",
    tonart: "A",
    text: `
[A]Stille Nacht, heilige Nacht!
[E7]Alles schläft, [A]einsam wacht
[D]nur das traute, hoch[A]heilige Paar.
[D]Holder Knabe im [A]lockigen Haar,
[E7]schlaf in himmlischer [A]Ruh,
schlaf in [E7]himmlischer [A]Ruh.

[A]Stille Nacht, heilige Nacht!
[E7]Hirten erst [A]kundgemacht,
[D]durch der Engel [A]Halleluja
[D]tönt es laut von [A]fern und nah:
[E7]Christ, der Retter, ist [A]da,
Christ, der [E7]Retter, ist [A]da!

[A]Stille Nacht, heilige Nacht!
[E7]Gottes Sohn, [A]o wie lacht
[D]Lieb aus deinem [A]göttlichen Mund,
[D]da uns schlägt die [A]rettende Stund',
[E7]Christ, in deiner Ge[A]burt,
Christ, in [E7]deiner Ge[A]burt.
`
  },

  {
    id: "still-still-still",
    titel: "Still, still, still, weil's Kindlein schlafen will",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Still, still, still, weil's [A7]Kindlein schlafen [D]will.
Ma[A7]ria tut es [D]niedersingen,
[A7]ihre keusche [D]Brust darbringen.
[D]Still, still, still, weil's [A7]Kindlein schlafen [D]will.

[D]Schlaf, schlaf, schlaf, mein [A7]liebes Kindlein, [D]schlaf!
Die [A7]Englein tun schön [D]musizieren,
[A7]vor dem Kripplein [D]jubilieren.
[D]Schlaf, schlaf, schlaf, mein [A7]liebes Kindlein, [D]schlaf!

[D]Groß, groß, groß, die [A7]Lieb' ist über[D]groß!
Gott [A7]hat den Himmels[D]thron verlassen
[A7]und muss reisen [D]auf den Straßen.
[D]Groß, groß, groß, die [A7]Lieb' ist über[D]groß!
`
  },

  {
    id: "suesser-die-glocken-nie-klingen",
    titel: "Süßer die Glocken nie klingen",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Süßer die Glocken nie [A7]klingen
als zu der Weihnachts[D]zeit,
ist, als ob Engelein [G]singen
[D]wieder von [A7]Frieden und [D]Freud',
[A7]wie sie ge[D]sungen in seliger [A7]Nacht,
wie sie ge[D]sungen in seliger [A7]Nacht!
[D]Glocken mit heiligem [G]Klang,
[D]klingt doch die [A7]Erde ent[D]lang!

[D]O wenn die Glocken er[A7]klingen,
schnell sie das Christkindlein [D]hört,
tut sich vom Himmel dann [G]schwingen,
[D]eilet her[A7]nieder zur [D]Erd'.
[A7]Segnet den [D]Vater, die Mutter, das [A7]Kind,
segnet den [D]Vater, die Mutter, das [A7]Kind!
[D]Glocken mit heiligem [G]Klang,
[D]klingt doch die [A7]Erde ent[D]lang!

[D]Klinget mit lieblichem [A7]Schalle
über die Meere noch [D]weit,
dass sich erfreuen doch [G]alle
[D]seliger [A7]Weihnachts[D]zeit.
[A7]Alle auf[D]jauchzen mit einem Ge[A7]sang,
alle auf[D]jauchzen mit einem Ge[A7]sang!
[D]Glocken mit heiligem [G]Klang,
[D]klingt doch die [A7]Erde ent[D]lang!
`
  },

  {
    id: "vom-himmel-hoch",
    titel: "Vom Himmel hoch, da komm ich her",
    kategorie: "weihnachten",
    tonart: "D",
    text: `
[D]Vom [A7]Himmel hoch, da [G]komm [A7]ich [D]her,
ich bring' euch gute [A7]neue [D]Mär;
der [G]guten [A7]Mär bring [G]ich so [A7]viel,
[D]da[A7]von ich [D]singn [G]und sa[A7]gen [D]will.

[D]Euch [A7]ist ein Kindlein [G]heut [A7]ge[D]born
von einer Jungfrau [A7]auser[D]korn,
ein [G]Kinde[A7]lein so [G]zart und [A7]fein,
[D]das [A7]soll eu'r [D]Freud [G]und Won[A7]ne [D]sein.

[D]Des [A7]lasst uns alle [G]fröh[A7]lich [D]sein
und mit den Hirten [A7]gehn hi[D]nein,
zu [G]sehn, was [A7]Gott uns [G]hat be[A7]schert,
[D]mit [A7]seinem [D]lie[G]ben Sohn [A7]ver[D]ehrt.
`
  },

  {
    id: "alle-meine-entchen",
    titel: "Alle meine Entchen",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Alle meine Entchen
[G]schwimmen auf dem [D]See,
[G]schwimmen auf dem [D]See,
[A7]Köpfchen in das [D]Wasser,
[A7]Schwänzchen in die [D]Höh'.

[D]Alle meine Täubchen
[G]gurren auf dem [D]Dach,
[G]gurren auf dem [D]Dach,
[A7]fliegt eins in die [D]Lüfte,
[A7]fliegen alle [D]nach.

[D]Alle meine Hühner
[G]scharren in dem [D]Stroh,
[G]scharren in dem [D]Stroh,
[A7]finden sie ein [D]Körnchen,
[A7]sind sie alle [D]froh.
`
  },

  {
    id: "alle-voegel-sind-schon-da",
    titel: "Alle Vögel sind schon da",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Alle Vögel [G]sind schon [D]da,
[G]alle [D]Vögel, [A7]al[D]le.
Welch ein [A7]Singen, [D]Musi[A7]ziern,
[D]Pfeifen, [A7]Zwitschern, [D]Tiri[A7]liern!
[D]Frühling will nun [G]einmar[D]schiern,
[G]kommt mit [D]Sang und [A7]Schal[D]le.

[D]Wie sie alle [G]lustig [D]sind,
[G]flink und [D]froh sich [A7]re[D]gen!
Amsel, [A7]Drossel, [D]Fink und [A7]Star
[D]und die [A7]ganze [D]Vogel[A7]schar
[D]wünschen dir ein [G]frohes [D]Jahr,
[G]lauter [D]Heil und [A7]Se[D]gen.

[D]Was sie uns ver[G]künden [D]nun,
[G]nehmen [D]wir zu [A7]Her[D]zen:
Wir auch [A7]wollen [D]lustig [A7]sein,
[D]lustig [A7]wie die [D]Vöge[A7]lein,
[D]hier und dort, feld[G]aus, feld[D]ein,
[G]singen, [D]springen, [A7]scher[D]zen.
`
  },

  {
    id: "bruder-jakob",
    titel: "Bruder Jakob",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Bruder Jakob, Bruder Jakob,
schläfst du noch? Schläfst du noch?
Hörst du nicht die Glocken?
Hörst du nicht die Glocken?
Ding [A7]dang [D]dong, ding [A7]dang [D]dong!
`
  },

  {
    id: "haenschen-klein",
    titel: "Hänschen klein",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Hänschen klein [D7]ging allein
[G]in die weite Welt hinein,
Stock und Hut [D7]steht ihm gut,
[G]ist gar [D7]wohlge[G]mut.
[D7]Aber Mutter weinet sehr,
[G]hat ja nun kein Hänschen mehr.
Da besinnt [D7]sich das Kind,
[G]läuft nach [D7]Haus ge[G]schwind.
`
  },

  {
    id: "kuckuck-kuckuck-rufts-aus-dem-wald",
    titel: "Kuckuck, Kuckuck, ruft's aus dem Wald",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Kuckuck, Kuckuck, [D7]ruft's aus dem [G]Wald.
[D7]Lasset uns singen,
[G]tanzen und springen!
Frühling, Frühling [D7]wird es nun [G]bald.

[G]Kuckuck, Kuckuck [D7]lässt nicht sein [G]Schrei'n:
[D7]Komm in die Felder,
[G]Wiesen und Wälder!
Frühling, Frühling, [D7]stelle dich [G]ein!

[G]Kuckuck, Kuckuck, [D7]trefflicher [G]Held!
[D7]Was du gesungen,
[G]ist dir gelungen:
Winter, Winter [D7]räumet das [G]Feld.
`
  },

  {
    id: "summ-summ-summ",
    titel: "Summ, summ, summ",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!
Ei, wir tun dir [D7]nichts zuleide,
[G]flieg nun aus in [D7]Wald und Heide!
[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!

[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!
Such in Blumen, [D7]such in Blümchen
[G]dir ein Tröpfchen, [D7]dir ein Krümchen!
[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!

[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!
Kehre heim mit [D7]reicher Habe,
[G]bau uns manche [D7]volle Wabe!
[G]Summ, [D7]summ, [G]summ!
[D7]Bienchen, summ he[G]rum!
`
  },

  {
    id: "der-kuckuck-und-der-esel",
    titel: "Der Kuckuck und der Esel",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Der Kuckuck und der [A7]Esel,
die hatten großen [D]Streit,
wer wohl am besten [A7]sänge,
wer wohl am besten [D]sänge
zur schönen Maienzeit,
zur schönen [A7]Maien[D]zeit.

[D]Der Kuckuck sprach: „Das [A7]kann ich!“
und fing gleich an zu [D]schrein.
„Ich aber kann es [A7]besser,
ich aber kann es [D]besser!“,
fiel gleich der Esel ein,
fiel gleich der [A7]Esel [D]ein.

[D]Das klang so schön und [A7]lieblich,
so schön von fern und [D]nah.
Sie sangen alle [A7]beide,
sie sangen alle [D]beide:
Kuckuck, kuckuck, i-a,
kuckuck, kuck[A7]uck, i-[D]a!
`
  },

  {
    id: "der-mond-ist-aufgegangen",
    titel: "Der Mond ist aufgegangen",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Der [A7]Mond ist aufgegan[D]gen,
die goldnen [G]Sternlein [A7]pran[D]gen
am Himmel [A7]hell und klar.
[D]Der [A7]Wald steht schwarz und schwei[D]get,
und aus den [G]Wiesen [A7]stei[D]get
der weiße [G]Nebel [A7]wunder[D]bar.

[D]Wie [A7]ist die Welt so stil[D]le
und in der [G]Dämmrung [A7]Hül[D]le
so traulich [A7]und so hold
[D]als [A7]eine stille Kam[D]mer,
wo ihr des [G]Tages [A7]Jam[D]mer
verschlafen [G]und ver[A7]gessen [D]sollt.

[D]Seht [A7]ihr den Mond dort ste[D]hen?
Er ist nur [G]halb zu [A7]se[D]hen
und ist doch [A7]rund und schön.
[D]So [A7]sind wohl manche Sa[D]chen,
die wir ge[G]trost be[A7]la[D]chen,
weil unsre [G]Augen [A7]sie nicht [D]sehn.
`
  },

  {
    id: "fuchs-du-hast-die-gans-gestohlen",
    titel: "Fuchs, du hast die Gans gestohlen",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Fuchs, du hast die Gans gestohlen,
[G]gib sie wieder [D]her,
[G]gib sie wieder [D]her!
[A7]Sonst wird dich der [D]Jäger holen
[A7]mit dem Schießge[D]wehr,
[A7]sonst wird dich der [D]Jäger holen
[A7]mit dem Schießge[D]wehr.

[D]Seine große, lange Flinte
[G]schießt auf dich den [D]Schrot,
[G]schießt auf dich den [D]Schrot,
[A7]dass dich färbt die [D]rote Tinte
[A7]und dann bist du [D]tot,
[A7]dass dich färbt die [D]rote Tinte
[A7]und dann bist du [D]tot.

[D]Liebes Füchslein, lass dir raten,
[G]sei doch nur kein [D]Dieb,
[G]sei doch nur kein [D]Dieb!
[A7]Nimm, du brauchst nicht [D]Gänsebraten,
[A7]mit der Maus vor[D]lieb,
[A7]nimm, du brauchst nicht [D]Gänsebraten,
[A7]mit der Maus vor[D]lieb.
`
  },

  {
    id: "schlaf-kindlein-schlaf",
    titel: "Schlaf, Kindlein, schlaf",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Schlaf, [A7]Kindlein, [D]schlaf,
der Vater [A7]hüt't die [D]Schaf,
die [A7]Mutter schüttelt's [D]Bäumelein,
da [A7]fällt herab ein [D]Träumelein.
[A7]Schlaf, Kindlein, [D]schlaf!

[D]Schlaf, [A7]Kindlein, [D]schlaf,
am Himmel [A7]ziehn die [D]Schaf,
die [A7]Sternlein sind die [D]Lämmerlein,
der [A7]Mond, der ist das [D]Schäferlein.
[A7]Schlaf, Kindlein, [D]schlaf!

[D]Schlaf, [A7]Kindlein, [D]schlaf,
so schenk ich [A7]dir ein [D]Schaf
mit [A7]einer goldnen [D]Schelle fein,
das [A7]soll dein Spielge[D]selle sein.
[A7]Schlaf, Kindlein, [D]schlaf!
`
  },

  {
    id: "weisst-du-wie-viel-sternlein-stehen",
    titel: "Weißt du, wie viel Sternlein stehen",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Weißt du, wie viel [A7]Sternlein [D]stehen
an dem [A7]blauen Himmels[D]zelt?
Weißt du, wie viel [A7]Wolken [D]gehen
weithin [A7]über alle [D]Welt?
Gott der [A7]Herr hat sie ge[D]zählet,
dass ihm [A7]auch nicht eines [D]fehlet
an der ganzen [A7]großen [D]Zahl,
an der [A7]ganzen großen [D]Zahl.

[D]Weißt du, wie viel [A7]Mücklein [D]spielen
in der [A7]heißen Sonnen[D]glut,
wie viel Fischlein [A7]auch sich [D]kühlen
in der [A7]hellen Wasser[D]flut?
Gott der [A7]Herr rief sie mit [D]Namen,
dass sie [A7]all ins Leben [D]kamen,
dass sie nun so [A7]fröhlich [D]sind,
dass sie [A7]nun so fröhlich [D]sind.

[D]Weißt du, wie viel [A7]Kinder [D]frühe
stehn aus [A7]ihren Bettlein [D]auf,
dass sie ohne [A7]Sorg und [D]Mühe
fröhlich [A7]sind im Tages[D]lauf?
Gott im [A7]Himmel hat an [D]allen
seine [A7]Lust, sein Wohlge[D]fallen,
kennt auch dich und [A7]hat dich [D]lieb,
kennt auch [A7]dich und hat dich [D]lieb.
`
  },

  {
    id: "bad-moon-rising",
    titel: "Bad Moon Rising",
    interpret: "Creedence Clearwater Revival",
    kategorie: "pop",
    tonart: "D",
    link: "https://tabs.ultimate-guitar.com/tab/creedence-clearwater-revival/bad-moon-rising-chords-15892",
    folge: `
Strophe:
D A G D

Refrain:
G D A G D
`
  },

  {
    id: "knockin-on-heavens-door",
    titel: "Knockin’ on Heaven’s Door",
    interpret: "Bob Dylan",
    kategorie: "pop",
    tonart: "G",
    link: "https://tabs.ultimate-guitar.com/tab/bob-dylan/knockin-on-heavens-door-chords-66587",
    folge: `
Strophe:
G D Am Am
G D C C

Refrain:
G D Am Am
G D C C
`
  },

  {
    id: "leaving-on-a-jet-plane",
    titel: "Leaving on a Jet Plane",
    interpret: "John Denver",
    kategorie: "pop",
    tonart: "G",
    link: "https://tabs.ultimate-guitar.com/tab/john-denver/leaving-on-a-jet-plane-chords-32979",
    folge: `
Strophe:
G C G C
G C D D

Refrain:
G C G C
G C D D
`
  },

  {
    id: "let-it-be",
    titel: "Let It Be",
    interpret: "The Beatles",
    kategorie: "pop",
    tonart: "C",
    link: "https://tabs.ultimate-guitar.com/tab/the-beatles/let-it-be-chords-60690",
    folge: `
Strophe:
C G Am F
C G F C

Refrain:
Am G F C
C G F C
`
  },

  {
    id: "stand-by-me",
    titel: "Stand by Me",
    interpret: "Ben E. King",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://tabs.ultimate-guitar.com/tab/ben-e-king/stand-by-me-chords-1724608",
    folge: `
Strophe:
G G Em Em
C D G G

Refrain:
G G Em Em
C D G G
`
  },

  {
    id: "take-me-home-country-roads",
    titel: "Take Me Home, Country Roads",
    interpret: "John Denver",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://tabs.ultimate-guitar.com/tab/john_denver/take_me_home_country_roads_chords_57606",
    folge: `
Strophe:
G Em D C G

Refrain:
G D Em C
G D C G

Zwischenteil:
Em D G G
C G D D
Em F C G
D D D7 D7
`
  },

  {
    id: "whats-up",
    titel: "What’s Up?",
    interpret: "4 Non Blondes",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://tabs.ultimate-guitar.com/tab/4-non-blondes/whats-up-chords-349210",
    folge: `
Strophe:
G Am C G

Refrain:
G Am C G
`
  },

  {
    id: "zombie",
    titel: "Zombie",
    interpret: "The Cranberries",
    kategorie: "pop",
    tonart: "Em",
    link: "https://tabs.ultimate-guitar.com/tab/the-cranberries/zombie-chords-844902",
    folge: `
Strophe:
Em C G D

Refrain:
Em C G D
`
  },

  {
    id: "ade-zur-guten-nacht",
    titel: "Ade zur guten Nacht",
    kategorie: "volk",
    tonart: "D",
    text: `
[D]Ade [A7]zur [D]guten Nacht,
jetzt wird [G]der [D]Schluss gemacht,
dass ich muss [A7]schei[D]den.
Im Sommer, da [G]wächst der Klee,
im [A7]Winter, da [D]schneit’s den Schnee,
da komm ich [A7]wie[D]der.

[D]Es trau[A7]ern [D]Berg und Tal,
wo ich [G]viel [D]tausendmal
bin drüber [A7]gan[D]gen.
Das hat deine [G]Schönheit gemacht,
die [A7]hat mich zum [D]Lieben gebracht
mit großem Ver[A7]lan[D]gen.

[D]Das Brünn[A7]lein [D]rinnt und rauscht
wohl dort [G]am [D]Holderstrauch,
wo wir ge[A7]ses[D]sen.
Wie manchen [G]Glockenschlag,
da [A7]Herz bei [D]Herzen lag,
das hast du ver[A7]ges[D]sen.
`
  },

  {
    id: "am-brunnen-vor-dem-tore",
    titel: "Am Brunnen vor dem Tore",
    kategorie: "volk",
    tonart: "D",
    text: `
[D]Am Brunnen vor dem Tore,
da steht ein [A7]Linden[D]baum;
ich träumt’ in seinem Schatten
so manchen [A7]süßen [D]Traum.
Ich [A7]schnitt in seine [D]Rinde
so [A7]manches liebe [D]Wort;
es zog in Freud und [G]Leide
zu [D]ihm mich [A7]immer [D]fort.

[D]Ich musst’ auch heute wandern
vorbei in [A7]tiefer [D]Nacht,
da hab ich noch im Dunkel
die Augen [A7]zuge[D]macht.
Und [A7]seine Zweige [D]rauschten,
als [A7]riefen sie mir [D]zu:
Komm her zu mir, Ge[G]selle,
hier [D]findst du [A7]deine [D]Ruh!

[D]Die kalten Winde bliesen
mir grad ins [A7]Ange[D]sicht;
der Hut flog mir vom Kopfe,
ich wende[A7]te mich [D]nicht.
Nun [A7]bin ich manche [D]Stunde
ent[A7]fernt von jenem [D]Ort,
und immer hör ich’s [G]rauschen:
Du [D]fändest [A7]Ruhe [D]dort!
`
  },

  {
    id: "bunt-sind-schon-die-waelder",
    titel: "Bunt sind schon die Wälder",
    kategorie: "volk",
    tonart: "G",
    text: `
[G]Bunt sind schon die [D7]Wäl[G]der,
gelb die Stoppel[D7]fel[G]der,
[Am]und der [A7]Herbst be[D]ginnt.
[G]Rote [Em]Blätter [C]fallen,
[Am]graue Nebel [D]wallen,
[G]kühler [D7]weht der [G]Wind.

[G]Wie die volle [D7]Trau[G]be
aus dem Reben[D7]lau[G]be
[Am]purpur[A7]farbig [D]strahlt!
[G]Am Ge[Em]länder [C]reifen
[Am]Pfirsiche, mit [D]Streifen
[G]rot und [D7]weiß be[G]malt.

[G]Flinke Träger [D7]sprin[G]gen,
und die Mädchen [D7]sin[G]gen,
[Am]alles [A7]jubelt [D]froh!
[G]Bunte [Em]Bänder [C]schweben
[Am]zwischen hohen [D]Reben
[G]auf dem [D7]Hut von [G]Stroh.
`
  },

  {
    id: "das-wandern-ist-des-muellers-lust",
    titel: "Das Wandern ist des Müllers Lust",
    kategorie: "volk",
    tonart: "G",
    text: `
[G]Das Wandern ist des Müllers Lust,
das Wandern ist des Müllers Lust,
das [D7]Wan[G]dern!
Das [D7]muss ein schlechter Müller sein,
dem niemals fiel das Wandern ein,
dem [C]niemals fiel das [G]Wandern ein,
das [D7]Wandern, [G]Wandern, Wandern,
das Wandern, das [D7]Wan[G]dern!

[G]Vom Wasser haben wir’s gelernt,
vom Wasser haben wir’s gelernt,
vom [D7]Was[G]ser!
Das [D7]hat nicht Rast bei Tag und Nacht,
ist stets auf Wanderschaft bedacht,
ist [C]stets auf Wander[G]schaft bedacht,
das [D7]Wasser, [G]Wasser, Wasser,
das Wasser, das [D7]Was[G]ser!

[G]O Wandern, Wandern, meine Lust,
o Wandern, Wandern, meine Lust,
o [D7]Wan[G]dern!
Herr [D7]Meister und Frau Meisterin,
lasst mich in Frieden weiter ziehn,
lasst [C]mich in Frieden [G]weiter ziehn
und [D7]wandern, [G]wandern, wandern,
und wandern, und [D7]wan[G]dern!
`
  },

  {
    id: "der-mai-ist-gekommen",
    titel: "Der Mai ist gekommen",
    kategorie: "volk",
    tonart: "D",
    text: `
[D]Der Mai ist ge[G]kommen, die [A7]Bäume schlagen [D]aus,
da bleibe, wer [G]Lust hat, mit [A7]Sorgen zu [D]Haus;
wie die [A]Wolken dort [E7]wandern am [A]himmli[E7]schen [A]Zelt,
so [D]steht auch mir der [G]Sinn in die [A7]weite, weite [D]Welt.

[D]Herr Vater, Frau [G]Mutter, dass [A7]Gott euch be[D]hüt!
Wer weiß, wo in der [G]Ferne mein [A7]Glück mir noch [D]blüht?
Es gibt so [A]manche Straße, da [E7]nimmer [A]ich [E7]mar[A]schiert,
es [D]gibt so manchen [G]Wein, den ich [A7]nimmer noch pro[D]biert.
`
  },

  {
    id: "die-gedanken-sind-frei",
    titel: "Die Gedanken sind frei",
    kategorie: "volk",
    tonart: "G",
    text: `
[G]Die Gedanken sind frei,
wer [D7]kann sie er[G]raten?
Sie fliegen vorbei
wie [D7]nächtliche [G]Schatten.
Kein [D7]Mensch kann sie [G]wissen,
kein [D7]Jäger sie [G]schießen.
Es [C]bleibet da[G]bei:
Die Ge[D7]danken sind [G]frei.

[G]Ich denke, was ich will
und [D7]was mich be[G]glücket,
doch alles in der Still
und [D7]wie es sich [G]schicket.
Mein [D7]Wunsch und Be[G]gehren
kann [D7]niemand ver[G]wehren.
Es [C]bleibet da[G]bei:
Die Ge[D7]danken sind [G]frei.

[G]Und sperrt man mich ein
im [D7]finsteren [G]Kerker,
das alles sind rein
ver[D7]gebliche [G]Werke;
denn [D7]meine Ge[G]danken
zer[D7]reißen die [G]Schranken
und [C]Mauern ent[G]zwei:
Die Ge[D7]danken sind [G]frei.
`
  },

  {
    id: "du-du-liegst-mir-im-herzen",
    titel: "Du, du liegst mir im Herzen",
    kategorie: "volk",
    tonart: "G",
    text: `
[G]Du, du liegst mir im [D7]Herzen,
du, du liegst mir im [G]Sinn.
Du, du machst mir viel [D7]Schmerzen,
weißt nicht, wie gut ich dir [G]bin.
Ja, ja, [C]ja, ja,
[G]weißt nicht, wie [D7]gut ich dir [G]bin.

[G]So, so wie ich dich [D7]liebe,
so, so liebe auch [G]mich.
Die, die zärtlichsten [D7]Triebe
fühle ich ewig für [G]dich.
Ja, ja, [C]ja, ja,
[G]fühle ich [D7]ewig für [G]dich.

[G]Doch, doch darf ich dir [D7]trauen,
dir, dir mit leichtem [G]Sinn?
Du, du kannst auf mich [D7]bauen,
weißt ja, wie gut ich dir [G]bin!
Ja, ja, [C]ja, ja,
[G]weißt ja, wie [D7]gut ich dir [G]bin!
`
  },

  {
    id: "es-waren-zwei-koenigskinder",
    titel: "Es waren zwei Königskinder",
    kategorie: "volk",
    tonart: "G",
    text: `
[G]Es waren zwei Königs[D7]kinder,
die hatten einander so [G]lieb,
sie konnten bei[D7]sammen nicht [G]kommen,
das [Em]Wasser war viel zu [G]tief,
das Wasser war [D7]viel zu [G]tief.

[G]Ach Liebster, könntest du [D7]schwimmen,
so schwimm doch herüber zu [G]mir!
Drei Kerzen will [D7]ich an[G]zünden,
und die [Em]solln leuchten zu [G]dir,
und die solln [D7]leuchten zu [G]dir.

[G]Das hört ein falsches [D7]Nönnchen,
die tat, als wenn sie [G]schlief;
sie tät die [D7]Kerzlein aus[G]löschen,
der [Em]Jüngling ertrank so [G]tief,
der Jüngling er[D7]trank so [G]tief.
`
  },

  {
    id: "ich-weiss-nicht-was-soll-es-bedeuten",
    titel: "Ich weiß nicht, was soll es bedeuten (Loreley)",
    kategorie: "volk",
    tonart: "G",
    text: `
[G]Ich weiß nicht, was soll es be[C]deu[G]ten,
dass [D7]ich so traurig [G]bin;
ein Märchen aus alten [C]Zei[G]ten,
das [D7]kommt mir nicht aus dem [G]Sinn.
Die [D7]Luft ist kühl und es [G]dunkelt,
und [A7]ruhig fließt der [D]Rhein;
der [G]Gipfel des Berges [C]fun[G]kelt
im [D7]Abendsonnen[G]schein.

[G]Die schönste Jungfrau [C]sit[G]zet
dort [D7]oben wunder[G]bar;
ihr goldnes Geschmeide [C]blit[G]zet,
sie [D7]kämmt ihr goldnes [G]Haar.
Sie [D7]kämmt es mit goldnem [G]Kamme
und [A7]singt ein Lied da[D]bei;
das [G]hat eine wunder[C]sa[G]me,
ge[D7]waltige Melo[G]dei.

[G]Den Schiffer im kleinen [C]Schif[G]fe
er[D7]greift es mit wildem [G]Weh;
er schaut nicht die Felsen[C]rif[G]fe,
er [D7]schaut nur hinauf in die [G]Höh.
Ich [D7]glaube, die Wellen ver[G]schlingen
am [A7]Ende Schiffer und [D]Kahn;
und [G]das hat mit ihrem [C]Sin[G]gen
die [D7]Lorelei ge[G]tan.
`
  },

  {
    id: "kein-schoener-land",
    titel: "Kein schöner Land in dieser Zeit",
    kategorie: "volk",
    tonart: "D",
    text: `
[D]Kein schöner Land in dieser [A7]Zeit
als hier das [D]unsre weit und [A7]breit,
wo wir uns [D]finden wohl unter [A7]Linden
zur Abend[D]zeit,
wo wir uns finden wohl unter [A7]Linden
zur Abend[D]zeit.

[D]Da haben wir so manche [A7]Stund
gesessen [D]da in frohem [A7]Rund
und taten [D]singen; die Lieder [A7]klingen
im Eichen[D]grund,
und taten singen; die Lieder [A7]klingen
im Eichen[D]grund.

[D]Dass wir uns hier in diesem [A7]Tal
noch treffen [D]so viel hundert[A7]mal:
Gott mag es [D]schenken, Gott mag es [A7]lenken,
der hat die [D]Gnad,
Gott mag es schenken, Gott mag es [A7]lenken,
der hat die [D]Gnad.
`
  },

  {
    id: "wenn-ich-ein-voeglein-waer",
    titel: "Wenn ich ein Vöglein wär",
    kategorie: "volk",
    tonart: "G",
    text: `
[G]Wenn ich ein Vöglein wär
und auch zwei Flügel hätt,
flög ich zu [D]dir.
[D7]Weil’s aber [G]nicht kann sein,
[D7]weil’s aber [G]nicht kann sein,
[D7]bleib ich all[G]hier.

[G]Bin ich gleich weit von dir,
bin ich doch im Schlaf bei dir
und red mit [D]dir.
[D7]Wenn ich er[G]wachen tu,
[D7]wenn ich er[G]wachen tu,
[D7]bin ich al[G]lein.

[G]Es vergeht kein Stund in der Nacht,
da nicht mein Herz erwacht
und an dich [D]denkt,
[D7]dass du mir [G]tausendmal,
[D7]dass du mir [G]tausendmal
[D7]dein Herz ge[G]schenkt.
`
  },

  {
    id: "alles-neu-macht-der-mai",
    titel: "Alles neu macht der Mai",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Alles neu [A7]macht der Mai,
[D]macht die Seele frisch und frei.
Lasst das Haus, [A7]kommt heraus!
[D]Windet einen Strauß!
[A7]Rings erglänzet Sonnenschein,
[D]duftend prangen Flur und Hain:
Vogelsang, [A7]Hörnerklang
[D]tönt den Wald entlang.
`
  },

  {
    id: "auf-einem-baum-ein-kuckuck",
    titel: "Auf einem Baum ein Kuckuck",
    kategorie: "kinder",
    tonart: "G",
    text: `
[D7]Auf [G]einem Baum ein [D7]Kuckuck,
[G]sim sa la dim bam ba sa la [D7]du sa la dim,
auf [G]einem Baum ein [D7]Kuckuck [G]saß.

[D7]Da [G]kam ein junger [D7]Jäger,
[G]sim sa la dim bam ba sa la [D7]du sa la dim,
da [G]kam ein junger [D7]Jägers[G]mann.

[D7]Der [G]schoss den armen [D7]Kuckuck,
[G]sim sa la dim bam ba sa la [D7]du sa la dim,
der [G]schoss den armen [D7]Kuckuck [G]tot.

[D7]Und [G]als ein Jahr ver[D7]gangen,
[G]sim sa la dim bam ba sa la [D7]du sa la dim,
und [G]als ein Jahr ver[D7]gangen [G]war,

[D7]da [G]war der Kuckuck [D7]wieder,
[G]sim sa la dim bam ba sa la [D7]du sa la dim,
da [G]war der Kuckuck [D7]wieder [G]da.
`
  },

  {
    id: "ein-maennlein-steht-im-walde",
    titel: "Ein Männlein steht im Walde",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Ein Männlein steht im [D7]Wal[G]de
ganz [D7]still und [G]stumm,
es hat von lauter [D7]Pur[G]pur
ein [D7]Mäntlein [G]um.
[D7]Sagt, wer mag das [G]Männlein sein,
[D7]das da steht im [G]Wald allein
mit dem purpur[D7]roten Mänte[G]lein?

[G]Das Männlein steht im [D7]Wal[G]de
auf [D7]einem [G]Bein
und hat auf seinem [D7]Haup[G]te
schwarz [D7]Käpplein [G]klein.
[D7]Sagt, wer mag das [G]Männlein sein,
[D7]das da steht im [G]Wald allein
mit dem kleinen [D7]schwarzen Käppe[G]lein?
`
  },

  {
    id: "ein-vogel-wollte-hochzeit-machen",
    titel: "Ein Vogel wollte Hochzeit machen",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Ein Vogel wollte [D7]Hochzeit machen
[G]in dem grünen [D]Walde.
Fidi[G]rallala, fidi[D7]rallala,
fidi[G]ralla[D7]lala[G]la.

[G]Die Drossel war der [D7]Bräutigam,
die [G]Amsel war die [D]Braute.
Fidi[G]rallala, fidi[D7]rallala,
fidi[G]ralla[D7]lala[G]la.

[G]Der Sperber, der [D7]Sperber,
der [G]war der Hochzeits[D]werber.
Fidi[G]rallala, fidi[D7]rallala,
fidi[G]ralla[D7]lala[G]la.

[G]Die Gänse und die [D7]Anten,
die [G]warn die Musi[D]kanten.
Fidi[G]rallala, fidi[D7]rallala,
fidi[G]ralla[D7]lala[G]la.

[G]Brautmutter war die [D7]Eule,
nahm [G]Abschied mit Ge[D]heule.
Fidi[G]rallala, fidi[D7]rallala,
fidi[G]ralla[D7]lala[G]la.
`
  },

  {
    id: "es-klappert-die-muehle",
    titel: "Es klappert die Mühle am rauschenden Bach",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Es klappert die Mühle am [D7]rauschenden [G]Bach, klipp klapp.
Bei Tag und bei Nacht ist der [D7]Müller stets [G]wach, klipp klapp.
Er [D7]mahlet uns Korn zu dem [G]kräftigen Brot,
und [D7]haben wir solches, so [G]hat’s keine Not.
Klipp klapp, [D7]klipp klapp, [G]klipp klapp!

[G]Flink laufen die Räder und [D7]drehen den [G]Stein, klipp klapp,
und mahlen den Weizen zu [D7]Mehl uns so [G]fein, klipp klapp.
Der [D7]Bäcker dann Zwieback und [G]Kuchen draus bäckt,
der [D7]immer den Kindern be[G]sonders gut schmeckt.
Klipp klapp, [D7]klipp klapp, [G]klipp klapp!

[G]Wenn reichliche Körner das [D7]Ackerfeld [G]trägt, klipp klapp,
die Mühle dann flink ihre [D7]Räder be[G]wegt, klipp klapp.
Und [D7]schenkt uns der Himmel nur [G]immerdar Brot,
so [D7]sind wir geborgen und [G]leiden nicht Not.
Klipp klapp, [D7]klipp klapp, [G]klipp klapp!
`
  },

  {
    id: "es-tanzt-ein-bi-ba-butzemann",
    titel: "Es tanzt ein Bi-Ba-Butzemann",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Es tanzt ein Bi-Ba-Butzemann
in [D7]unserm Haus he[G]rum, fidebum,
es tanzt ein Bi-Ba-Butzemann
in [D7]unserm Haus he[G]rum.
Er [D7]rüttelt sich, er [G]schüttelt sich,
er [D7]wirft sein Säcklein [G]hinter sich.
Es tanzt ein Bi-Ba-Butzemann
in [D7]unserm Haus he[G]rum.
`
  },

  {
    id: "gruen-gruen-gruen",
    titel: "Grün, grün, grün sind alle meine Kleider",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Grün, grün, [D7]grün sind alle meine [G]Kleider,
grün, grün, [D7]grün ist alles, was ich [G]hab.
Darum [C]lieb ich [D7]alles, was so [G]grün ist,
weil mein [D7]Schatz ein Jäger [G]ist.

[G]Rot, rot, [D7]rot sind alle meine [G]Kleider,
rot, rot, [D7]rot ist alles, was ich [G]hab.
Darum [C]lieb ich [D7]alles, was so [G]rot ist,
weil mein [D7]Schatz ein Reiter [G]ist.

[G]Blau, blau, [D7]blau sind alle meine [G]Kleider,
blau, blau, [D7]blau ist alles, was ich [G]hab.
Darum [C]lieb ich [D7]alles, was so [G]blau ist,
weil mein [D7]Schatz ein Matrose [G]ist.

[G]Schwarz, schwarz, [D7]schwarz sind alle meine [G]Kleider,
schwarz, schwarz, [D7]schwarz ist alles, was ich [G]hab.
Darum [C]lieb ich [D7]alles, was so [G]schwarz ist,
weil mein [D7]Schatz ein Schornsteinfeger [G]ist.

[G]Weiß, weiß, [D7]weiß sind alle meine [G]Kleider,
weiß, weiß, [D7]weiß ist alles, was ich [G]hab.
Darum [C]lieb ich [D7]alles, was so [G]weiß ist,
weil mein [D7]Schatz ein Müller [G]ist.
`
  },

  {
    id: "guten-abend-gut-nacht",
    titel: "Guten Abend, gut’ Nacht",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Guten Abend, gut’ Nacht,
mit Rosen bedacht,
mit [A7]Näglein besteckt,
schlupf unter die [D]Deck:
Morgen [G]früh, wenn Gott [D]will,
wirst du [A7]wieder ge[D]weckt,
morgen [G]früh, wenn Gott [D]will,
wirst du [A7]wieder ge[D]weckt.

[D]Guten Abend, gut’ Nacht,
von Englein bewacht,
die [A7]zeigen im Traum
dir Christkindleins [D]Baum.
Schlaf nun [G]selig und [D]süß,
schau im [A7]Traum ’s Para[D]dies,
schlaf nun [G]selig und [D]süß,
schau im [A7]Traum ’s Para[D]dies.
`
  },

  {
    id: "hopp-hopp-hopp",
    titel: "Hopp, hopp, hopp, Pferdchen, lauf Galopp",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Hopp, hopp, hopp!
[D7]Pferdchen, lauf Ga[G]lopp!
[D7]Über Stock und [G]über Steine,
[D7]aber brich dir [G]nicht die Beine!
Hopp, hopp, hopp, hopp, hopp!
[D7]Pferdchen, lauf Ga[G]lopp!
`
  },

  {
    id: "ich-geh-mit-meiner-laterne",
    titel: "Ich geh mit meiner Laterne",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Ich geh mit meiner Laterne
und [D7]meine Laterne mit [G]mir.
Da oben leuchten die Sterne
und [D7]unten, da leuchten [G]wir.
Mein Licht ist aus, ich geh nach Haus,
ra[D7]bimmel, rabammel, ra[G]bum.
Mein Licht ist aus, ich geh nach Haus,
ra[D7]bimmel, rabammel, ra[G]bum.
`
  },

  {
    id: "komm-lieber-mai-und-mache",
    titel: "Komm, lieber Mai, und mache",
    kategorie: "kinder",
    tonart: "D",
    text: `
[D]Komm, lieber Mai, und mache
die [A7]Bäume wieder [D]grün
und lass mir an dem Bache
die [A7]kleinen Veilchen [D]blühn!
Wie [A7]möcht ich doch so [D]gerne
ein [A7]Veilchen wieder [D]sehn,
ach, [G]lieber Mai, wie [D]gerne
ein[A7]mal spazieren [D]gehn!

[D]Zwar Wintertage haben
wohl [A7]auch der Freuden [D]viel;
man kann im Schnee eins traben
und [A7]treibt manch Abend[D]spiel,
baut [A7]Häuserchen von [D]Karten,
spielt [A7]Blindekuh und [D]Pfand,
auch [G]gibt’s wohl Schlitten[D]fahrten
aufs [A7]liebe freie [D]Land.
`
  },

  {
    id: "o-du-lieber-augustin",
    titel: "O du lieber Augustin",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]O du lieber Augustin,
[D7]Augustin, [G]Augustin,
o du lieber Augustin,
[D7]alles ist [G]hin.

[D7]Geld ist weg, [G]Mäd’l ist weg,
[D7]alles hin, [G]Augustin.
O du lieber Augustin,
[D7]alles ist [G]hin.

[D7]Rock ist weg, [G]Stock ist weg,
[D7]Augustin [G]liegt im Dreck,
o du lieber Augustin,
[D7]alles ist [G]hin.
`
  },

  {
    id: "zeigt-her-eure-fuesse",
    titel: "Zeigt her eure Füße",
    kategorie: "kinder",
    tonart: "G",
    text: `
[G]Zeigt her eure Füße, zeigt her eure [D]Schuh
und [A7]sehet den [D]fleißigen [A7]Waschfrauen [D]zu!
Sie [G]waschen, sie waschen,
sie wasch’n den ganzen [D]Tag,
sie [A7]waschen, sie [D]waschen,
sie [A7]wasch’n den ganzen [D]Tag.

[G]Zeigt her eure Füße, zeigt her eure [D]Schuh
und [A7]sehet den [D]fleißigen [A7]Waschfrauen [D]zu!
Sie [G]wringen, sie wringen,
sie wring’n den ganzen [D]Tag,
sie [A7]wringen, sie [D]wringen,
sie [A7]wring’n den ganzen [D]Tag.

[G]Zeigt her eure Füße, zeigt her eure [D]Schuh
und [A7]sehet den [D]fleißigen [A7]Waschfrauen [D]zu!
Sie [G]hängen, sie hängen,
sie häng’n den ganzen [D]Tag,
sie [A7]hängen, sie [D]hängen,
sie [A7]häng’n den ganzen [D]Tag.
`
  },

  {
    id: "amazing-grace",
    titel: "Amazing Grace",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]Amazing grace! How [C]sweet the [G]sound
that saved a wretch like [D]me!
I [G]once was lost, but [C]now am [G]found,
was blind, but now [D]I [G]see.

[G]’Twas grace that taught my [C]heart to [G]fear,
and grace my fears re[D]lieved;
how [G]precious did that [C]grace ap[G]pear
the hour I first [D]be[G]lieved!

[G]Through many dangers, [C]toils and [G]snares,
I have already [D]come;
’tis [G]grace hath brought me [C]safe thus [G]far,
and grace will lead [D]me [G]home.
`
  },

  {
    id: "auld-lang-syne",
    titel: "Auld Lang Syne",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]Should auld acquaintance [D7]be forgot,
and [G]never brought to [C]mind?
Should [G]auld acquaintance [D7]be forgot,
and [C]auld [D7]lang [G]syne?

[G]For auld lang [D7]syne, my jo,
for [G]auld lang [C]syne,
we’ll [G]tak’ a cup o’ [D7]kindness yet,
for [C]auld [D7]lang [G]syne.

[G]And there’s a hand, my [D7]trusty fiere!
And [G]gie’s a hand o’ [C]thine!
And we’ll [G]tak’ a right gude-[D7]willie waught,
for [C]auld [D7]lang [G]syne.
`
  },

  {
    id: "danny-boy",
    titel: "Danny Boy",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]Oh, Danny boy, the pipes, the pipes are [C]calling
from glen to [G]glen, and down the mountain [D7]side.
The summer’s [G]gone, and all the roses [C]falling,
it’s you, it’s [G]you must [D7]go and I must [G]bide.
But come ye [C]back when summer’s in the [G]meadow,
or when the [Em]valley’s [C]hushed and white with [D7]snow,
it’s I’ll be [G]here in [C]sunshine or in [G]shadow,
oh, Danny boy, oh [Am]Danny [D7]boy, I love you [G]so!

[G]But when ye come, and all the flowers are [C]dying,
if I am [G]dead, as dead I well may [D7]be,
ye’ll come and [G]find the place where I am [C]lying,
and kneel and [G]say an [D7]Avé there for [G]me.
And I shall [C]hear, though soft you tread a[G]bove me,
and all my [Em]grave will [C]warmer, sweeter [D7]be,
for you will [G]bend and [C]tell me that you [G]love me,
and I shall sleep in [Am]peace un[D7]til you come to [G]me!
`
  },

  {
    id: "down-by-the-riverside",
    titel: "Down by the Riverside",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]Gonna lay down my burden
down by the riverside,
[D7]down by the riverside,
[G]down by the riverside.
Gonna lay down my burden
[D7]down by the river[G]side.

[G]I ain’t gonna [C]study war no more,
[G]study war no more,
[D7]ain’t gonna study war no [G]more.

[G]Gonna lay down my sword and shield
down by the riverside,
[D7]down by the riverside,
[G]down by the riverside.
Gonna lay down my sword and shield
[D7]down by the river[G]side.

[G]Gonna put on my golden shoes
down by the riverside,
[D7]down by the riverside,
[G]down by the riverside.
Gonna put on my golden shoes
[D7]down by the river[G]side.
`
  },

  {
    id: "drunken-sailor",
    titel: "Drunken Sailor",
    kategorie: "folk",
    tonart: "Am",
    text: `
[Am]What shall we do with a drunken sailor,
[G]what shall we do with a drunken sailor,
[Am]what shall we do with a drunken sailor
[G]early in the [Am]morning?

[Am]Way, hey, and up she rises,
[G]way, hey, and up she rises,
[Am]way, hey, and up she rises
[G]early in the [Am]morning!

[Am]Put him in the longboat and make him bail her,
[G]put him in the longboat and make him bail her,
[Am]put him in the longboat and make him bail her
[G]early in the [Am]morning!

[Am]Pull out the plug and wet him all over,
[G]pull out the plug and wet him all over,
[Am]pull out the plug and wet him all over
[G]early in the [Am]morning!
`
  },

  {
    id: "home-on-the-range",
    titel: "Home on the Range",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]Oh, give me a home where the [C]buffalo roam,
where the [G]deer and the [A7]antelope [D7]play,
where [G]seldom is heard a dis[C]couraging word
and the [G]skies are not [D7]cloudy all [G]day.

[G]Home, [D7]home on the [G]range,
where the deer and the [A7]antelope [D7]play;
where [G]seldom is heard a dis[C]couraging word
and the [G]skies are not [D7]cloudy all [G]day.
`
  },

  {
    id: "loch-lomond",
    titel: "Loch Lomond",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]By yon bonnie [Em]banks and by [C]yon bonnie [D]braes,
where the [G]sun shines [Em]bright on Loch [C]Lo[D]mond,
where [C]me and my [G]true love were [Em]ever wont to [C]gae,
on the [G]bonnie, bonnie [C]banks o’ [D]Loch [G]Lomond.

[G]O ye’ll tak’ the [Em]high road, and [C]I’ll tak’ the [D]low road,
and [G]I’ll be in [Em]Scotland a[C]fore [D]ye,
but [C]me and my [G]true love will [Em]never meet a[C]gain,
on the [G]bonnie, bonnie [C]banks o’ [D]Loch [G]Lomond.
`
  },

  {
    id: "michael-row-the-boat-ashore",
    titel: "Michael, Row the Boat Ashore",
    kategorie: "folk",
    tonart: "D",
    text: `
[D]Michael, row the boat ashore, halle[G]lu[D]jah!
Michael, row the boat a[Em]shore, halle[A7]lu[D]jah!

[D]Michael boat a gospel boat, halle[G]lu[D]jah!
Michael boat a gospel [Em]boat, halle[A7]lu[D]jah!

[D]Gabriel blow the trumpet horn, halle[G]lu[D]jah!
Gabriel blow the trumpet [Em]horn, halle[A7]lu[D]jah!

[D]Jordan stream is wide and deep, halle[G]lu[D]jah!
Jordan stream is wide and [Em]deep, halle[A7]lu[D]jah!
`
  },

  {
    id: "molly-malone",
    titel: "Molly Malone",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]In Dublin’s fair [Em]city, where the [Am]girls are so [D7]pretty,
I [G]first set my [Em]eyes on sweet [Am]Molly Ma[D7]lone,
as she [G]wheeled her wheel-[Em]barrow
through [Am]streets broad and [D7]narrow,
crying, “[G]Cockles and [Em]mussels, a[Am]live, a[D7]live, [G]oh!”

[G]“Alive, alive, [Em]oh, a[Am]live, alive, [D7]oh,”
crying, “[G]Cockles and [Em]mussels, a[Am]live, a[D7]live, [G]oh!”

[G]She was a fish[Em]monger, but [Am]sure ’twas no [D7]wonder,
for [G]so were her [Em]father and [Am]mother be[D7]fore,
and they [G]each wheel’d their [Em]barrow
through [Am]streets broad and [D7]narrow,
crying, “[G]Cockles and [Em]mussels, a[Am]live, a[D7]live, [G]oh!”

[G]She died of a [Em]fever, and [Am]no one could [D7]save her,
and [G]that was the [Em]end of sweet [Am]Molly Ma[D7]lone.
But her [G]ghost wheels her [Em]barrow
through [Am]streets broad and [D7]narrow,
crying, “[G]Cockles and [Em]mussels, a[Am]live, a[D7]live, [G]oh!”
`
  },

  {
    id: "my-bonnie",
    titel: "My Bonnie Lies over the Ocean",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]My Bonnie lies [C]over the [G]ocean,
my Bonnie lies [A7]over the [D]sea,
my [G]Bonnie lies [C]over the [G]ocean,
oh, [C]bring back my [D7]Bonnie to [G]me.

[G]Bring back, [C]bring [A7]back,
[D7]bring back my Bonnie to [G]me, to me.
Bring back, [C]bring [A7]back,
[D7]bring back my Bonnie to [G]me.

[G]Last night as I [C]lay on my [G]pillow,
last night as I [A7]lay on my [D]bed,
last [G]night as I [C]lay on my [G]pillow,
I [C]dreamt that my [D7]Bonnie was [G]dead.

[G]The winds have blown [C]over the [G]ocean,
the winds have blown [A7]over the [D]sea,
the [G]winds have blown [C]over the [G]ocean
and [C]brought back my [D7]Bonnie to [G]me.
`
  },

  {
    id: "nobody-knows-the-trouble-ive-seen",
    titel: "Nobody Knows the Trouble I’ve Seen",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]Nobody knows the [C]trouble I’ve [G]seen,
nobody knows my [D7]sorrow,
[G]nobody knows the [C]trouble I’ve [G]seen,
glory [D7]halle[G]lujah!

[G]Sometimes I’m up, sometimes I’m down,
oh, yes, [D7]Lord,
[G]sometimes I’m almost to the ground,
oh, [D7]yes, [G]Lord.

[G]Although you see me going ’long so,
oh, yes, [D7]Lord,
[G]I have my trials here below,
oh, [D7]yes, [G]Lord.
`
  },

  {
    id: "old-macdonald-had-a-farm",
    titel: "Old MacDonald Had a Farm",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]Old MacDonald [C]had a [G]farm, E-I-[D7]E-I-[G]O!
And on his farm he [C]had a [G]cow, E-I-[D7]E-I-[G]O!
With a moo-moo here and a moo-moo there,
here a moo, there a moo,
everywhere a moo-moo,
Old MacDonald [C]had a [G]farm, E-I-[D7]E-I-[G]O!
`
  },

  {
    id: "red-river-valley",
    titel: "Red River Valley",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]From this valley they say you are going.
We will miss your bright eyes and sweet [D7]smile,
for they [G]say you are taking the [C]sunshine
that has [D7]brightened our pathway a[G]while.

[G]So come sit by my side if you love me.
Do not hasten to bid me a[D7]dieu.
Just re[G]member the Red River [C]Valley
and the [D7]cowboy that has loved you so [G]true.
`
  },

  {
    id: "row-row-row-your-boat",
    titel: "Row, Row, Row Your Boat",
    kategorie: "folk",
    tonart: "D",
    text: `
[D]Row, row, row your boat
gently down the stream;
merrily, merrily, merrily, merrily,
[A7]life is but a [D]dream!
`
  },

  {
    id: "swing-low-sweet-chariot",
    titel: "Swing Low, Sweet Chariot",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]Swing low, sweet [C]chari[G]ot,
coming for to carry me [D7]home,
[G]swing low, sweet [C]chari[G]ot,
coming for to [D7]carry me [G]home.

[G]I looked over Jordan and [C]what did I [G]see?
Coming for to carry me [D7]home,
a [G]band of angels [C]coming after [G]me,
coming for to [D7]carry me [G]home.

[G]I’m sometimes up, I’m [C]sometimes [G]down,
coming for to carry me [D7]home,
but [G]still my soul feels [C]heavenly [G]bound,
coming for to [D7]carry me [G]home.
`
  },

  {
    id: "twinkle-twinkle-little-star",
    titel: "Twinkle, Twinkle, Little Star",
    kategorie: "folk",
    tonart: "D",
    text: `
[D]Twinkle, twinkle, [G]little [D]star,
[G]how I [D]wonder [A7]what you [D]are!
Up above [G]the world [D]so [A]high,
[D]like a [G]diamond [D]in the [A]sky.
[D]Twinkle, twinkle, [G]little [D]star,
[G]how I [D]wonder [A7]what you [D]are!
`
  },

  {
    id: "when-the-saints-go-marching-in",
    titel: "When the Saints Go Marching In",
    kategorie: "folk",
    tonart: "G",
    text: `
[G]Oh, when the saints go marching in,
oh, when the saints go marching [D7]in,
oh Lord, I [G]want to be in that [C]number,
when the [G]saints go [D7]marching [G]in.

[G]Oh, when the drums begin to bang,
oh, when the drums begin to [D7]bang,
oh Lord, I [G]want to be in that [C]number,
when the [G]saints go [D7]marching [G]in.

[G]Oh, when the stars fall from the sky,
oh, when the stars fall from the [D7]sky,
oh Lord, I [G]want to be in that [C]number,
when the [G]saints go [D7]marching [G]in.
`
  },

  {
    id: "99-luftballons",
    titel: "99 Luftballons",
    interpret: "Nena",
    kategorie: "pop",
    tonart: "D",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://tabs.ultimate-guitar.com/tab/nena/99-luftballons-chords-77786",
    folge: `
Strophe:
D Em G A

Refrain:
D Em G A
`
  },

  {
    id: "blowin-in-the-wind",
    titel: "Blowin’ in the Wind",
    interpret: "Bob Dylan",
    kategorie: "pop",
    tonart: "G",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Bob+Dylan+Blowin%27+in+the+Wind",
    folge: `
Strophe:
G C G G
G C D D
G C G G
G C D D

Refrain:
C D G Em
C D G G
`
  },

  {
    id: "boulevard-of-broken-dreams",
    titel: "Boulevard of Broken Dreams",
    interpret: "Green Day",
    kategorie: "pop",
    tonart: "Em",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 1. Bund.",
    link: "https://tabs.ultimate-guitar.com/tab/green_day/boulevard_of_broken_dreams_chords_146744",
    folge: `
Strophe:
Em G D A

Refrain:
C G D Em
C G D Em
C G D Em
C G H7 H7
`
  },

  {
    id: "brown-eyed-girl",
    titel: "Brown Eyed Girl",
    interpret: "Van Morrison",
    kategorie: "pop",
    tonart: "G",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Van+Morrison+Brown+Eyed+Girl",
    folge: `
Strophe:
G C G D

Refrain:
C D G Em
C D G D
`
  },

  {
    id: "budapest",
    titel: "Budapest",
    interpret: "George Ezra",
    kategorie: "pop",
    tonart: "G",
    link: "https://tabs.ultimate-guitar.com/tab/george-ezra/budapest-chords-1456194",
    folge: `
Strophe:
G G G G

Vor dem Refrain:
C C G G

Refrain:
D C G G
`
  },

  {
    id: "chasing-cars",
    titel: "Chasing Cars",
    interpret: "Snow Patrol",
    kategorie: "pop",
    tonart: "A",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Snow+Patrol+Chasing+Cars",
    folge: `
Strophe:
A E D A

Refrain:
A E D A
`
  },

  {
    id: "counting-stars",
    titel: "Counting Stars",
    interpret: "OneRepublic",
    kategorie: "pop",
    tonart: "Am",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 4. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=OneRepublic+Counting+Stars",
    folge: `
Strophe:
Am C G F

Refrain:
Am C G F
`
  },

  {
    id: "good-riddance-time-of-your-life",
    titel: "Good Riddance (Time of Your Life)",
    interpret: "Green Day",
    kategorie: "pop",
    tonart: "G",
    link: "https://tabs.ultimate-guitar.com/tab/green-day/good-riddance-time-of-your-life-chords-12835",
    folge: `
Strophe:
G G C D

Vor dem Refrain:
Em D C G

Refrain:
Em G Em G
Em D G G
`
  },

  {
    id: "hallelujah",
    titel: "Hallelujah",
    interpret: "Leonard Cohen",
    kategorie: "pop",
    tonart: "C",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Leonard+Cohen+Hallelujah",
    folge: `
Strophe:
C Am C Am
F G C G
C F G Am
F G E7 Am

Refrain:
F F Am Am
F F C G
C C
`
  },

  {
    id: "have-you-ever-seen-the-rain",
    titel: "Have You Ever Seen the Rain",
    interpret: "Creedence Clearwater Revival",
    kategorie: "pop",
    tonart: "C",
    link: "https://tabs.ultimate-guitar.com/tab/creedence-clearwater-revival/have-you-ever-seen-the-rain-chords-56479",
    folge: `
Strophe:
C C C C
G G C C

Refrain:
F G C Am
F G C C
`
  },

  {
    id: "hey-jude",
    titel: "Hey Jude",
    interpret: "The Beatles",
    kategorie: "pop",
    tonart: "D",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 3. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=The+Beatles+Hey+Jude",
    folge: `
Strophe:
D A A7 D
G D A D

Zwischenteil:
D7 G Em A7 D

Schluss:
D C G D
`
  },

  {
    id: "horse-with-no-name",
    titel: "Horse with No Name",
    interpret: "America",
    kategorie: "pop",
    tonart: "Em",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=America+Horse+with+No+Name",
    folge: `
Strophe:
Em D Em D

Refrain:
Em D Em D
`
  },

  {
    id: "hurt",
    titel: "Hurt",
    interpret: "Johnny Cash",
    kategorie: "pop",
    tonart: "Am",
    link: "https://tabs.ultimate-guitar.com/tab/johnny_cash/hurt_chords_89849",
    folge: `
Strophe:
Am C D Am

Refrain:
Am F C G
`
  },

  {
    id: "im-yours",
    titel: "I’m Yours",
    interpret: "Jason Mraz",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 4. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Jason+Mraz+I%27m+Yours",
    folge: `
Strophe:
G D Em C

Refrain:
G D Em C
`
  },

  {
    id: "jolene",
    titel: "Jolene",
    interpret: "Dolly Parton",
    kategorie: "pop",
    tonart: "Am",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 4. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Dolly+Parton+Jolene",
    folge: `
Strophe:
Am C G Am
G Em Am Am

Refrain:
Am C G Am
G Em Am Am
`
  },

  {
    id: "la-bamba",
    titel: "La Bamba",
    interpret: "Ritchie Valens",
    kategorie: "pop",
    tonart: "C",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Ritchie+Valens+La+Bamba",
    folge: `
Strophe:
C F G G

Refrain:
C F G G
`
  },

  {
    id: "mad-world",
    titel: "Mad World",
    interpret: "Gary Jules",
    kategorie: "pop",
    tonart: "Em",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 1. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Gary+Jules+Mad+World",
    folge: `
Strophe:
Em G D A

Refrain:
Em A Em A
`
  },

  {
    id: "no-woman-no-cry",
    titel: "No Woman, No Cry",
    interpret: "Bob Marley",
    kategorie: "pop",
    tonart: "C",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Bob+Marley+No+Woman%2C+No+Cry",
    folge: `
Strophe:
C G Am F

Refrain:
C G Am F
C F C G
`
  },

  {
    id: "perfect",
    titel: "Perfect",
    interpret: "Ed Sheeran",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 1. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Ed+Sheeran+Perfect",
    folge: `
Strophe:
G Em C D

Refrain:
Em C G D
`
  },

  {
    id: "radioactive",
    titel: "Radioactive",
    interpret: "Imagine Dragons",
    kategorie: "pop",
    tonart: "Am",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Imagine+Dragons+Radioactive",
    folge: `
Strophe:
Am C G D

Refrain:
Am C G D
`
  },

  {
    id: "ring-of-fire",
    titel: "Ring of Fire",
    interpret: "Johnny Cash",
    kategorie: "pop",
    tonart: "G",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Johnny+Cash+Ring+of+Fire",
    folge: `
Strophe:
G C G G
G D G G

Refrain:
D C G G
D C G G
G C G G
G D G G
`
  },

  {
    id: "riptide",
    titel: "Riptide",
    interpret: "Vance Joy",
    kategorie: "pop",
    tonart: "Am",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 1. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Vance+Joy+Riptide",
    folge: `
Strophe:
Am G C C

Refrain:
Am G C C
`
  },

  {
    id: "save-tonight",
    titel: "Save Tonight",
    interpret: "Eagle-Eye Cherry",
    kategorie: "pop",
    tonart: "Am",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Eagle-Eye+Cherry+Save+Tonight",
    folge: `
Strophe:
Am F C G

Refrain:
Am F C G
`
  },

  {
    id: "shallow",
    titel: "Shallow",
    interpret: "Lady Gaga & Bradley Cooper",
    kategorie: "pop",
    tonart: "G",
    link: "https://tabs.ultimate-guitar.com/tab/misc-soundtrack/a-star-is-born-shallow-chords-2488086",
    folge: `
Strophe:
Em D G G
C G D D

Refrain:
Am D G D Em
Am D G D Em
`
  },

  {
    id: "sweet-home-alabama",
    titel: "Sweet Home Alabama",
    interpret: "Lynyrd Skynyrd",
    kategorie: "pop",
    tonart: "D",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Lynyrd+Skynyrd+Sweet+Home+Alabama",
    folge: `
Strophe:
D C G G

Refrain:
D C G G
`
  },

  {
    id: "the-sound-of-silence",
    titel: "The Sound of Silence",
    interpret: "Simon & Garfunkel",
    kategorie: "pop",
    tonart: "Am",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 6. Bund.",
    link: "https://tabs.ultimate-guitar.com/tab/simon-garfunkel/the-sound-of-silence-chords-760185",
    folge: `
Strophe:
Am G G Am
C F C C
C F C C
F F C C
G G Am Am
`
  },

  {
    id: "twist-and-shout",
    titel: "Twist and Shout",
    interpret: "The Beatles",
    kategorie: "pop",
    tonart: "D",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=The+Beatles+Twist+and+Shout",
    folge: `
Strophe:
D G A7 A7

Refrain:
D G A7 A7
`
  },

  {
    id: "ueber-den-wolken",
    titel: "Über den Wolken",
    interpret: "Reinhard Mey",
    kategorie: "pop",
    tonart: "G",
    link: "https://tabs.ultimate-guitar.com/tab/946605",
    folge: `
Strophe:
G Am D G

Refrain:
G Am D G
C G D G
`
  },

  {
    id: "viva-la-vida",
    titel: "Viva la Vida",
    interpret: "Coldplay",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 1. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Coldplay+Viva+la+Vida",
    folge: `
Strophe:
C D G Em

Refrain:
C D G Em
`
  },

  {
    id: "wagon-wheel",
    titel: "Wagon Wheel",
    interpret: "Old Crow Medicine Show",
    kategorie: "pop",
    tonart: "G",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Old+Crow+Medicine+Show+Wagon+Wheel",
    folge: `
Strophe:
G D Em C
G D C C

Refrain:
G D Em C
G D C C
`
  },

  {
    id: "wish-you-were-here",
    titel: "Wish You Were Here",
    interpret: "Pink Floyd",
    kategorie: "pop",
    tonart: "G",
    link: "https://tabs.ultimate-guitar.com/tab/pink-floyd/wish-you-were-here-chords-44555",
    folge: `
Strophe:
C D Am G
D C Am G
`
  },

  {
    id: "wonderwall",
    titel: "Wonderwall",
    interpret: "Oasis",
    kategorie: "pop",
    tonart: "Em",
    hinweis: "Zum Mitspielen mit der Aufnahme: Kapodaster in den 2. Bund.",
    link: "https://www.ultimate-guitar.com/search.php?search_type=title&value=Oasis+Wonderwall",
    folge: `
Strophe:
Em G D A7

Vor dem Refrain:
C D Em Em
C D G D

Refrain:
C Em G Em
`
  },

];
