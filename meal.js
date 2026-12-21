export function parseMeal(location) {
  if ((location.search && location.hash) || (location.hash || location.search).length > 8192) throw Error('invalid');
  const raw = (location.hash || location.search).slice(1);
  if (!raw || /%(?![\da-f]{2})/i.test(raw)) throw Error('invalid');
  const fields = new URLSearchParams(raw);
  const allowed = new Set(['type','name','kcal','protein','carbs','fat','fiber','confidence','assumptions','date','slot']);
  for (const [key] of fields) if (!allowed.has(key) || fields.getAll(key).length !== 1) throw Error('invalid');
  if (fields.has('type') && fields.get('type') !== 'nutritrack-meal-v1') throw Error('invalid');
  function text(key, max, fallback='') {
    const v = fields.get(key) ?? fallback;
    if ([...v].length > max || /[\x00-\x1f\x7f]/.test(v)) throw Error('invalid');
    return v.trim();
  }
  function number(key, max) {
    const v=fields.get(key);
    if (!v || !/^\d{1,5}$/.test(v) || Number(v)>max) throw Error('invalid');
    return Number(v);
  }
  const meal = {type:'nutritrack-meal-v1',name:text('name',60),kcal:number('kcal',20000),protein:number('protein',3000),carbs:number('carbs',3000),fat:number('fat',3000),fiber:number('fiber',1000),confidence:text('confidence',10,'medium'),assumptions:text('assumptions',500)};
  if (!meal.name || !['low','medium','high'].includes(meal.confidence)) throw Error('invalid');
  if (fields.has('date')) {
    const date=fields.get('date');
    if (!/^20\d{2}-\d{2}-\d{2}$/.test(date) || new Date(date+'T00:00:00Z').toISOString().slice(0,10)!==date) throw Error('invalid');
    meal.date=date;
  }
  if (fields.has('slot')) {
    const slot=fields.get('slot');
    if (!['breakfast','morning_snack','lunch','snack','dinner','extra'].includes(slot)) throw Error('invalid');
    meal.slot=slot;
  }
  return meal;
}
export function appLink(meal) {
  const component = value => encodeURIComponent(value).replace(/[!'()*]/g, c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
  const query = Object.entries(meal).filter(([k])=>k!=='type').map(([k,v])=>`${component(k)}=${component(v)}`).join('&');
  return 'nutritrack://log-meal?'+query;
}
