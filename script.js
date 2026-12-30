/**
 * AYUSH YADAV — PORTFOLIO (Previous theme) + Loader
 */
const CONFIG = {
  name: "Ayush Yadav",
  firstName: "Ayush",
  initials: "AY",
  location: "Lucknow, UP, India",
  availability: "Immediate Joiner — Open for Shifts & Relocation",
  email: "cse.ayushyadav@gmail.com",
  resumeLink: "#",
  roles: [
    "reliable tech & operations support.",
    "clean web & Android solutions.",
    "process-driven workflows.",
    "ideas into real-world systems."
  ],
  bio: "Computer Science Engineer & Operations Support Specialist with hands-on experience in HR operations, technical support, network management, and application development.",
  stats: [
    { value: 2, suffix: "+", label: "Projects built" },
    { value: 8, suffix: "+", label: "Core skills" },
    { value: 4, suffix: "", label: "Domains covered" }
  ],
  aboutLead: "I'm Ayush Yadav — a Computer Science Engineer who blends technical problem-solving with operations discipline.",
  aboutText: "Detail-oriented Computer Science Engineering graduate with hands-on experience in HR operations, technical support, network management, and application development. Skilled in process management, system troubleshooting, cross-functional team coordination, and customer-facing workflows. I bring a strong analytical mindset, solid professional ethics, and rapid adaptability — making me effective across IT Helpdesk, Operations, Aviation, and HR Support roles in fast-paced environments.",
  focus: "IT Support / Operations / Development",
  socials: { github: "https://github.com/", linkedin: "https://www.linkedin.com/", x: "https://x.com/" }
};

/* LOADER */
function initLoader() {
  const loader = document.getElementById('pageLoader');
  const count = document.getElementById('loaderCount');
  const fill = document.getElementById('loaderFill');
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    if (loader) loader.classList.add('hidden');
    document.body.classList.remove('is-loading');
    initHeroReveal();
  };
  if (!loader || !count || !fill) { finish(); return; }
  let val = 0;
  const timer = setInterval(() => {
    val += Math.floor(Math.random() * 7) + 4;
    if (val >= 100) {
      val = 100;
      count.textContent = '100';
      fill.style.width = '100%';
      clearInterval(timer);
      setTimeout(finish, 450);
    } else {
      count.textContent = String(val);
      fill.style.width = val + '%';
    }
  }, 80);
  // safety fallback
  setTimeout(() => { clearInterval(timer); count.textContent = '100'; fill.style.width = '100%'; finish(); }, 3500);
}

