/* shared.js */
var SK='onice_v6', SS='onice_s6', AU='admin', AP='admin123';

var DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

var DEFAULT = {
  blogName:'On Ice', tagline:'Every day on the ice is a story worth telling.',
  heroQuote:'The ice does not lie — and neither does hard work.',
  coachTitle:'Head Coach', whatsappLink:'https://wa.me/',
  users:[], posts:[
    {id:'p1',title:'First Day Back After the Break',date:'2024-04-10',pinned:true,readTime:4,
     excerpt:'After two weeks away, stepping back onto the ice today reminded me exactly why I fell in love with this sport.',
     body:'<p>After two weeks away, stepping back onto the ice today reminded me exactly why I fell in love with this sport. The rink was empty when I arrived — just me, the cold air, and that familiar feeling of blades connecting with ice.</p><p>We started slow. Light stroking drills, some backward crossovers to warm up the legs. By the third lap I could feel the rust shaking off. There is a certain muscle memory that never fully leaves — the body remembers even when the mind forgets.</p><p>The afternoon session with the junior group was electric. Two of my students landed their first clean Salchow attempts. Moments like that make every early morning worth it.</p><blockquote>"The ice does not care about your yesterday — only what you do today."</blockquote><p>Tomorrow we go again. Early start. Can\'t wait.</p>'},
    {id:'p2',title:'Breakthrough Moment with the Junior Group',date:'2024-04-03',pinned:false,readTime:3,
     excerpt:'Sometimes coaching is about waiting for the right moment. Today was one of those moments for three of my students.',
     body:'<p>Sometimes coaching is about waiting for the right moment. Today was one of those moments for three of my students who have been working on their Axels for the past two months.</p><p>We spent the first hour on harness work — same as always. But something clicked today. The timing, the pick-in, the wrap — everything came together simultaneously for all three of them in the same session. It almost never happens like that.</p><p>After the session, one of them skated over and said "Coach, I felt it." That is exactly what we are always chasing. The feel. You can\'t teach it directly — you can only create the conditions for it to emerge.</p><p>Proud of this group. They put in the hours and today they got their reward.</p>'},
    {id:'p3',title:'Competition Week — What Goes Through My Mind',date:'2024-03-22',pinned:false,readTime:4,
     excerpt:'Standing at the boards during competition week is a different kind of pressure. Here is what that experience is actually like.',
     body:'<p>Standing at the boards during competition week is a different kind of pressure. As the coach, my job is mostly done — the training happened months ago. What remains is to stay calm, be a steady presence, and trust the work.</p><p>This week we had four skaters competing. I slept lightly each night. Not from worry, but from that quiet alertness that comes when you genuinely care about someone\'s outcome.</p><p>Pre-competition morning is always the same for me: arrive early, walk the rink, feel the ice, check the lighting. Then I find each skater and give them the same message: <strong>you are ready</strong>. Because they are.</p><blockquote>"Your job at competition is to trust the training. My job is to believe in you first."</blockquote><p>Three of the four skated personal bests. The fourth had a fall on their second jump but finished with their head high. That is character.</p>'},
    {id:'p4',title:'An Ordinary Tuesday That Turned Into Something Special',date:'2024-03-14',pinned:false,readTime:3,
     excerpt:'Not every training day has a dramatic story. But sometimes the ordinary ones leave the biggest impression.',
     body:'<p>Not every training day has a dramatic story. Today was supposed to be a regular Tuesday — intermediate group, run-throughs, edge work. Nothing extraordinary on the schedule.</p><p>But there is this one skater who has been struggling with confidence for weeks. Technically sound, emotionally fragile. Today, halfway through the session, I saw something shift in them. The posture changed. The chin came up. The performance quality jumped noticeably.</p><p>I did not say anything in the moment. I waited until after the session. Then I pulled them aside and said: <strong>"That was it. That was what I have been waiting to see."</strong></p><p>They teared up a little. So did I, honestly.</p><p>Not every day makes the highlight reel. But some of the most important ones happen on ordinary Tuesdays.</p>'}
  ],
  techniques:[
    {id:'t1',title:'Landing Your First Axel',icon:'🎯',
     excerpt:'The Axel is the only jump that takes off from a forward outside edge. Here is the complete breakdown.',
     body:'<h3>Why It Is Different</h3><p>The Axel takes off forward — making it the most challenging single jump. Your body rotates an extra half-turn before you even leave the ice.</p><h3>The Approach</h3><p>Step onto your right outside edge. Free leg <em>back and extended</em>. Weight over the ball of your foot — not your heel.</p><h3>The Take-Off</h3><p>Drive your free knee up hard and fast. <strong>One explosive motion.</strong> The pick-in happens simultaneously with the knee drive.</p><h3>Air Position</h3><p>Wrap tightly — arms crossed, feet together. The tighter your wrap, the faster your rotation.</p><h3>Landing</h3><p>Open only when you see the ice. Land on a right back outside edge with free leg extended behind you.</p><blockquote>"The Axel does not care how badly you want it — only how well you have prepared."</blockquote><h3>Common Mistakes</h3><ul><li>Leaning into the jump instead of staying upright on the pick</li><li>Opening the air position too early</li><li>Not fully committing to the rotation at take-off</li></ul>'},
    {id:'t2',title:'Spin Centering',icon:'🌀',
     excerpt:'Traveling spins are the most common problem in figure skating. The real fix is simpler than you think.',
     body:'<h3>Three Root Causes</h3><p>Almost all traveling spins come from one of three places: entry speed, weight placement, or arm timing. Let us fix each one.</p><h3>Weight Placement</h3><p>Spin on the <strong>ball of your foot</strong>, just behind the toe pick. On your heel = travel backward. Too far forward = travel forward.</p><h3>Arm Timing</h3><p>Pull your arms in <em>before</em> your free foot comes in — not at the same time. Arms lead, then leg follows. This keeps you on your axis.</p><h3>Entry Speed</h3><p>Too much speed means your body wants to keep moving. Slow your mohawk entry and give yourself time to find the spin axis first.</p><h3>The Sticker Drill</h3><p>Place a circle sticker on the ice. Spin on it for 5 full rotations without leaving it. Repeat until it becomes automatic. This builds proprioception faster than any other drill.</p>'},
    {id:'t3',title:'Power Crossovers',icon:'⚡',
     excerpt:'Crossovers are the foundation of all speed and edge work. Master these and everything else improves.',
     body:'<h3>Why They Matter</h3><p>Crossovers give you speed around curves, set up your jump entrances, and build the edge confidence you need for everything else in skating.</p><h3>The Pick-Up</h3><p>Your pushing foot must fully cross <em>over</em> the skating foot — not just beside it. Pick up cleanly and cross deliberately.</p><h3>The Push</h3><p>The power comes from the <strong>under-push</strong> — the inside leg pushing directly to the side. This is where most skaters lose power.</p><h3>Drills</h3><ul><li><strong>Slow motion crossovers</strong> — feel every phase separately</li><li><strong>Two-foot crossovers</strong> — build pattern muscle memory</li><li><strong>Cone weaves</strong> — build rhythm and timing around curves</li></ul><blockquote>"Speed is a side effect of good technique — not the goal."</blockquote>'},
    {id:'t4',title:'Mental Prep for Competition',icon:'🏆',
     excerpt:'The mental game of skating is just as important as the physical. This is how to prepare your mind.',
     body:'<h3>The Week Before</h3><p>Reduce new information. Trust what you have built. Every night, close your eyes and skate your program perfectly in your mind — all the way through, from the starting position to the final pose.</p><h3>Box Breathing</h3><p>Four counts in. Hold four. Out four. Hold four. Practice it until it becomes automatic under pressure. It slows the nervous system and quiets the internal noise.</p><h3>The Morning Ritual</h3><p><strong>Same warm-up, every time.</strong> Routine removes the mental load of decision-making. You free up your mind for performance.</p><h3>Competition Day</h3><p>Arrive early. Walk the rink. Feel the ice. Find your spot in the warm-up. Then — step onto the ice and compete as if it is just another Tuesday.</p><blockquote>"Preparation is confidence. Confidence is performance."</blockquote>'}
  ],
  schedule:[
    {day:'Monday',   entries:[{time:'5:00 PM',activity:'Intermediate Group',notes:'Jump progression focus'}]},
    {day:'Tuesday',  entries:[{time:'4:00 PM',activity:'Beginner Group',notes:'Basic edges and stroking'}]},
    {day:'Wednesday',entries:[{time:'5:00 PM',activity:'Intermediate Group',notes:''},{time:'6:30 PM',activity:'Advanced Group',notes:'Program run-throughs'}]},
    {day:'Thursday', entries:[{time:'4:00 PM',activity:'Beginner Group',notes:''}]},
    {day:'Friday',   entries:[{time:'5:00 PM',activity:'Intermediate Group',notes:''},{time:'6:30 PM',activity:'Advanced & Competition',notes:''}]},
    {day:'Saturday', entries:[{time:'7:30 AM',activity:'Advanced & Competition',notes:'Full program run-throughs'}]},
    {day:'Sunday',   entries:[]}
  ],
  customPages:[
    {id:'cp1',name:'About',slug:'about',body:'<h2>About This Blog</h2><p>Welcome to <strong>On Ice</strong> — a coaching blog where I share stories, reflections, and updates from the rink. Every post is a piece of the journey.</p><p>I have been coaching for over a decade, working with skaters from their very first steps on the ice all the way to national-level competition. This space is where I share what that journey actually looks like — the breakthroughs, the hard days, and everything in between.</p><h3>Why I Write</h3><p>Coaching is not just about technique. It is about people. About watching someone discover something in themselves they did not know was there. Writing helps me reflect on that, and I hope reading it gives you something useful too.</p><h3>Get In Touch</h3><p>Have a question or want to book a lesson? Reach out through the <strong>WhatsApp group</strong> or contact directly at the rink.</p>'}
  ]
};

