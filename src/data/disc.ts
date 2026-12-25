// Sign groups in Evans's numbering, read from the rim to the centre. A slash marks the oblique stroke.
const A = '02-12-13-01-18/ 24-40-12 29-45-07/ 29-29-34 02-12-04-40-33 27-45-07-12 27-44-08 02-12-06-18-00 31-26-35 02-12-41-19-35 01-41-40-07 02-12-32-23-38/ 39-11 02-27-25-10-23-18 28-01/ 02-12-31-26/ 02-12-27-27-35-37-21 33-23 02-12-31-26/ 02-27-25-10-23-18 28-01/ 02-12-31-26/ 02-12-27-14-32-18-27 06-18-17-19 31-26-12 02-12-13-01 23-19-35/ 10-03-38 02-12-27-27-35-37-21 13-01 10-03-38';
const B = '02-12-22-40-07 27-45-07-35 02-37-23-05/ 22-25-27 33-24-20-12 16-23-18-43/ 13-01-39-33 15-07-13-01-18 22-37-42-25 07-24-40-35 02-26-36-40 27-25-38-01 29-24-24-20-35 16-14-18 29-33-01 06-35-32-39-33 02-09-27-01 29-36-07-08/ 29-08-13 29-45-07/ 22-29-36-07-08/ 27-34-23-25 07-18-35 07-45-07/ 07-23-18-24 22-29-36-07-08/ 09-30-39-18-07 02-06-35-23-07 29-34-23-25 45-07/';
const parse = (s: string) => s.split(' ').map((w) => ({ stroke: w.endsWith('/'), signs: w.replace('/', '').split('-').map(Number) }));
export const sides = { A: parse(A), B: parse(B) };

// Conventional names (Evans, as adopted by Unicode U+101D0). They describe the picture, not a sound.
export const names: [string, string][] = [
  ['Πεζός', 'Pedestrian'], ['Κεφαλή με λοφίο', 'Plumed head'], ['Κεφαλή με δερματοστιξία', 'Tattooed head'], ['Αιχμάλωτος', 'Captive'], ['Παιδί', 'Child'],
  ['Γυναίκα', 'Woman'], ['Κράνος', 'Helmet'], ['Γάντι', 'Gauntlet'], ['Τιάρα', 'Tiara'], ['Βέλος', 'Arrow'],
  ['Τόξο', 'Bow'], ['Ασπίδα', 'Shield'], ['Ρόπαλο', 'Club'], ['Χειροπέδες', 'Manacles'], ['Σκαπάνη', 'Mattock'],
  ['Πριόνι', 'Saw'], ['Καπάκι', 'Lid'], ['Μπούμερανγκ', 'Boomerang'], ['Πλάνη ξυλουργού', 'Carpentry plane'], ['Πίθος', 'Dolium'],
  ['Χτένι', 'Comb'], ['Σφεντόνα', 'Sling'], ['Κίονας', 'Column'], ['Κυψέλη', 'Beehive'], ['Πλοίο', 'Ship'],
  ['Κέρατο', 'Horn'], ['Δορά ζώου', 'Hide'], ['Πόδι ταύρου', "Bull's leg"], ['Αίλουρος', 'Cat'], ['Κριός', 'Ram'],
  ['Αετός', 'Eagle'], ['Περιστέρι', 'Dove'], ['Τόνος', 'Tunny'], ['Μέλισσα', 'Bee'], ['Πλάτανος', 'Plane tree'],
  ['Κλήμα', 'Vine'], ['Πάπυρος', 'Papyrus'], ['Ρόδακας', 'Rosette'], ['Κρίνο', 'Lily'], ['Ράχη βοδιού', 'Ox back'],
  ['Αυλός', 'Flute'], ['Τρίφτης', 'Grater'], ['Σουρωτήρι', 'Strainer'], ['Μικρός πέλεκυς', 'Small axe'], ['Κυματιστή ταινία', 'Wavy band'],
];
export const glyph = (n: number) => String.fromCodePoint(0x101d0 + n - 1);
export const count = (side: 'A' | 'B', n: number) => sides[side].flatMap((w) => w.signs).filter((s) => s === n).length;
