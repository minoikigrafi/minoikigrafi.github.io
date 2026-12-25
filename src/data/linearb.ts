// Sign values follow the Unicode names of the Linear B Syllabary block (U+10000).
const S = `10000 008 a|10001 038 e|10002 028 i|10003 061 o|10004 010 u|10005 001 da|10006 045 de|10007 007 di|10008 014 do|10009 051 du|1000A 057 ja|1000B 046 je|1000D 036 jo|1000E 065 ju|1000F 077 ka|10010 044 ke|10011 067 ki|10012 070 ko|10013 081 ku|10014 080 ma|10015 013 me|10016 073 mi|10017 015 mo|10018 023 mu|10019 006 na|1001A 024 ne|1001B 030 ni|1001C 052 no|1001D 055 nu|1001E 003 pa|1001F 072 pe|10020 039 pi|10021 011 po|10022 050 pu|10023 016 qa|10024 078 qe|10025 021 qi|10026 032 qo|10028 060 ra|10029 027 re|1002A 053 ri|1002B 002 ro|1002C 026 ru|1002D 031 sa|1002E 009 se|1002F 041 si|10030 012 so|10031 058 su|10032 059 ta|10033 004 te|10034 037 ti|10035 005 to|10036 069 tu|10037 054 wa|10038 075 we|10039 040 wi|1003A 042 wo|1003C 017 za|1003D 074 ze|1003F 020 zo|10040 025 a2|10041 043 a3|10042 085 au|10043 071 dwe|10044 090 dwo|10045 048 nwa|10046 029 pu2|10047 062 pte|10048 076 ra2|10049 033 ra3|1004A 068 ro2|1004B 066 ta2|1004C 087 twe|1004D 091 two`;

export interface Sign { ch: string; no: string; v: string }
export const signs: Sign[] = S.split('|').map((r) => {
  const [cp, no, v] = r.split(' ');
  return { ch: String.fromCodePoint(parseInt(cp, 16)), no: 'B' + no, v };
});
export const byValue: Record<string, Sign> = Object.fromEntries(signs.map((s) => [s.v, s]));

// Attested words: [transliteration, Greek form, meaning in Greek, meaning in English]
export const words: [string, string, string, string][] = [
  ['ko-no-so', 'Κνωσός', 'η Κνωσός', 'Knossos'],
  ['pa-i-to', 'Φαιστός', 'η Φαιστός', 'Phaistos'],
  ['a-mi-ni-so', 'Αμνισός', 'η Αμνισός, το λιμάνι της Κνωσού', 'Amnisos, the harbour of Knossos'],
  ['ku-do-ni-ja', 'Κυδωνία', 'η Κυδωνία, τα σημερινά Χανιά', 'Kydonia, modern Chania'],
  ['wa-na-ka', 'ἄναξ', 'άνακτας, βασιλιάς', 'king'],
  ['me-ri', 'μέλι', 'μέλι', 'honey'],
  ['wo-no', 'οἶνος', 'κρασί', 'wine'],
  ['ti-ri-po', 'τρίπους', 'τρίποδας', 'tripod'],
  ['po-me', 'ποιμήν', 'βοσκός', 'shepherd'],
  ['ko-wo', 'κόρος', 'αγόρι', 'boy'],
  ['ko-wa', 'κόρη', 'κορίτσι', 'girl'],
  ['ka-ko', 'χαλκός', 'χαλκός', 'bronze'],
  ['a-to-ro-qo', 'ἄνθρωπος', 'άνθρωπος', 'human being'],
  ['i-qo', 'ἵππος', 'άλογο', 'horse'],
  ['ku-mi-no', 'κύμινον', 'κύμινο', 'cumin'],
  ['sa-sa-ma', 'σήσαμα', 'σουσάμι', 'sesame'],
];
export const spell = (tr: string) => tr.split('-').map((v) => byValue[v].ch).join('');
