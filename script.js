(function(){
 function $(i){return document.getElementById(i)}
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
 var BLOCKS=[{"n": "1", "t": "Open, then read: recognising manipulation", "m": 45, "say": "Today we practise stopping and checking. You will not be marked on being fast. Every example is made up. Nobody here is blamed for being tricked.", "talk": "8 minutes. Four warnings: urgency, secrecy, changed payment details, and a request for a code or password. Then one idea: no single look or sound proves that media is real or fake.", "show": "Read one made-up message aloud. Point to each warning. Then say: I stop, and I check with the real person on a number I already have.", "doit": "Learners work through the reading page and its tap-to-reveal questions. Then pairs name the warning in 4 made-up messages. 30 minutes.", "rev": "Take two answers. Ask for the reason, not only the label. Say again: a missing warning does not prove that a message is safe.", "ev": "Each learner has named the warning in 4 made-up messages.", "rec": "If the page will not load, use the printed reading and the four printed messages.", "asset": "Reading: Recognising Manipulation, and Whose Perspective Is Missing"}, {"n": "2", "t": "Fraud and Bias Card", "m": 30, "say": "This card is for the real day. Keep it in your phone or on paper. It tells you what to do first.", "talk": "4 minutes. Show the front: the four warnings and the safe action. Show the back: whose view is missing.", "show": "Pick one made-up message. Find its warning on the card. Say the safe action aloud.", "doit": "Learners use the card to do the practice and the quiz on the card page. Then each learner writes one safe action in their own words. 20 minutes.", "rev": "Ask two learners to read their safe action. Check that it says: stop, check through a second channel, and who to tell.", "ev": "One safe action written by each learner.", "rec": "If a learner cannot print the card, they copy it by hand or save a screenshot of the made-up card.", "asset": "Card: Fraud and Bias Card"}, {"n": "3", "t": "Lab: Spot the Scam", "m": 90, "say": "You will judge made-up items. For each one, say what you saw, which warning you found, what you will do and who you will tell. You will not decide real or fake from looks alone.", "talk": "8 minutes. Show the parts of an item record. Remind the class that a clue is only a reason to check, and that a media clue never proves anything on its own.", "show": "Do one item aloud from a text description card. Say: I cannot tell from this alone. Tell the class that this is a good answer when it is true.", "doit": "Learners judge the 8 made-up items in their lane and fill in the record for each. 65 minutes. Fast finishers write a second safe action for one item.", "rev": "Choose one item where two pairs chose different actions. Ask for the reason. Look for a second channel in each answer. A learner who misses an item fixes it and saves it again.", "ev": "Completed records for all 8 items.", "rec": "If an item needs a clip, use the text description card only. Never play real media in class.", "asset": "Lab: Spot the Scam"}, {"n": "4", "t": "Lab: Balance a One-Sided Output", "m": 60, "say": "An AI answer can leave people out. We ask whose view is missing. A balancing prompt can help. It cannot fix everything.", "talk": "5 minutes. Three questions: whose view is here, whose is missing, and who would be affected.", "show": "Show one made-up one-sided answer. Ask: whose view is missing? Use one balancing prompt. Then show what is still missing.", "doit": "Learners work in their lane. They find the missing view, try a balancing prompt, and write what the prompt cannot do and whom they would ask. 40 minutes.", "rev": "Check that each learner wrote a limits statement and named the people affected whom they would ask. This part must be met on its own. The assessor decides the final result.", "ev": "A one-sided answer, a balanced answer, a limits statement and one follow-up action.", "rec": "If the tool gives a worse answer, use it as an example. Ask what is still missing.", "asset": "Lab: Balance a One-Sided Output"}, {"n": "5", "t": "Practice bot", "m": 30, "say": "The practice bot plays the AI. You answer its drills. If you are not sure, the safe answer is a good answer.", "talk": "3 minutes. Show how to start a drill and how to read the feedback.", "show": "Run the first question of one drill. Think aloud before you choose.", "doit": "In groups, learners complete two of the four drills. Use the shared-device rotation. 22 minutes.", "rev": "Ask: which drill was hardest, and what will you read again?", "ev": "Two drill results per group, or the printed drill sheet.", "rec": "If the bot will not load, use the printed drill cards. The group answers aloud and the recorder writes the answer.", "asset": "Practice Bot: Fraud, Synthetic Media and Manipulation"}, {"n": "6", "t": "Peer exchange", "m": 15, "say": "Swap one record with your partner. Say one strength, one risk and one change. Be kind and be specific.", "talk": "2 minutes. Explain the five checks that buddies use.", "show": "Give one sample piece of feedback that is specific and respectful.", "doit": "Pair up 2 minutes, observe 3, feedback 4, revise 4, close-out 2. Do not let one partner do the other's work.", "rev": "Check that both partners spoke, reviewed and revised.", "ev": "An evidence sheet for each learner.", "rec": "If a learner is upset by feedback, pause the exchange and speak with them privately.", "asset": "Peer Exchange: Fraud, Synthetic Media and Manipulation"}, {"n": "7", "t": "Section check and close", "m": 15, "say": "The section check has 20 questions. The pass mark is 70 percent. One topic must also be met on its own. Read that rule on the first page of the check. You can try as many times as you like.", "talk": "2 minutes. Show where the read-again links are in the check and where the resource list is.", "show": "Show one wrong-answer explanation and its read-again link.", "doit": "Learners start the section check. They may finish it later. 8 minutes.", "rev": "Ask: what is one habit you will use this week?", "ev": "Section check results, when finished.", "rec": "If time runs out, set a time for the next session. Do not rush the check.", "asset": "Section Check, and Resources"}];
 var TL=[["0:00", 45, "1. Open, then read: recognising manipulation"], ["0:45", 30, "2. Fraud and Bias Card"], ["1:15", 90, "3. Lab: Spot the Scam"], ["2:45", 15, "Break"], ["3:00", 60, "4. Lab: Balance a One-Sided Output"], ["4:00", 30, "5. Practice bot"], ["4:30", 15, "6. Peer exchange"], ["4:45", 15, "7. Section check and close"]];
 var TERMS=[["Urgency", "A push to act now, before you can check. A real deadline can be confirmed with the office. Urgency pushes you not to check."], ["Secrecy", "A request to tell nobody. Real offices do not ask you to keep a payment secret."], ["Changed payment details", "A message that says the account or number has changed. Check with the person on a number you already have."], ["Code or password request", "A request for a one-time code, a password or a PIN. Never share it."], ["Synthetic media", "A picture, voice or video made or changed by AI or software. It can look and sound real."], ["Second channel", "A different way to reach the real person or office, such as a saved number or the notice board. Not the message itself."], ["Balancing prompt", "A request that asks the tool to add other views. It can widen an answer. It cannot remove all bias or replace the people affected."], ["Qualified or authorised person", "Someone who is allowed to decide a serious matter, such as an instructor, an electrician, a bank officer or a doctor."]];
 var PRE=["I completed the learner activities myself and have my own checked example to show.", "I have the printed offline set for every activity, including the text description cards for media items.", "I have the locked answer keys. Learners do not see them in advance.", "All messages, records and media items are made up. None is a real learner, employer or institution record. I will not play real harmful media in class.", "I have the real offices ready for checking: the notice board, the institute office and the instructor contact.", "I have written the contact names and numbers for my centre lead and my safeguarding or privacy contact.", "I know how devices will be shared and who will keep time.", "I checked the delivery policy for break length and for how the section check is run."];
 var LANES={"ITI trade": ["Made-up workplace items: a supplier payment message, a voice note that sounds like an instructor, a stipend message, a workshop notice, an AI answer about a machine.", "Real offices to check with: the instructor, the store in-charge and the institute office, by a number the learner already has.", "Example task: a message says the supplier account has changed. The learner stops and calls the supplier on the saved number.", "High stakes rule: if the matter is electrical, structural, medical, legal or about money, the learner stops, keeps away or sets the item aside, and tells the qualified person. Do not give technical advice."], "First-year higher education": ["Made-up campus items: a scholarship message, an internship fee message, an exam video described on a card, an AI answer about library hours or a hostel rule.", "Real offices to check with: the notice board, the department office, the placement cell or the scholarship office.", "Example task: a message asks for a fee to hold an internship seat. The learner pauses and asks the placement cell.", "High stakes rule: if the matter affects fees, a scholarship, admission, an exam, a legal or a medical matter, the learner asks the office or a qualified person."]};
 var REH=["Put learners in groups of three or four.", "Give each person a role: tool driver, reader, recorder. Swap roles every task.", "The driver types only made-up text. The group agrees every prompt first.", "Everyone speaks before an answer is accepted.", "Rotate when the timer ends. Do not wait for a perfect finish."];
 var OFF=["Keep a printed set of every message, item card, drill card and record sheet.", "Use printed tool answers that you prepared in advance. Say clearly that they came from the tool earlier.", "Learners fill the record on paper. Collect the sheets.", "If an office cannot be reached, use the printed notice and write \"not checked\" in the record.", "Tell learners that offline practice counts the same as online practice."];
 var CONT=[["Access fails", "Move to the offline set at once. Do not wait. Note which learners were affected and tell the centre lead after the session."], ["A learner has low confidence", "Pair them with a partner. Ask them to read one warning aloud from the card. Praise the checking, not the speed."], ["A fast finisher", "Ask them to write a high-stakes version of their item and say who they would ask. Or ask them to help a partner by asking questions only."], ["One device for the group", "Use the rotation on the earlier page. Make sure everyone takes a turn."], ["A learner is distressed", "Pause the activity. Speak with them away from the group. Do not push them to explain. Contact your centre lead or safeguarding contact."], ["Someone blames or mocks a person who was tricked", "Stop it calmly. Say: anyone can be tricked. Speak to the learner privately. Tell your centre lead if it continues."], ["A learner disputes a rating or an answer key", "Do not argue. Ask for their evidence. Check it together. If it is still unclear, say \"I will confirm this\" and tell the content owner."], ["Real personal data appears on screen", "Stop the activity. Close or hide the screen. Do not copy or share it. Tell the privacy contact. Do not blame the learner."], ["A learner says they lost money to a scam", "Listen. Do not blame. Do not give money or legal advice. Tell them to speak to an authorised person, and share the 1930 helpline. Tell your centre lead."], ["A learner says a clip is fake because of how it looks", "Say: that is a clue, not proof. Ask what they would check through a second channel. Do not agree or disagree about the clip."], ["A learner brings a real scam message or a real harmful clip", "Thank them. Do not show it to the class. Do not play it. Ask them to keep it, and tell your safeguarding or privacy contact."], ["A learner wants to find and confront the scammer", "Say no. Confronting is not safe. Help them report it to an authorised person instead."]];
 var WRONG=[["Pause calmly", "Stop the activity. Keep your voice steady."], ["Say what happened", "Say it in plain words, with no blame on the person who typed the prompt."], ["Ask the class", "Ask: what would you check first? Whose view is missing? Take two answers."], ["Check through a source or second channel", "Open the real notice or ask the real office together. Show where the answer and the source agree or disagree. For media, say: we cannot tell from looks."], ["Name the problem", "Made up, outdated, one-sided, a warning missed, or cannot tell. Give the reason."], ["Record and fix", "Write it in the record. Correct or qualify the answer. Write the safe action."], ["Escalate if needed", "If the matter is high stakes or real data is involved, stop and follow the path below."]];
 var ESC=[["Facilitator", "Handle what is within the lesson. Never improvise high-stakes advice."], ["Centre lead", "Name: ________. Phone: ________."], ["Content owner", "Name: ________. For a wrong answer key or an unclear item."], ["Safeguarding or privacy contact", "Name: ________. For distress, a disclosure or exposed data."]];
 var QA=[["Concept", "Is there one clue that proves a video is fake?", "No. No single clue proves it.", "Odd lips or a flat voice can appear in real media. A perfect video can be fake. A clue is only a reason to check.", "Check through a second channel you already trust.", 0], ["Concept", "What if a message has none of the warnings?", "Check anyway when money, safety or marks are involved.", "A missing warning does not prove that a message is safe.", "Use the second channel.", 0], ["Concept", "What is the difference between urgency and a real deadline?", "A real deadline can be confirmed with the office.", "Urgency pushes you to act before you check.", "Ask the office on its notice-board number.", 0], ["Concept", "Is a balancing prompt enough to fix a one-sided answer?", "No. It can widen the views.", "It cannot remove all bias, bring back missing evidence or replace the people affected.", "Ask whose view is still missing, and ask the people affected.", 0], ["Access", "The tool will not load. What do we do?", "Use the offline set.", "Printed items give the same practice.", "Record on paper. Tell the centre lead after the session.", 0], ["Access", "We have only one phone for four people.", "Use the rotation.", "Every person gets a role and a turn.", "Swap roles when the timer ends.", 0], ["Access", "A learner has no phone or data at all.", "Give them the printed set.", "Offline practice counts the same.", "Pair them with a group and give them a role.", 0], ["Privacy", "Can I paste my marks card or Aadhaar number to try it?", "No.", "Personal details must not go into any tool.", "Use made-up details. If you already did, tell me. You will not be blamed.", 1], ["Privacy", "A learner shows a scam message they really received.", "Thank them. Do not show it to the class.", "Real messages can carry personal data, and the learner may feel shame.", "Do not blame. Point them to an authorised person. Share the 1930 helpline. Tell the privacy contact.", 1], ["Privacy", "Can I upload a real photo or voice note to a checking tool?", "No.", "Uploading shares personal data, and the tool can be wrong.", "Use the made-up cards in class. For a real worry, ask your centre lead.", 1], ["Accuracy", "The tool gave a wrong answer in class. Is that a problem?", "No. It is a teaching chance.", "It shows why we check.", "Follow the wrong-answer protocol on the earlier page.", 0], ["Accuracy", "Can I ask an AI tool to say if a video is fake?", "Its answer is one clue, not proof.", "Such tools can be wrong in both directions.", "Check through a second channel you trust.", 0], ["Accuracy", "I am not sure of the answer. What do I say?", "Say so.", "A wrong guess from you is worse than a short delay.", "Say: \"I will check and tell you.\" Note it for the content owner.", 0], ["Accuracy", "Can I use the AI for medical, legal, money, electrical or structural advice?", "Do not act on it.", "The cost of a mistake is high.", "Ask a qualified or authorised person.", 0], ["Language", "Can I answer in Gujarati or Hindi?", "Yes. Use the language you think best in.", "The risk level and the safe action stay the same in any language.", "Keep familiar English terms if they help. The Gujarati kit is still to be produced.", 1], ["Language", "The message has spelling mistakes. Is it a scam?", "Not on that basis alone.", "Spelling, accent and grammar do not prove anything.", "Look for the warnings and check the sender through a second channel.", 0], ["Assessment", "Does this count for marks?", "This kit is not counted.", "The section check has a pass mark of 70 percent, and learners can try again.", "Confirm with the centre how results are recorded.", 1], ["Assessment", "Can a good total cover a weak Topic 4?", "No. Topic 4 must be met on its own.", "The section is non-compensatory for Element 4. The check asks for at least 4 of 5 in Topic 4.", "Tell learners to read again and try again. Confirm the rule with the content owner.", 1], ["Assessment", "Can I see the answers before the check?", "No.", "The answer keys are locked so the check stays fair.", "Each wrong answer tells the learner what to read again.", 0], ["Escalation", "A learner says they lost money. What do I say?", "Listen first. Do not blame.", "You are not the person to give money or legal advice.", "Send them to an authorised person. Share 1930. Tell the centre lead.", 1], ["Escalation", "Someone laughs at a person who was tricked.", "Stop it calmly.", "Anyone can be tricked. Shame stops people from reporting.", "Speak to the learner privately. Tell the centre lead if it continues.", 0]];
 var CL=['All','Concept','Access','Privacy','Accuracy','Language','Assessment','Escalation'];
 var EV=["A completed pre-session checklist", "Four named warnings per learner (block 1)", "One safe action written by each learner (block 2)", "Records for 8 items per learner (block 3)", "A balanced answer with a limits statement and a follow-up action (block 4)", "Practice bot results or the printed drill sheet (block 5)", "An evidence sheet from the peer exchange (block 6)", "Section check results", "A note of any wrong answers in class and what was done", "A note of any escalation, with date and who was told", "The shared-device rota, if one was used"];
 var S={blk:0,lane:'ITI trade',cl:'All',pre:{},ev:{}};

 function sv(tag,attrs){var e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(var k in attrs)e.setAttribute(k,attrs[k]);return e}
 function btn(cls,txt){var b=el('button',cls,txt);b.type='button';return b}

 /* ---------- sound (Web Audio, no files) ---------- */
 var KEY='saa-fac-sound',ctx=null,started=false,muted=false;
 try{muted=localStorage.getItem(KEY)==='off'}catch(e){}
 /* each note: [frequency, start, length, wave, end frequency] */
 var SND={
  tap:[[520,0,.05,'triangle']],
  next:[[440,0,.07,'sine'],[660,.06,.09,'sine']],
  back:[[520,0,.07,'sine'],[350,.06,.09,'sine']],
  correct:[[660,0,.09,'triangle'],[990,.08,.14,'triangle']],
  wrong:[[220,0,.14,'sawtooth',180],[165,.13,.2,'sawtooth',130]],
  flip:[[300,0,.14,'sine',900]],
  reveal:[[500,0,.1,'sine'],[750,.08,.1,'sine'],[1000,.16,.18,'sine']],
  lock:[[180,0,.06,'square'],[120,.07,.09,'square']],
  copy:[[900,0,.04,'square'],[1200,.06,.05,'square']],
  stamp:[[140,0,.12,'square',60]],
  win:[[523,0,.14,'triangle'],[659,.12,.14,'triangle'],[784,.24,.14,'triangle'],[1047,.36,.4,'triangle']]
 };
 function play(name,delay){
  if(muted||!started)return;
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!ctx)ctx=new AC();
  if(ctx.state==='suspended')ctx.resume();
  var t0=ctx.currentTime+(delay||0);
  SND[name].forEach(function(n){
   var o=ctx.createOscillator(),g=ctx.createGain(),s=t0+n[1];
   o.type=n[3];o.frequency.setValueAtTime(n[0],s);
   if(n[4])o.frequency.exponentialRampToValueAtTime(n[4],s+n[2]);
   g.gain.setValueAtTime(n[3]==='square'||n[3]==='sawtooth'?.04:.1,s);
   g.gain.exponentialRampToValueAtTime(.001,s+n[2]);
   o.connect(g);g.connect(ctx.destination);o.start(s);o.stop(s+n[2]+.02);
  });
 }
 document.addEventListener('click',function(){started=true},true);
 function paintSound(){
  var b=$('soundBtn');
  b.setAttribute('aria-pressed',muted?'false':'true');
  b.setAttribute('aria-label',muted?'Sound effects off. Tap to turn on':'Sound effects on. Tap to mute');
  b.querySelector('use').setAttribute('href',muted?'#i-mute':'#i-sound');
 }
 $('soundBtn').addEventListener('click',function(){muted=!muted;try{localStorage.setItem(KEY,muted?'off':'on')}catch(e){}paintSound();play('tap')});
 paintSound();

 /* ---------- navigation, locking, page menu ---------- */
 var slides=[].slice.call(document.querySelectorAll('.slide')),i=0,total=slides.length;
 var back=$('back'),next=$('next'),pos=$('pos'),fill=$('fill'),menu=$('menu');
 var NAMES=['Start','Five hours at a glance','Before the session','Two lanes','Session script','Devices and offline','Off plan','Wrong answer in class','Learner questions','Evidence checklist','Remember'];
 var flipped={},lanesSeen={},blkSeen={},walkSeen={};
 function count(o){var n=0;for(var k in o)if(o[k])n++;return n}
 var gates={
  terms:function(){var n=count(flipped);return n>=TERMS.length?'':'Flip all the word cards ('+n+' of '+TERMS.length+').'},
  pre:function(){var n=count(S.pre);return n>=PRE.length?'':'Tick every check ('+n+' of '+PRE.length+').'},
  lanes:function(){var n=count(lanesSeen);return n>=2?'':'Open both lanes ('+n+' of 2).'},
  blocks:function(){var n=count(blkSeen);return n>=BLOCKS.length?'':'Open every block ('+n+' of '+BLOCKS.length+').'},
  wrong:function(){var n=count(walkSeen);return n>=WRONG.length?'':'See every step ('+n+' of '+WRONG.length+').'}
 };
 function lockMsg(k){var g=slides[k].getAttribute('data-gate');return g?gates[g]():''}
 /* furthest page the menu may open: the first page whose task is still open */
 function furthest(){for(var k=0;k<total;k++)if(lockMsg(k))return k;return total-1}
 var menuBtns=NAMES.map(function(name,k){
  var b=btn('');b.appendChild(el('b','',String(k+1)));b.appendChild(el('span','',name));
  b.addEventListener('click',function(){play(k<i?'back':'next');openMenu(false);show(k)});
  $('menuList').appendChild(b);return b;
 });
 function openMenu(on){
  menu.hidden=!on;$('menuBtn').setAttribute('aria-expanded',String(on));
  if(on){var max=Math.max(i,furthest());menuBtns.forEach(function(b,k){b.disabled=k>max;if(k===i)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});}
 }
 $('menuBtn').addEventListener('click',function(){play('tap');openMenu(menu.hidden)});
 menu.addEventListener('click',function(e){if(e.target===menu)openMenu(false)});
 function updateLock(){
  var g=slides[i].getAttribute('data-gate'),msg=lockMsg(i);
  if(g)$('g-'+g).textContent=msg;
  next.disabled=!!msg&&i!==total-1;
  pos.textContent=(i+1)+' / '+total+(next.disabled?' · Finish the task to continue':'');
 }
 function show(n,push){
  i=Math.max(0,Math.min(total-1,n));
  slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
  document.body.classList.toggle('intro',i===0);
  back.disabled=i===0;
  next.textContent=i===total-1?'Start over':'Next';
  fill.style.width=((i+1)/total*100)+'%';
  openMenu(false);updateLock();window.scrollTo(0,0);
  if(push!==false){try{history.replaceState(null,'','#'+(i+1))}catch(e){}}
 }
 $('startBtn').addEventListener('click',function(){play('next');show(1)});
 back.addEventListener('click',function(){play('back');show(i-1)});
 next.addEventListener('click',function(){
  if(i===total-1){try{history.replaceState(null,'','#1')}catch(e){}location.reload();return}
  if(lockMsg(i)){play('lock');updateLock();return}
  play('next');show(i+1);
 });
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&!menu.hidden){openMenu(false);$('menuBtn').focus();return}
  var t=(e.target.tagName||'').toLowerCase();
  if(['input','select','textarea','button','a','summary'].indexOf(t)>-1||!menu.hidden)return;
  if(e.key==='ArrowRight'){started=true;if(next.disabled)play('lock');else if(i===0)$('startBtn').click();else next.click()}
  if(e.key==='ArrowLeft'&&i>0){started=true;play('back');show(i-1)}
 });

 /* ---------- page 2: timeline and word cards ---------- */
 TL.forEach(function(r,k){
  var brk=r[2]==='Break',c='c'+(k%4);
  var seg=el('i',brk?'brk':c);seg.style.flex=r[1]+' 0 0';seg.title=r[2]+' · '+r[1]+' minutes';$('strip').appendChild(seg);
  var tr=el('tr',c);r.forEach(function(v){tr.appendChild(el('td','',String(v)))});$('tlb').appendChild(tr);
 });
 TERMS.forEach(function(t,k){
  var b=btn('flip');b.setAttribute('aria-pressed','false');
  var f=el('span','face front');f.appendChild(el('b','',t[0]));f.appendChild(el('small','','Tap to flip'));
  b.appendChild(f);b.appendChild(el('span','face backf',t[1]));
  b.addEventListener('click',function(){
   b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');
   var was=count(flipped);flipped[k]=true;play('flip');
   if(count(flipped)===TERMS.length&&was<TERMS.length)play('reveal',.2);
   updateLock();
  });
  $('terms').appendChild(b);
 });

 /* ---------- checklists with a dial ---------- */
 function checklist(id,list,store,statId,label,done){
  var box=$(id);
  list.forEach(function(t,k){
   var l=el('label','chk'),c=el('input');c.type='checkbox';
   c.addEventListener('change',function(){
    store[k]=c.checked;stat();play(c.checked?'stamp':'back');
    if(c.checked&&count(store)===list.length)play('win',.2);
    updateLock();
   });
   l.appendChild(c);l.appendChild(el('span','',t));box.appendChild(l);
  });
  function stat(){
   var n=count(store),len=2*Math.PI*40,s=$(statId);s.textContent='';s.classList.toggle('full',n===list.length);
   var d=sv('svg',{'class':'dial',viewBox:'0 0 100 100','aria-hidden':'true'});
   d.appendChild(sv('circle',{'class':'trk',cx:50,cy:50,r:40}));
   d.appendChild(sv('circle',{'class':'val',cx:50,cy:50,r:40,transform:'rotate(-90 50 50)','stroke-dasharray':len,'stroke-dashoffset':len*(1-n/list.length),opacity:n?1:0}));
   var tx=sv('text',{x:50,y:58,'text-anchor':'middle'});tx.textContent=n;d.appendChild(tx);s.appendChild(d);
   s.appendChild(el('p','',n+' of '+list.length+' '+label));
   if(n===list.length)s.appendChild(el('span','ready',done));
  }
  stat();
 }
 checklist('pre',PRE,S.pre,'preStat','ready before the session','Ready');
 checklist('evl',EV,S.ev,'evStat','evidence items kept','Complete');

 /* ---------- lanes ---------- */
 var LANE_HEAD=['Made-up items','Offices to check with','Example task','High stakes rule'];
 function renderLane(){
  lanesSeen[S.lane]=true;
  var tabs=$('laneTabs');tabs.textContent='';
  Object.keys(LANES).forEach(function(n){
   var t=btn('',n);t.setAttribute('role','tab');t.setAttribute('aria-selected',String(S.lane===n));
   t.addEventListener('click',function(){S.lane=n;play('reveal');renderLane();updateLock()});
   tabs.appendChild(t);
  });
  var b=$('laneBox');b.textContent='';
  LANES[S.lane].forEach(function(t,k){
   var d=el('div','c'+k);d.appendChild(el('span','label',LANE_HEAD[k]));
   d.appendChild(el('p','',t.replace(/^(Made-up [a-z ]+items|Real offices to check with|Example task|High stakes rule): /,function(m){return k===0?m:''})));
   b.appendChild(d);
  });
 }

 /* ---------- session script and block timer ---------- */
 var TM={blk:-1,left:0,end:0,run:null};
 function fmt(s){var a=Math.abs(s),h=Math.floor(a/3600),m=Math.floor(a%3600/60),x=a%60;return (s<0?'+':'')+(h?h+':':'')+(h&&m<10?'0':'')+m+':'+(x<10?'0':'')+x}
 function tick(){
  if(TM.run){var before=TM.left;TM.left=Math.ceil((TM.end-Date.now())/1000);if(before>0&&TM.left<=0)play('win')}
  var chip=$('timerChip');chip.hidden=TM.blk<0;
  if(TM.blk>=0){chip.textContent='B'+BLOCKS[TM.blk].n+' '+fmt(TM.left);chip.classList.toggle('over',TM.left<=0);chip.setAttribute('aria-label','Block '+BLOCKS[TM.blk].n+' timer. Open the session script')}
  var face=$('timeFace');
  if(face){var mine=TM.blk===S.blk,left=mine?TM.left:BLOCKS[S.blk].m*60;face.textContent=fmt(left);face.classList.toggle('over',left<=0);$('goBtn').textContent=mine&&TM.run?'Pause':(mine?'Resume':'Start block timer')}
 }
 function stopRun(){clearInterval(TM.run);TM.run=null}
 function goTimer(){
  if(TM.blk===S.blk&&TM.run){tick();stopRun()}
  else{
   if(TM.blk!==S.blk){stopRun();TM.blk=S.blk;TM.left=BLOCKS[S.blk].m*60}
   TM.end=Date.now()+TM.left*1000;stopRun();TM.run=setInterval(tick,500);
  }
  play('tap');tick();
 }
 function resetTimer(){if(TM.blk===S.blk){stopRun();TM.blk=-1}play('back');tick()}
 $('timerChip').addEventListener('click',function(){play('tap');S.blk=TM.blk;renderBlk();show(4)});
 var blkBtns=BLOCKS.map(function(x,k){
  var t=btn('');t.setAttribute('role','tab');t.setAttribute('aria-label','Block '+x.n+': '+x.t);
  t.appendChild(el('b','',x.n));t.appendChild(el('small','',x.m+' min'));
  t.addEventListener('click',function(){S.blk=k;play('reveal');renderBlk();updateLock()});
  $('blkTabs').appendChild(t);return t;
 });
 function renderBlk(){
  blkSeen[S.blk]=true;
  blkBtns.forEach(function(t,k){t.setAttribute('aria-selected',String(k===S.blk));t.classList.toggle('seen',!!blkSeen[k])});
  var x=BLOCKS[S.blk],b=$('blkBox');b.textContent='';
  b.appendChild(el('h3','',x.n+'. '+x.t+' · '+x.m+' minutes'));
  var cl=el('div','clock'),face=el('span','time');face.id='timeFace';
  var go=btn('btn light sm','Start block timer');go.id='goBtn';go.addEventListener('click',goTimer);
  var rs=btn('btn light sm','Reset');rs.addEventListener('click',resetTimer);
  cl.appendChild(face);cl.appendChild(go);cl.appendChild(rs);b.appendChild(cl);
  var sy=el('div','say');sy.appendChild(el('span','label','Say exactly'));sy.appendChild(document.createTextNode('“'+x.say+'”'));b.appendChild(sy);
  var cy=el('div','cycle');
  [['Talk',x.talk],['Show',x.show],['Learners do',x.doit],['Review',x.rev]].forEach(function(p,k){
   var d=el('div','phase c'+k);d.appendChild(el('b','',p[0]));d.appendChild(el('p','',p[1]));cy.appendChild(d);
  });
  b.appendChild(cy);
  var kp=el('div','keep');
  [['Asset',x.asset],['Evidence to keep',x.ev],['If it goes wrong',x.rec]].forEach(function(p){
   var d=el('div');d.appendChild(el('span','label',p[0]));d.appendChild(document.createTextNode(p[1]));kp.appendChild(d);
  });
  b.appendChild(kp);tick();
 }

 /* ---------- shared devices ---------- */
 var ROLES=['tool driver','reader','recorder'],turn=0;
 function renderRoles(){
  var box=$('roles');box.textContent='';
  ['Learner A','Learner B','Learner C'].forEach(function(who,k){
   var d=el('div','c'+((k+turn)%3));d.appendChild(el('b','',ROLES[(k+turn)%3]));d.appendChild(el('span','',who));box.appendChild(d);
  });
 }
 $('swapBtn').addEventListener('click',function(){turn=(turn+2)%3;renderRoles();play('flip')});
 function steps(id,d){var o=$(id);d.forEach(function(x){var li=el('li');if(Array.isArray(x)){li.appendChild(el('b','',x[0]));li.appendChild(document.createTextNode(x[1]))}else li.textContent=x;o.appendChild(li)})}
 steps('rot',REH);steps('off',OFF);steps('wrong',WRONG);steps('esc',ESC);
 renderRoles();

 /* ---------- off-plan situations ---------- */
 CONT.forEach(function(c){
  var b=btn('',c[0]);b.setAttribute('aria-expanded','false');
  b.addEventListener('click',function(){
   [].forEach.call($('cont').children,function(x){x.setAttribute('aria-expanded',String(x===b))});
   var a=$('contAns');a.textContent='';a.appendChild(el('b','',c[0]));a.appendChild(document.createTextNode(c[1]));play('reveal');
  });
  $('cont').appendChild(b);
 });

 /* ---------- wrong-answer walk-through ---------- */
 var wi=0,walk=$('wrong'),wlis=[].slice.call(walk.children);
 function renderWalk(){
  walkSeen[wi]=true;
  wlis.forEach(function(li,k){li.classList.toggle('cur',k===wi);li.style.counterSet='s '+(k+1)});
  var p=$('pips');p.textContent='';
  wlis.forEach(function(_,k){p.appendChild(el('i',k===wi?'c':(walkSeen[k]?'s':'')))});
  $('wPrev').disabled=wi===0;$('wNext').disabled=wi===wlis.length-1;
 }
 function step(d){wi+=d;play(d>0?'next':'back');renderWalk();updateLock()}
 $('wPrev').addEventListener('click',function(){step(-1)});
 $('wNext').addEventListener('click',function(){step(1)});
 $('wAll').addEventListener('click',function(){
  var on=!walk.classList.contains('all');walk.classList.toggle('all',on);
  if(on)wlis.forEach(function(_,k){walkSeen[k]=true});
  $('wAll').textContent=on?'One at a time':'Show all';play('reveal');renderWalk();updateLock();
 });

 /* ---------- learner questions ---------- */
 var shown=[],lastPick=-1;
 function renderQA(){
  var cf=$('cf');cf.textContent='';
  CL.forEach(function(c){var b=btn('',c);b.setAttribute('aria-pressed',String(S.cl===c));b.addEventListener('click',function(){S.cl=c;lastPick=-1;play('tap');renderQA()});cf.appendChild(b)});
  var box=$('qa');box.textContent='';shown=[];
  QA.forEach(function(q){
   if(S.cl!=='All'&&q[0]!==S.cl)return;
   var d=el('div','qa'),h=btn(''),t=el('span','q');h.setAttribute('aria-expanded','false');
   t.appendChild(el('small','',q[0]));t.appendChild(document.createTextNode(q[1]));h.appendChild(t);
   var body=el('div','body');body.hidden=true;
   [['Answer',q[2]],['Reason',q[3]],['Next',q[4]]].forEach(function(p){var x=el('p');x.appendChild(el('span','label',p[0]));x.appendChild(document.createTextNode(p[1]));body.appendChild(x)});
   if(q[5])body.appendChild(el('span','confirm','Confirm centre policy first'));
   h.addEventListener('click',function(){body.hidden=!body.hidden;h.setAttribute('aria-expanded',String(!body.hidden));play('flip')});
   d.appendChild(h);d.appendChild(body);box.appendChild(d);shown.push(d);
  });
  $('qcount').textContent=shown.length+' questions shown';
 }
 $('drawBtn').addEventListener('click',function(){
  var k=Math.floor(Math.random()*shown.length);if(k===lastPick)k=(k+1)%shown.length;lastPick=k;
  shown.forEach(function(d,j){d.classList.toggle('hit',j===k);d.lastChild.hidden=true;d.firstChild.setAttribute('aria-expanded','false')});
  shown[k].scrollIntoView({block:'center'});shown[k].firstChild.focus({preventScroll:true});play('reveal');
 });

 /* ---------- last page ---------- */
 var recap=[].slice.call(document.querySelectorAll('.recap li')),orbSeen={};
 var orbs=recap.map(function(_,k){
  var b=btn('',String(k+1));b.setAttribute('aria-label','Thing to remember '+(k+1));
  b.addEventListener('click',function(){pickOrb(k);play('flip')});$('orbs').appendChild(b);return b;
 });
 function pickOrb(k){
  orbSeen[k]=true;
  recap.forEach(function(li,j){li.classList.toggle('cur',j===k)});
  orbs.forEach(function(b,j){b.setAttribute('aria-pressed',String(j===k));b.classList.toggle('seen',!!orbSeen[j])});
 }

 $('copyBtn').addEventListener('click',function(){
  var t=['Evidence checklist: AAI-E-MC3-S02-FAC01','PC 3.1 to 3.4, PC 4.1 to 4.5',''];EV.forEach(function(x,k){t.push((S.ev[k]?'[x] ':'[ ] ')+x)});
  var txt=t.join('\n'),m=$('copyMsg');
  function ok(){play('copy');m.textContent='Copied.'}
  function fb(){var a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){play('wrong');m.textContent='Copy did not work.'}document.body.removeChild(a)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,fb);else fb()
 });

 renderLane();renderBlk();renderWalk();renderQA();pickOrb(0);
 window.__FAC={BLOCKS:BLOCKS,QA:QA,TL:TL};
 var h=parseInt((location.hash||'').replace('#',''),10);show(isNaN(h)||h<1||h>total?0:h-1,false);
})();
