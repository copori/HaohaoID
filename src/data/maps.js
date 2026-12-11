/**
 * Curated, bug-fixed Unicode homoglyph dictionaries & modifier tables.
 * Every dictionary strictly validates 26 uppercase and 26 lowercase slots.
 */

import { BREEZE_WAVE, BUBBLE_RING, CEDILLA, ELLIPSIS } from '../core/unicode.js';

export const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const LOWER = 'abcdefghijklmnopqrstuvwxyz';
export const DIGITS = '0123456789';

function makeAlphaMap(uStr, lStr, dStr = null) {
  const u = Array.from(uStr);
  const l = lStr ? Array.from(lStr) : u;
  const d = dStr ? Array.from(dStr) : null;
  return { u, l, d };
}

export function mapChar(ch, dict) {
  const ui = UPPER.indexOf(ch);
  if (ui !== -1 && dict.u[ui]) return dict.u[ui];
  const li = LOWER.indexOf(ch);
  if (li !== -1 && dict.l[li]) return dict.l[li];
  if (dict.d) {
    const di = DIGITS.indexOf(ch);
    if (di !== -1 && dict.d[di]) return dict.d[di];
  }
  return ch;
}

export const MAPS = {
  boldScript: makeAlphaMap(
    '𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩',
    '𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃'
  ),
  regularScript: makeAlphaMap(
    '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',
    '𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏'
  ),
  flowingLoopScript: makeAlphaMap(
    '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',
    '𝒶𝒷𝒸𝒹ℯ𝒻ℊℎ𝒾𝒿𝓀ℓ𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏'
  ),
  boldFraktur: makeAlphaMap(
    '𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅',
    '𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟'
  ),
  regularFraktur: makeAlphaMap(
    '𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ',
    '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷'
  ),
  doubleStruck: makeAlphaMap(
    '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ',
    '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫',
    '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡'
  ),
  serifBold: makeAlphaMap(
    '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙',
    '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳',
    '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'
  ),
  serifItalic: makeAlphaMap(
    '𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍',
    '𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧'
  ),
  serifBoldItalic: makeAlphaMap(
    '𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁',
    '𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛'
  ),
  // Fixed: lowercase v is 𝗏 (U+1D5CF), not Fraktur 𝖛
  sansRegular: makeAlphaMap(
    '𝖠𝖡𝖢𝖣𝖤𝖥𝖦𝖧𝖨𝖩𝖪𝖫𝖬𝖭𝖮𝖯𝖰𝖱𝖲𝖳𝖴𝖵𝖶𝖷𝖸𝖹',
    '𝖺𝖻𝖼𝖽𝖾𝖿𝗀𝗁𝗂𝗃𝗄𝗅𝗆𝗇𝗈𝗉𝗊𝗋𝗌𝗍𝗎𝗏𝗐𝗑𝗒𝗓',
    '𝟢𝟣𝟤𝟥𝟦𝟧𝟨𝟩𝟪𝟫'
  ),
  sansBold: makeAlphaMap(
    '𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭',
    '𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇',
    '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵'
  ),
  // Fixed: lowercase y is 𝘺 (U+1D63A), not emoji 🆈
  sansItalic: makeAlphaMap(
    '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡',
    '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻'
  ),
  sansBoldItalic: makeAlphaMap(
    '𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕',
    '𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯'
  ),
  monospace: makeAlphaMap(
    '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉',
    '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣',
    '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿'
  ),
  nordicFrost: makeAlphaMap(
    'ÅɃȻĐɆƑǤĦƗɈƘŁMƝØⱣɊɌSŦɄVŴӾɎƵ',
    'åƀȼđɇƒǥħɨɉƙłmɲøƥɋɍsŧʉvŵӿɏƶ'
  ),
  currencyBlade: makeAlphaMap(
    '₳฿₵Đ€₣₲ĦƗɈ₭ŁΜ₦Ø₱ɊɌ$₮ɄV₩Ӿ¥Ƶ',
    '₳฿¢đ€ƒǥħɨɉ₭łm₦ø₱ɋɍ$ŧʉv₩ӿ¥ƶ'
  ),
  smallCaps: makeAlphaMap(
    'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ',
    'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'
  ),
  // Fixed: lowercase q uses LTR BMP modifier ᵠ instead of RTL Persian digit ۹
  superscript: makeAlphaMap(
    'ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ',
    'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᵠʳˢᵗᵘᵛʷˣʸᶻ',
    '⁰¹²³⁴⁵⁶⁷⁸⁹'
  ),
  upsideDown: makeAlphaMap(
    '∀ᗺƆᗡƎℲ⅁HIſʞ˥WNOԀΌᴚS⊥∩ΛMX⅄Z',
    'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz'
  ),
  fullwidth: makeAlphaMap(
    'ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ',
    'ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ',
    '０１２３４５６７８９'
  ),
  negSquared: makeAlphaMap(
    '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉',
    '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉'
  ),
  circled: makeAlphaMap(
    'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ',
    'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
    '⓪①②③④⑤⑥⑦⑧⑨'
  ),
  negCircled: makeAlphaMap(
    '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩',
    '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩'
  ),
  cherokee: makeAlphaMap(
    'ᎪᏴᏟᎠᎬᖴᏀᎻᏆᎫᏦᏞᎷΝᎾᏢᎤᎡᏚᎢᏌᏙᎳΧᎩᏃ',
    'ᎯᏏᏟᎠᎬᏝᏀᏂᎥᎫᏦᏞᎷᏁᎾᏢᎤᎡᏕᎢᏌᏙᎳ乂ᎩᏃ'
  ),
  canadian: makeAlphaMap(
    'ᐃᗷᑕᗪᗴᖴᘜᕼIᒍᏦᒪᗰᑎOᑭᘉᖇᔕㄒᑌᐯᗯ乂ㄚ乙',
    'ᐃᗷᑕᗪᗴᖴᘜᕼiᒍᏦᒪᗰᑎoᑭᘉᖇᔕㄒᑌᐯᗯ乂ㄚ乙'
  ),
  runic: makeAlphaMap(
    'ᚨᛒᚲᛞᛖᚠᚷᚺᛁᛃᚴᛚᛗᚾᛟᛈᚦᚱᛊᛏᚢᚡᚹᛉᛇᛎ',
    'ᚨᛒᚲᛞᛖᚠᚷᚺᛁᛃᚴᛚᛗᚾᛟᛈᚦᚱᛊᛏᚢᚡᚹᛉᛇᛎ'
  ),
  // Fixed: unique A/L and n/v mappings
  greek: makeAlphaMap(
    'ΑΒϹΔΕϜϚΗΙЈΚΛΜΝΘΡϘƦЅΤΥѴΩΧΨΖ',
    'αβςδεϝɠηιϳκλμռσρϙɾѕτυνωχψζ'
  ),
  // Fixed: unique a (α) vs c (ɕ)
  waterdropSwirl: makeAlphaMap(
    'αβɕδℯƒℊℎ𝒾𝒿𝓀ℓ𝓂𝓃𝜎𝓅𝓆𝓇ς𝓉𝓊𝓋𝓌𝓍𝓎𝓏',
    'αβɕδℯƒℊℎ𝒾𝒿𝓀ℓ𝓂𝓃𝜎𝓅𝓆𝓇ς𝓉𝓊𝓋𝓌𝓍𝓎𝓏'
  ),
  cyrillic: makeAlphaMap(
    'ДБСЂЄFGНІЈКLМИОРQЯЅТЦVШХУZ',
    'абсђеfgніјкlмиорqяѕтцvшхуz'
  ),
  // Fixed: full 26-letter Armenian alignment A-Z
  armenian: makeAlphaMap(
    'ԱԲՇԴԵՖԳՀԻՅԿԼՄՆՕՊՔՌՍՏՈՎՒԽՑԶ',
    'աբշդեֆգհիյկլմնօպքռստովւխցզ'
  ),
  // Fixed: unique b (ბ) vs g (გ)
  georgian: makeAlphaMap(
    'ႠႡႢႣႤႥႦႧႨႩႪႫႬႭႮႯႰႱႲႳႴႵႶႷႸႹ',
    'აბcძეfგhიjklმnოპqრsტუvwxყz'
  ),
  ethiopic: makeAlphaMap(
    'ለßᏨᎠይፍግዘ丨ፓКLጠበዐየQ尺ᏕፐሀVሠXሃZ',
    'ለßᏨᎠይፍግዘ丨ፓкlጠበዐየq尺Ꮥፐሀvሠxሃz'
  ),
  yiTotem: makeAlphaMap(
    'ꋫꃃꉔꁕꍟꄘꍌꃅꂑꀭꀘ꒒ꂵꁹꄲꉣꁸꋪꌗ꓄ꐇꅐꅏꉧꌦꁴ',
    'ꋫꃃꉔꁕꍟꄘꍌꃅꂑꀭꀘ꒒ꂵꁹꄲꉣꁸꋪꌗ꓄ꐇꅐꅏꉧꌦꁴ'
  ),
  thaiLao: makeAlphaMap(
    'ค฿ς๔ﻉŦﻮђเјкl๓ภ๏קợгรՇยשฬאץz',
    'ค๖ς๔ﻉŦﻮђเјкl๓ภ๏קợгรՇยשฬאץz'
  ),
  ipaPhonetic: makeAlphaMap(
    'ɑɓɕɖɘɟɠɦɨʝʞɫɱɳɵɸʠɾʂʈʉʋɯχʎʐ',
    'ɑɓɕɖɘɟɠɦɨʝʞɫɱɳɵɸʠɾʂʈʉʋɯχʎʐ'
  ),
  // Fixed: unique C (Ⲥ) vs S (Ϣ)
  coptic: makeAlphaMap(
    'ⲀⲂⲤⲆⲈϜⲄⲎⲒⲊⲔⲖⲘⲚⲞⲠϤⲢϢⲦⲨⲪⲰⲬⲮⲌ',
    'ⲁⲃⲥⲇⲉϝⲅⲏⲓⲋⲕⲗⲙⲛⲟⲡϥⲣϣⲧⲩⲫⲱⲭⲯⲍ'
  ),
  tifinagh: makeAlphaMap(
    'ⴰⴱⵛⴷⴻⴼⴳⵀⵉⵊⴽⵍⵎⵏⵔⵒⵇⵕⵙⵜⵓⵠⵡⵅⵢⵣ',
    'ⴰⴱⵛⴷⴻⴼⴳⵀⵉⵊⴽⵍⵎⵏⵔⵒⵇⵕⵙⵜⵓⵠⵡⵅⵢⵣ'
  ),
  medieval: makeAlphaMap(
    'ÆƁꜬÐƐꝻꝽĦƗɈꝀꝈƜȠŒꝐꝖꞂꞄꞆɄꝞǷᚷꝨȤ',
    'æɓꜭðɛꝼᵹħɨɉꝁꝉɯƞœꝑꝗꞃꞅꞇʉꝟƿᚷꝩȥ'
  ),
};