function applyConfig() {
  const setText = (id, value) => { const el = document.getElementById(id); if (el && typeof value === "string") el.textContent = value; };
  setText("heroAvailability", CONFIG.availability);
  setText("portraitInitials", CONFIG.initials);
  setText("portraitCaption", "Based in " + CONFIG.location);
  setText("aboutLead", CONFIG.aboutLead);
  setText("aboutText", CONFIG.aboutText);
  setText("focusValue", CONFIG.focus);
  setText("heroBio", CONFIG.bio);
  const heroName = document.getElementById("heroName");
  if (heroName) { heroName.innerHTML = ""; heroName.append(document.createTextNode(CONFIG.firstName)); const dot = document.createElement("span"); dot.className="name-accent"; dot.textContent="."; heroName.appendChild(dot); }
  const gmailCompose = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONFIG.email);
  const emailLink = document.getElementById("emailLink");
  if (emailLink) { emailLink.textContent = CONFIG.email; emailLink.href = gmailCompose; emailLink.target="_blank"; emailLink.rel="noopener noreferrer"; }
  const contactEmailBtn = document.getElementById("contactEmailBtn");
  if (contactEmailBtn) { contactEmailBtn.href = gmailCompose; contactEmailBtn.target="_blank"; contactEmailBtn.rel="noopener noreferrer"; }
  const resumeBtn = document.getElementById("contactResumeBtn");
  if (resumeBtn) {
    if (CONFIG.resumeLink && CONFIG.resumeLink !== "#") { resumeBtn.href = CONFIG.resumeLink; resumeBtn.target="_blank"; resumeBtn.rel="noopener noreferrer"; }
    else { resumeBtn.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONFIG.email) + "&su=" + encodeURIComponent("Resume Request - " + CONFIG.name); resumeBtn.target="_blank"; resumeBtn.rel="noopener noreferrer"; const span=resumeBtn.querySelector("span"); if(span) span.textContent="Request resume"; }
  }
  const gh=document.getElementById("linkGithub"); const li=document.getElementById("linkLinkedin"); const x=document.getElementById("linkX");
  if (gh) gh.href = CONFIG.socials.github || "#";
  if (li) li.href = CONFIG.socials.linkedin || "#";
  if (x) x.href = CONFIG.socials.x || "#";
  const details = document.querySelectorAll(".about-details .detail");
  details.forEach((detail) => {
    const label = detail.querySelector(".detail-label"); const value = detail.querySelector(".detail-value"); if(!label||!value) return;
    const key = label.textContent.trim().toLowerCase();
    if (key==="name") value.textContent = CONFIG.name;
    if (key==="location") value.textContent = CONFIG.location;
    if (key==="focus") value.textContent = CONFIG.focus;
    if (key==="email") { const a = value.querySelector("a") || value; if (a.tagName==="A"){ a.textContent=CONFIG.email; a.href=gmailCompose; a.target="_blank"; a.rel="noopener noreferrer"; } else value.textContent = CONFIG.email; }
  });
  const footerLeft = document.querySelector(".footer-left");
  if (footerLeft) footerLeft.innerHTML = "&copy; <span id=\"footerYear\"></span> " + escapeHtml(CONFIG.name) + ". Built with care.";
  const statEls = document.querySelectorAll(".hero-stats .stat");
  CONFIG.stats.forEach((s, i) => { if (!statEls[i]) return; const val=statEls[i].querySelector(".stat-value"); const suf=statEls[i].querySelector(".stat-suffix"); const lab=statEls[i].querySelector(".stat-label"); if(val){val.setAttribute("data-count", String(s.value)); val.textContent="0";} if(suf) suf.textContent=s.suffix; if(lab) lab.textContent=s.label; });
  document.title = CONFIG.name + " — Portfolio";
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", CONFIG.name + " — Computer Science Engineer & Operations Support Specialist based in " + CONFIG.location + ".");
}
function escapeHtml(str){ return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"); }

function initNav(){
  const nav=document.getElementById("nav"); const toggle=document.getElementById("menuToggle"); const menu=document.getElementById("navMenu");
  const onScroll=()=>{ if(!nav) return; if(window.scrollY>20) nav.classList.add("scrolled"); else nav.classList.remove("scrolled"); };
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  if(toggle && menu){
    toggle.addEventListener("click", ()=>{ const isOpen=menu.classList.toggle("open"); toggle.classList.toggle("active", isOpen); toggle.setAttribute("aria-expanded", String(isOpen)); document.body.classList.toggle("nav-open", isOpen); });
    menu.querySelectorAll("a[href^='#']").forEach((link)=>{ link.addEventListener("click", ()=>{ menu.classList.remove("open"); toggle.classList.remove("active"); toggle.setAttribute("aria-expanded","false"); document.body.classList.remove("nav-open"); }); });
    document.addEventListener("keydown",(e)=>{ if(e.key==="Escape" && menu.classList.contains("open")){ menu.classList.remove("open"); toggle.classList.remove("active"); toggle.setAttribute("aria-expanded","false"); document.body.classList.remove("nav-open"); toggle.focus(); } });
    let resizeTimer; window.addEventListener("resize", ()=>{ window.clearTimeout(resizeTimer); resizeTimer=window.setTimeout(()=>{ if(window.innerWidth>860){ menu.classList.remove("open"); toggle.classList.remove("active"); toggle.setAttribute("aria-expanded","false"); document.body.classList.remove("nav-open"); } },100); });
  }
}

function initCursorGlow(){
  const glow=document.getElementById("cursorGlow"); if(!glow) return;
  const canHover=window.matchMedia("(hover: hover) and (pointer: fine)").matches; if(!canHover) return;
  let mouseX=0,mouseY=0,currentX=0,currentY=0,raf=null;
  const render=()=>{ currentX+=(mouseX-currentX)*0.12; currentY+=(mouseY-currentY)*0.12; glow.style.transform=`translate(${currentX-260}px, ${currentY-260}px)`; if(Math.abs(mouseX-currentX)>0.2||Math.abs(mouseY-currentY)>0.2){ raf=requestAnimationFrame(render);} else { raf=null; } };
  window.addEventListener("mousemove",(e)=>{ mouseX=e.clientX; mouseY=e.clientY; glow.classList.add("is-visible"); if(!raf) raf=requestAnimationFrame(render); },{passive:true});
  window.addEventListener("mouseleave",()=>{ glow.classList.remove("is-visible"); });
}

function initHeroReveal(){
  const items=document.querySelectorAll(".hero-reveal");
  items.forEach((el,i)=>{ setTimeout(()=>{ el.classList.add("is-visible"); }, 180 + i*160); });
}

function initRoleRotator(){
  const rotator=document.getElementById("roleRotator"); if(!rotator || !Array.isArray(CONFIG.roles) || CONFIG.roles.length===0) return;
  let index=0; const span=rotator.querySelector(".role-word"); if(!span) return; span.textContent=CONFIG.roles[0];
  if(CONFIG.roles.length<2) return; if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(()=>{ span.classList.remove("is-active"); span.classList.add("is-leaving"); setTimeout(()=>{ index=(index+1)%CONFIG.roles.length; span.textContent=CONFIG.roles[index]; span.classList.remove("is-leaving"); span.classList.add("is-entering"); void span.offsetWidth; span.classList.remove("is-entering"); span.classList.add("is-active"); },320); },2600);
}

function initReveal(){
  const elements=document.querySelectorAll(".reveal"); if(!elements.length) return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){ elements.forEach((el)=>el.classList.add("is-visible")); return; }
  const observer=new IntersectionObserver((entries)=>{ entries.forEach((entry)=>{ if(entry.isIntersecting){ entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }); },{threshold:0.12, rootMargin:"0px 0px -40px 0px"});
  elements.forEach((el)=>observer.observe(el));
}

function initCounters(){
  const counters=document.querySelectorAll(".stat-value[data-count]"); if(!counters.length) return;
  const animate=(el)=>{ const target=Number(el.getAttribute("data-count"))||0; const duration=1600; const start=performance.now(); const tick=(now)=>{ const progress=Math.min((now-start)/duration,1); const eased=1-Math.pow(1-progress,3); const value=Math.round(eased*target); el.textContent=String(value); if(progress<1) requestAnimationFrame(tick); else el.textContent=String(target); }; requestAnimationFrame(tick); };
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){ counters.forEach((el)=>{ el.textContent=el.getAttribute("data-count"); }); return; }
  const observer=new IntersectionObserver((entries)=>{ entries.forEach((entry)=>{ if(entry.isIntersecting){ animate(entry.target); observer.unobserve(entry.target); } }); },{threshold:0.4});
  counters.forEach((el)=>observer.observe(el));
}

