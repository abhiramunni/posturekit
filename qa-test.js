const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/posturekit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const setRange=(el,v)=>{el.value=v;el.dispatchEvent(new w.Event('input',{bubbles:true}))};
const txt=s=>$(s).textContent;
setTimeout(()=>{
 try{
  // intro + structure
  ok(txt('#introTitle')==='PostureKit','intro title');
  click($('#intro'));ok($('#intro').classList.contains('hide'),'intro tap-to-skip hides');
  ok($$('.heroImg').length===1&&$('.heroImg').getAttribute('src')==='posturekit-hero.webp','hero image');
  ok($$('.flatlayImg').length===1&&$('.flatlayImg').getAttribute('src')==='posturekit-flatlay.webp','flatlay image');
  ok($$('.zoneDot').length===5,'5 body zones');
  ok($$('#zoneBtns button').length===5,'5 zone buttons');
  ok($$('#guideList .guide').length===6,'6 guides');
  ok($$('#checkList .check').length===6,'6 checklist items');
  ok($$('#coachDots i').length===3,'3 coach dots');
  ok(txt('#statZones')==='5'&&txt('#statStretches')==='15','hero stats 5/15');
  // coach flow
  ok(!$('#coach').hidden,'coach visible first visit');
  ok(txt('#coachTitle').indexOf('Tip 1 of 3')===0,'coach tip 1');
  click($('#coachNext'));ok(txt('#coachTitle').indexOf('Tip 2 of 3')===0,'coach tip 2');
  click($('#coachSkip'));ok($('#coach').hidden,'coach skip hides');
  // body map default neck: 30+40+30=100s = 1:40
  ok(txt('#zoneTitle')==='Neck','default zone neck');
  ok($$('#stretchList .stretch').length===3,'3 neck stretches');
  ok(txt('#zoneTotal').indexOf('1:40')>=0,'neck total 1:40');
  ok(txt('#zoneTotal').indexOf('Done today: 0 of 3')>=0,'neck done 0');
  // tick a stretch
  click($('[data-tick="neck1"]'));
  ok(txt('#statDone')==='1','stat done 1 after tick');
  ok(txt('#zoneTotal').indexOf('Done today: 1 of 3')>=0,'neck done 1');
  click($('[data-tick="neck1"]'));
  ok(txt('#statDone')==='0','untick returns to 0');
  // switch zone via button: eyes 20+30+40=90 = 1:30
  click($('[data-zbtn="eyes"]'));
  ok(txt('#zoneTitle')==='Eyes','zone switch to eyes');
  ok(txt('#zoneTotal').indexOf('1:30')>=0,'eyes total 1:30');
  // switch via body dot: back 30+60+40=130 = 2:10
  click($('.zoneDot[data-zone="back"]'));
  ok(txt('#zoneTitle')==='Lower back','dot switch to back');
  ok(txt('#zoneTotal').indexOf('2:10')>=0,'back total 2:10');
  // desk defaults: h170 seat45 desk75 screen120 dist60 -> ideal 44/69/119, score 23+13+23+25=84
  ok(txt('#deskScore')==='84','desk score 84 default, got '+txt('#deskScore'));
  ok(txt('#deskSummary').indexOf('seat about 44 cm')>=0,'ideal seat 44');
  ok(txt('#deskSummary').indexOf('desk about 69 cm')>=0,'ideal desk 69');
  ok(txt('#deskSummary').indexOf('screen top about 119 cm')>=0,'ideal screen 119');
  ok($$('#verdicts .verdict').length===4,'4 verdicts');
  ok(txt('#deskHeadline').indexOf('Close')===0,'headline Close at 84');
  // perfect desk -> 100
  setRange($('#inSeat'),44);setRange($('#inDesk'),69);setRange($('#inScreen'),119);setRange($('#inDist'),60);
  ok(txt('#deskScore')==='100','perfect desk 100, got '+txt('#deskScore'));
  ok(txt('#deskHeadline').indexOf('fits you well')>=0,'headline fits well');
  // height 180 -> seat ideal round(46.8)=47, desk 72, screen 122
  setRange($('#inHeight'),180);
  ok(txt('#deskSummary').indexOf('seat about 47 cm')>=0,'h180 ideal seat 47');
  ok(txt('#deskSummary').indexOf('screen top about 122 cm')>=0,'h180 ideal screen 122');
  // too-close screen flagged
  setRange($('#inDist'),35);
  ok($('#verdicts').textContent.indexOf('push it back about 15 cm')>=0,'dist 35 advice push back 15');
  setRange($('#inHeight'),170);setRange($('#inSeat'),45);setRange($('#inDesk'),75);setRange($('#inScreen'),120);setRange($('#inDist'),60);
  ok(txt('#deskScore')==='84','desk restored to 84');
  // timer
  ok(txt('#timerFace')==='20:00','timer default 20:00');
  click($('[data-min="30"]'));ok(txt('#timerFace')==='30:00','preset 30');
  click($('[data-min="1"]'));ok(txt('#timerFace')==='1:00','preset 1 test');
  click($('#timerToggle'));ok(txt('#timerToggle')==='Pause timer','timer running label');
  click($('#timerToggle'));ok(txt('#timerToggle')==='Start timer','timer paused label');
  click($('#timerReset'));ok(txt('#timerFace')==='1:00','timer reset');
  click($('[data-min="20"]'));ok(txt('#timerFace')==='20:00','preset back to 20');
  // breaks
  ok(txt('#statBreaks')==='0 / 6','breaks 0/6');
  click($('#logBreak'));click($('#logBreak'));
  ok(txt('#statBreaks')==='2 / 6','breaks 2/6 after logging');
  // routine 2min: 20+30+30+30+30=140 = 2:20, 5 items
  ok($$('#routineList li').length===5,'routine 2min 5 items');
  ok(txt('#routineSummary').indexOf('2:20')>=0,'routine 2min total 2:20');
  click($('[data-rmin="4"]'));
  ok($$('#routineList li').length===8,'routine 4min 8 items');
  ok(txt('#routineSummary').indexOf('4:10')>=0,'routine 4min total 4:10');
  click($('[data-rmin="8"]'));
  ok($$('#routineList li').length===15,'routine 8min 15 items');
  ok(txt('#routineSummary').indexOf('8:30')>=0,'routine 8min total 8:30');
  click($('[data-rmin="2"]'));
  const firstBefore=$('#routineList li').textContent;
  click($('#routineShuffle'));
  ok($('#routineList li').textContent!==firstBefore,'shuffle changes first stretch');
  ok($$('#routineList li').length===4,'shuffled routine 4 items (30+30+30+30=120)');
  click($('#routineDone'));
  ok(txt('#statDone')==='4','routine done ticks 4 stretches, got '+txt('#statDone'));
  // diary samples
  ok($$('#diaryList .entry').length===2,'2 sample diary entries');
  ok(txt('#diarySummary').indexOf('2 entries')>=0,'diary summary 2 entries');
  // add entry
  $('#dZone').value='shoulders';$('#dSev').value='4';$('#dNote').value='Long typing day';
  $('#diaryForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  ok($$('#diaryList .entry').length===3,'diary add -> 3 entries');
  ok($('#diaryList').textContent.indexOf('Long typing day')>=0,'diary note shown');
  ok($('#diaryList').textContent.indexOf('Shoulders')>=0,'diary zone shown');
  // remove samples keeps user entry
  click($('#removeSamples'));
  ok($$('#diaryList .entry').length===1,'remove samples leaves 1');
  ok(txt('#diarySummary').indexOf('1 entry')>=0,'diary summary 1 entry');
  // delete entry
  click($('#diaryList [data-del]'));
  ok($$('#diaryList .entry').length===0,'diary delete -> empty');
  ok(txt('#diarySummary').indexOf('empty')>=0,'diary empty message');
  // checklist
  ok(txt('#checkSummary').indexOf('0 of 6')>=0,'checklist 0/6');
  click($('[data-check="0"]'));click($('[data-check="3"]'));
  ok(txt('#checkSummary').indexOf('2 of 6')>=0,'checklist 2/6');
  ok($('#checkFill').style.width.indexOf('33')===0,'checklist bar 33%');
  // guides accordion
  ok($$('#guideList .guide.open').length===1,'first guide open');
  click($('[data-guide="1"]'));
  ok($$('#guideList .guide')[1].classList.contains('open'),'second guide opens');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('posturekit_v1'));
  ok(saved&&saved.breaks&&Object.values(saved.breaks)[0]===2,'breaks persisted');
  ok(saved&&saved.desk.height===170,'desk persisted');
  // erase two-tap
  click($('#eraseAll'));
  ok(txt('#eraseAll').indexOf('Tap again')>=0,'erase armed');
  click($('#eraseAll'));
  ok(txt('#statBreaks')==='0 / 6','erase resets breaks');
  ok($$('#diaryList .entry').length===2,'erase restores samples');
  ok(txt('#deskScore')==='84','erase restores desk 84');
  // hygiene
  ok(!/lorem/i.test(html),'no lorem ipsum');
  ok(errors.length===0,'zero uncaught JS errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION: '+e.message)}
 console.log('PASS '+pass+' FAIL '+fail);
 if(fails.length)console.log('FAILS:\n- '+fails.join('\n- '));
 process.exit(fail?1:0);
},600);
