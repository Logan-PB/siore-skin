/* SIORÉ 상담링크 3PICK 개편 (2026-12-03)
   - 2단계 피부 상태: 1화면 1질문(7단계) + 자동 넘김
   - 분석 중 화면(약 2초)
   - 결과: 피부 코드 / 부위별 체크 / 3PICK 케어 3탭 + 제품 상세보기(판매 가이드·임상 전후·인증)
   추천 로직·문항·저장 기능은 그대로 쓰고 화면 구성만 바꾼다. */
(function(){
  'use strict';
  var L=function(){try{return languageMode||'ko'}catch(e){return 'ko'}};
  var Q=function(ko,en,zh,ja){return {ko:ko,en:en,zh:zh,ja:ja}};
  var esc=function(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  var T=function(q){return esc(q[L()]||q.ko)};
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var host=function(){return $('#focus-dialog')||document.body};

  /* ================= 1. 2단계: 1화면 1질문 ================= */
  var page=1;
  function s2(){return $('#step2')}
  function pageEls(){
    var s=s2();if(!s)return {};
    var A=$('[data-med-question="skin"]',s)||$('.choice-block',s),B=$('#skin-assessment',s);
    var C=[].slice.call(s.children).filter(function(el){return el!==A&&el!==B&&!el.matches('.panel-header,.consult-step-notice,.p3-pbar')});
    return {A:A,B:B,C:C};
  }
  function asIdx(){var m=($('#skin-assessment header small')||{}).textContent||'';var r=/(\d)\s*\/\s*5/.exec(m);return r?+r[1]:1}
  var shownIdx=1;
  function stepNo(){return page===1?1:page===2?1+asIdx():7}
  function ensureBar(){
    var s=s2();if(!s)return null;var b=$('.p3-pbar',s);
    if(!b){b=document.createElement('div');b.className='p3-pbar';b.innerHTML='<button type="button" class="p3-back" aria-label="back"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><div class="p3-pmeta"><span class="p3-pstep"></span><span class="p3-ptitle"></span></div><div class="p3-ptrack"><i></i></div>';
      s.insertBefore(b,s.firstChild);$('.p3-back',b).addEventListener('click',back)}
    return b;
  }
  var TITLES=[Q('피부 타입','Skin type','肤质','肌タイプ'),Q('빠른 피부 체크','Quick skin check','快速肤况','かんたん肌チェック'),Q('마무리 체크','Final check','最后确认','最終チェック')];
  function show(){
    var s=s2();if(!s)return;s.classList.add('p3-paged');var e=pageEls(),b=ensureBar();
    [e.A,e.B].concat(e.C||[]).forEach(function(el){if(el)el.removeAttribute('data-p3on')});
    (page===1?[e.A]:page===2?[e.B]:e.C).forEach(function(el){if(el)el.setAttribute('data-p3on','')});
    if(b){var n=stepNo();$('.p3-pstep',b).textContent='STEP '+n+' / 7';$('.p3-ptitle',b).innerHTML=T(TITLES[page-1]);$('.p3-ptrack i',b).style.width=(n/7*100)+'%'}
    s.setAttribute('data-p3page',page);shownIdx=asIdx();
  }
  function go(p){page=Math.max(1,Math.min(3,p));var s=s2();if(s){s.classList.remove('p3-in');void s.offsetWidth;s.classList.add('p3-in')}show();try{(host().querySelector('.wrapper')||host()).scrollTo({top:0})}catch(e){}window.scrollTo(0,0)}
  function back(){
    if(page===3)return go(2);
    if(page===2){var i=asIdx();if(i>1){var nb=$$('#skin-assessment .skin-assessment-progress button')[i-2];if(nb){nb.click();setTimeout(show,30);return}}return go(1)}
    var prev=$('#step2 .panel-actions .btn-ghost');if(prev)prev.click();
  }
  function allAnswered(){var bs=$$('#skin-assessment .skin-assessment-progress button');if(bs.length!==5)return false;var done=bs.filter(function(b){return b.dataset.state==='done'||/✓/.test(b.textContent)}).length;
    var cur=$$('#skin-assessment fieldset button').some(function(b){return b.offsetWidth&&(b.classList.contains('selected')||b.getAttribute('aria-pressed')==='true'||b.classList.contains('active'))});
    return done>=5||(done>=4&&cur&&asIdx()===5)}
  document.addEventListener('click',function(ev){
    var s=s2();if(!s||!s.classList.contains('active')||!ev.target.closest)return;
    if(page===1&&ev.target.closest('.type-card')){setTimeout(function(){if($$('#step2 .type-card.selected').length)go(2)},420);return}
    if(page===2){
      var t=ev.target.closest('button');if(!t)return;
      var inAs=!!t.closest('#skin-assessment')||(!document.contains(t)&&!!$('#skin-assessment'));
      var isNav=!!t.closest('.skin-assessment-progress')||/^\s*(✓|\d)\s*$/.test(t.textContent);
      if(!inAs||isNav)return;var was=shownIdx;
      setTimeout(function(){show();if(was===5)setTimeout(function(){go(3)},260)},380);
    }
  },true);
  function watchStep2(){
    var s=s2();if(!s||s.__p3w)return;s.__p3w=true;var was=s.classList.contains('active');
    new MutationObserver(function(){var now=s.classList.contains('active');if(now&&!was){page=1;show()}was=now}).observe(s,{attributes:true,attributeFilter:['class']});
    var as=$('#skin-assessment',s);if(as)new MutationObserver(function(){if(page===2)setTimeout(function(){var b=$('.p3-pbar');if(b){var n=stepNo();$('.p3-pstep',b).textContent='STEP '+n+' / 7';$('.p3-ptrack i',b).style.width=(n/7*100)+'%'}},0)}).observe(as,{childList:true});
    show();
  }

  /* ================= 2. 분석 중 화면 ================= */
  var passing=false;
  document.addEventListener('click',function(ev){
    var btn=ev.target.closest&&ev.target.closest('#btn-to-step3');if(!btn||passing||btn.disabled)return;
    ev.preventDefault();ev.stopImmediatePropagation();analyzing(function(){passing=true;btn.click();passing=false});
  },true);
  function analyzing(done){
    var old=$('.p3-ana');if(old)old.remove();
    var rows=[Q('고른 고민 정리','Sorting your concerns','整理所选困扰','選んだ悩みを整理'),Q('4가지 축 피부 코드','4-axis skin code','4轴肌肤代码','4軸の肌コード'),Q('3PICK 기초관리 세트 구성','Building your 3PICK basic set','组成3PICK基础护理套组','3PICK基礎ケアセットを構成'),Q('제품별 인증·임상 근거 연결','Linking certifications & clinical data','连接认证与临床依据','認証・臨床データを連携')];
    var el=document.createElement('div');el.className='p3-ana';el.setAttribute('role','status');
    el.innerHTML='<div class="p3-ana-in"><div class="p3-ring"><i></i><b>····</b></div><h2>'+T(Q('답변으로 맞춤 솔루션을<br>정리하고 있어요','Putting together<br>your solution','正在根据回答<br>整理专属方案','回答をもとに<br>ソリューションを整理中'))
      .replace(/&lt;br&gt;/g,'<br>')+'</h2><ul>'+rows.map(function(r){return '<li><span>'+T(r)+'</span><em class="w">'+T(Q('대기','Waiting','等待','待機'))+'</em></li>'}).join('')+'</ul><p>'+T(Q('화장품 상담 결과이며 진단이 아니에요','Cosmetic consultation, not a diagnosis','化妆品咨询，并非诊断','化粧品相談であり診断ではありません'))+'</p></div>';
    host().appendChild(el);
    var code=(window.__siore3&&(function(){try{return window.__siore3.codeInfo().code}catch(e){return ''}})())||'SKIN';
    var lis=$$('li',el),i=0;
    (function tick(){
      if(i>0){var p=lis[i-1].querySelector('em');p.className='ok';p.textContent=T(Q('완료','Done','完成','完了'))}
      if(i<lis.length){var c=lis[i].querySelector('em');c.className='run';c.textContent=T(Q('진행 중','Working','进行中','進行中'));$('.p3-ring b',el).textContent=code.slice(0,i+1).padEnd(4,'·');i++;setTimeout(tick,520)}
      else setTimeout(function(){el.classList.add('out');done();setTimeout(function(){el.remove()},400)},300);
    })();
  }

  /* ================= 3. 결과 3탭 ================= */
  var tab=3;
  var IMG={derm:'images/cert/dermatest-excellent-2025.png',irr:'images/cert/cert-irritation.png',pore:'images/guide/badge-pore.jpg',cool:'images/guide/badge-cool.jpg'};
  var CC='images/clinical/cards/';
  var EX={
    noncomedo:{img:IMG.pore,cls:'ex-pore',t:Q('논코메도제닉 시험완료','Non-comedogenic tested','无致粉刺测试完成','ノンコメドジェニックテスト済み'),s:Q('모공을 막지 않는지 확인한 시험 · 여드름성 피부 사용 적합','Tested not to clog pores · suitable for acne-prone skin','经测试不堵塞毛孔 · 适合痘痘肌','毛穴をふさがないか確認 · ニキビ肌使用適合')},
    temp:{img:IMG.cool,cls:'ex-cool',t:Q('피부 온도 -10.041℃','Skin temp. −10.041℃','肌肤温度 −10.041℃','肌温度 −10.041℃'),s:Q('가온 자극 후 1회 사용 직후 평균 감소 (N=22)','Average drop right after one use on heated skin (N=22)','加热刺激后使用1次即刻平均下降（N=22）','加温後1回使用直後の平均低下（N=22）')}
  };
  var SRC=Q('출처: 시오레 약국 판매 소구 포인트(2026.12)','Source: SIORÉ pharmacy selling-point guide (Dec 2026)','来源：SIORÉ 药局销售要点（2026.12）','出典：SIORÉ 薬局販売ポイント（2026.12）');
  var D={
    cleansing:{key:Q('노폐물 99.48% 세정','Removes 99.48% of impurities','污垢清洁 99.48%','汚れ 99.48% 洗浄'),extra:['noncomedo'],
      clin:[[CC+'cleansing-waste.png',Q('노폐물 99.48% 세정 · 1회 직후','Impurities 99.48% removed · after 1 use','污垢 99.48% · 使用1次后','汚れ 99.48% · 1回使用直後')],[CC+'cleansing-makeup.png',Q('메이크업 91.59% 세정','Makeup 91.59% removed','彩妆 91.59%','メイク 91.59%')]],
      cert:[Q('여드름성 피부 사용 적합 (논코메도제닉 시험 완료)','Suitable for acne-prone skin (non-comedogenic tested)','适合痘痘肌（无致粉刺测试完成）','ニキビ肌使用適合（ノンコメドジェニックテスト済み）'),Q('약산성 · 무향','Weakly acidic · fragrance-free','弱酸性 · 无香','弱酸性・無香料')],fn:SRC},
    bubbleToner:{key:Q('광채 +403% · 1회 직후','Radiance +403% · after 1 use','光泽 +403% · 使用1次后','ツヤ +403%・1回使用直後'),extra:[],
      clin:[[CC+'bubble-glow.png',Q('피부 광채 +403.37% · 1회 직후','Radiance +403.37% · after 1 use','光泽 +403.37% · 使用1次后','ツヤ +403.37%・1回使用直後')],[CC+'bubble-moisture.png',Q('피부 수분 +148.70% · 1회 직후','Hydration +148.70% · after 1 use','水分 +148.70% · 使用1次后','水分 +148.70%・1回使用直後')]],
      cert:[Q('미백·주름 개선 2중 기능성','Dual-function: brightening & wrinkle care','美白·抗皱双重功效','美白・シワ改善の2重機能性'),Q('무향','Fragrance-free','无香','無香料')],
      fn:Q('*시험기관: 한국피부과학연구원 · 2025.6.19~7.11 · 39~63세 성인 여성 22명','*Korea Institute of Dermatological Sciences · Jun 19–Jul 11 2025 · 22 women aged 39–63','*韩国皮肤科学研究院 · 2025.6.19~7.11 · 39~63岁女性22名','*韓国皮膚科学研究院・2025.6.19~7.11・39~63歳女性22名')},
    essenceToner:{key:Q('수분 +136.58% · 1회 직후','Hydration +136.58% · after 1 use','水分 +136.58% · 使用1次后','水分 +136.58%・1回使用直後'),extra:[],
      clin:[[CC+'essence-moisture.png',Q('수분량 +136.58% · 1회 직후','Hydration +136.58% · after 1 use','水分 +136.58% · 使用1次后','水分 +136.58%・1回使用直後')],[CC+'essence-texture.png',Q('피부결 -11.84% · 1회 직후','Texture −11.84% · after 1 use','肤质 −11.84% · 使用1次后','キメ −11.84%・1回使用直後')]],
      cert:[Q('정제수 대신 감잎수 85.77%','85.77% persimmon-leaf water instead of purified water','以85.77%柿叶水代替纯净水','精製水の代わりに柿の葉水85.77%'),Q('무향','Fragrance-free','无香','無香料')],fn:SRC},
    repairAmpoule:{key:Q('광채 +475.98% · 1회 직후','Radiance +475.98% · after 1 use','光泽 +475.98% · 使用1次后','ツヤ +475.98%・1回使用直後'),extra:['noncomedo'],
      clin:[[CC+'ampoule-barrier.png',Q('피부 광채 +475.98% · 1회 직후','Radiance +475.98% · after 1 use','光泽 +475.98% · 使用1次后','ツヤ +475.98%・1回使用直後')]],
      cert:[Q('여드름성 피부 사용 적합 (논코메도제닉 시험 완료)','Suitable for acne-prone skin (non-comedogenic tested)','适合痘痘肌（无致粉刺测试完成）','ニキビ肌使用適合（ノンコメドジェニックテスト済み）'),Q('피지 분비량 -29.23% (2주)','Sebum −29.23% (2 weeks)','皮脂分泌 −29.23%（2周）','皮脂分泌量 −29.23%（2週間）'),Q('무향','Fragrance-free','无香','無香料')],fn:SRC},
    serum:{key:Q('입가주름 -13.60% · 4주','Mouth wrinkles −13.60% · 4 weeks','嘴角皱纹 −13.60% · 4周','口元のシワ −13.60%・4週間'),extra:[],
      clin:[[CC+'serum-mouth-wrinkle.png',Q('입가주름 -13.60% · 4주 사용 후','Mouth wrinkles −13.60% · after 4 weeks','嘴角皱纹 −13.60% · 使用4周后','口元のシワ −13.60%・4週間後')],[CC+'serum-glow.png',Q('광채 +564.64% · 리치 크림 병행 1회 직후','Radiance +564.64% · with Rich Cream, after 1 use','光泽 +564.64% · 搭配丰润面霜使用1次后','ツヤ +564.64%・リッチクリーム併用1回直後')]],
      cert:[Q('미백·주름 개선 2중 기능성','Dual-function: brightening & wrinkle care','美白·抗皱双重功效','美白・シワ改善の2重機能性'),Q('무향 · 화장 전 프라이머로도 사용','Fragrance-free · works as a primer','无香 · 可作妆前乳','無香料・化粧下地にも')],
      fn:Q('*시험기관: 한국피부과학연구원 · 2025.6.20~8.1 · 34~69세 성인 여성 23명','*Korea Institute of Dermatological Sciences · Jun 20–Aug 1 2025 · 23 women aged 34–69','*韩国皮肤科学研究院 · 2025.6.20~8.1 · 34~69岁女性23名','*韓国皮膚科学研究院・2025.6.20~8.1・34~69歳女性23名')},
    soothingCream:{key:Q('수분 +148.87% · 1회 직후','Hydration +148.87% · after 1 use','水分 +148.87% · 使用1次后','水分 +148.87%・1回使用直後'),extra:[],
      clin:[[CC+'soothing-cream-moisture.png',Q('즉각적 보습량 +148.87%','Instant hydration +148.87%','即时保湿 +148.87%','即時保湿量 +148.87%')],[CC+'soothing-cream-24h.png',Q('24시간 보습 지속 +56.65%','24h hydration +56.65%','24小时保湿 +56.65%','24時間保湿 +56.65%')]],
      cert:[Q('미백·주름 개선 2중 기능성','Dual-function: brightening & wrinkle care','美白·抗皱双重功效','美白・シワ改善の2重機能性'),Q('무향','Fragrance-free','无香','無香料')],fn:SRC},
    richCream:{key:Q('팔자주름 -21.89% · 4주','Nasolabial lines −21.89% · 4 weeks','法令纹 −21.89% · 4周','ほうれい線 −21.89%・4週間'),extra:[],
      clin:[[CC+'rich-moisture.png',Q('피부 보습 +45.11% · 4주','Moisture +45.11% · 4 weeks','保湿 +45.11% · 4周','保湿 +45.11%・4週間')]],
      cert:[Q('미백·주름 개선 2중 기능성','Dual-function: brightening & wrinkle care','美白·抗皱双重功效','美白・シワ改善の2重機能性'),Q('팔자주름 -21.89% (4주)','Nasolabial lines −21.89% (4 weeks)','法令纹 −21.89%（4周）','ほうれい線 −21.89%（4週間）'),Q('무향','Fragrance-free','无香','無香料')],fn:SRC},
    comfortCream:{key:Q('24시간 보습 지속 +60.58%','24h hydration +60.58%','24小时保湿 +60.58%','24時間保湿 +60.58%'),extra:['noncomedo'],
      clin:[[CC+'comfort-moisture.png',Q('즉각적 보습량 +110.79%','Instant hydration +110.79%','即时保湿 +110.79%','即時保湿量 +110.79%')],[CC+'comfort-pigmentation.png',Q('기미·색소침착 9.81% 개선 · 2주','Dark spots 9.81% improved · 2 weeks','色斑 改善9.81% · 2周','シミ・色素沈着 9.81%改善・2週間')]],
      cert:[Q('여드름성 피부 사용 적합 (논코메도제닉 시험 완료)','Suitable for acne-prone skin (non-comedogenic tested)','适合痘痘肌（无致粉刺测试完成）','ニキビ肌使用適合（ノンコメドジェニックテスト済み）'),Q('피지 분비량 -28.95% (2주)','Sebum −28.95% (2 weeks)','皮脂分泌 −28.95%（2周）','皮脂分泌量 −28.95%（2週間）'),Q('무향','Fragrance-free','无香','無香料')],
      fn:Q('*시험기관: 한국피부과학연구원 · 2025.6.18~7.25 · 30~68세 성인 남녀 22명','*Korea Institute of Dermatological Sciences · Jun 18–Jul 25 2025 · 22 adults aged 30–68','*韩国皮肤科学研究院 · 2025.6.18~7.25 · 30~68岁成人22名','*韓国皮膚科学研究院・2025.6.18~7.25・30~68歳成人22名')},
    soothingGel:{key:Q('피부 온도 -10.041℃ · 1회 직후','Skin temp. −10.041℃ · after 1 use','肌肤温度 −10.041℃ · 使用1次后','肌温度 −10.041℃・1回使用直後'),extra:['noncomedo','temp'],
      clin:[[CC+'gel-temperature.svg',Q('피부 온도 -10.041℃ · 가온 후 1회','Skin temp. −10.041℃ · heated skin, 1 use','肌肤温度 −10.041℃ · 加热后1次','肌温度 −10.041℃・加温後1回')],[CC+'gel-sebum.png',Q('피부 각질 -42.18% · 1회 직후','Flaking −42.18% · after 1 use','角质 −42.18% · 使用1次后','角質 −42.18%・1回使用直後')]],
      cert:[Q('여드름성 피부 사용 적합 (논코메도제닉 시험 완료)','Suitable for acne-prone skin (non-comedogenic tested)','适合痘痘肌（无致粉刺测试完成）','ニキビ肌使用適合（ノンコメドジェニックテスト済み）'),Q('무향 · 알코올·향료 무첨가','Fragrance-free · no alcohol','无香 · 无酒精','無香料・アルコール無添加')],
      fn:Q('*가온한 피부의 사용 전후 비교(N=22)이며 평상시 피부 온도 감소를 의미하지 않습니다. 개인차가 있습니다.','*Comparison on heated skin (N=22); not a drop in normal skin temperature. Results vary.','*为加热后肌肤使用前后对比（N=22），并非日常肤温下降。因人而异。','*加温した肌の使用前後比較（N=22）で、平常時の肌温度低下を意味しません。個人差があります。')}
  };
  var ROLE={bubbleToner:'TONER',essenceToner:'TONER',serum:'SERUM',repairAmpoule:'AMPOULE',soothingGel:'GEL',soothingCream:'CREAM',comfortCream:'CREAM',richCream:'CREAM',cleansing:'CLEANSER'};
  var NMNK=['cleansing','bubbleToner','serum','soothingCream','richCream'];
  /* 부위 */
  var ZN={fore:Q('이마','Forehead','额头','おでこ'),eye:Q('눈가','Eye area','眼周','目元'),tz:Q('코·T존','Nose · T-zone','鼻·T区','鼻・Tゾーン'),cheek:Q('볼','Cheeks','脸颊','頬'),jaw:Q('입가·턱','Mouth · jaw','嘴角·下巴','口元・あご')};
  var ZP={fore:[[50,19]],eye:[[31,40],[69,40]],tz:[[50,51]],cheek:[[26,60],[74,60]],jaw:[[50,80]]};
  var CZ={'건조':['cheek'],'민감':['cheek'],'열감홍조':['cheek'],'안티에이징':['eye','jaw'],'광채톤업':['cheek'],'트러블':['jaw','fore'],'피지':['tz'],'장벽회복':['cheek'],'각질':['tz','fore']};
  var CNAME={'건조':Q('건조','Dryness','干燥','乾燥'),'민감':Q('민감','Sensitivity','敏感','敏感'),'열감홍조':Q('열감·홍조','Heat / redness','热感·泛红','ほてり・赤み'),'안티에이징':Q('탄력','Firmness','弹力','ハリ'),'광채톤업':Q('광채·톤','Radiance','光泽·肤色','ツヤ・トーン'),'트러블':Q('트러블','Blemishes','痘痘','肌荒れ'),'피지':Q('피지','Sebum','油脂','皮脂'),'장벽회복':Q('장벽','Barrier','屏障','バリア'),'각질':Q('각질','Texture','角质','角質')};
  var LV={hi:Q('집중 케어','Focus care','重点护理','集中ケア'),md:Q('살펴보기','Keep an eye','留意观察','様子見'),ok:Q('편안','Comfortable','舒适','安定')};
  function concerns(){try{return (window.__siore3.st().concerns||[]).slice(0,3)}catch(e){try{return selectedConcerns.slice(0,3)}catch(x){return []}}}

  function zonesHTML(){
    var cs=concerns(),z={};
    cs.forEach(function(c,i){(CZ[c]||[]).forEach(function(k){var lv=i<2?'hi':'md';if(!z[k]||z[k].lv==='md'&&lv==='hi')z[k]={lv:lv,c:[]};if(z[k].c.indexOf(c)<0)z[k].c.push(c)})});
    var pins='',rows='';
    Object.keys(ZN).forEach(function(k){var v=z[k]||{lv:'ok',c:[]};ZP[k].forEach(function(p){pins+='<span class="p3-pin lv-'+v.lv+'" style="left:'+p[0]+'%;top:'+p[1]+'%">'+T(ZN[k])+' · '+T(LV[v.lv])+'</span>'})});
    ['hi','md'].forEach(function(lv){Object.keys(z).filter(function(k){return z[k].lv===lv}).forEach(function(k){rows+='<div class="p3-zrow"><div><b>'+T(ZN[k])+'</b><span>'+z[k].c.map(function(c){return CNAME[c]?T(CNAME[c]):esc(c)}).join(' · ')+'</span></div><em class="lv-'+lv+'">'+T(LV[lv])+'</em></div>'})});
    var calm=Object.keys(ZN).filter(function(k){return !z[k]}).map(function(k){return T(ZN[k])});
    if(calm.length)rows+='<div class="p3-zrow"><div><b>'+calm.join(' · ')+'</b><span>'+T(Q('따로 고른 고민 없음','No concern picked','未选择困扰','選んだ悩みなし'))+'</span></div><em class="lv-ok">'+T(LV.ok)+'</em></div>';
    return '<div class="p3-face"><img src="images/consult/zone-face.jpg?v=1" alt="">'+pins+'</div>'
      +'<div class="p3-legend"><em class="lv-hi">'+T(LV.hi)+'</em><em class="lv-md">'+T(LV.md)+'</em><em class="lv-ok">'+T(LV.ok)+'</em><small>'+T(Q('고른 고민 기준 · 측정값 아님','Based on your picks · not a measurement','依据所选困扰 · 非测量值','選んだ悩み基準・測定値ではありません'))+'</small></div>'
      +'<div class="p3-zlist">'+rows+'</div>';
  }

  function items(){try{return window.__siore3.why()||[]}catch(e){return []}}
  function pickHTML(){
    var it=items(),S3=window.__siore3;if(!it.length)return '';
    var keys=it.map(function(w){return w.k}),u={am:'',pm:''};try{u=S3.useRows(keys)}catch(e){}
    var roles=it.map(function(w){return ROLE[w.k]||''}).filter(Boolean);
    var cards=it.map(function(w,i){var d=D[w.k]||{key:Q('','','',''),extra:[]},b=NMNK.indexOf(w.k)<0;var nm='';try{nm=S3.pname(w.k)}catch(e){}nm=nm||w.name;
      return '<button type="button" class="p3-pc'+(b?' bl':'')+'" data-p3-open="'+i+'"><span class="im"><img src="'+esc(w.img)+'" alt=""></span><span class="tx"><small>'+(ROLE[w.k]||'')+' · STEP '+(i+1)+'</small><b>'+esc(nm)+'</b><span class="r">'+w.reason+'</span><strong>'+T(d.key)+'</strong>'
        +d.extra.map(function(x){return '<i class="xb '+EX[x].cls+'">+ '+T(EX[x].t)+'</i>'}).join('')+'</span><span class="more">'+T(Q('상세','Details','详情','詳細'))+'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></span></button>'}).join('');
    var ex={};it.forEach(function(w){((D[w.k]||{}).extra||[]).forEach(function(x){(ex[x]=ex[x]||[]).push(w.k)})});
    var exHTML=Object.keys(ex).map(function(x){return '<div class="p3-sx"><img src="'+EX[x].img+'" alt="" class="'+EX[x].cls+'"><span>'+T(EX[x].t)+'</span></div>'}).join('');
    var n=it.length;
    return '<div class="p3-pick"><span class="p3-badge">SIORÉ '+(n===3?'3PICK':'PICK')+'</span><b>'+T(Q('나에게 맞춘 베스트 기초관리 세트','Your best basic-care set','为你搭配的最佳基础护理套组','わたしに合うベスト基礎ケアセット'))+'</b><span>'+esc(roles.join(' → '))+' · '+T(Q('매일 쓰는 기초 '+n+'단계','your daily '+n+'-step basics','每天使用的'+n+'步基础护理','毎日の基礎'+n+'ステップ'))+'</span></div>'
      +'<div class="p3-say"><em>'+T(Q('약사 한마디','Pharmacist tip','药师一句话','薬剤師のひとこと'))+'</em><span>'+T(Q('아침엔 가볍게, 집중 케어는 시간 여유 있는 밤에 더해 보세요.','Keep mornings light and add focused care at night.','早上轻薄护理，重点护理放在晚上。','朝は軽やかに、集中ケアは夜にプラスしましょう。'))+'</span></div>'
      +'<div class="p3-cards">'+cards+'</div>'
      +'<div class="p3-seals"><div class="p3-sc"><small>'+T(Q('전 제품 공통','All products','全部产品','全製品共通'))+'</small><img src="'+IMG.irr+'" alt="'+T(Q('피부자극지수 0.00','Irritation index 0.00','刺激指数 0.00','刺激指数 0.00'))+'"><img src="'+IMG.derm+'" alt="Dermatest EXCELLENT"></div>'+(exHTML?'<div class="p3-sc ex"><small>'+T(Q('추가 인증','Extra','追加认证','追加認証'))+'</small>'+exHTML+'</div>':'')+'</div>'
      +'<div class="p3-amp"><div class="am"><small>'+T(Q('아침','Morning','早上','朝'))+'</small><b>'+u.am+'</b></div><div class="pm"><small>'+T(Q('저녁','Night','晚上','夜'))+'</small><b>'+u.pm+'</b></div></div>'
      +'<button type="button" class="p3-cta" data-p3-open="0">'+T(Q(n===3?'3PICK 제품 상세보기':'추천 제품 상세보기',n===3?'See 3PICK product details':'See product details',n===3?'查看3PICK产品详情':'查看产品详情',n===3?'3PICK製品の詳細を見る':'製品の詳細を見る'))+'</button>';
  }

  function codeHTML(sheet){
    var parts=[sheet.querySelector('.bx-more-in .rx-diagnosis'),sheet.querySelector('.bx-more-in .cd-card')].filter(Boolean);
    return parts.map(function(n){var c=n.cloneNode(true);c.removeAttribute('id');$$('[id]',c).forEach(function(x){x.removeAttribute('id')});return c.outerHTML}).join('')
      +'<button type="button" class="p3-next" data-p3-tab="2">'+T(Q('부위별 체크 보기','See area check','查看部位检查','部位別チェックを見る'))+'</button>';
  }

  var building=false,lastSig='';
  function build(){
    var sheet=$('#step3 .solution-sheet');if(!sheet||building)return;
    var it=items();var sig=L()+'|'+it.map(function(w){return w.k}).join(',')+'|'+concerns().join(',')+'|'+(($('.cd-card',sheet)||{}).textContent||'').length;
    if(sig===lastSig&&$('.p3-tabs',sheet))return;
    building=true;lastSig=sig;
    $$('.p3-tabs,.p3-panel',sheet).forEach(function(n){n.remove()});
    var head=$('.rx-prescription-head',sheet);
    var tabs='<nav class="p3-tabs" role="tablist">'+[[1,Q('피부 코드','Skin code','肌肤代码','肌コード')],[2,Q('부위별 체크','Area check','部位检查','部位別チェック')],[3,Q('<em>3PICK</em> 케어','<em>3PICK</em> care','<em>3PICK</em> 护理','<em>3PICK</em> ケア')]].map(function(t){return '<button type="button" role="tab" data-p3-tab="'+t[0]+'">'+(t[1][L()]||t[1].ko)+'</button>'}).join('')+'</nav>';
    var html=tabs+'<section class="p3-panel" data-p3-p="1">'+codeHTML(sheet)+'</section><section class="p3-panel" data-p3-p="2">'+zonesHTML()+'<button type="button" class="p3-next" data-p3-tab="3">'+T(Q('3PICK 케어 보기','See 3PICK care','查看3PICK护理','3PICKケアを見る'))+'</button></section><section class="p3-panel" data-p3-p="3">'+pickHTML()+'</section>';
    if(head)head.insertAdjacentHTML('afterend',html);else sheet.insertAdjacentHTML('afterbegin',html);
    sheet.classList.add('p3-on');setTab(tab,true);
    var sum=$('.bx-more>summary b',sheet);if(sum)sum.textContent=T(Q('다른 구성 보기','Other sets','其他组合','ほかの構成'));
    building=false;
  }
  function setTab(n,quiet){
    tab=n;var sheet=$('#step3 .solution-sheet');if(!sheet)return;
    $$('.p3-tabs button',sheet).forEach(function(b){var on=+b.dataset.p3Tab===n;b.classList.toggle('sel',on);b.setAttribute('aria-selected',on)});
    $$('.p3-panel',sheet).forEach(function(p){p.hidden=+p.dataset.p3P!==n});
    sheet.setAttribute('data-p3-cur',n);
    if(n===2&&!quiet)$$('.p3-pin',sheet).forEach(function(p,i){p.classList.remove('show');setTimeout(function(){p.classList.add('show')},120+i*160)});
    if(n===2&&quiet)$$('.p3-pin',sheet).forEach(function(p){p.classList.add('show')});
    if(!quiet){var t=$('.p3-tabs',sheet);if(t&&t.getBoundingClientRect().top<0)t.scrollIntoView({block:'start',behavior:'smooth'})}
  }

  /* ================= 4. 제품 상세보기 ================= */
  var si=0;
  function sheetHTML(){
    var it=items(),w=it[si];if(!w)return '';var d=D[w.k]||{clin:[],cert:[],extra:[],fn:SRC},S3=window.__siore3,nm='';try{nm=S3.pname(w.k)}catch(e){}nm=nm||w.name;
    var bl=NMNK.indexOf(w.k)<0;
    var chk='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';
    return '<div class="p3s-hd"><span>SIORÉ '+(it.length===3?'3PICK':'PICK')+' · '+(si+1)+' / '+it.length+' · '+esc(nm)+'</span><button type="button" data-p3-close aria-label="close"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'
      +'<div class="p3s-bd'+(bl?' bl':'')+'">'
      +(L()!=='ko'?'<p class="p3s-note">'+T(Q('','Pharmacy guide (Korean)','药局指南（韩文）','薬局ガイド（韓国語）'))+'</p>':'')
      +'<img class="p3s-pdf" src="images/guide/pdf-'+w.k+'.jpg?v=1" alt="'+esc(nm)+'">'
      +(d.clin.length?'<span class="p3s-sec">'+T(Q('임상 전후','Before & after','临床前后对比','臨床ビフォーアフター'))+'</span><div class="p3s-clin">'+d.clin.map(function(c){return '<figure><img src="'+c[0]+'" alt="" loading="lazy"><figcaption>'+T(c[1])+'</figcaption></figure>'}).join('')+'</div>':'')
      +'<span class="p3s-sec">'+T(Q('인증','Certifications','认证','認証'))+'</span>'
      +'<div class="p3s-cmn"><img src="'+IMG.irr+'" alt=""><img src="'+IMG.derm+'" alt=""><span><b>'+T(Q('전 제품 공통','All products','全部产品','全製品共通'))+'</b>'+T(Q('피부자극지수 0.00 (한국피부과학연구원)','Skin irritation index 0.00 (Korea Institute of Dermatological Sciences)','皮肤刺激指数 0.00（韩国皮肤科学研究院）','皮膚刺激指数 0.00（韓国皮膚科学研究院）'))+'<br>Dermatest® EXCELLENT 2025</span></div>'
      +d.extra.map(function(x){return '<div class="p3s-ex '+EX[x].cls+'"><img src="'+EX[x].img+'" alt=""><span><small>'+T(Q('이 제품 추가 인증','Extra for this product','本产品追加认证','この製品の追加認証'))+'</small><b>'+T(EX[x].t)+'</b>'+T(EX[x].s)+'</span></div>'}).join('')
      +'<ul class="p3s-cert">'+d.cert.map(function(c){return '<li>'+chk+'<span>'+T(c)+'</span></li>'}).join('')+'</ul>'
      +'<p class="p3s-fn">'+T(d.fn)+'</p></div>'
      +'<div class="p3s-nav"><button type="button" class="ghost" data-p3-prev'+(si?'':' style="visibility:hidden"')+'>'+T(Q('이전 제품','Previous','上一个','前の製品'))+'</button><button type="button" class="pri" data-p3-nextp>'+(si<it.length-1?T(Q('다음 제품','Next product','下一个','次の製品')):T(Q('닫기','Close','关闭','閉じる')))+'</button></div>';
  }
  function openSheet(i){
    si=i||0;var w=$('.p3-sheet');if(!w){w=document.createElement('div');w.className='p3-sheet-wrap';w.innerHTML='<div class="p3-dim" data-p3-close></div><div class="p3-sheet" role="dialog" aria-modal="true"></div>';host().appendChild(w)}
    var sh=$('.p3-sheet');sh.innerHTML=sheetHTML();$('.p3-sheet-wrap').classList.add('on');var bd=$('.p3s-bd',sh);if(bd)bd.scrollTop=0;
  }
  function closeSheet(){var w=$('.p3-sheet-wrap');if(w)w.classList.remove('on')}
  document.addEventListener('click',function(e){
    if(!e.target.closest)return;var t;
    if((t=e.target.closest('[data-p3-tab]'))){setTab(+t.dataset.p3Tab);return}
    if((t=e.target.closest('[data-p3-open]'))){openSheet(+t.dataset.p3Open);return}
    if(e.target.closest('[data-p3-close]')){closeSheet();return}
    if(e.target.closest('[data-p3-prev]')){if(si>0)openSheet(si-1);return}
    if(e.target.closest('[data-p3-nextp]')){if(si<items().length-1)openSheet(si+1);else closeSheet();return}
  },true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('.p3-sheet-wrap.on')){e.stopPropagation();closeSheet()}},true);

  /* ================= 연결 ================= */
  var timer=0;
  function schedule(){clearTimeout(timer);timer=setTimeout(function(){try{build()}catch(e){console.warn('3pick',e)}},60)}
  function init(){
    watchStep2();
    var s3=$('#step3');if(s3&&!s3.__p3){s3.__p3=true;new MutationObserver(function(){if(!building)schedule()}).observe(s3,{childList:true,subtree:true})}
    schedule();
  }
  if(typeof setLanguage==='function'){var pl=setLanguage;setLanguage=function(){var r=pl.apply(this,arguments);lastSig='';setTimeout(function(){show();schedule();if($('.p3-sheet-wrap.on'))openSheet(si)},80);return r}}
  if(typeof resetAll==='function'){var pr=resetAll;resetAll=function(){var r=pr.apply(this,arguments);page=1;tab=3;lastSig='';setTimeout(show,30);return r}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.__p3={go:go,setTab:setTab,openSheet:openSheet,build:build};
})();