/* ── DATA HELPERS ── */
function loadData(){try{var s=localStorage.getItem(SK);if(s)return JSON.parse(s);}catch(e){}return JSON.parse(JSON.stringify(DEFAULT));}
function saveData(d){try{localStorage.setItem(SK,JSON.stringify(d));}catch(e){}}
function loadSess(){try{var s=sessionStorage.getItem(SS);if(s)return JSON.parse(s);}catch(e){}return null;}
function saveSess(s){try{sessionStorage.setItem(SS,JSON.stringify(s));}catch(e){}}
function clearSess(){try{sessionStorage.removeItem(SS);}catch(e){}}
function hashPw(p){var h=0;for(var i=0;i<p.length;i++){h=((h<<5)-h)+p.charCodeAt(i);h|=0;}return 'h'+Math.abs(h).toString(16);}
function gid(){return 'i'+Math.random().toString(36).slice(2,9);}
function fmtD(d){return new Date(d).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});}
function fmtDT(d){return new Date(d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function strip(h){var d=document.createElement('div');d.innerHTML=h;return d.textContent||'';}
function slg(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}

/* ── STATE ── */
var _sess=null, _data=null;
function getSess(){if(!_sess)_sess=loadSess();return _sess;}
function getData(){if(!_data)_data=loadData();return _data;}
function isAdmin(){return getSess()&&getSess().role==='admin';}
function isLoggedIn(){return !!getSess();}

/* ── TOAST ── */
var _toastT=null;
function showToast(msg,type){
  type=type||'success'; var old=document.getElementById('_toast');if(old)old.remove();
  var el=document.createElement('div');el.id='_toast';el.className='toast '+(type==='error'?'error':'');el.textContent=msg;
  document.body.appendChild(el);clearTimeout(_toastT);
  _toastT=setTimeout(function(){var t=document.getElementById('_toast');if(t)t.remove();},3000);
}

/* ── SNOWFLAKES ── */
function initSnowflakes(){
  var f=document.getElementById('flakes');if(!f)return;
  var chars=['❄','❅','❆','*','·'];
  for(var i=0;i<18;i++){
    var el=document.createElement('div');el.className='flake';
    el.textContent=chars[Math.floor(Math.random()*chars.length)];
    el.style.cssText='left:'+Math.random()*100+'%;font-size:'+(0.5+Math.random()*.7)+'rem;animation-duration:'+(9+Math.random()*14)+'s;animation-delay:'+(-Math.random()*14)+'s;opacity:'+(0.15+Math.random()*.3);
    f.appendChild(el);
  }
}

/* ── STAGGER ANIMATION ── */
function animateCards(selector){
  var els=document.querySelectorAll(selector);
  for(var i=0;i<els.length;i++){
    (function(el,d){el.style.opacity='0';setTimeout(function(){el.classList.add('card-enter');},d);})(els[i],i*80);
  }
}

/* ── NAV ── */
function buildNav(activeKey){
  var d=getData(), s=getSess();
  var pages=[{href:'index.html',key:'home',label:'Home'},{href:'techniques.html',key:'tech',label:'Techniques'},{href:'schedule.html',key:'sched',label:'Schedule'}];
  for(var i=0;i<d.customPages.length;i++){
    var cp=d.customPages[i];
    pages.push({href:'page.html?id='+cp.id,key:'cp:'+cp.id,label:cp.name});
  }
  if(isAdmin()) pages.push({href:'admin.html',key:'admin',label:'⚙ Admin'});
  var links='';
  for(var j=0;j<pages.length;j++){
    var p=pages[j];
    links+='<a class="nb'+(p.key===activeKey?' active':'')+'" href="'+p.href+'">'+p.label+'</a>';
  }
  var right='';
  if(s){
    var ac=s.role==='admin'?'av-admin':s.role==='google'?'av-google':'av-user';
    var rc=s.role==='admin'?'rp-a':s.role==='google'?'rp-g':'rp-u';
    var rl=s.role==='admin'?'Coach':s.role==='google'?'Google':'Member';
    var init=s.role==='google'?'G':s.username[0].toUpperCase();
    right='<div class="nav-chip"><div class="nav-av '+ac+'">'+init+'</div><span style="display:none">'+esc(s.username)+'</span><span class="rpill '+rc+'">'+rl+'</span></div>';
    if(!isAdmin()) right+='<a href="profile.html" class="btn btn-ghost" style="font-size:.72rem;padding:.3rem .6rem">Profile</a>';
    right+='<button class="btn btn-ghost" id="globalLogout" style="font-size:.7rem;padding:.3rem .6rem;border-color:rgba(180,80,80,.25);color:rgba(240,128,128,.75)">Logout</button>';
  } else {
    right='<button class="btn btn-glow" id="openLoginBtn" style="font-size:.75rem">Sign In</button>';
  }
  return '<nav><a class="nav-logo" href="index.html"><span class="si">⛸</span><em>'+esc(d.blogName||'On Ice')+'</em></a><div class="nav-scroll"><div class="nav-links"><div class="nav-sep"></div>'+links+'</div></div><div class="nav-right">'+right+'</div></nav>';
}

/* ── FOOTER ── */
function buildFooter(){
  var d=getData(), s=getSess();
  var cpLinks='';
  for(var i=0;i<d.customPages.length;i++){
    var cp=d.customPages[i];
    cpLinks+='<a href="page.html?id='+cp.id+'">'+esc(cp.name)+'</a>';
  }
  var acct=s?'<a href="profile.html">My Profile</a><a href="#" id="footerLogout">Logout</a>':'<a href="#" id="footerLogin">Sign In</a><a href="#" id="footerJoin">Join Free</a>';
  if(isAdmin()) acct+='<a href="admin.html">Dashboard</a>';
  return '<footer><div class="footer-inner"><div class="footer-brand"><div class="fb-logo">⛸ '+esc(d.blogName||'On Ice')+'</div><p>'+esc(d.tagline)+'</p><div class="ice-line"></div></div><div class="footer-col"><h4>Pages</h4><a href="index.html">Home</a><a href="techniques.html">Techniques</a><a href="schedule.html">Schedule</a>'+cpLinks+'</div><div class="footer-col"><h4>Account</h4>'+acct+'</div></div><div class="footer-bottom"><span>⛸ '+esc(d.blogName||'On Ice')+'</span><span style="color:rgba(45,212,191,.35)">❄ Glide · Grow · Shine ❄</span><span>'+new Date().getFullYear()+'</span></div></footer>';
}

/* ── BIND GLOBAL NAV ── */
function bindGlobalNav(onLoginOpen){
  var gl=document.getElementById('globalLogout');
  if(gl)gl.addEventListener('click',function(){clearSess();_sess=null;window.location.href='index.html';});
  var fl=document.getElementById('footerLogout');
  if(fl)fl.addEventListener('click',function(e){e.preventDefault();clearSess();_sess=null;window.location.href='index.html';});
  var fin=document.getElementById('footerLogin');
  if(fin)fin.addEventListener('click',function(e){e.preventDefault();if(onLoginOpen)onLoginOpen('login');});
  var fj=document.getElementById('footerJoin');
  if(fj)fj.addEventListener('click',function(e){e.preventDefault();if(onLoginOpen)onLoginOpen('register');});
  var ob=document.getElementById('openLoginBtn');
  if(ob)ob.addEventListener('click',function(){if(onLoginOpen)onLoginOpen('login');});
}

/* ── LOGIN MODAL (no tabs, no hints) ── */
function buildLoginModal(mode,err){
  mode=mode||'login'; err=err||'';
  var d=getData();
  var gIcon='<svg width="16" height="16" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.5 1.2 8.9 3.2l6.6-6.6C35.5 2.4 30.1 0 24 0 14.7 0 6.7 5.5 2.8 13.5l7.7 6C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.2-.4-4.7H24v9h12.7c-.5 2.8-2.2 5.2-4.6 6.8l7.3 5.7c4.3-4 6.8-9.8 7.1-16.8z"/><path fill="#FBBC05" d="M10.5 28.6C9.8 26.9 9.4 25 9.4 23s.4-3.9 1.1-5.6L2.8 11.4C1 15 0 19 0 23s1 8 2.8 11.6l7.7-6z"/><path fill="#34A853" d="M24 47c6.1 0 11.3-2 15-5.4l-7.3-5.7c-2 1.4-4.6 2.2-7.7 2.2-6.3 0-11.6-4.1-13.5-9.7l-7.7 6C6.7 42.5 14.7 47 24 47z"/></svg>';
  var body='';
  if(mode==='login'){
    body=(err?'<div class="login-err">'+esc(err)+'</div>':'')+
      '<button class="btn btn-google btn-full" id="doGoogleBtn" style="margin-bottom:.6rem">'+gIcon+' Continue with Google</button>'+
      '<div class="divider">— or sign in —</div>'+
      '<div class="fg"><label class="fl">Username</label><input class="fi" id="lUser" placeholder="Enter your username" autocomplete="username"></div>'+
      '<div class="fg"><label class="fl">Password</label><input class="fi" id="lPass" type="password" placeholder="Enter your password" autocomplete="current-password"></div>'+
      '<button class="btn btn-glow btn-full" id="doLoginBtn" style="margin-top:.5rem">Sign In →</button>'+
      '<div class="toggle-lnk" style="margin-top:.85rem">No account? <a id="swModeBtn">Create one free</a></div>';
  } else {
    body=(err?'<div class="login-err">'+esc(err)+'</div>':'')+
      '<button class="btn btn-google btn-full" id="doGoogleBtn" style="margin-bottom:.6rem">'+gIcon+' Sign up with Google</button>'+
      '<div class="divider">— or create account —</div>'+
      '<div class="fg"><label class="fl">Username</label><input class="fi" id="rUser" placeholder="Choose a username" autocomplete="username"></div>'+
      '<div class="fg"><label class="fl">Password</label><input class="fi" id="rPass" type="password" placeholder="Min. 6 characters" autocomplete="new-password"></div>'+
      '<div class="fg"><label class="fl">Confirm Password</label><input class="fi" id="rPass2" type="password" placeholder="Repeat password"></div>'+
      '<button class="btn btn-glow btn-full" id="doRegBtn" style="margin-top:.5rem">Create Account →</button>'+
      '<div class="toggle-lnk" style="margin-top:.85rem">Already a member? <a id="swModeBtn">Sign in</a></div>';
  }
  return '<div class="modal-overlay" id="loginOverlay"><div class="modal-card"><div class="modal-top"><div class="modal-icon">⛸</div><div class="modal-title">'+esc(d.blogName||'On Ice')+'</div><div class="modal-sub">'+esc(d.tagline)+'</div></div><div class="modal-body">'+body+'</div></div></div>';
}

function bindLoginModal(mode,onSuccess){
  var d=getData();
  document.getElementById('loginOverlay').addEventListener('click',function(e){if(e.target.id==='loginOverlay')closeLoginModal();});
  var sw=document.getElementById('swModeBtn');
  if(sw)sw.addEventListener('click',function(){renderLoginModal(mode==='login'?'register':'login',onSuccess);});
  var dl=document.getElementById('doLoginBtn');
  if(dl)dl.addEventListener('click',function(){
    var u=document.getElementById('lUser'),p=document.getElementById('lPass');
    if(!u||!p)return;
    var un=u.value.trim(), pw=p.value;
    if(un===AU && pw===AP){_sess={role:'admin',username:'Admin'};saveSess(_sess);closeLoginModal();window.location.href='admin.html';return;}
    var found=null;
    for(var i=0;i<d.users.length;i++){if(d.users[i].username.toLowerCase()===un.toLowerCase()&&d.users[i].password===hashPw(pw)&&!d.users[i].isGoogle){found=d.users[i];break;}}
    if(found){_sess={role:'user',username:found.username,id:found.id};saveSess(_sess);closeLoginModal();showToast('Welcome back, '+found.username+'! ❄');if(onSuccess)onSuccess();}
    else renderLoginModal(mode,onSuccess,'Incorrect username or password.');
  });
  var dr=document.getElementById('doRegBtn');
  if(dr)dr.addEventListener('click',function(){
    var u=document.getElementById('rUser'),p=document.getElementById('rPass'),p2=document.getElementById('rPass2');
    if(!u||!p||!p2)return;
    var un=u.value.trim(),pw=p.value,pw2=p2.value;
    if(!un||un.length<3)return renderLoginModal('register',onSuccess,'Username must be 3+ characters.');
    if(!pw||pw.length<6)return renderLoginModal('register',onSuccess,'Password must be 6+ characters.');
    if(pw!==pw2)return renderLoginModal('register',onSuccess,'Passwords do not match.');
    if(un.toLowerCase()===AU)return renderLoginModal('register',onSuccess,'That username is reserved.');
    for(var i=0;i<d.users.length;i++){if(d.users[i].username.toLowerCase()===un.toLowerCase())return renderLoginModal('register',onSuccess,'Username already taken.');}
    var nu={id:gid(),username:un,password:hashPw(pw),createdAt:new Date().toISOString()};
    d.users.push(nu);saveData(d);_data=d;
    _sess={role:'user',username:un,id:nu.id};saveSess(_sess);closeLoginModal();showToast('Welcome, '+un+'! Account created ✨');if(onSuccess)onSuccess();
  });
  var dg=document.getElementById('doGoogleBtn');
  if(dg)dg.addEventListener('click',function(){
    var email=prompt('Enter your Google email address:','');
    if(!email||email.indexOf('@')===-1)return;
    var name=email.split('@')[0], found=null;
    for(var i=0;i<d.users.length;i++){if(d.users[i].googleEmail===email){found=d.users[i];break;}}
    if(found){_sess={role:'google',username:found.username,id:found.id,googleEmail:email};}
    else{var nu={id:gid(),username:name,googleEmail:email,isGoogle:true,createdAt:new Date().toISOString()};d.users.push(nu);saveData(d);_data=d;_sess={role:'google',username:name,id:nu.id,googleEmail:email};}
    saveSess(_sess);closeLoginModal();showToast('Signed in as '+name+' ⛸');if(onSuccess)onSuccess();
  });
  var lp=document.getElementById('lPass');
  if(lp)lp.addEventListener('keydown',function(e){if(e.key==='Enter')document.getElementById('doLoginBtn')&&document.getElementById('doLoginBtn').click();});
  var rp=document.getElementById('rPass2');
  if(rp)rp.addEventListener('keydown',function(e){if(e.key==='Enter')document.getElementById('doRegBtn')&&document.getElementById('doRegBtn').click();});
}

function renderLoginModal(mode,onSuccess,err){
  var slot=document.getElementById('modal-slot');
  if(slot){slot.innerHTML=buildLoginModal(mode,err);bindLoginModal(mode,onSuccess);}
}
function openLoginModal(mode,onSuccess){renderLoginModal(mode||'login',onSuccess,'');}
function closeLoginModal(){var slot=document.getElementById('modal-slot');if(slot)slot.innerHTML='';}

/* ── RICH EDITOR TOOLBAR ── */
function richToolbar(){
  return '<div class="toolbar"><button class="tb" data-cmd="bold"><b>B</b></button><button class="tb" data-cmd="italic"><i>I</i></button><button class="tb" data-cmd="underline"><u>U</u></button><div class="tb-sep"></div><button class="tb" data-cmd="formatBlock" data-val="h2">H2</button><button class="tb" data-cmd="formatBlock" data-val="h3">H3</button><button class="tb" data-cmd="formatBlock" data-val="p">¶</button><div class="tb-sep"></div><button class="tb" data-cmd="insertUnorderedList">• List</button><button class="tb" data-cmd="insertOrderedList">1. List</button><button class="tb" data-cmd="formatBlock" data-val="blockquote">" Quote</button><div class="tb-sep"></div><button class="tb" data-cmd="removeFormat">Clear</button></div>';
}
function bindToolbar(){
  document.querySelectorAll('.tb').forEach(function(b){
    b.addEventListener('mousedown',function(e){e.preventDefault();document.execCommand(b.dataset.cmd,false,b.dataset.val||null);});
  });
}