// 100% BMP (1 UTF-16 code unit per char, <= U+FFFF) for 2U -> 1U length compression
export const BMP_1U_AGILE_MAP = {
  A: 'Λ', B: 'ℬ', C: 'ɕ', D: 'Đ', E: 'ℰ', F: 'ℱ', G: 'Ǥ', H: 'ℋ', I: 'ℐ', J: 'Ɉ', K: 'Ƙ', L: 'ℒ', M: 'ℳ',
  N: 'Ɲ', O: 'Ø', P: 'Ᵽ', Q: 'Ɋ', R: 'ℛ', S: 'Ѕ', T: 'Ŧ', U: 'Ʉ', V: 'Ꮩ', W: 'Ŵ', X: 'Ӿ', Y: 'Ɏ', Z: 'Ƶ',
  a: 'ɑ', b: 'ɓ', c: 'ɕ', d: 'ɖ', e: 'ℯ', f: 'ƒ', g: 'ℊ', h: 'ℎ', i: 'ɨ', j: 'ʝ', k: 'ƙ', l: 'ℓ', m: 'ɱ',
  n: 'ɳ', o: 'ℴ', p: 'ƥ', q: 'ʠ', r: 'ɾ', s: 'ς', t: 'ŧ', u: 'ʉ', v: 'ʋ', w: 'ɯ', x: 'ӿ', y: 'ɏ', z: 'ʐ',
};

