var I={Bug:import.meta.env.VITE_REPORT_BUG_URL,"New Ticket":import.meta.env.VITE_CREATE_TICKET_URL},P=import.meta.env.VITE_PORTAL_TICKETS_API_KEY;function z(){return window.location.pathname.split("/")[1]||"dashboard"}function S(){return window.location.href}function H(){return import.meta.env.VITE_TIXLY_PROJECT_KEY||window.location.hostname.split(".")[0]}function A(){return localStorage.getItem("tixly_user_name")||"Anonymous"}function r(e,f,t){let o=document.createElement(e);return f&&Object.entries(f).forEach(([a,l])=>o.setAttribute(a,l)),t&&t.forEach(a=>o.appendChild(a)),o}function b(e){return document.createTextNode(e)}async function j(e,f,t=2,o=500){let a;for(let l=0;l<=t;l++)try{let s=await fetch(e,{method:"POST",headers:{"Content-Type":"application/json",apikey:P},body:JSON.stringify(f)});if(!s.ok)throw new Error(`HTTP ${s.status}`);return s}catch(s){a=s,await new Promise(p=>setTimeout(p,o*Math.pow(2,l)))}throw a instanceof Error?a:new Error(String(a))}function B(){let e=document.createElement("style");return e.textContent=`
    .er-root {
      --er-primary: hsl(var(--primary, 195 100% 43%));
      --er-bg: hsl(var(--background, 0 0% 100%));
      --er-foreground: hsl(var(--foreground, 208 100% 21%));
      --er-border: hsl(var(--border, 214.3 31.8% 91.4%));
      --er-muted: hsl(var(--muted, 210 20% 96%));
      --er-muted-foreground: hsl(var(--muted-foreground, 208 20% 45%));
      --er-radius: var(--radius, 0.75rem);
      
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 99999;
      font-family: 'Inter', -apple-system, system-ui, sans-serif;
      color: var(--er-foreground);
    }
    
    .er-badge {
      background: var(--er-primary);
      color: #fff;
      border-radius: 999px;
      padding: 12px 20px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      border: none;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      font-weight: 600;
      font-size: 14px;
    }
    .er-badge:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
      filter: brightness(1.1);
    }
    .er-badge:active { transform: translateY(0); }

    .er-widget {
      width: 340px;
      background: hsla(var(--background, 0 0% 100%), 0.85);
      backdrop-filter: blur(12px) saturate(180%);
      -webkit-backdrop-filter: blur(12px) saturate(180%);
      border: 1px solid var(--er-border);
      border-radius: var(--er-radius);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      animation: er-fade-in 0.3s ease-out;
    }

    @keyframes er-fade-in {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .er-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 16px;
      border-bottom: 1px solid var(--er-border);
      cursor: move;
      background: hsla(var(--muted, 210 20% 96%), 0.5);
    }
    .er-header span { font-weight: 600; font-size: 14px; }
    
    .er-header-actions { display: flex; gap: 4px; }
    
    .er-icon-btn {
      background: transparent;
      border: none;
      padding: 6px;
      border-radius: 6px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--er-muted-foreground);
      transition: background 0.2s;
    }
    .er-icon-btn:hover { background: var(--er-muted); color: var(--er-foreground); }

    .er-body {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .er-label { font-size: 12px; font-weight: 500; color: var(--er-muted-foreground); margin-bottom: -4px; }
    
    .er-input, .er-textarea {
      background: var(--er-bg);
      border: 1px solid var(--er-border);
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 14px;
      width: 100%;
      box-sizing: border-box;
      transition: border-color 0.2s, box-shadow 0.2s;
      color: var(--er-foreground);
      font-family: inherit;
    }
    .er-input:focus, .er-textarea:focus {
      outline: none;
      border-color: var(--er-primary);
      box-shadow: 0 0 0 3px hsla(var(--primary, 195 100% 43%), 0.1);
    }
    
    .er-textarea { min-height: 100px; resize: none; }

    .er-footer {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      padding: 12px 16px;
      background: hsla(var(--muted, 210 20% 96%), 0.3);
      border-top: 1px solid var(--er-border);
    }

    .er-btn {
      border: 1px solid var(--er-border);
      padding: 8px 14px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
      background: var(--er-bg);
      transition: all 0.2s;
      color: var(--er-foreground);
    }
    .er-btn:hover { background: var(--er-muted); }
    .er-btn.primary {
      background: var(--er-primary);
      border-color: var(--er-primary);
      color: white;
    }
    .er-btn.primary:hover { filter: brightness(1.1); transform: translateY(-1px); }
    .er-btn.primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

    .er-status {
      font-size: 12px;
      padding: 10px 16px;
      text-align: center;
      border-top: 1px solid var(--er-border);
      transition: opacity 0.4s ease, transform 0.4s ease;
    }
    .er-status.er-fading { opacity: 0; transform: translateY(-4px); }
    .er-success { background: #f0fdf4; color: #166534; }
    .er-error { background: #fef2f2; color: #991b1b; }
    .er-loading { background: hsla(var(--primary, 195 100% 43%), 0.05); color: var(--er-primary); }
    
    .er-hidden { display: none !important; }
  `,e}function Y(){if(window.__tixlyErrorReporterInitialized)return window.__tixlyErrorReporterAPI;window.__tixlyErrorReporterInitialized=!0;let e=r("div",{class:"er-root"}),f=B();document.head.appendChild(f),document.body.appendChild(e);let t=!1,o=!1,a=!1,l=n=>({bug:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>',close:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',minimize:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>',send:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>'})[n]||"",s=r("button",{class:"er-badge"});s.innerHTML=`${l("bug")} <span>Report Error</span>`,e.appendChild(s);let p=r("div",{class:"er-widget er-hidden"}),g=r("div",{class:"er-header"},[r("span",{},[b("Error Reporter")]),r("div",{class:"er-header-actions"},[r("button",{class:"er-icon-btn","aria-label":"Minimize"},[]),r("button",{class:"er-icon-btn","aria-label":"Close"},[])])]);g.querySelector('[aria-label="Minimize"]').innerHTML=l("minimize"),g.querySelector('[aria-label="Close"]').innerHTML=l("close"),p.appendChild(g);let h=r("div",{class:"er-body"});h.appendChild(r("label",{class:"er-label"},[b("Report Type")]));let T=r("select",{class:"er-input"},[r("option",{value:"Bug"},[b("Bug")]),r("option",{value:"New Ticket"},[b("New Ticket")])]);h.appendChild(T),h.appendChild(r("label",{class:"er-label"},[b("Description")]));let x=r("textarea",{class:"er-textarea",placeholder:"What happened? How can we fix it?"});h.appendChild(x),p.appendChild(h);let w=r("div",{class:"er-footer"}),M=r("button",{class:"er-btn"},[b("Cancel")]),m=r("button",{class:"er-btn primary"});m.innerHTML="<span>Submit</span>",w.appendChild(M),w.appendChild(m),p.appendChild(w);let u=r("div",{class:"er-status er-hidden"});p.appendChild(u),e.appendChild(p);function c(){p.classList.toggle("er-hidden",!t||o),s.classList.toggle("er-hidden",t&&!o),t&&!o&&x.focus()}function v(n,d=null){if(!n){u.classList.add("er-hidden");return}u.textContent=n,u.className=`er-status er-${d}`,u.classList.remove("er-hidden","er-fading"),(d==="success"||d==="error")&&setTimeout(()=>{u.classList.add("er-fading"),setTimeout(()=>u.classList.add("er-hidden"),400)},4e3)}async function L(){let n={project_key:H(),module:z(),tab:S(),description:x.value.trim(),reported_by:A()};if(!n.description){v("Please describe the issue","error");return}a=!0,m.disabled=!0,v("Sending report...","loading");try{let i=await(await j(I[T.value],n)).json();if(i.success)v("Message sent","success"),x.value="",setTimeout(()=>{t=!1,c()},2e3);else{let k=i.error||"Failed to send report";if(i.details&&i.details[0]){let y=i.details[0];typeof y=="string"&&y.includes("error:")?k=y.split("error:")[1].trim().replace(/["{}]/g,""):k=y}throw new Error(k)}}catch(d){let i=d.message||"Could not send report";i.includes("HTTP")&&(i="Server error. Please try again later."),i.length>60&&(i=i.substring(0,57)+"..."),v(i,"error")}finally{a=!1,m.disabled=!1}}s.addEventListener("click",()=>{t=!t,o=!1,c()}),g.querySelector('button[aria-label="Minimize"]').addEventListener("click",()=>{o=!0,c()}),g.querySelector('button[aria-label="Close"]').addEventListener("click",()=>{t=!1,c()}),M.addEventListener("click",()=>{t=!1,c()}),m.addEventListener("click",()=>{a||L()});let E=!1,C=0,_=0;g.addEventListener("mousedown",n=>{E=!0;let d=e.getBoundingClientRect();C=n.clientX-d.left,_=n.clientY-d.top,document.body.style.userSelect="none"}),document.addEventListener("mouseup",()=>{E=!1,document.body.style.userSelect=""}),document.addEventListener("mousemove",n=>{E&&(e.style.left=`${Math.max(0,Math.min(window.innerWidth-e.offsetWidth,n.clientX-C))}px`,e.style.top=`${Math.max(0,Math.min(window.innerHeight-e.offsetHeight,n.clientY-_))}px`,e.style.right="auto",e.style.bottom="auto")});let R={open:()=>{t=!0,o=!1,c()},close:()=>{t=!1,c()},toggle:()=>{t=!t,o=!1,c()}};return window.__tixlyErrorReporterAPI=R,c(),R}export{Y as initErrorReporter};
//# sourceMappingURL=error-reporter.js.map
