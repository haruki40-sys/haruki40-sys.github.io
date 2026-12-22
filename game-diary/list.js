import {read,esc,cover,period,rating} from './shared.js'
const list=document.querySelector('#games')
function card(g){
  const facts=[['출시',g.releaseLabel || g.release+'년'],['플랫폼',g.platform],['플레이 기간',period(g)],['평점',rating(g)]]
  return `<a class="card" href="entry.html?game=${encodeURIComponent(g.id)}">
    <img src="${cover(g)}" alt="">
    <div class="info"><small>${esc(g.english)}</small><h3>${esc(g.title)}</h3>
    <dl>${facts.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
    <div class="bottom"><b>${esc(g.status)}</b><strong>일기 보기 ↗</strong></div></div></a>`
}
async function start(){
  const games=await read('games.json')
  const years=[...new Set(games.map(g=>String(g.year)))].sort().reverse()
  function render(){
    const year=location.hash.slice(1)
    const visible=years.includes(year)?[year]:years
    document.querySelector('nav').innerHTML=['all',...years].map(y=>`<a href="#${y}" ${y===(years.includes(year)?year:'all')?'aria-current="true"':''}>${y==='all'?'전체 게임':y}</a>`).join('')
    list.innerHTML=visible.map(y=>{
      const group=games.filter(g=>String(g.year)===y)
      return `<section><h2>${y} <span>${group.length}개</span></h2>${group.map(card).join('')}</section>`
    }).join('')
  }
  addEventListener('hashchange',render)
  render()
}
start().catch(()=>list.textContent='목록을 불러올 수 없습니다.')
