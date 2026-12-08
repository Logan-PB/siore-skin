/* ───────── 시오레 약국 파트너 가이드 · 세팅/인플루언서/포스팅 지원 확장 ─────────
   ✏️ 수정 포인트는 아래 SUPPORT_CONFIG 한 곳에 모았습니다. (문구·링크·조건만 바꾸면 화면 전체 반영) */
const SUPPORT_CONFIG={
  seedingForm:'https://docs.google.com/forms/d/e/1FAIpQLScBMYsK1Uu-9zJ6oon1CRINne1SjBeql7DoBhRhSs3ulPXq-Q/viewform',
  phone:'01031093106',phoneLabel:'010-3109-3106',
  /* 포스팅 지원 신청 조건 — 실제 운영 조건으로 바꿔 주세요 */
  conditions:[
    ['시오레 거래 약국','B2B몰 등업(약국 등급 승인)이 완료된 약국'],
    ['시오레 진열 세팅','시오레 제품이 진열되어 촬영 가능한 약국'],
    ['촬영·태그 협조','약국 내 촬영과 SNS 게시물 내 약국명·위치 노출에 동의'],
  ],
  conditionNote:'인플루언서 선정·방문 일정·채널은 마케팅팀 배정 상황에 따라 조정되며, 신청이 곧 확정은 아닙니다. 담당자가 확인 후 개별 안내드립니다.'
};
const REF='assets/partner-guide/assets/ref/';
let SETUPS=[{"src": "ref/2612-full.jpg", "tag": "M · 라인 매대", "title": "NMN · DAILY RELIEF 2라인 매대", "desc": "두 라인을 나란히. 제품별 설명 카드와 테스터로 고객이 직접 비교하고 고르는 매대입니다.", "wide": true}, {"src": "ref/2612-zone.jpg", "tag": "L · 브랜드존", "title": "영상 사이니지 브랜드존", "desc": "상단 사인보드와 영상, 2라인 매대로 약국 안에 시오레만의 공간을 만듭니다.", "wide": false}, {"src": "ref/2612-nmn.jpg", "tag": "M · 라인 매대", "title": "NMN LINE 매대", "desc": "다국어 헤더와 시험 결과 POP로, 외국인 고객도 한눈에 알아보는 NMN 5종 진열.", "wide": false}, {"src": "ref/2612-twotone.jpg", "tag": "S · 선반 1칸", "title": "브랜드 헤더 + 투톤 디스플레이", "desc": "선반 한 칸에 브랜드 헤더와 투톤 디스플레이를 더하면, 작은 공간에서도 시오레가 분명하게 보입니다.", "wide": true}, {"src": "ref/2612-best3.jpg", "tag": "S · 선반 1칸", "title": "Pharmacy BEST 3 선반", "desc": "핵심 3종과 인증 POP. 기존 매대 한 칸에서 바로 시작합니다.", "wide": false}, {"src": "ref/2612-shelf.jpg", "tag": "S · 선반 1칸", "title": "기존 집기 활용 세팅", "desc": "약국이 쓰던 선반 그대로, 투톤 디스플레이 하나로 완성하는 시오레 존.", "wide": false}];
const SETUP_TYPES=[
  ['S','작은 공간에서 시작','카운터·선반 1칸','핵심 3~5종과 아크릴 POP로 간결하게'],
  ['M','라인으로 보여줄 때','매대 1~2단','라인 디바이더와 테스터, 다국어 POP로 고객이 스스로 고르도록'],
  ['L','브랜드 공간으로','브랜드존·아일랜드','전 라인을 모아 약국을 대표하는 브랜드 공간으로']
];
const INFLUENCERS=[
  {name:'송오브스킨',handle:'Song Of Skin',fol:'약 127만',label:'K-뷰티 크리에이터',plat:'Instagram',img:'song.jpg',url:'https://www.instagram.com/reels/Dd4lUixvrSU/',feat:true},
  {name:'tiffanymoonmd',handle:'@tiffanymoonmd',fol:'94만',label:'뷰티 전문가',plat:'Instagram',url:'https://www.instagram.com/p/Df4ycNRufeX/'},
  {name:'aniichakhunashvili',handle:'@aniichakhunashvili',fol:'30.4만',label:'뷰티 크리에이터',plat:'Instagram',url:'https://www.instagram.com/reel/Df1if6boqVc/'},
  {name:'kpharmacist_story',handle:'@kpharmacist_story',fol:'11.1만',label:'약사 · 약들약',plat:'Instagram',url:'https://www.instagram.com/reel/Df8da1tNaMs/'},
  {name:'tiffanymoonmd',handle:'@tiffanymoonmd',fol:'94만',label:'숏폼 버전',plat:'TikTok',url:'https://www.tiktok.com/@tiffanymoonmd/video/7709529488521989407'}
];
const OWNER_QA=[
  ['고객이 찾는 브랜드인가요?','국내외 뷰티 크리에이터와 약사 채널에서 시오레를 소개하고 있습니다. 거래 약국에는 방문 촬영 콘텐츠도 연결해 드립니다.','support','SNS 소개 사례'],
  ['진열 공간이 넉넉하지 않습니다.','카운터 한 칸부터 매대, 브랜드존까지. 약국의 공간에 맞춰 진열을 제안합니다.','support','진열 사례'],
  ['초도 재고가 부담스럽습니다.','출고일로부터 90일 이내의 정상 제품은 거래 조건에 따라 반품을 지원합니다. 기획 출고 제품은 제한될 수 있습니다.','enrollment','거래 조건'],
  ['직원도 설명할 수 있을까요?','제품별 인체적용시험 근거와 피부 고민별 상담 링크, 다국어 POP·교육 자료를 함께 드립니다. 처음 응대하는 직원도 근거를 갖고 설명할 수 있습니다.','products','제품과 근거'],
  ['가격 질서는 지켜지나요?','지정 약국 내 판매를 조건으로 공급하며, 거래 약국의 온라인 재판매는 허용하지 않습니다. 권장 소비자가는 공식몰 판매가를 기준으로 합니다.','enrollment','거래 조건']
];
const arrow='<i aria-hidden="true">→</i>';
function ownerCheck(){return `<section class="owner-check"><div class="section-head"><span class="overline">FOR PHARMACY OWNERS</span><h2>새 브랜드를 들이기 전,<br>약국이 묻는 다섯 가지.</h2><p>수요, 공간, 재고, 응대, 가격. 약국의 기준으로 시오레를 먼저 살펴보세요.</p></div><div class="qa-grid">${OWNER_QA.map(([q,a,to,cta],i)=>`<article><span class="qa-n">Q${i+1}</span><b>${q}</b><p>${a}</p><a href="#${to}">${cta} ${arrow}</a></article>`).join('')}</div></section>`;}
function supportTeaser(){return `<section class="support-teaser"><div class="st-copy"><span class="overline">PARTNERSHIP</span><h2>입점 이후에도,<br>시오레가 곁에 있습니다.</h2><ul><li><b>진열 제안</b><span>약국 공간에 맞춘 S·M·L 진열</span></li><li><b>SNS 콘텐츠</b><span>약국 방문 촬영과 후기 콘텐츠 연결</span></li><li><b>다국어 상담 도구</b><span>KR·EN·中·日 POP와 상담 링크</span></li></ul><div class="st-cta"><a class="primary" href="#support">진열 사례와 파트너 지원 보기 →</a><a href="${SUPPORT_CONFIG.seedingForm}" target="_blank" rel="noopener">포스팅 지원 신청 ↗</a></div></div><div class="st-photos"><img src="${REF}2612-zone.jpg" alt="시오레 브랜드존 세팅"><img src="${REF}2612-nmn.jpg" alt="NMN 라인 매대 세팅"><img src="${REF}song.jpg" alt="인플루언서 시오레 소개 콘텐츠"></div></section>`;}
function closingCta(){return `<section class="closing-cta"><span class="overline">START WITH SIORÉ</span><h2>약국 상담의 새로운 기준,<br>시오레와 시작하세요.</h2><p>B2B몰 가입 → 등록증 회신 → 등급 승인 → 재로그인 후 첫 주문. 진열과 콘텐츠 지원은 담당자가 함께 준비합니다.</p><div class="cc-actions"><a class="primary" href="${MALL}" target="_blank" rel="noopener">B2B몰 가입하기 ↗</a><a href="#enrollment">입점 절차 자세히</a><a href="tel:${SUPPORT_CONFIG.phone}">담당자 전화 ${SUPPORT_CONFIG.phoneLabel}</a><a href="sms:${SUPPORT_CONFIG.phone}">문자 문의</a></div></section>`;}
function support(){return `<section class="sp-hero"><div><span class="overline">PARTNER SUPPORT</span><h1>약국에서의 첫인상부터<br><em>SNS 속 이야기까지</em>.</h1><p>거래 약국의 진열 사례와 크리에이터 콘텐츠를 살펴보고, 약국에 맞는 지원을 신청해 보세요.</p><nav class="sp-jump"><a href="#" data-jump="sp-setup">01 진열 사례</a><a href="#sns">02 마케팅·SNS</a><a href="#" data-jump="sp-apply">03 포스팅 지원 신청</a></nav></div><img src="${REF}2612-twotone.jpg" alt="시오레 브랜드 헤더와 투톤 디스플레이 세팅"></section>
<section class="sp-block" id="sp-setup"><div class="section-head"><span class="overline">01 · IN PHARMACY</span><h2>약국에 놓인 시오레</h2><p>공간과 집기 규격에 맞춰 진열을 제안합니다. 사진을 누르면 크게 볼 수 있으며, 지원 범위는 약국별 상담으로 정합니다.</p></div><div class="ref-gallery">${SETUPS.map((s,i)=>`<${EDIT?'div':'button'} class="ref${s.wide?' wide':''}" data-ref="${i}" data-setup="${i}"><img src="${s.preview||asset+s.src}" alt="${s.title}" loading="lazy"><span class="ref-cap"><em>${s.tag}</em><b>${s.title}</b><small>${s.desc}</small></span></${EDIT?'div':'button'}>`).join('')}${window.editAddTile?editAddTile():''}</div><div class="setup-types">${SETUP_TYPES.map(t=>`<article><span class="sz">${t[0]}</span><div><b>${t[1]}</b><small>${t[2]}</small><p>${t[3]}</p></div></article>`).join('')}</div></section>
<section class="sp-apply" id="sp-apply"><div><span class="overline">03 · POSTING SUPPORT</span><h2>약국을 소개하는 콘텐츠,<br>포스팅 지원을 신청하세요.</h2><p>아래 조건을 갖춘 시오레 거래 약국이라면 신청하실 수 있습니다.</p><a class="apply-btn" href="${SUPPORT_CONFIG.seedingForm}" target="_blank" rel="noopener">포스팅 지원 신청하기 ↗</a><small>약 2~3분 · 신청서가 새 창으로 열립니다</small></div><div class="cond"><b>신청 조건</b><ul>${SUPPORT_CONFIG.conditions.map(c=>`<li><i>${ico('check')}</i><span><b>${c[0]}</b><small>${c[1]}</small></span></li>`).join('')}</ul><p>${SUPPORT_CONFIG.conditionNote}</p></div></section>${closingCta()}`;}
function openRef(key){const d=document.getElementById('detail');d.classList.remove('selection-dialog');d.classList.add('ref-dialog');const s=key==='visit'?{src:'ref/visit.jpg',title:'부산 블루랩약국 방문 사례',desc:'약국 방문·촬영을 중화권 SNS 후기로 연결한 사례입니다.',tag:'PHARMACY VISIT'}:SETUPS[Number(key)];document.getElementById('detail-body').innerHTML=`<img src="${s.preview||asset+s.src}" alt="${s.title}"><div class="ref-dbody"><span class="overline">${s.tag}</span><h2>${s.title}</h2><p>${s.desc}</p></div>`;d.showModal();}
function bindSupport(){document.querySelectorAll('[data-ref]').forEach(b=>b.onclick=e=>{e.preventDefault();openRef(b.dataset.ref)});const d=document.getElementById('detail');if(!d.dataset.sb){d.dataset.sb=1;d.addEventListener('close',()=>d.classList.remove('ref-dialog'));d.addEventListener('click',e=>{if(e.target===d)d.close()});}}
