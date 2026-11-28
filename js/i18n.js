/* Language support: LANG[code] = {name, ui:{...}, levels:{id:{...}}}. Fallback is English. */
const LANG_ORDER=[['hy','ՀԱՅ'],['en','EN'],['ru','РУС'],['fr','FR']];
let curLang='en';
function t(key,vars){
  const L=LANG[curLang]||LANG.en;
  let s=(L.ui&&L.ui[key]!==undefined)?L.ui[key]:(LANG.en.ui[key]!==undefined?LANG.en.ui[key]:key);
  if(vars)for(const k in vars)s=s.split('{'+k+'}').join(vars[k]);
  return s;
}
function levelText(id){const L=LANG[curLang];return(L&&L.levels&&L.levels[id])||LANG.en.levels[id]}
