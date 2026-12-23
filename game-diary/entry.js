import {bindViewer} from './viewer.js'
import {read,esc,folder,cover,period,rating} from './shared.js'

const entry=document.querySelector('#entry')
async function show(){
  const id=new URLSearchParams(location.search).get('game')
  const game=(await read('games.json')).find(g=>g.id===id)
  if(!game) throw Error('game')
  const diary=await read(folder(game)+'diary.json')
  document.title=game.title+' | 나의 게임 연대기'
  document.querySelector('#year').textContent=game.year+' · PLAY LOG'
  const facts=[['플레이 기간',period(game)],['플레이 환경',diary.environment||game.platform],['원본 기록',diary.captures+'장'],['나의 평점',rating(game)]]
  function shot(s){
    const path=folder(game)+'images/'+encodeURIComponent(s.id)
    return `<button class="shot" data-original="${path}.jpg" data-caption="${esc(s.caption)}" aria-label="${esc(s.caption)} 확대">
      <img loading="lazy" src="${path}.webp" alt="${esc(s.caption)}">
      <span class="shotlabel">${esc(s.caption)}<small>${esc(s.time)}</small></span></button>`
  }
  entry.innerHTML=`<div class="hero"><img class="heroimg" src="${cover(game)}" alt="">
    <div class="heroinner"><div class="eyebrow">${esc(game.platform.toUpperCase())} · ${esc(game.releaseLabel || game.release)}</div>
    <h1>${esc(game.title)}<small>${esc(game.english)}</small></h1>
    <div class="pill">${esc(game.status)}</div>
    ${diary.difficulty?'<div class="pill muted">'+esc(diary.difficulty)+'</div>':''}
    ${diary.theme?'<p class="theme">'+esc(diary.theme)+'</p>':''}<p class="intro">${esc(diary.intro)}</p></div></div>
    <main><div class="facts">${facts.map(([k,v])=>`<div class="fact"><small>${k}</small><strong>${esc(v)}</strong></div>`).join('')}</div>
    <nav class="toc" aria-label="일기 목차">${diary.chapters.map((c,i)=>`<a href="#chapter-${i+1}">${esc(c.title)}</a>`).join('')}</nav>
    ${diary.chapters.map((c,i)=>`<section class="chapter" id="chapter-${i+1}">
      <div class="chapterhead"><div class="period">${esc(c.period)}</div><div><h2>${esc(c.title)}</h2><p>${esc(c.body)}</p></div></div>
      ${c.groups?.length?c.groups.map(group=>`<div class="shot-group"><h3>${esc(group.title)}</h3><div class="shots">${group.ids.map(id=>shot(c.shots.find(s=>s.id===id))).join('')}</div></div>`).join(''):`<div class="shots">${c.shots.map(shot).join('')}</div>`}${c.quotes?.length?`<div class="chapter-quotes"><h3>그때의 대화</h3>${c.quotes.map(q=>'<blockquote>'+esc(q)+'</blockquote>').join('')}</div>`:''}</section>`).join('')}
    ${diary.quotes?.length?`<div class="quotes"><h2>그때의 한마디</h2>${diary.quotes.map(q=>'<blockquote>'+esc(q)+'</blockquote>').join('')}<p class="note">${esc(diary.quoteNote || '공략을 요청했던 대화에서 발췌.')}</p></div>`:''}
    <div class="review">${diary.remaining?.length?`<div><h3>아직 남은 도전</h3><p>${diary.remaining.map(esc).join('<br>')}</p></div>`:''}
    <div><h3>나의 평가</h3><p class="score">평점 · ${esc(rating(game))}</p>
      ${diary.oneLine?`<p class="one-line"><b>한줄평</b> · ${esc(diary.oneLine)}</p>`:''}</div>
      <div class="clear-review"><h3>클리어 소감</h3>
        ${(diary.review||'미기입').split(/\n\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')}
      </div></div>
    ${diary.recordNote?'<p class="note">'+esc(diary.recordNote)+'</p>':''}<p class="note">스크린샷 ${diary.chapters.flatMap(c=>c.shots).length}장 · 사진을 누르면 원본을 볼 수 있습니다.</p></main>`
  bindViewer()
}
show().catch(()=>entry.innerHTML='<main>일기를 불러올 수 없습니다. <a href="./">목록으로 돌아가기</a></main>')