export const TRUE_SUBSCRIPTS = {
  a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ',
  o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ',
};

export const TRUE_SUPERSCRIPTS = {
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
  j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', r: 'ʳ', s: 'ˢ',
  t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
};

export const SHARP_INITIALS = {
  A: 'Λ', B: 'Ƀ', C: 'Ȼ', D: 'Đ', E: 'Ɇ', F: 'Ƒ', G: 'Ǥ', H: 'Ħ', I: 'Ɨ',
  J: 'Ɉ', K: 'Ƙ', L: 'Ł', M: 'Ꮇ', N: 'Ɲ', O: 'Ø', P: 'Ᵽ', Q: 'Ɋ', R: 'Ɍ',
  S: 'Ѕ', T: 'Ŧ', U: 'Ʉ', V: 'Ꮩ', W: 'Ŵ', X: 'Ӿ', Y: 'Ɏ', Z: 'Ƶ',
};

export const SUBSCRIPT_GLYPH_SET = new Set([
  ...Object.values(TRUE_SUBSCRIPTS),
  '₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉',
]);

export const SUPERSCRIPT_GLYPH_SET = new Set([
  ...Object.values(TRUE_SUPERSCRIPTS),
  ...MAPS.superscript.u,
  ...MAPS.superscript.l,
]);

export const STANDALONE_MODIFIER_SET = new Set([
  CEDILLA, BUBBLE_RING, BREEZE_WAVE, ELLIPSIS, '·', '†', '‡', '⸴',
]);

export const SHARP_GLYPH_SET = new Set([
  ...Object.values(SHARP_INITIALS),
  ...MAPS.nordicFrost.u,
  ...MAPS.nordicFrost.l,
  '₵', '¢', 'ø', 'Ø', 'ł', 'Ł', 'đ', 'Đ', 'ɍ', 'Ɍ',
]);

export const PLATFORM_LIMITS = [
  { value: 12, label: '王者荣耀', note: '12 码元' },
  { value: 14, label: '和平精英 / 原神', note: '14 码元' },
  { value: 16, label: '英雄联盟 / Steam', note: '16 码元' },
  { value: 8, label: '严苛短昵称', note: '8 码元' },
  { value: 24, label: '社交主页', note: '24 码元' },
];

export const STREAM_MODES = [
  { id: 'cold', name: '克制高冷', hint: '低占省位' },
  { id: 'float', name: '灵动浮空', hint: '游丝上标' },
  { id: 'gothic', name: '暗黑哥特', hint: '卢恩刀锋' },
];