function initYear(){ const y=document.getElementById("footerYear"); if(y) y.textContent=String(new Date().getFullYear()); }
function initAnchorOffset(){ if(window.location.hash){ const target=document.querySelector(window.location.hash); if(target){ setTimeout(()=>{ const navH=document.getElementById("nav")?.offsetHeight||80; const top=target.getBoundingClientRect().top + window.scrollY - navH - 10; window.scrollTo({top:Math.max(top,0), behavior:"smooth"}); },60); } } }

function initStagger(){ const groups=[document.querySelectorAll('.skills-grid .skill-card'), document.querySelectorAll('.projects-list .project-card'), document.querySelectorAll('.about-details .detail'), document.querySelectorAll('.contact-actions .btn')]; groups.forEach((items)=>{ items.forEach((el,i)=>{ el.style.setProperty('--delay',(i*120)+'ms'); }); }); }
function initTimelineReveal(){ const items=document.querySelectorAll('.timeline-item'); if(!items.length) return; items.forEach((el,i)=>el.style.setProperty('--delay',(i*120)+'ms')); if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ items.forEach((el)=>el.classList.add('is-visible')); return; } const obs=new IntersectionObserver((entries)=>{ entries.forEach((entry)=>{ if(entry.isIntersecting){ entry.target.classList.add('is-visible'); obs.unobserve(entry.target); } }); },{threshold:0.2}); items.forEach((el)=>obs.observe(el)); }
function initMagneticButtons(){ const canHover=window.matchMedia('(hover: hover) and (pointer: fine)').matches; if(!canHover) return; document.querySelectorAll('.btn--primary').forEach((btn)=>{ btn.addEventListener('mousemove',(e)=>{ const r=btn.getBoundingClientRect(); const x=e.clientX-r.left-r.width/2; const y=e.clientY-r.top-r.height/2; btn.style.transform=`translate(${x*0.15}px, ${y*0.15}px)`; }); btn.addEventListener('mouseleave',()=>{ btn.style.transform=''; }); }); }
function initPortraitTilt(){ const card=document.querySelector('.portrait-card'); const canHover=window.matchMedia('(hover: hover) and (pointer: fine)').matches; if(!card||!canHover) return; card.addEventListener('mousemove',(e)=>{ const r=card.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-0.5; const y=(e.clientY-r.top)/r.height-0.5; card.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg) translateY(-4px)`; }); card.addEventListener('mouseleave',()=>{ card.style.transform=''; }); }

function initAIBot() {
  const launcher = document.getElementById('botLauncher');
  const panel = document.getElementById('botPanel');
  const close = document.getElementById('botClose');
  const form = document.getElementById('botForm');
  const input = document.getElementById('botInput');
  const messages = document.getElementById('botMessages');
  const chips = document.getElementById('botChips');
  const settingsBtn = document.getElementById('botSettingsBtn');
  const settings = document.getElementById('botSettings');
  const clearBtn = document.getElementById('botClearBtn');
  const apiEndpointEl = document.getElementById('botApiEndpoint');
  const apiKeyEl = document.getElementById('botApiKey');
  const modelEl = document.getElementById('botModel');
  const saveSettingsBtn = document.getElementById('botSaveSettings');
  const resetSettingsBtn = document.getElementById('botResetSettings');
  if (!launcher || !panel || !form || !input || !messages) return;

  const STORAGE_KEY = 'ayush_ai_settings_v3';
  const defaultSettings = { endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', key: 'AQ.Ab8RN6IsAFTyIHTtikKjRvvyRjOjcwg5gt_cbvD_ivay520EHQ', model: 'gemini-3.5-flash-lite' };
  const loadSettings = () => { try { return { ...defaultSettings, ...(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')) }; } catch { return { ...defaultSettings }; } };
  const saveSettings = (v) => localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
  let aiSettings = loadSettings();
  const applySettingsToUI = () => { if(apiEndpointEl) apiEndpointEl.value = aiSettings.endpoint || ''; if(apiKeyEl) apiKeyEl.value = aiSettings.key || ''; if(modelEl) modelEl.value = aiSettings.model || ''; };
  applySettingsToUI();

  const systemPrompt = `You are Ayush AI, a helpful ChatGPT-style assistant on Ayush Yadav's portfolio website. Answer any question the user asks clearly and accurately. Be friendly, concise, and useful.
If asked about Ayush, use these facts:
- Name: Ayush Yadav
- Title: Computer Science Engineer & Operations Support Specialist
- Location: Lucknow, Uttar Pradesh, India
- Email: cse.ayushyadav@gmail.com
- Availability: Immediate Joiner, open for shifts and relocation
- Summary: Detail-oriented CSE graduate with hands-on experience in HR operations, technical support, network management, and application development. Skilled in process management, system troubleshooting, cross-functional team coordination, and customer-facing workflows.
- Experience: HR Executive (Intern/Employee) at Gautam Solar Pvt. Ltd. (3 months) - candidate screening, interview scheduling, onboarding, HR documentation, attendance/reporting, multi-department coordination. Summer Trainee at RKGIT College (6-week) - Network Management & Ethical Hacking, Android App Development (Java), Web Development (Python).
- Education: B.Tech CSE (2022-2026) BN College of Engineering & Technology (AKTU), Lucknow; Intermediate Class XII UP Board (2022); High School Class X ICSE Board (2020).
- Projects: (1) Smart Sensor Hub - Java-based Android app integrating smartphone sensors (Accelerometer, Gyroscope, Proximity, Light) into one diagnostic interface. (2) Operational Workflow & Ticket Resolution System - simulated structured logging and resolution workflow for client queries.
- Skills: Java, Python (Web Basics), Android App Dev, Linux OS, Network Management (TCP/IP), Ethical Hacking basics, Troubleshooting, HR Operations, Candidate Screening, Documentation, MS Office, Problem Solving, Quick Learner, Communication, Time Management.
- Languages: English, Hindi.
- Contact: use email cse.ayushyadav@gmail.com (Gmail compose on the site). No phone number listed.
For general questions, answer normally like a helpful assistant.`;

  let chatHistory = [{ role: 'system', content: systemPrompt }];
  let busy = false;

  const openPanel = () => { panel.classList.add('open'); panel.setAttribute('aria-hidden','false'); launcher.setAttribute('aria-expanded','true'); setTimeout(()=>input.focus(),150); };
  const closePanel = () => { panel.classList.remove('open'); panel.setAttribute('aria-hidden','true'); launcher.setAttribute('aria-expanded','false'); };
  launcher.addEventListener('click', ()=>{ panel.classList.contains('open') ? closePanel() : openPanel(); });
  if (close) close.addEventListener('click', closePanel);

  if (settingsBtn && settings) {
    settingsBtn.addEventListener('click', () => { settings.classList.toggle('open'); settings.setAttribute('aria-hidden', settings.classList.contains('open') ? 'false':'true'); });
  }
  if (saveSettingsBtn) saveSettingsBtn.addEventListener('click', () => {
    aiSettings = { endpoint: (apiEndpointEl?.value||'').trim() || defaultSettings.endpoint, key: (apiKeyEl?.value||'').trim(), model: (modelEl?.value||'').trim() || defaultSettings.model };
    saveSettings(aiSettings); addMessage('Settings saved.', 'bot');
  });
  if (resetSettingsBtn) resetSettingsBtn.addEventListener('click', () => { aiSettings = { ...defaultSettings }; saveSettings(aiSettings); applySettingsToUI(); addMessage('Settings reset.', 'bot'); });
  if (clearBtn) clearBtn.addEventListener('click', () => { chatHistory = [{ role:'system', content: systemPrompt }]; messages.innerHTML=''; addMessage("Chat cleared. Ask me anything!", 'bot'); });

  function escapeHtml(str){ return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;'); }
  function renderMarkdown(text){
    let s = escapeHtml(text || '');
    s = s.replace(/```([\s\S]*?)```/g, (_,code)=> '<pre style="white-space:pre-wrap;margin:8px 0;padding:10px;border-radius:10px;background:rgba(0,0,0,.25);overflow:auto"><code>'+code.trim()+'</code></pre>');
    s = s.replace(/`([^`]+)`/g,'<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
    s = s.replace(/\n/g,'<br/>');
    return s;
  }
  function addMessage(text, who, rawHtml=false){
    const wrap=document.createElement('div'); wrap.className='bot-msg ' + (who==='user'?'bot-msg--user':'bot-msg--bot');
    const bubble=document.createElement('div'); bubble.className='bot-msg-bubble';
    if (rawHtml) bubble.innerHTML = text; else bubble.innerHTML = who==='user' ? escapeHtml(text).replace(/\n/g,'<br/>') : renderMarkdown(text);
    wrap.appendChild(bubble); messages.appendChild(wrap); messages.scrollTop=messages.scrollHeight; return bubble;
  }
  function addTyping(){ const wrap=document.createElement('div'); wrap.className='bot-msg bot-msg--bot'; wrap.id='botTyping'; wrap.innerHTML='<div class="bot-msg-bubble bot-typing"><span></span><span></span><span></span></div>'; messages.appendChild(wrap); messages.scrollTop=messages.scrollHeight; }
  function removeTyping(){ const t=document.getElementById('botTyping'); if(t) t.remove(); }

  function localAnswer(q){
    const s=q.toLowerCase().trim();
    const email=CONFIG.email;
    if(s.match(/^(hi|hello|hey|namaste|yo|hii|helo)\b/)) return "Hi! 👋 I'm Ayush AI. Ask me anything — about Ayush, coding, careers, or general questions.";
    if(s.match(/who is ayush|about ayush|tell me about ayush|profile|summary/)) return "Ayush Yadav is a Computer Science Engineer & Operations Support Specialist based in Lucknow, UP, India. He has hands-on experience in HR operations, technical support, network management, and application development. He's an immediate joiner, open for shifts and relocation.";
    if(s.match(/skill|tech|stack|know|tool|language|java|python/)) return "Ayush's skills:\n• Software/Web: Java, Python (Web Basics), Android App Development, Linux OS\n• Networking/Security: Network Management, TCP/IP, Ethical Hacking Basics, Troubleshooting\n• Operations/Admin: HR Operations, Candidate Screening, Documentation, MS Office\n• Strengths: Problem Solving, Quick Learner, Communication, Time Management";
    if(s.match(/project/)) return "Ayush's projects:\n1. Smart Sensor Hub (Android/Java) — A unified Android app integrating smartphone sensors (Accelerometer, Gyroscope, Proximity, Light) into one diagnostic interface.\n2. Operational Workflow & Ticket Resolution System — Simulated structured logging and resolution workflow for client queries to improve response time and process compliance.";
    if(s.match(/experience|work|intern|company|gautam|hr/)) return "Experience:\n• HR Executive (Intern/Employee) — Gautam Solar Pvt. Ltd. (3 months): candidate screening, interview scheduling, onboarding, HR documentation, attendance/reporting, and cross-department coordination.\n• Summer Trainee — RKGIT College (6-week): Network Management & Ethical Hacking, Android App Development (Java), Web Development (Python).";
    if(s.match(/education|college|degree|btech|study|university|aktu|school|class/)) return "Education:\n• B.Tech in Computer Science & Engineering (2022–2026) — BN College of Engineering & Technology (AKTU), Lucknow\n• Intermediate (Class XII) — UP Board (2022)\n• High School (Class X) — ICSE Board (2020)";
    if(s.match(/contact|email|mail|reach|hire|connect|gmail/)) return "You can contact Ayush at " + email + ". The 'Say hello' button on this page opens Gmail with his email prefilled.";
    if(s.match(/location|where|city|lucknow|relocat|shift/)) return "Ayush is based in Lucknow, UP, India. He is an immediate joiner and open for shifts and relocation.";
    if(s.match(/resume|cv/)) return "You can request Ayush's resume using the 'Request resume' button in the contact section, or email him at " + email + ".";
    if(s.match(/training|certif|rkgit|ethical|hacking|network/)) return "Ayush completed a 6-week Summer Training at RKGIT College in Network Management & Ethical Hacking, including Android App Development (Java) and Web Development (Python).";
    if(s.match(/strength|quality|soft|language/)) return "Strengths: quick problem-solving, strong professional ethics, clear communication (English & Hindi), time management, and adaptability. Open for global mobility and shift duties.";
    // simple math
    const math = s.match(/^\s*([0-9.+\-*/()\s^%]+)\s*=?\s*$/);
    if (math && /[0-9]/.test(math[1]) && /[+\-*/%^]/.test(math[1])) {
      try { const expr = math[1].replace(/\^/g,'**').replace(/[^0-9.+\-*/()%\s]/g,''); const val = Function('"use strict";return ('+expr+')')(); if (Number.isFinite(val)) return 'Answer: ' + val; } catch {}
    }
    return null;
  }

  async function fetchAI(userText){
    const local = localAnswer(userText);
    const msgs = chatHistory.concat([{ role:'user', content: userText }]).slice(-14);
    if (!msgs.find(m=>m.role==='system')) msgs.unshift({role:'system', content: systemPrompt});

    const endpoint = (aiSettings.endpoint || defaultSettings.endpoint).trim();
    const key = (aiSettings.key || '').trim();
    const model = (aiSettings.model || defaultSettings.model).trim();

    // Gemini native API
    const isGemini = endpoint.includes('generativelanguage.googleapis.com');
    try {
      if (isGemini) {
        const modelName = model || 'gemini-2.5-flash';
        const url = endpoint.includes(':generateContent')
          ? endpoint + (endpoint.includes('?') ? '&' : '?') + 'key=' + encodeURIComponent(key)
          : 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(modelName) + ':generateContent?key=' + encodeURIComponent(key);
        const contents = msgs.filter(m=>m.role!=='system').map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }));
        const body = {
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
        };
        const res = await fetch(url, { method:'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(body) });
        if (res.ok) {
          const data = await res.json();
          const content = data?.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('').trim();
          if (content) return content;
        } else {
          const errText = await res.text().catch(()=> '');
          // try fallback model if model issue
          if (res.status===404 || res.status===503) {
            const fallbacks = ['gemini-3.5-flash-lite','gemini-flash-latest','gemini-2.5-flash-lite','gemma-4-31b-it'];
            for (const fm of fallbacks) {
              if (endpoint.includes(fm) || modelName === fm) continue;
              try {
                const fUrl = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(fm) + ':generateContent?key=' + encodeURIComponent(key);
                const res2 = await fetch(fUrl, { method:'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(body) });
                if (res2.ok) {
                  const data2 = await res2.json();
                  const content2 = data2?.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('').trim();
                  if (content2) return content2;
                }
              } catch {}
            }
          }
          if (local) return local;
          return "AI API error (" + res.status + "). " + (errText ? errText.slice(0,220) : 'Please try again.');
        }
      } else {
        // OpenAI-compatible
        const headers = { 'Content-Type': 'application/json' };
        if (key) headers['Authorization'] = 'Bearer ' + key;
        const body = { model: model || 'openai', messages: msgs, temperature: 0.7, stream: false };
        const res = await fetch(endpoint, { method:'POST', headers, body: JSON.stringify(body) });
        if (res.ok) {
          const data = await res.json();
          const content = data?.choices?.[0]?.message?.content || data?.choices?.[0]?.text || data?.message?.content || data?.reply || data?.text;
          if (content && String(content).trim()) return String(content).trim();
        } else {
          if (endpoint.includes('pollinations')) {
            const prompt = msgs.filter(m=>m.role!=='system').map(m=> (m.role==='user'?'User: ':'Assistant: ')+m.content).join('\n') + '\nAssistant:';
            const g = await fetch('https://text.pollinations.ai/' + encodeURIComponent(systemPrompt + '\n\n' + prompt));
            if (g.ok) { const t = (await g.text()).trim(); if (t) return t; }
          }
          if (local) return local;
          const errText = await res.text().catch(()=> '');
          return "I couldn't reach the AI API (" + res.status + "). " + (errText ? errText.slice(0,180) : '');
        }
      }
    } catch (e) {
      try {
        const prompt = msgs.filter(m=>m.role!=='system').map(m=> (m.role==='user'?'User: ':'Assistant: ')+m.content).join('\n') + '\nAssistant:';
        const g = await fetch('https://text.pollinations.ai/' + encodeURIComponent(systemPrompt + '\n\n' + prompt));
        if (g.ok) { const t = (await g.text()).trim(); if (t) return t; }
      } catch {}
      if (local) return local;
      return "Network error while contacting AI. Please check your connection/settings. You can still ask me about Ayush's skills, projects, experience, education, or contact details.";
    }
    if (local) return local;
    return "I couldn't get an AI response right now. Please try again.";
  }

  async function handleSend(text){
    const q=(text||'').trim(); if(!q || busy) return;
    addMessage(q,'user');
    input.value=''; input.style.height='auto';
    chatHistory.push({ role:'user', content:q });
    busy = true; form.querySelector('button[type="submit"]').disabled = true;
    addTyping();
    try {
      const reply = await fetchAI(q);
      removeTyping();
      addMessage(reply,'bot');
      chatHistory.push({ role:'assistant', content: reply });
      // keep history bounded
      if (chatHistory.length > 24) chatHistory = [chatHistory[0], ...chatHistory.slice(-20)];
    } catch (err) {
      removeTyping();
      addMessage('Sorry, something went wrong. Please try again.', 'bot');
    } finally {
      busy = false; form.querySelector('button[type="submit"]').disabled = false; input.focus();
    }
  }

  form.addEventListener('submit',(e)=>{ e.preventDefault(); handleSend(input.value); });
  input.addEventListener('keydown',(e)=>{ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); handleSend(input.value); } });
  input.addEventListener('input', ()=>{ input.style.height='auto'; input.style.height=Math.min(input.scrollHeight,120)+'px'; });
  if(chips){ chips.addEventListener('click',(e)=>{ const btn=e.target.closest('.bot-chip'); if(!btn) return; handleSend(btn.getAttribute('data-q')||btn.textContent); }); }
}

document.addEventListener("DOMContentLoaded", () => {
  // Start loader immediately so it never gets stuck
  try { initLoader(); } catch (e) { document.body.classList.remove('is-loading'); const l=document.getElementById('pageLoader'); if(l) l.classList.add('hidden'); try{initHeroReveal();}catch(_){} }
  // hard fallback
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.getElementById('pageLoader');
      if (loader && !loader.classList.contains('hidden')) {
        loader.classList.add('hidden');
        document.body.classList.remove('is-loading');
        try { initHeroReveal(); } catch(_) {}
      }
    }, 3800);
  });

  const safe = (fn) => { try { fn(); } catch (e) { console.error('Init error:', fn.name, e); } };
  safe(applyConfig);
  safe(initNav);
  safe(initCursorGlow);
  safe(initRoleRotator);
  safe(initReveal);
  safe(initCounters);
  safe(initYear);
  safe(initAnchorOffset);
  if (typeof initScrollProgress === 'function') safe(initScrollProgress);
  if (typeof initHero3D === 'function') safe(initHero3D);
  if (typeof initTiltCards === 'function') safe(initTiltCards);
  if (typeof initParallax === 'function') safe(initParallax);
  safe(initStagger);
  safe(initTimelineReveal);
  safe(initMagneticButtons);
  safe(initPortraitTilt);
  safe(initAIBot);
});
