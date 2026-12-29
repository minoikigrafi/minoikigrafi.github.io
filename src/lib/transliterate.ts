import { byValue } from '../data/linearb';

// Names whose Mycenaean spelling is known from the tablets.
const attested: Record<string, string> = {
  κνωσοσ: 'ko-no-so', knossos: 'ko-no-so', knosos: 'ko-no-so',
  φαιστοσ: 'pa-i-to', phaistos: 'pa-i-to', phaestos: 'pa-i-to', faistos: 'pa-i-to',
  αμνισοσ: 'a-mi-ni-so', amnisos: 'a-mi-ni-so',
  κυδωνια: 'ku-do-ni-ja', kydonia: 'ku-do-ni-ja',
  μελι: 'me-ri', τριπουσ: 'ti-ri-po', αναξ: 'wa-na-ka',
};

const V = 'aeiou';
const strip = (s: string) => s.toLowerCase().normalize('NFD').replace(/ϊ|ι\u0308/g, 'Ι').replace(/υ\u0308/g, 'Υ')
  .replace(/[\u0300-\u036f]/g, '').replace(/ς/g, 'σ').replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/æ/g, 'e').replace(/ł/g, 'l');

/** Spelling to sounds: an uppercase X is a consonant to be written out even before another consonant. */
function sounds(word: string): string {
  let w = word;
  if (/[α-ωΙΥ]/.test(w)) {
    // Ancient values: η and ει are written with the e signs, not with i as they sound today.
    const pairs: [RegExp, string][] = [
      [/ου/g, 'u'], [/αι/g, 'e'], [/ει(?=[aeiouαεηιουωΙΥ])/g, 'ej'], [/ει/g, 'e'], [/(οι|υι)/g, 'i'], [/αυ/g, 'aw'], [/[εη]υ/g, 'ew'],
      [/μπ/g, 'p'], [/^ντ/g, 'd'], [/ντ/g, 't'], [/γκ|γγ/g, 'k'], [/γχ/g, 'k'], [/τσ|τζ/g, 'z'],
      [/ξ/g, 'ks'], [/ψ/g, 'ps'], [/[θτ]/g, 't'], [/[φπ]/g, 'p'], [/[χκγ]/g, 'k'], [/β/g, 'w'], [/δ/g, 'd'],
      [/ζ/g, 'z'], [/[λρ]/g, 'r'], [/μ/g, 'm'], [/ν/g, 'n'], [/σ/g, 's'],
      [/α/g, 'a'], [/[εη]/g, 'e'], [/[ιυΙΥ]/g, 'i'], [/[οω]/g, 'o'],
    ];
    for (const [a, b] of pairs) w = w.replace(a, b);
  } else {
    const pairs: [RegExp, string][] = [
      [/sch|sh/g, 's'], [/ph/g, 'p'], [/th/g, 't'], [/ch|ck|kh/g, 'k'], [/qu(?=[aeio])/g, 'q'], [/qu?/g, 'k'],
      [/c(?=[eiy])/g, 's'], [/c/g, 'k'], [/x/g, 'ks'], [/ee|ea(?=[^aeiou])/g, 'i'], [/oo|ou/g, 'u'],
      [/y(?=[aeiou])/g, 'j'], [/y/g, 'i'], [/h/g, ''], [/v/g, 'w'], [/g/g, 'k'], [/[bf]/g, 'p'], [/l/g, 'r'],
    ];
    for (const [a, b] of pairs) w = w.replace(a, b);
  }
  return w.replace(/[^a-z]/g, '').replace(/([^aeiou])\1+/g, '$1');
}

const missing: Record<string, string> = { ji: 'i', wu: 'u', zi: 'ze', zu: 'zo', qu: 'ku' };
const syl = (c: string, v: string) => missing[c + v] ?? c + v;

/** Writes one word with the Mycenaean spelling rules. Returns syllable values, e.g. ['ma','ri','ja']. */
export function transliterateWord(raw: string): { syllables: string[]; attested: boolean } {
  const s = strip(raw);
  const known = attested[s.replace(/Ι/g, 'ι').replace(/Υ/g, 'υ')];
  if (known) return { syllables: known.split('-'), attested: true };
  const p = sounds(s);
  const out: string[] = [];
  let last = 'a';
  for (let i = 0; i < p.length; i++) {
    const c = p[i];
    const next = p[i + 1];
    if (V.includes(c)) {
      // A glide links i or u to a following vowel: Μαρία becomes ma-ri-ja.
      const prev = p[i - 1];
      if (prev === 'i' && c !== 'i') out.push(syl('j', c));
      else if (prev === 'u' && c !== 'u') out.push(syl('w', c));
      else out.push(c);
      last = c;
    } else if (next && V.includes(next)) {
      out.push(syl(c, next));
      last = next;
      i++;
      // Let the vowel just written count as the "previous sound" for the glide rule.
    } else if (!next) {
      // Final n, r, s, m are not written. Other final consonants borrow the vowel before them.
      if (!'nrsmwj'.includes(c)) out.push(syl(c, last));
      else if (c === 'w') out.push('u');
    } else if (c === 'w') {
      out.push('u');
    } else if ('nr'.includes(c) || (c === 's' && !'mnwr'.includes(next)) || (c === 'm' && next !== 'n')) {
      // n, r, m, and s before a stop, are not written. (s before m is: de-so-mo.)
    } else {
      // Clusters: the first consonant borrows the vowel that follows the cluster.
      const v = [...p.slice(i + 1)].find((x) => V.includes(x)) ?? last;
      out.push(syl(c, v));
    }
  }
  return { syllables: out.filter((x) => byValue[x]), attested: false };
}

export function transliterate(text: string) {
  return text.trim().split(/[\s\-.,'’]+/).filter(Boolean).slice(0, 4).map(transliterateWord).filter((w) => w.syllables.length);
}
