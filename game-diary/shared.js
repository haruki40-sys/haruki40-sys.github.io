export const esc = v => String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
export async function read(path){
  const response=await fetch(path)
  if(!response.ok) throw Error(path)
  return response.json()
}
export const folder = g => 'games/'+encodeURIComponent(g.id)+'/'
export const cover = g => folder(g)+'images/'+encodeURIComponent(g.cover)+'.webp'
export const period = g => g.period || g.capturePeriod+' (캡처 기준)'
export const rating = g => g.rating ?? '미기입'
