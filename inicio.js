/* Início (One UI) · menu lateral · tema claro/escuro · vendas por perfil · ranking · rede
   Carregado depois de index.html e comprovantes.js. Perfis: vendedor, gerente, admin. */
(function(){
"use strict";
const LS_TEMA = "fmp_tema";
const MESES = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const brl = v => "R$ " + Number(v || 0).toLocaleString("pt-BR", {minimumFractionDigits:2, maximumFractionDigits:2});
const pct = v => (v * 100).toLocaleString("pt-BR", {minimumFractionDigits:1, maximumFractionDigits:1}) + "%";
const int = v => Number(v || 0).toLocaleString("pt-BR");
const OCULTO = "R$ ••••••";
const perfil = () => (SESSION && SESSION.perfil) || (SESSION && SESSION.admin ? "admin" : "vendedor");
const nomePerfil = p => ({vendedor:"Vendedor", gerente:"Gerente", admin:"Administrador"}[p] || "Vendedor");
const primeiroNome = n => String(n || "").trim().split(/\s+/)[0].replace(/^./, c => c.toUpperCase());
const iniciais = n => String(n || "?").trim().split(/\s+/).slice(0, 2).map(p => p[0]).join("").toUpperCase();
const mesNome = per => per ? MESES[+per.split("-")[1] - 1] : MESES[new Date().getMonth()];
const MESC = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const perAtual = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); };
const mesAno = per => { if (!per) return ""; const [a, m] = per.split("-"); return MESES[+m - 1].replace(/^./, c => c.toUpperCase()) + " " + a; };
const quando = iso => { if (!iso) return ""; const d = new Date(iso); return d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"}) + " às " + d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}).replace(":","h"); };
const ICO = {
  menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',
  sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  lua:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  olho:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  olhoX:'<path d="M3 3l18 18M10.6 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.9 0 3.6-.6 5-1.5M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  scan:'<path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M8 8v8M11 8v8M14 8v8M17 8v8"/>',
  cesta:'<path d="M5 8h14l-1.5 11h-11z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  pix:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
  ranking:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  rede:'<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/>',
  meta:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  casa:'<path d="M3 11l9-7 9 7v9H3z"/>',
  doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  promo:'<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  pessoas:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.7 3 2.5 3.5 5.2"/>',
  hist:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/><path d="M16 8h4v4"/>',
  engr:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  chave:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
  sair:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  baixar:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  voltar:'<path d="M15 6l-6 6 6 6"/>'
};
const svg = (k, cls) => `<svg class="${cls||""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;

/* ---------- estilos ---------- */
document.head.insertAdjacentHTML("beforeend", `<style id="inicioCss">
  body.escuro{--ink:#F2F2F5;--muted:#A1A1AA;--bg:#000000;--card:#17171A;--yellow-soft:#3A2E05;color-scheme:dark}
  body.escuro .hitem,body.escuro .panel,body.escuro .btn-ghost,body.escuro .manual input,body.escuro .login input,body.escuro .dialog .box,
  body.escuro .colab,body.escuro .cb,body.escuro .loja-h,body.escuro .mini,body.escuro .litem,body.escuro .cfilt input,body.escuro .cfilt select,
  body.escuro .stat div,body.escuro .plain,body.escuro .nf-box,body.escuro .drop,body.escuro .search{background:#1F1F23;color:var(--ink);border-color:#2E2E33}
  body.escuro .hitem,body.escuro .panel{background:var(--card)}
  body.escuro .manual button{background:#2E2E33}
  body.escuro .tag.g{background:#2E2E33}
  html,body{transition:background-color .45s ease,color .45s ease}
  main:not(.hidden){animation:fmpEntra .38s cubic-bezier(.2,.8,.2,1)}
  @keyframes fmpEntra{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}
  .hbtn{width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.15);color:#fff;display:grid;place-items:center;flex:none;border:0;margin-right:4px}
  .hbtn svg{width:22px;height:22px}
  body.na-home > .app > header{display:none}
  body.na-home .strip{display:none!important}
  #viewHome,#viewRank,#viewRede{max-width:560px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot))}
  .h-top{display:flex;justify-content:space-between;align-items:center;padding:calc(16px + var(--safe-top)) 4px 0}
  .rbtn{width:44px;height:44px;border-radius:22px;border:0;background:var(--card);color:var(--ink);display:grid;place-items:center;transition:background .45s,transform .2s}
  .rbtn:active{transform:scale(.92)} .rbtn svg{width:22px;height:22px}
  .avatar{width:44px;height:44px;border-radius:22px;background:var(--red);color:#fff;font-weight:700;display:grid;place-items:center;font-size:16px;flex:none}
  .h-ola{padding:34px 8px 20px} .h-ola p{margin:0;font-size:15px;color:var(--muted)}
  .h-ola h1{margin:2px 0 0;font-size:32px;font-weight:700;letter-spacing:-.5px;line-height:1.15}
  .h-ola .papel{margin-top:6px;font-size:13px;color:var(--muted)} .h-ola .papel b{color:var(--red);font-weight:700}
  .cardv{background:var(--card);border-radius:28px;padding:20px;transition:background .45s}
  .cardv .cab{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .cardv .cab span{font-size:14px;font-weight:600;color:var(--muted)}
  .cardv .olho{width:44px;height:44px;border-radius:22px;border:0;background:var(--bg);color:var(--ink);display:grid;place-items:center;flex:none}
  .cardv .olho svg{width:22px;height:22px}
  .cardv .lab{font-size:13px;font-weight:600;color:var(--muted);margin-top:14px}
  .cardv .big{font-size:34px;font-weight:800;letter-spacing:-.8px;margin-top:2px;font-variant-numeric:tabular-nums;white-space:nowrap}
  .cardv .mid{font-size:25px;font-weight:800;letter-spacing:-.5px;margin-top:2px;color:var(--ok);font-variant-numeric:tabular-nums;white-space:nowrap}
  body.escuro .cardv .mid{color:#4ADE80}
  .cardv .sep{height:1px;background:var(--bg);margin:14px 0 0}
  .cardv .rod{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:14px;font-size:12px;color:var(--muted)}
  .cardv .rod button{border:0;background:none;color:var(--red);font-weight:700;font-size:13px;padding:6px 0;font-family:inherit}
  .cardv .aviso{margin-top:12px;font-size:13px;color:var(--muted);line-height:1.5}
  .tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}
  .tile{border:0;text-align:left;border-radius:26px;padding:18px;min-height:104px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;font-family:inherit;background:var(--card);color:var(--ink);transition:transform .25s cubic-bezier(.2,.8,.2,1),background .45s}
  .tile:active{transform:scale(.96)} .tile svg{width:26px;height:26px} .tile b{font-size:16px;font-weight:700}
  .tile.larga{grid-column:span 2;flex-direction:row;align-items:center;justify-content:flex-start;min-height:0;padding:18px 20px;background:var(--red);color:#fff}
  .tile.larga svg{width:28px;height:28px} .tile.larga b{font-size:17px}
  .tile .ic-y{color:#E0A800} .tile .ic-b{color:#3B82F6} .tile .ic-g{color:var(--ok)} .tile .ic-r{color:var(--red)}
  .chipc{display:inline-block;margin-top:12px;font-size:12px;font-weight:700;background:var(--yellow);color:#1B1B1F;border-radius:12px;padding:6px 12px}
  #gaveta{position:fixed;inset:0;z-index:25;pointer-events:none}
  #gaveta .veu{position:absolute;inset:0;background:rgba(0,0,0,.45);opacity:0;transition:opacity .42s cubic-bezier(.2,.8,.2,1)}
  #gaveta nav{position:absolute;top:0;left:0;bottom:0;width:min(310px,84vw);background:var(--card);color:var(--ink);border-radius:0 30px 30px 0;
    padding:calc(24px + var(--safe-top)) 14px calc(18px + var(--safe-bot));transform:translateX(-105%);transition:transform .42s cubic-bezier(.2,.8,.2,1),background .45s;display:flex;flex-direction:column;gap:2px;overflow-y:auto}
  #gaveta.aberta{pointer-events:auto} #gaveta.aberta .veu{opacity:1} #gaveta.aberta nav{transform:none}
  #gaveta .quem{display:flex;align-items:center;gap:12px;padding:4px 8px 18px}
  #gaveta .quem b{display:block;font-size:16px} #gaveta .quem span{font-size:11px;font-weight:800;color:var(--red);letter-spacing:.06em}
  #gaveta .it{display:flex;align-items:center;gap:14px;width:100%;padding:13px 14px;border:0;border-radius:16px;background:none;color:var(--ink);font-family:inherit;font-size:15px;font-weight:600;text-align:left}
  #gaveta .it svg{width:20px;height:20px;flex:none;color:var(--muted)}
  #gaveta .it.on{background:#FDECEC;color:var(--red)} #gaveta .it.on svg{color:var(--red)}
  body.escuro #gaveta .it.on{background:#3A1012}
  #gaveta .grupo{font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.08em;margin:14px 14px 4px}
  .r-tit{padding:26px 8px 16px} .r-tit small{font-size:12px;font-weight:800;color:var(--red);letter-spacing:.06em}
  .r-tit h1{margin:4px 0 0;font-size:30px;font-weight:700;letter-spacing:-.5px} .r-tit p{margin:6px 0 0;font-size:14px;color:var(--muted)}
  .kgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
  .kgrid div{background:var(--bg);border-radius:18px;padding:12px 14px} .kgrid span{font-size:12px;color:var(--muted)} .kgrid b{display:block;font-size:16px;margin-top:2px}
  .chips{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 12px;scrollbar-width:none}
  .chips button{flex:none;border:0;border-radius:16px;padding:9px 14px;font-family:inherit;font-size:13px;font-weight:600;background:var(--card);color:var(--ink)}
  .chips button.on{background:var(--ink);color:var(--bg)}
  .lista{background:var(--card);border-radius:26px;padding:6px 0;margin-top:12px}
  .vrow{display:flex;gap:12px;align-items:center;padding:12px 16px;width:100%;border:0;background:none;color:var(--ink);font-family:inherit;text-align:left}
  .vrow .pos{width:32px;height:32px;flex:none;border-radius:16px;display:grid;place-items:center;font-size:13px;font-weight:800;background:var(--bg)}
  .vrow .pos.p1{background:#FFC400;color:#1B1B1F} .vrow .pos.p2{background:#D9D9DE;color:#1B1B1F} .vrow .pos.p3{background:#E8B48A;color:#1B1B1F}
  .vrow .nm{flex:1;min-width:0} .vrow .l1{display:flex;justify-content:space-between;gap:8px;font-size:15px}
  .vrow .l1 b:last-child{font-weight:800} .vrow .l2{font-size:12px;color:var(--muted);margin-top:3px}
  .rtop{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .pbtn{height:44px;border-radius:22px;border:0;background:var(--ink);color:var(--bg);display:flex;align-items:center;gap:8px;padding:0 16px;font-family:inherit;font-size:14px;font-weight:700}
  .pbtn svg{width:18px;height:18px}
  .lrow{display:flex;justify-content:space-between;align-items:center;padding:14px 18px;width:100%;border:0;background:none;color:var(--ink);font-family:inherit;text-align:left}
  .lrow small{display:block;font-size:12px;color:var(--muted);margin-top:2px} .lrow .d{text-align:right}
  .met{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--bg);font-size:14px} .met span{color:var(--muted)}
  /* ---- v2: ajuste automático à tela + tema escuro completo ---- */
  html.escuro,html.escuro body{background:#000;color-scheme:dark}
  main{min-width:0;box-sizing:border-box}
  #viewHome,#viewRank,#viewRede{width:100%;box-sizing:border-box;min-width:0}
  .chips{max-width:100%}
  .cardv .big{font-size:clamp(24px,8.6vw,34px)}
  .cardv .mid{font-size:clamp(19px,6.4vw,25px)}
  .h-ola h1{font-size:clamp(26px,8.5vw,32px)} .r-tit h1{font-size:clamp(24px,7.8vw,30px)}
  .kgrid b{font-size:clamp(14px,4.3vw,16px);overflow-wrap:anywhere} .kgrid div{min-width:0}
  .r-tit p,.vrow .l2,.tile b,.lrow span{overflow-wrap:anywhere}
  .vrow .l1 b:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  header{gap:8px;padding-left:12px;padding-right:12px;min-width:0}
  header .logoimg{flex:0 1 auto;min-width:0;max-width:48%;height:auto;max-height:46px;object-fit:contain;object-position:left center}
  header .brand{min-width:0} header .iconbtn,header .hbtn{flex:none}
  @media (max-width:440px){header .brand{display:none} header .logoimg{margin-right:auto}}
  .cardv .atz{display:inline-flex;align-items:center;gap:7px;margin-top:10px;font-size:12px;font-weight:700;color:var(--red);background:rgba(215,20,26,.08);padding:5px 11px;border-radius:12px}
  .cardv .atz i{width:7px;height:7px;border-radius:50%;background:currentColor;flex:none;animation:fmpPulsa 1.8s ease-in-out infinite}
  @keyframes fmpPulsa{50%{opacity:.35}}
  body.escuro .cardv .atz{color:#FF6B70;background:rgba(255,90,95,.14)}
  body.escuro .cp-card,body.escuro .cp-tile,body.escuro .cp-sel{background:var(--card);color:var(--ink);border-color:#2E2E33;box-shadow:none}
  body.escuro .cp-drop,body.escuro .cp-slot{border-color:#3A3A40}
  body.escuro .cp-item{border-top-color:#2E2E33} body.escuro .cp-th{background:#2E2E33}
  body.escuro .cp-mut{background:#2E2E33;color:#C9C9D1}
  body.escuro .cp-ok{background:#0F2E1A;color:#4ADE80} body.escuro .cp-bad{background:#3A1012;color:#FF8A8E} body.escuro .cp-warn{background:#3A2E05;color:#FFD34D}
  body.escuro .cp-msg{background:#3A2E05;color:#FFD34D}
  /* ---- v3: histórico mensal ---- */
  #viewHist{max-width:560px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot));width:100%;box-sizing:border-box;min-width:0}
  .cardv .atz.esp{color:#8A5A00;background:#FFF4CC} body.escuro .cardv .atz.esp{color:#FFD34D;background:#3A2E05}
  .cardv .atz.esp i{animation:none}
  .cardv .links{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:14px}
  .cardv .links button{border:0;background:none;color:var(--red);font-weight:700;font-size:13px;padding:6px 0;font-family:inherit;display:inline-flex;align-items:center;gap:6px}
  .cardv .links button svg{width:16px;height:16px}
  body.escuro .cardv .links button{color:#FF6B70}
  .mchips{display:flex;gap:6px;overflow-x:auto;padding:0 2px 12px;scrollbar-width:none;max-width:100%}
  .mchips button{flex:none;border:1.5px solid transparent;border-radius:14px;padding:6px 12px;font-family:inherit;font-size:12px;font-weight:700;background:none;color:var(--muted)}
  .mchips button.on{border-color:var(--ink);color:var(--ink)}
  .seg{display:inline-flex;background:var(--bg);border-radius:14px;padding:3px;gap:2px}
  .seg button{border:0;border-radius:11px;padding:7px 12px;font-family:inherit;font-size:12px;font-weight:700;background:none;color:var(--muted)}
  .seg button.on{background:var(--card);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.12)}
  .gvar{display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:800;padding:4px 10px;border-radius:12px;margin-top:6px}
  .gvar.up{color:#118A3E;background:#E3F4E8} .gvar.dn{color:#B42318;background:#FDE3E1} .gvar.eq{color:var(--muted);background:var(--bg)}
  body.escuro .gvar.up{color:#4ADE80;background:#0F2E1A} body.escuro .gvar.dn{color:#FF8A8E;background:#3A1012}
  .graf{margin-top:16px;display:flex;align-items:flex-end;gap:6px;height:170px;padding-top:18px;position:relative}
  .graf .col{flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;border:0;background:none;padding:0;font-family:inherit;color:var(--muted)}
  .graf .bar{width:100%;max-width:42px;border-radius:10px 10px 6px 6px;background:#E6E2DB;position:relative;transform-origin:bottom;animation:fmpBarra .7s cubic-bezier(.2,.8,.2,1) both}
  body.escuro .graf .bar{background:#2E2E33}
  .graf .col.on .bar{background:var(--red)} .graf .col.ok .bar{background:#9ED9B0} .graf .col.ok.on .bar{background:#118A3E}
  body.escuro .graf .col.ok .bar{background:#1F5C34} body.escuro .graf .col.ok.on .bar{background:#22A355}
  .graf .bar .mt{position:absolute;left:-3px;right:-3px;height:0;border-top:2px dashed var(--ink);opacity:.45}
  .graf .col small{font-size:11px;font-weight:700} .graf .col.on small{color:var(--ink)}
  .graf .col .vt{font-size:10px;font-weight:700;color:var(--muted);white-space:nowrap}
  @keyframes fmpBarra{from{transform:scaleY(0)}to{transform:scaleY(1)}}
  .legg{display:flex;gap:14px;flex-wrap:wrap;margin-top:12px;font-size:11px;color:var(--muted)} .legg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}
  .hrow{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:13px 18px;width:100%;border:0;background:none;color:var(--ink);font-family:inherit;text-align:left}
  .hrow.on{background:var(--bg)} .hrow small{display:block;font-size:12px;color:var(--muted);margin-top:2px} .hrow .d{text-align:right;flex:none}
  .bmeta{display:inline-block;font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;margin-top:3px}
  .bmeta.ok{background:#E3F4E8;color:#118A3E} .bmeta.no{background:#FDE3E1;color:#B42318}
  body.escuro .bmeta.ok{background:#0F2E1A;color:#4ADE80} body.escuro .bmeta.no{background:#3A1012;color:#FF8A8E}
  .vazio{padding:26px 18px;text-align:center;color:var(--muted);font-size:14px;line-height:1.5}
  /* ---- v4: painel do administrador (PC x celular) + metas ---- */
  .adm-nav{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;position:sticky;top:0;z-index:5;background:var(--bg);margin:-16px -16px 12px;padding:10px 16px}
  .adm-nav::-webkit-scrollbar{display:none}
  .adm-nav button{flex:none;display:inline-flex;align-items:center;gap:6px;border:0;border-radius:14px;padding:8px 12px;background:var(--card);color:var(--ink);font-family:inherit;font-size:13px;font-weight:700;box-shadow:0 1px 2px rgba(0,0,0,.06)}
  .adm-nav button svg{width:16px;height:16px}
  .adm-nav button.on{background:var(--ink);color:var(--card)}
  .adm-nav .sep,.adm-nav .tit{display:none}
  #viewAdmin [data-sec].fora{display:none}
  .adm-cab{display:none}
  body.escuro #viewAdmin .panel{background:var(--card);border-color:#2E2E33;color:var(--ink)}
  @media (min-width:900px){
    body.adm .app{max-width:1280px}
    body.adm #viewAdmin{display:grid;grid-template-columns:232px minmax(0,1fr);gap:24px;align-items:start;padding:24px 28px 40px}
    body.adm #viewAdmin.hidden{display:none}
    .adm-nav{flex-direction:column;position:sticky;top:16px;margin:0;padding:14px;border-radius:22px;background:var(--card);box-shadow:0 1px 3px rgba(0,0,0,.06);gap:2px;overflow:visible}
    .adm-nav .tit{display:block;font-size:11px;font-weight:800;letter-spacing:.08em;color:var(--muted);padding:4px 10px 10px}
    .adm-nav .sep{display:block;height:1px;background:var(--bg);margin:8px 6px}
    .adm-nav button{background:none;box-shadow:none;padding:11px 12px;border-radius:12px;font-size:14px;width:100%;justify-content:flex-start}
    .adm-nav button:hover{background:var(--bg)}
    .adm-nav button.on{background:var(--red);color:#fff}
    .adm-corpo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:start}
    .adm-corpo > .panel{margin:0}
    .adm-corpo > .panel.largo{grid-column:1 / -1}
    .adm-cab{display:block;grid-column:1 / -1}
    .adm-cab h2{margin:0;font-size:26px;font-weight:800} .adm-cab p{margin:4px 0 0;color:var(--muted);font-size:14px}
    .mt-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}
    .adm-corpo > .adm-extra{display:none}
  }
  .mt-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin:6px 0 14px}
  .mt-meses{display:flex;gap:6px;flex-wrap:wrap}
  .mt-meses button{border:1.5px solid #E3DED6;background:none;border-radius:12px;padding:7px 12px;font-family:inherit;font-size:13px;font-weight:700;color:var(--muted)}
  .mt-meses button.on{border-color:var(--ink);color:var(--ink)}
  .mt-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  @media (max-width:340px){.mt-grid{grid-template-columns:minmax(0,1fr)}}
  #mtPainel,#mtCorpo{min-width:0;max-width:100%}
  .mt-card{border:1px solid #EEE9E1;border-radius:16px;padding:10px;background:var(--bg);min-width:0}
  @media (min-width:900px){.mt-card{padding:14px}.mt-campo input{font-size:20px!important}.mt-ref{font-size:12px!important}}
  body.escuro .mt-card{border-color:#2E2E33}
  .mt-card b{font-size:15px}
  .mt-campo{display:flex;align-items:center;gap:4px;margin-top:6px;background:var(--card);border:1.5px solid #E3DED6;border-radius:12px;padding:0 12px;transition:border-color .15s}
  .mt-campo:focus-within{border-color:var(--red)}
  .mt-campo span{font-weight:800;color:var(--muted);font-size:13px}
  .mt-campo{padding:0 10px!important}
  .mt-campo input{flex:1;min-width:0;width:100%;border:0;outline:0;background:none;font-family:inherit;font-size:16px;font-weight:800;color:var(--ink);padding:9px 0;text-align:right;font-variant-numeric:tabular-nums}
  .mt-card.mudou .mt-campo{border-color:#F5B700}
  .mt-ref{font-size:11px;color:var(--muted);margin-top:6px;line-height:1.4}
  .mt-ref button{border:0;background:none;color:var(--red);font-weight:700;font-family:inherit;font-size:12px;padding:0;margin-left:4px}
  .mt-acoes{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .mt-acoes button,.mt-pct button{border:0;border-radius:12px;padding:9px 12px;font-family:inherit;font-size:13px;font-weight:700;background:var(--bg);color:var(--ink)}
  .mt-pct{display:inline-flex;align-items:center;gap:6px;background:var(--bg);border-radius:12px;padding:3px 3px 3px 10px;font-size:13px;font-weight:700}
  .mt-pct input{width:46px;border:0;background:var(--card);border-radius:8px;padding:6px;font-family:inherit;font-weight:800;text-align:center;color:var(--ink)}
  .mt-pct button{background:var(--card);padding:6px 10px}
  .mt-rod{display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:12px;margin:14px -18px -18px;padding:14px 18px calc(14px + var(--safe-bot));border-top:1px solid #EEE9E1;position:sticky;bottom:0;background:var(--card);border-radius:0 0 20px 20px}
  @media (min-width:900px){.mt-rod{position:static;margin:14px 0 0;padding:14px 0 0}}
  body.escuro .mt-rod{border-top-color:#2E2E33}
  .mt-rod small{display:block;color:var(--muted);font-size:12px} .mt-rod b{font-size:20px}
  .mt-salvar{border:0;border-radius:16px;padding:13px 18px;background:var(--red);color:#fff;font-family:inherit;font-size:15px;font-weight:800;min-width:150px}
  .mt-salvar:disabled{opacity:.45}
  /* ---- v5: importar relatórios ---- */
  .im-drop{display:flex;flex-direction:column;align-items:center;gap:4px;border:2px dashed #E3DED6;border-radius:18px;padding:26px 14px;text-align:center;cursor:pointer;margin-top:8px;transition:background .15s,border-color .15s}
  .im-drop b{color:var(--red);font-size:16px} .im-drop span{font-size:13px;color:var(--muted)}
  .im-drop:hover,.im-drop.sobre{background:var(--bg);border-color:var(--red)}
  body.escuro .im-drop{border-color:#3A3A40}
  .im-res{margin-top:14px;border:1px solid #EEE9E1;border-radius:16px;padding:14px;background:var(--bg)}
  body.escuro .im-res{border-color:#2E2E33}
  .im-res h4{margin:0 0 4px;font-size:16px} .im-res p{margin:0 0 10px;font-size:13px;color:var(--muted)}
  .im-tab{width:100%;border-collapse:collapse;font-size:13px;margin:6px 0 4px}
  .im-tab th{text-align:left;font-size:11px;color:var(--muted);font-weight:700;padding:6px 6px;border-bottom:1px solid #E3DED6}
  .im-tab td{padding:7px 6px;border-bottom:1px solid #EEE9E1} .im-tab td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
  .im-tab tr.tot td{font-weight:800;border-bottom:0}
  body.escuro .im-tab th,body.escuro .im-tab td{border-color:#2E2E33}
  .im-scroll{max-height:340px;overflow:auto}
  .im-aviso{font-size:13px;border-radius:12px;padding:9px 12px;margin:8px 0;background:#FFF4CC;color:#7A5300}
  body.escuro .im-aviso{background:#3A2E05;color:#FFD34D}
  .im-acoes{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
  .im-acoes button{border:0;border-radius:14px;padding:12px 18px;font-family:inherit;font-size:14px;font-weight:800}
  .im-ok{background:var(--red);color:#fff} .im-ok:disabled{opacity:.5} .im-canc{background:var(--card);color:var(--ink)}
  .im-hist{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #EEE9E1;font-size:13px}
  .im-hist:last-child{border-bottom:0} .im-hist small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
  body.escuro .im-hist{border-color:#2E2E33}
  .up{color:#B42318;font-weight:700} .dn{color:#118A3E;font-weight:700}
</style>`);

/* ---------- tema ---------- */
function aplicaTema(escuro){
  document.body.classList.toggle("escuro", !!escuro); document.documentElement.classList.toggle("escuro", !!escuro);
  let m = document.querySelector('meta[name="theme-color"]');
  if (!m){ m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
  m.content = escuro ? "#000000" : (document.body.classList.contains("na-home") ? "#F6F4F0" : "#D7141A");
  document.querySelectorAll(".js-tema").forEach(b => { b.innerHTML = svg(escuro ? "sol" : "lua"); b.setAttribute("aria-label", escuro ? "Usar tema claro" : "Usar tema escuro"); });
  const t = document.getElementById("gvTemaTxt"); if (t) t.textContent = escuro ? "Tema claro" : "Tema escuro";
}
function trocaTema(){ const e = !document.body.classList.contains("escuro"); lsSet(LS_TEMA, e ? "escuro" : "claro"); aplicaTema(e); }
aplicaTema(lsGet(LS_TEMA) === "escuro");

/* ---------- telas novas ---------- */
document.querySelector(".app").insertAdjacentHTML("beforeend", `
<main id="viewHome" class="hidden">
  <div class="h-top">
    <button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button>
    <div style="display:flex;gap:10px;align-items:center"><button class="rbtn js-tema" aria-label="Tema"></button><div class="avatar" id="hAvatar">?</div></div>
  </div>
  <div class="h-ola"><p id="hSaud">Olá,</p><h1 id="hNome"></h1><div class="papel" id="hPapel"></div></div>
  <div class="cardv" id="hCard">
    <div class="cab"><span id="hTitulo">Quanto já vendi</span><button class="olho" id="hOlho" aria-label="Mostrar valores">${svg("olho")}</button></div>
    <div id="hCorpo"></div>
  </div>
  <div class="tiles" id="hTiles"></div>
</main>
<main id="viewRank" class="hidden">
  <div class="h-top rtop"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button>
    <button class="pbtn" id="rkImg">${svg("baixar")}Baixar imagem</button></div>
  <div class="r-tit"><small id="rkPapel"></small><h1>Ranking da loja</h1><p id="rkSub"></p></div>
  <div class="chips hidden" id="rkChips"></div>
  <div class="mchips" id="rkMeses"></div>
  <div class="cardv" id="rkResumo"></div>
  <div style="display:flex;justify-content:space-between;align-items:center;padding:20px 8px 0"><b style="font-size:17px">Vendedores</b><span style="font-size:13px;color:var(--muted)">maior → menor venda</span></div>
  <div class="lista" id="rkLista"></div>
  <p style="margin:14px 8px 0;font-size:12px;color:var(--muted)">Toque num vendedor para ver o relatório completo.</p>
</main>
<main id="viewHist" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button><button class="rbtn" id="hiOlho" aria-label="Mostrar valores">${svg("olho")}</button></div>
  <div class="r-tit"><small id="hiPapel"></small><h1>Meses anteriores</h1><p id="hiSub"></p></div>
  <div class="chips hidden" id="hiEsc"></div>
  <div class="cardv" id="hiCard"></div>
  <div style="display:flex;justify-content:space-between;align-items:center;padding:20px 8px 0"><b style="font-size:17px">Mês a mês</b><span style="font-size:13px;color:var(--muted)">mais recente primeiro</span></div>
  <div class="lista" id="hiLista"></div>
</main>
<main id="viewRede" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button><button class="rbtn js-tema" aria-label="Tema"></button></div>
  <div class="r-tit"><small>ADMINISTRADOR</small><h1>Visão da rede</h1><p id="rdSub"></p></div>
  <div class="mchips" id="rdMeses"></div>
  <div class="cardv" id="rdResumo"></div>
  <div class="lista" id="rdLista"></div>
</main>`);
document.body.insertAdjacentHTML("beforeend", `<div id="gaveta" aria-hidden="true"><div class="veu" id="gvVeu"></div><nav aria-label="Menu" id="gvNav"></nav></div>`);
document.querySelector("header").insertAdjacentHTML("afterbegin", `<button class="hbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button>`);
aplicaTema(document.body.classList.contains("escuro"));

/* ---------- navegação ---------- */
const NOVAS = ["viewHome","viewRank","viewRede","viewHist"];
let atendimento = false;           // true quando a pessoa entrou na consulta pelo menu
let atual = "viewHome";
const showAnt = window.show;
window.show = show = function(view){
  if (view === "viewScan" && !atendimento) view = "viewHome";
  if (NOVAS.includes(view)){
    try{ stopScan(); }catch(e){}
    showAnt("__nenhuma__");
    ["viewLogin","viewScan","viewAdmin","viewCesta","viewComp","viewCompAdmin"].forEach(v => { const el = document.getElementById(v); if (el) el.classList.add("hidden"); });
  } else showAnt(view);
  NOVAS.forEach(v => document.getElementById(v).classList.toggle("hidden", v !== view));
  document.body.classList.toggle("na-home", NOVAS.includes(view));
  document.body.classList.toggle("adm", view === "viewAdmin");
  atual = view;
  aplicaTema(document.body.classList.contains("escuro"));
  if (view === "viewHome") desenhaHome();
  window.scrollTo(0, 0);
};
function irPara(dest){
  fechaGaveta();
  setTimeout(() => {
    if (dest === "home"){ atendimento = false; show("viewHome"); }
    else if (dest === "scan"){ atendimento = true; show("viewScan"); try{ renderMeta(); }catch(e){} }
    else if (dest === "cesta"){ atendimento = true; show("viewCesta"); }
    else if (dest === "comp"){
      const b = document.getElementById("btnComp"); if (!b) return;
      NOVAS.forEach(v => document.getElementById(v).classList.add("hidden")); document.body.classList.remove("na-home");
      atendimento = true; atual = "viewComp"; aplicaTema(document.body.classList.contains("escuro"));
      if (!document.getElementById("viewComp").classList.contains("hidden")) return; b.click();
    }
    else if (dest === "meta") abreMeta();
    else if (dest === "rank") abreRanking();
    else if (dest === "rede") abreRede();
    else if (dest === "hist") abreHist();
    else if (dest === "promo"){ atendimento = true; abrePromo(); }
    else if (dest === "dias") abreDias();
    else if (dest === "comb") abreComb();
    else if (dest === "painel") openAdmin();
    else if (dest === "senha") trocarSenha();
    else if (dest === "sair") confirmBox("Sair do app neste aparelho?", () => doLogout());
  }, 180);
}

/* ---------- menu lateral ---------- */
function itensMenu(){
  const p = perfil(), I = [];
  I.push(["home","casa","Início"],["scan","scan","Consultar preço"],["promo","promo","Promoções ativas"],["cesta","cesta","Cesta / orçamento"],["comp","pix","Comprovantes PIX"]);
  if (p !== "admin") I.push(["meta","meta","Minha meta"],["dias","hist","Vendas dia a dia"]);
  I.push(["hist","hist","Meses anteriores"]);
  if (p === "gerente") I.push(["rank","ranking","Ranking da loja"]);
  if (p === "admin") I.push(["#","","GESTÃO"],["rede","rede","Visão da rede"],["rank","ranking","Rankings das lojas"],["comb","bomba","Combustível"],["painel","engr","Preços e usuários"]);
  I.push(["#","","CONTA"],["tema", "lua", ""],["senha","chave","Trocar minha senha"],["sair","sair","Sair"]);
  return I;
}
function desenhaGaveta(){
  const nav = document.getElementById("gvNav");
  const marcado = {viewHome:"home",viewScan:"scan",viewCesta:"cesta",viewComp:"comp",viewRank:"rank",viewRede:"rede",viewHist:"hist",viewAdmin:"painel",viewPromo:"promo",viewDias:"dias",viewComb:"comb"}[atual] || "";
  nav.innerHTML = `<div class="quem"><div class="avatar">${esc(iniciais(SESSION && SESSION.nome))}</div><div><b>${esc(primeiroNome(SESSION && SESSION.nome))}</b><span>${esc(nomePerfil(perfil()).toUpperCase())} · ${esc(((SESSION && SESSION.loja) || "").toUpperCase())}</span></div></div>` +
    itensMenu().map(([d, ic, t]) => d === "#" ? `<div class="grupo">${t}</div>` :
      d === "tema" ? `<button class="it" data-tema="1"><span class="js-tema-ic">${svg(document.body.classList.contains("escuro") ? "sol" : "lua")}</span><span id="gvTemaTxt">${document.body.classList.contains("escuro") ? "Tema claro" : "Tema escuro"}</span></button>` :
      `<button class="it ${d === marcado ? "on" : ""}" data-ir="${d}">${svg(ic)}<span>${t}</span></button>`).join("");
  nav.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => irPara(b.dataset.ir));
  nav.querySelector("[data-tema]").onclick = () => { trocaTema(); desenhaGaveta(); };
}
function abreGaveta(){ if (!SESSION) return; desenhaGaveta(); const g = document.getElementById("gaveta"); g.classList.add("aberta"); g.setAttribute("aria-hidden","false"); }
function fechaGaveta(){ const g = document.getElementById("gaveta"); g.classList.remove("aberta"); g.setAttribute("aria-hidden","true"); }
document.getElementById("gvVeu").onclick = fechaGaveta;
document.addEventListener("click", e => {
  const m = e.target.closest(".js-menu"); if (m){ e.preventDefault(); abreGaveta(); return; }
  const t = e.target.closest(".js-tema"); if (t){ e.preventDefault(); trocaTema(); }
});
/* arrastar da borda esquerda abre; arrastar para a esquerda fecha */
let tx = null;
document.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, {passive:true});
document.addEventListener("touchend", e => {
  if (tx === null) return; const dx = e.changedTouches[0].clientX - tx;
  const aberta = document.getElementById("gaveta").classList.contains("aberta");
  if (!aberta && tx < 24 && dx > 60 && SESSION && document.getElementById("viewLogin").classList.contains("hidden")) abreGaveta();
  if (aberta && dx < -60) fechaGaveta();
  tx = null;
}, {passive:true});

/* ---------- início ---------- */
let VENDAS = null, REDE = null, visivel = false;
function animaNumero(el, alvo){
  const ini = performance.now(), dur = 1300;
  const passo = agora => {
    const x = Math.min(1, (agora - ini) / dur), t = 1 - Math.pow(1 - x, 3);
    el.textContent = brl(alvo * t);
    if (x < 1 && visivel) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}
function saudacao(){ const h = new Date().getHours(); return h < 12 ? "Bom dia," : h < 18 ? "Boa tarde," : "Boa noite,"; }
function desenhaHome(){
  if (!SESSION) return;
  visivel = false;
  const p = perfil();
  document.getElementById("hSaud").textContent = saudacao();
  document.getElementById("hNome").textContent = primeiroNome(SESSION.nome);
  document.getElementById("hAvatar").textContent = iniciais(SESSION.nome);
  document.getElementById("hPapel").innerHTML = `<b>${esc(nomePerfil(p))}</b>${p === "admin" ? " · Todas as lojas" : " · Loja " + esc(SESSION.loja || "")}`;
  let tiles = `<button class="tile larga" data-ir="scan">${svg("scan")}<b>Consultar preço</b></button>
    <button class="tile" data-ir="cesta">${svg("cesta","ic-y")}<b>Cesta</b></button>
    <button class="tile" data-ir="comp">${svg("pix","ic-b")}<b>Comprovantes PIX</b></button>`;
  const largo = (d, ic, cor, t) => `<button class="tile" data-ir="${d}" style="grid-column:span 2;flex-direction:row;align-items:center;justify-content:flex-start;min-height:0">${svg(ic, cor)}<b>${t}</b></button>`;
  if (p === "gerente") tiles += `<button class="tile" data-ir="rank">${svg("ranking","ic-r")}<b>Ranking da loja</b></button><button class="tile" data-ir="meta">${svg("meta","ic-g")}<b>Meta da loja</b></button>` + largo("hist","hist","ic-b","Meses anteriores");
  if (p === "vendedor") tiles += `<button class="tile" data-ir="meta">${svg("meta","ic-g")}<b>Minha meta</b></button><button class="tile" data-ir="hist">${svg("hist","ic-r")}<b>Meses anteriores</b></button>`;
  if (p === "admin") tiles += `<button class="tile" data-ir="rede">${svg("rede","ic-r")}<b>Visão da rede</b></button><button class="tile" data-ir="rank">${svg("ranking","ic-g")}<b>Rankings</b></button>` + largo("hist","hist","ic-b","Meses anteriores");
  const T = document.getElementById("hTiles"); T.innerHTML = tiles;
  T.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => irPara(b.dataset.ir));
  pintaCard();
  carregaVendas();
  try{ extrasHome(); }catch(e){}
}
const espera = per => `<div class="atz esp"><i></i>Aguardando o 1º relatório de ${mesNome(per)}</div>`;
const links = meta => `<div class="links"><button data-hist="1">${svg("hist")}Meses anteriores</button>${meta ? '<button data-meta="1">Ver meta</button>' : ""}</div>`;
const ligaLinks = el => { const h = el.querySelector("[data-hist]"), m = el.querySelector("[data-meta]"); if (h) h.onclick = () => irPara("hist"); if (m) m.onclick = () => abreMeta(); };
const atz = t => t ? `<div class="atz"><i></i>Atualizado em ${esc(quando(t))}</div>` : "";
function pintaCard(){
  const p = perfil(), corpo = document.getElementById("hCorpo"), olho = document.getElementById("hOlho");
  olho.innerHTML = svg(visivel ? "olhoX" : "olho"); olho.setAttribute("aria-label", visivel ? "Esconder valores" : "Mostrar valores");
  const promo = (typeof promoAtiva === "function" && promoAtiva()) ? `<span class="chipc">${esc(campNome())} · ativa</span>` : "";
  if (p === "admin"){
    const L = (REDE && REDE.lojas) || [];
    const vend = L.reduce((a, l) => a + Number(l.vendido || 0), 0), meta = L.reduce((a, l) => a + Number(l.meta || 0), 0);
    document.getElementById("hTitulo").textContent = "Vendido pela rede em " + mesNome(REDE && REDE.periodo);
    if (!L.length){
      corpo.innerHTML = `${espera(REDE && REDE.periodo)}<div class="lab">Geral · rede</div><div class="big">${visivel ? brl(0) : OCULTO}</div>
        <div class="sep"></div><div class="lab">Meta da rede</div><div class="mid" style="color:var(--muted);font-size:18px">Ainda não definida</div>${links(false)}${promo}`;
      ligaLinks(corpo); return;
    }
    corpo.innerHTML =
      `${atz(L.reduce((m, l) => (l.atualizado_em && (!m || l.atualizado_em > m)) ? l.atualizado_em : m, ""))}<div class="lab">Geral · ${L.length} lojas</div><div class="big" id="hV1">${OCULTO}</div>
       <div class="sep"></div><div class="lab">Meta da rede</div><div class="mid" id="hV2">${OCULTO}</div>
       <div class="rod"><span>${meta ? (visivel ? pct(vend / meta) + " da meta" : "") : ""}</span></div>${links(false)}${promo}`;
    ligaLinks(corpo);
    if (visivel && L.length){ animaNumero(document.getElementById("hV1"), vend); animaNumero(document.getElementById("hV2"), meta); }
    return;
  }
  document.getElementById("hTitulo").textContent = "Quanto já vendi em " + mesNome(VENDAS && VENDAS.periodo);
  if (VENDAS && VENDAS.periodo && !VENDAS.vinculado){
    corpo.innerHTML = `<div class="aviso">Seus números ainda não estão ligados ao relatório de vendas. Peça ao administrador para vincular seu nome do Linx.</div>${promo}`;
    olho.style.visibility = "hidden"; return;
  }
  olho.style.visibility = "";
  if (!VENDAS){ corpo.innerHTML = `<div class="lab">Geral</div><div class="big">${OCULTO}</div><div class="sep"></div><div class="lab">Genéricos e similares</div><div class="mid">${OCULTO}</div>`; return; }
  if (!VENDAS.tem_relatorio){
    corpo.innerHTML = `${espera(VENDAS.periodo)}<div class="lab">Geral</div><div class="big">${visivel ? brl(0) : OCULTO}</div>
      <div class="sep"></div><div class="lab">Genéricos e similares</div><div class="mid">${visivel ? brl(0) : OCULTO}</div>${links(true)}${promo}`;
    ligaLinks(corpo); return;
  }
  corpo.innerHTML = `${atz(VENDAS.atualizado_em)}<div class="lab">Geral</div><div class="big" id="hV1">${OCULTO}</div>
    <div class="sep"></div><div class="lab">Genéricos e similares</div><div class="mid" id="hV2">${OCULTO}</div>
    ${links(true)}${promo}`;
  ligaLinks(corpo);
  if (visivel){ animaNumero(document.getElementById("hV1"), VENDAS.geral); animaNumero(document.getElementById("hV2"), VENDAS.genericos); }
}
document.getElementById("hOlho").onclick = () => { visivel = !visivel; pintaCard(); try{ pintaDias(); }catch(e){} };
async function carregaVendas(){
  try{
    if (perfil() === "admin"){ REDE = await rpc("vendas_rede", {p_token: SESSION.token}); }
    else {
      VENDAS = await rpc("vendas_minhas", {p_token: SESSION.token});
      if (VENDAS.perfil && SESSION.perfil !== VENDAS.perfil){ SESSION.perfil = VENDAS.perfil; saveSession(); if (atual === "viewHome") return desenhaHome(); }
    }
    if (atual === "viewHome") pintaCard();
  }catch(e){
    if (/SESSAO_INVALIDA|USUARIO_DESATIVADO/.test(String(e.message))){ await wipeLocal(); return showLogin(msgErro(e)); }
    if (/SEM_PERMISSAO/.test(String(e.message)) && perfil() === "admin"){ SESSION.perfil = "vendedor"; saveSession(); return desenhaHome(); }
  }
}

/* ---------- minha meta ---------- */
function abreMeta(){
  const v = VENDAS, ov = document.getElementById("overlay");
  if (!v || !v.periodo){ toast("Carregando…"); return; }
  const meta = Number(v.loja_meta || 0), vend = Number(v.loja_vendido || 0);
  const hoje = new Date(), [a, m] = v.periodo.split("-").map(Number), dm = new Date(a, m, 0).getDate();
  const mesAtual = hoje.getFullYear() === a && hoje.getMonth() + 1 === m;
  const restam = mesAtual ? Math.max(1, dm - hoje.getDate() + 1) : 0, falta = Math.max(0, meta - vend);
  const part = vend && v.geral ? v.geral / vend : 0;
  ov.innerHTML = `<div class="sheet" role="dialog"><span class="tag y">${svg("meta")} ${perfil() === "gerente" ? "Meta da loja" : "Minha meta"}</span>
    <div class="pname" style="font-size:18px;margin-top:10px">Loja ${esc(v.loja)} · ${mesNome(v.periodo)}</div>
    <div style="margin-top:12px">
      <div class="met"><span>Meta da loja</span><b>${meta ? brl(meta) : "Ainda não definida"}</b></div>
      <div class="met"><span>Vendido pela loja</span><b>${brl(vend)}</b></div>
      <div class="met"><span>Atingido</span><b style="color:var(--ok)">${meta ? pct(vend / meta) : "—"}</b></div>
      <div class="met"><span>Falta para a meta</span><b>${meta ? brl(falta) : "—"}</b></div>
      ${restam && falta ? `<div class="met"><span>Por dia até o fim do mês (${restam} ${restam === 1 ? "dia" : "dias"})</span><b>${brl(falta / restam)}</b></div>` : ""}
      ${v.vinculado ? `<div class="met"><span>Minha parte nas vendas da loja</span><b>${pct(part)}</b></div>
      <div class="met"><span>Meu ticket médio</span><b>${brl(v.total_tk)}</b></div>
      <div class="met"><span>Unidades que vendi</span><b>${int(v.total_und)}</b></div>` : ""}
    </div>
    <p style="font-size:12px;color:var(--muted);margin:12px 0 0">${v.atualizado_em ? "Atualizado em " + esc(quando(v.atualizado_em)) : "Aguardando o 1º relatório de " + mesNome(v.periodo) + ". A meta aparece aqui assim que for informada."}</p>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="mtFechar">Fechar</button></div></div>`;
  ov.classList.remove("hidden");
  document.getElementById("mtFechar").onclick = closeResult;
  ov.onclick = e => { if (e.target === ov) closeResult(); };
}

/* ---------- ranking ---------- */
const LOJAS = ["Valença","Novo Oriente","Pimenteiras","Inhuma","Ipiranga","Elesbão Veloso"];
let RANK = null, lojaSel = null, perRank = null;
function chipsMes(el, meses, sel, cb){
  const todos = [perAtual()].concat((meses || []).filter(m => m !== perAtual()).sort().reverse());
  el.innerHTML = todos.map(m => `<button class="${m === sel ? "on" : ""}" data-m="${m}">${m === perAtual() ? "Este mês" : MESC[+m.split("-")[1] - 1] + "/" + m.slice(2, 4)}</button>`).join("");
  el.querySelectorAll("[data-m]").forEach(b => b.onclick = () => cb(b.dataset.m));
}
async function abreRanking(loja, per){
  if (loja) lojaSel = loja;
  perRank = per || (loja ? perRank : null) || perAtual();
  show("viewRank");
  const p = perfil();
  document.getElementById("rkPapel").textContent = (nomePerfil(p) + (p === "admin" ? "" : " · " + (SESSION.loja || ""))).toUpperCase();
  const ch = document.getElementById("rkChips");
  ch.classList.toggle("hidden", p !== "admin");
  if (p === "admin"){
    lojaSel = lojaSel || LOJAS[0];
    ch.innerHTML = LOJAS.map(l => `<button class="${l === lojaSel ? "on" : ""}" data-l="${esc(l)}">${esc(l.replace(" Veloso",""))}</button>`).join("");
    ch.querySelectorAll("[data-l]").forEach(b => b.onclick = () => abreRanking(b.dataset.l));
  }
  document.getElementById("rkLista").innerHTML = `<div class="vrow" style="color:var(--muted)">Carregando…</div>`;
  try{ RANK = await rpc("vendas_ranking", {p_token: SESSION.token, p_loja: p === "admin" ? lojaSel : null, p_periodo: perRank}); }
  catch(e){ document.getElementById("rkLista").innerHTML = `<div class="vrow">${esc(msgErro(e))}</div>`; return; }
  const r = RANK, meta = Number(r.meta || 0), vend = Number(r.vendido || 0);
  chipsMes(document.getElementById("rkMeses"), r.meses, r.periodo, m => abreRanking(null, m));
  document.getElementById("rkSub").textContent = `Loja ${r.loja} · ${mesNome(r.periodo)}${r.atualizado_em ? " · atualizado " + quando(r.atualizado_em) : ""}`;
  document.getElementById("rkResumo").innerHTML = !r.tem_relatorio ? `<div class="cab"><span>Vendido pela loja</span></div><div class="big" style="font-size:30px">${brl(0)}</div><div class="atz esp" style="margin-top:12px"><i></i>Aguardando o 1º relatório de ${mesNome(r.periodo)}</div>` :
    `<div class="cab"><span>Vendido pela loja</span></div><div class="big" style="font-size:30px">${brl(vend)}</div>
     <div class="kgrid"><div><span>Meta</span><b>${meta ? brl(meta) : "—"}</b></div><div><span>Atingido</span><b style="color:var(--ok)">${meta ? pct(vend / meta) : "—"}</b></div>
     <div><span>Falta</span><b>${meta ? brl(Math.max(0, meta - vend)) : "—"}</b></div><div><span>Média por dia</span><b>${brl(vend / diasNoPeriodo(r.periodo))}</b></div>
     <div><span>Unidades</span><b>${int(r.unidades)}</b></div><div><span>Vendedores</span><b>${int(r.vendedores)}</b></div></div>`;
  document.getElementById("rkLista").innerHTML = (r.lista || []).map((v, i) => `<button class="vrow" data-i="${i}"><span class="pos ${i < 3 ? "p" + (i + 1) : ""}">${i + 1}</span>
    <span class="nm"><span class="l1"><b>${esc(v.nome)}</b><b>${brl(v.geral)}</b></span><span class="l2" style="display:block">Genéricos ${brl(v.genericos)} · Tk ${brl(v.total_tk)} · ${int(v.total_und)} und.</span></span></button>`).join("") || `<div class="vrow" style="color:var(--muted)">${r.tem_relatorio ? "Sem vendedores nesse relatório." : "O ranking aparece quando o primeiro relatório do mês for importado."}</div>`;
  document.querySelectorAll("#rkLista [data-i]").forEach(b => b.onclick = () => detalheVendedor(r.lista[+b.dataset.i], +b.dataset.i + 1));
}
function diasNoPeriodo(per){
  if (!per) return 30; const [a, m] = per.split("-").map(Number), hoje = new Date();
  return (hoje.getFullYear() === a && hoje.getMonth() + 1 === m) ? hoje.getDate() : new Date(a, m, 0).getDate();
}
function detalheVendedor(v, pos){
  const ov = document.getElementById("overlay"), tot = Number(RANK.vendido || 0);
  ov.innerHTML = `<div class="sheet" role="dialog"><span class="tag">${pos}º lugar</span>
    <div class="pname" style="font-size:20px;margin-top:10px">${esc(v.nome)}</div><div class="pcode">Loja ${esc(RANK.loja)} · ${mesNome(RANK.periodo)}</div>
    <div style="margin-top:12px">
      <div class="met"><span>Total vendido</span><b>${brl(v.geral)}</b></div>
      <div class="met"><span>Genéricos e similares</span><b>${brl(v.genericos)}</b></div>
      <div class="met"><span>Ticket médio geral</span><b>${brl(v.total_tk)}</b></div>
      <div class="met"><span>Unidades vendidas</span><b>${int(v.total_und)}</b></div>
      <div class="met"><span>Perfumaria (unidades)</span><b>${int(v.perf_und)}</b></div>
      <div class="met"><span>Ticket médio da perfumaria</span><b>${v.perf_tk ? brl(v.perf_tk) : "—"}</b></div>
      ${v.perf_vd != null ? `<div class="met"><span>Venda de perfumaria</span><b>${brl(v.perf_vd)}</b></div>` : ""}
      <div class="met"><span>Parte nas vendas da loja</span><b>${tot ? pct(v.geral / tot) : "—"}</b></div>
    </div><div id="dvEvo" style="margin-top:14px"><div style="font-size:13px;color:var(--muted)">Carregando evolução…</div></div><div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="dvFechar">Fechar</button></div></div>`;
  ov.classList.remove("hidden");
  document.getElementById("dvFechar").onclick = closeResult;
  ov.onclick = e => { if (e.target === ov) closeResult(); };
  rpc("vendas_historico", {p_token: SESSION.token, p_loja: RANK.loja, p_nome: v.nome}).then(h => {
    const el = document.getElementById("dvEvo"); if (!el) return;
    const M = (h.meses || []).slice(-6);
    el.innerHTML = M.length < 2 ? `<div style="font-size:13px;color:var(--muted)">A evolução aparece quando houver pelo menos 2 meses importados.</div>` :
      `<b style="font-size:14px">Evolução mês a mês</b>${variacao(M, M.length - 1, "geral")}${grafico(M, M.length - 1, "geral", false, true)}`;
  }).catch(() => { const el = document.getElementById("dvEvo"); if (el) el.innerHTML = ""; });
}
document.getElementById("rkImg").onclick = async () => { if (!RANK || !RANK.tem_relatorio){ toast("Ainda não há números deste mês."); return; } mostraImagem(await imagemRanking(RANK), `ranking-${RANK.loja}-${RANK.periodo}.png`.replace(/\s+/g, "-").toLowerCase()); };

async function imagemRanking(r){
  const L = r.lista || [], W = 1080, PAD = 56, ROW = 92, TOP = 470;
  const H = TOP + L.length * ROW + 150;
  const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
  const F = (w, s) => `${w} ${s}px Poppins, system-ui, sans-serif`;
  x.fillStyle = "#F6F4F0"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#D7141A"; x.fillRect(0, 0, W, 300);
  x.fillStyle = "#FFFFFF"; x.font = F(800, 30); x.fillText("FARMÁCIA MAIS POPULAR", PAD, 82);
  x.font = F(800, 64); x.fillText("Ranking · " + r.loja, PAD, 168);
  x.font = F(500, 30); x.fillStyle = "#FFE1E2"; x.fillText(`${mesNome(r.periodo)} · atualizado ${quando(r.atualizado_em)}`, PAD, 222);
  const meta = Number(r.meta || 0), vend = Number(r.vendido || 0);
  const K = [["Vendido", brl(vend)], ["Meta", meta ? brl(meta) : "—"], ["Atingido", meta ? pct(vend / meta) : "—"]];
  K.forEach((k, i) => {
    const bx = PAD + i * ((W - PAD * 2 - 32) / 3 + 16), bw = (W - PAD * 2 - 32) / 3;
    x.fillStyle = "#FFFFFF"; rr(x, bx, 262, bw, 150, 28); x.fill();
    x.fillStyle = "#6B6B75"; x.font = F(600, 26); x.fillText(k[0], bx + 26, 314);
    x.fillStyle = i === 2 ? "#118A3E" : "#1B1B1F"; x.font = F(800, i === 2 ? 44 : 34); x.fillText(k[1], bx + 26, 374);
  });
  x.fillStyle = "#FFFFFF"; rr(x, PAD - 16, TOP - 28, W - PAD * 2 + 32, L.length * ROW + 40, 32); x.fill();
  const cores = ["#FFC400", "#D9D9DE", "#E8B48A"];
  L.forEach((v, i) => {
    const y = TOP + i * ROW;
    x.fillStyle = cores[i] || "#F1EEE9"; x.beginPath(); x.arc(PAD + 26, y + 30, 26, 0, Math.PI * 2); x.fill();
    x.fillStyle = "#1B1B1F"; x.font = F(800, 26); x.textAlign = "center"; x.fillText(String(i + 1), PAD + 26, y + 40); x.textAlign = "left";
    x.font = F(700, 32); x.fillText(v.nome, PAD + 74, y + 28);
    x.fillStyle = "#6B6B75"; x.font = F(500, 23); x.fillText(`Genéricos ${brl(v.genericos)} · Tk ${brl(v.total_tk)} · ${int(v.total_und)} und.`, PAD + 74, y + 64);
    x.fillStyle = "#1B1B1F"; x.font = F(800, 32); x.textAlign = "right"; x.fillText(brl(v.geral), W - PAD, y + 28); x.textAlign = "left";
  });
  x.fillStyle = "#6B6B75"; x.font = F(500, 24); x.textAlign = "center"; x.fillText("Uso interno · Consulta Preço", W / 2, H - 50); x.textAlign = "left";
  return await new Promise(res => c.toBlob(res, "image/png"));
}
function rr(x, a, b, w, h, r){ x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function mostraImagem(blob, nome){
  const file = new File([blob], nome, {type: "image/png"}), url = URL.createObjectURL(blob);
  const NATIVO = typeof appNativo === "function" && appNativo();
  const podeShare = NATIVO || !!(navigator.canShare && navigator.canShare({files: [file]}));
  const ov = document.getElementById("overlay");
  ov.innerHTML = `<div class="sheet" role="dialog"><span class="tag y">Imagem do ranking</span>
    <div class="imgprev"><img src="${url}" alt="Ranking"></div>
    <div class="row" style="margin-top:14px;gap:8px">
      ${podeShare ? '<button class="bigbtn btn-red" id="riShare" style="font-size:15px">Compartilhar</button>' : ""}
      ${NATIVO ? "" : '<button class="bigbtn btn-yellow" id="riSave" style="font-size:15px">Baixar</button>'}
    </div><div class="row"><button class="bigbtn btn-ghost" id="riFechar" style="font-size:14px">Fechar</button></div></div>`;
  ov.classList.remove("hidden");
  const fecha = () => { closeResult(); setTimeout(() => URL.revokeObjectURL(url), 4000); };
  document.getElementById("riFechar").onclick = fecha;
  ov.onclick = e => { if (e.target === ov) fecha(); };
  const sh = document.getElementById("riShare");
  if (sh) sh.onclick = async () => {
    try{ if (NATIVO) await compartilharNativo(blob); else await navigator.share({files: [file], title: "Ranking"}); fecha(); }
    catch(e){ const m = String((e && (e.message || e.name)) || ""); if (!/abort|cancel/i.test(m)) toast("Não consegui compartilhar."); }
  };
  const sv = document.getElementById("riSave");
  if (sv) sv.onclick = () => { const a = document.createElement("a"); a.href = url; a.download = nome; a.click(); toast("Imagem salva."); fecha(); };
}

/* ---------- rede (admin) ---------- */
let perRede = null;
async function abreRede(per){
  perRede = per || perAtual();
  show("viewRede");
  document.getElementById("rdLista").innerHTML = `<div class="vrow" style="color:var(--muted)">Carregando…</div>`;
  let RD;
  try{ RD = await rpc("vendas_rede", {p_token: SESSION.token, p_periodo: perRede}); }
  catch(e){ document.getElementById("rdLista").innerHTML = `<div class="vrow">${esc(msgErro(e))}</div>`; return; }
  if (RD.periodo === perAtual()) REDE = RD;
  chipsMes(document.getElementById("rdMeses"), RD.meses, RD.periodo, m => abreRede(m));
  const L = RD.lojas || [], vend = L.reduce((a, l) => a + Number(l.vendido || 0), 0), meta = L.reduce((a, l) => a + Number(l.meta || 0), 0);
  const und = L.reduce((a, l) => a + Number(l.unidades || 0), 0), vds = L.reduce((a, l) => a + Number(l.vendedores || 0), 0);
  document.getElementById("rdSub").textContent = `${L.length || 6} lojas · ${mesAno(RD.periodo)}`;
  if (!L.length){
    document.getElementById("rdResumo").innerHTML = `<div class="cab"><span>Vendido pela rede</span></div><div class="big" style="font-size:30px">${brl(0)}</div><div class="atz esp" style="margin-top:12px"><i></i>Aguardando o 1º relatório de ${mesNome(RD.periodo)}</div>`;
    document.getElementById("rdLista").innerHTML = `<div class="vazio">As lojas aparecem aqui quando o primeiro relatório do mês for importado.</div>`; return;
  }
  document.getElementById("rdResumo").innerHTML = `<div class="cab"><span>Vendido pela rede</span></div><div class="big" style="font-size:30px">${brl(vend)}</div>
    <div class="kgrid"><div><span>Meta</span><b>${brl(meta)}</b></div><div><span>Atingido</span><b style="color:var(--ok)">${meta ? pct(vend / meta) : "—"}</b></div>
    <div><span>Unidades</span><b>${int(und)}</b></div><div><span>Vendedores</span><b>${int(vds)}</b></div></div>`;
  document.getElementById("rdLista").innerHTML = L.map(l => {
    const p = l.meta ? l.vendido / l.meta : 0;
    return `<button class="lrow" data-l="${esc(l.loja)}"><span><b>${esc(l.loja)}</b><small>Meta ${brl(l.meta)} · ${esc(quando(l.atualizado_em))}</small></span>
      <span class="d"><b>${brl(l.vendido)}</b><small style="color:${p >= .9 ? "var(--ok)" : "#B45309"};font-weight:700">${pct(p)} da meta</small></span></button>`;
  }).join("");
  document.querySelectorAll("#rdLista [data-l]").forEach(b => b.onclick = () => abreRanking(b.dataset.l, RD.periodo));
}

/* ---------- painel do administrador: navegação PC x celular ---------- */
const SECOES = [
  ["importar", "baixar", "Importar relatórios", "Escolha o relatório de vendas (.html) ou a alteração de preços do Linx (.pdf). O app confere tudo e mostra um resumo antes de gravar."],
  ["metas", "meta", "Metas das lojas", "Defina a meta do mês de cada loja. Ao salvar, já aparece para os colaboradores."],
  ["precos", "doc", "Preços e produtos", "Importe a planilha do Linx, publique a base e confira os produtos."],
  ["campanha", "promo", "Campanha", "Tabloides de promoção do mês: importe os PDFs do Linx, ative, desative ou inclua produtos."],
  ["equipe", "pessoas", "Colaboradores", "Cadastro, perfis, lojas e vínculo com o nome do Linx."],
  ["sistema", "engr", "Sistema", "Opções avançadas."]
];
const SEC_DE = {"Base de produtos":"precos","1. Importar planilha":"precos","2. Publicar para os colaboradores":"precos","Conferir produtos":"precos","Campanha":"campanha","Colaboradores":"equipe","Zona de perigo":"sistema"};
let secAtual = (() => { try{ return localStorage.getItem("fmp_adm_sec") || "metas"; }catch(e){ return "metas"; } })();
function montaPainel(){
  const v = document.getElementById("viewAdmin");
  if (!v || v.dataset.montado) return;
  v.dataset.montado = "1";
  const corpo = document.createElement("div"); corpo.className = "adm-corpo";
  corpo.innerHTML = `<div class="adm-cab"><h2 id="admTit"></h2><p id="admSub"></p></div>
    <div class="panel largo" data-sec="importar" id="imPainel"><h3>Importar relatório</h3>
      <label class="im-drop" id="imDrop"><b>Escolher arquivo</b><span>Vendas (.html), alteração de preços (.pdf) ou tabloide de promoção (.pdf)</span>
      <input type="file" id="imArq" accept=".html,.htm,.pdf,text/html,application/pdf" hidden></label>
      <div id="imPrev"></div></div>
    <div class="panel largo" data-sec="importar"><h3>Últimas importações</h3><div id="imHist"><p>Carregando…</p></div></div>
    <div class="panel largo" data-sec="campanha" id="tbPainel"><h3 id="tbTit">Tabloides do mês</h3>
      <p>Cada PDF de promoção do Linx vira um tabloide. Desative para tirar as promoções dele do app. Na virada do mês, todos são desativados sozinhos.</p>
      <label class="im-drop" id="tbDrop"><b>Importar tabloides (PDF do Linx)</b><span>Pode escolher vários PDFs de uma vez</span>
      <input type="file" id="tbArq" accept=".pdf,application/pdf" multiple hidden></label>
      <div id="tbPrev"></div><div id="tbLista"><p>Carregando…</p></div><div class="tb-add" id="tbAdd"></div></div>
    <div class="panel largo" data-sec="metas" id="mtPainel"><h3>Metas do mês</h3><div id="mtCorpo"><p>Carregando…</p></div></div>`;
  [...v.children].forEach(pn => {
    if (!pn.classList.contains("panel")){ pn.classList.add("largo", "adm-extra"); corpo.appendChild(pn); return; }
    const t = (pn.querySelector("h3") || {}).textContent || "";
    pn.dataset.sec = SEC_DE[t.trim()] || "sistema";
    if (/Conferir|Colaboradores/.test(t)) pn.classList.add("largo");
    corpo.appendChild(pn);
  });
  const nav = document.createElement("nav"); nav.className = "adm-nav";
  nav.innerHTML = `<span class="tit">PAINEL DO ADMINISTRADOR</span>` +
    SECOES.map(([k, ic, t]) => `<button data-s="${k}">${svg(ic)}${t}</button>`).join("") +
    `<span class="sep"></span><button data-ir2="comp">${svg("pix")}Comprovantes PIX</button><button data-ir2="rede">${svg("rede")}Vendas da rede</button><button data-ir2="comb">${svg("bomba")}Combustível</button><button data-ir2="home">${svg("casa")}Voltar ao início</button>`;
  v.prepend(nav); v.appendChild(corpo);
  nav.querySelectorAll("[data-s]").forEach(b => b.onclick = () => mostraSecao(b.dataset.s));
  const arq = document.getElementById("imArq"), drop = document.getElementById("imDrop");
  arq.onchange = () => { if (arq.files[0]) imLer(arq.files[0]); arq.value = ""; };
  drop.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("sobre"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("sobre"));
  drop.addEventListener("drop", e => { e.preventDefault(); drop.classList.remove("sobre"); if (e.dataTransfer.files[0]) imLer(e.dataTransfer.files[0]); });
  const tba = document.getElementById("tbArq"), tbd = document.getElementById("tbDrop");
  tba.onchange = () => { if (tba.files.length) tbArquivos(tba.files, document.getElementById("tbPrev")); tba.value = ""; };
  tbd.addEventListener("dragover", e => { e.preventDefault(); tbd.classList.add("sobre"); });
  tbd.addEventListener("dragleave", () => tbd.classList.remove("sobre"));
  tbd.addEventListener("drop", e => { e.preventDefault(); tbd.classList.remove("sobre"); if (e.dataTransfer.files.length) tbArquivos(e.dataTransfer.files, document.getElementById("tbPrev")); });
  nav.querySelector('[data-ir2="comp"]').onclick = () => { const b = document.getElementById("cpAbrirAdmin"); if (b) b.click(); else irPara("comp"); };
  nav.querySelector('[data-ir2="rede"]').onclick = () => irPara("rede");
  nav.querySelector('[data-ir2="comb"]').onclick = () => irPara("comb");
  nav.querySelector('[data-ir2="home"]').onclick = () => irPara("home");
}
function mostraSecao(k){
  secAtual = k; try{ localStorage.setItem("fmp_adm_sec", k); }catch(e){}
  const v = document.getElementById("viewAdmin");
  v.querySelectorAll("[data-sec]").forEach(pn => pn.classList.toggle("fora", pn.dataset.sec !== k));
  v.querySelectorAll(".adm-nav [data-s]").forEach(b => b.classList.toggle("on", b.dataset.s === k));
  const sx = SECOES.find(x => x[0] === k) || SECOES[0];
  document.getElementById("admTit").textContent = sx[2]; document.getElementById("admSub").textContent = sx[3];
  const nb = v.querySelector(`.adm-nav [data-s="${k}"]`); if (nb && nb.scrollIntoView && innerWidth < 900) nb.scrollIntoView({inline: "center", block: "nearest"});
  if (k === "metas") abreMetas();
  if (k === "importar") imHistorico();
  if (k === "campanha") tbAdmin(null);
  window.scrollTo(0, 0);
}
if (typeof openAdmin === "function"){
  const oaAnt = openAdmin;
  window.openAdmin = openAdmin = function(){ oaAnt(); if (!SESSION || !SESSION.admin) return; atual = "viewAdmin"; document.body.classList.add("adm"); montaPainel(); mostraSecao(secAtual); };
}

/* ---------- importar relatórios ---------- */
const LOJAS6 = ["Valença","Novo Oriente","Pimenteiras","Inhuma","Ipiranga","Elesbão Veloso"];
let IMP = null;
const numBR = t => { t = String(t || "").replace(/R\$|\s/g, "").trim(); if (!t || t === "—" || t === "-") return null; const n = Number(t.replace(/\./g, "").replace(",", ".")); return isFinite(n) ? n : null; };
const normLoja = t => { const a = String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  return LOJAS6.find(l => { const b = l.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); return a === b || a.startsWith(b.split(" ")[0]) && b.split(" ")[0].length > 4; }) || null; };
function imHoras(sub, ano, mesFim, diaFim){
  // procura "dd/mm (HHhMM)", "dd/mm HHhMM" ou só "HHhMM"; o que vier depois de "Elesb" vale para Elesbão
  const re = /(?:(\d{2})\/(\d{2})\s*\(?\s*)?(\d{1,2})h(\d{2})/g; let m, ult = 0, geral = null, eles = null;
  while ((m = re.exec(sub))){
    const antes = sub.slice(ult, m.index); ult = re.lastIndex;
    const d = m[1] || diaFim, me = m[2] || mesFim;
    const iso = `${ano}-${me}-${d}T${String(m[3]).padStart(2, "0")}:${m[4]}:00-03:00`;
    if (/elesb/i.test(antes)){ if (!eles) eles = iso; } else if (!geral) geral = iso;
  }
  return {geral, eles: eles || geral};
}
function imParseVendas(html, nome){
  const doc = new DOMParser().parseFromString(html, "text/html");
  const sub = (doc.querySelector(".subtitle") || {}).textContent || "";
  const per = sub.match(/Per[ií]odo:\s*(\d{2})\/(\d{2})\/(\d{4})\s*a\s*(\d{2})\/(\d{2})\/(\d{4})/i);
  if (!per) throw new Error("Não encontrei o período no relatório (ex.: “Período: 01/12/2026 a 02/12/2026”).");
  const periodo = `${per[6]}-${per[5]}`, h = imHoras(sub, per[6], per[5], per[4]);
  const lojas = [], vend = [], avisos = [];
  doc.querySelectorAll(".tab[data-target]").forEach(tab => {
    const loja = normLoja(tab.textContent); const pn = doc.getElementById(tab.dataset.target);
    if (!pn) return; if (!loja){ avisos.push(`Aba “${tab.textContent.trim()}” não é uma das 6 lojas — ignorada.`); return; }
    const ts = loja === "Elesbão Veloso" ? h.eles : h.geral;
    const kv = [...pn.querySelectorAll(".kpi-row .kpi")].map(k => [((k.querySelector(".kpi-label") || {}).textContent || "").toLowerCase(), (k.querySelector(".kpi-value") || {}).textContent]);
    const kpi = rx => { const f = kv.find(([l]) => rx.test(l)); return f ? numBR(f[1]) : null; };
    let meta = null; pn.querySelectorAll(".goal-item").forEach(g => { if (/^meta$/i.test(((g.querySelector(".goal-label") || {}).textContent || "").trim())) meta = numBR((g.querySelector(".goal-value") || {}).textContent); });
    const hd = [...pn.querySelectorAll("thead th")].map(t => t.textContent.trim().toLowerCase());
    const col = rx => hd.findIndex(x => rx.test(x));
    const ci = {nome: col(/funcion/), pu: col(/^und\.?\s*perf/), ptk: col(/^tk\.?\s*med/), pvd: col(/perfumaria/), gen: col(/gen[eé]rico/), geral: col(/total\s*vd/), ttk: col(/total\s*tk/), tu: col(/total\s*und/)};
    if (ci.nome < 0 || ci.geral < 0) throw new Error(`A tabela da loja ${loja} não tem as colunas esperadas (Funcionário / total vd. líq).`);
    let soma = 0;
    pn.querySelectorAll("tbody tr").forEach(tr => {
      const td = [...tr.children].map(c => c.textContent.trim()); const g = i => i >= 0 ? td[i] : null;
      if (!g(ci.nome)) return;
      const v = {loja, nome: g(ci.nome), geral: numBR(g(ci.geral)) || 0, genericos: numBR(g(ci.gen)), perf_und: numBR(g(ci.pu)), perf_tk: numBR(g(ci.ptk)), perf_vd: numBR(g(ci.pvd)), total_tk: numBR(g(ci.ttk)), total_und: numBR(g(ci.tu)), atualizado_em: ts};
      soma += v.geral; vend.push(v);
    });
    const vendido = kpi(/venda\s*l[ií]q/) ?? soma;
    if (Math.abs(vendido - soma) > 1) avisos.push(`${loja}: total da loja (${brl(vendido)}) diferente da soma dos vendedores (${brl(soma)}).`);
    lojas.push({loja, meta, vendido, unidades: kpi(/unidades/), vendedores: kpi(/vendedores/) ?? pn.querySelectorAll("tbody tr").length, atualizado_em: ts, n: pn.querySelectorAll("tbody tr").length});
  });
  if (!lojas.length) throw new Error("Não encontrei as lojas no arquivo. É o relatório de vendas por vendedor?");
  const falta = LOJAS6.filter(l => !lojas.some(x => x.loja === l)); if (falta.length) avisos.push("Lojas que não vieram no relatório: " + falta.join(", ") + ".");
  if (!h.geral) avisos.push("Não achei o horário de atualização no relatório — vou usar a hora de agora.");
  return {tipo: "vendas", arquivo: nome, periodo, inicio: `${per[1]}/${per[2]}`, fim: `${per[4]}/${per[5]}`, lojas, vend, avisos, horas: h};
}
async function imParsePrecos(file){
  const linhas = await pdfToLines(file);
  if (!linhas.some(l => /ALTERA[CÇ][AÃ]O\s+NO\s+PRE[CÇ]O/i.test(l))) throw new Error("Esse PDF não parece o relatório “Alteração no preço de venda” do Linx.");
  const per = (linhas.find(l => /\d{2}\/\d{2}\/\d{4}.*\d{2}\/\d{2}\/\d{4}/.test(l)) || "").replace(/\s+/g, " ").match(/(\d{2}\/\d{2}\/\d{4})\D.*?(\d{2}\/\d{2}\/\d{4})/);
  const itens = [];
  linhas.forEach(l => {
    const t = l.replace(/\s+/g, " ").trim();
    const m = t.match(/^(\d{2}\/\d{2}\/\d{2})\s+(\d{2}:\d{2})\s+(\d{4,14})\s+(.+?)\s+((?:\d{1,3}\.)*\d+,\d{2})\s+((?:\d{1,3}\.)*\d+,\d{2})(?:\s+(.*))?$/);
    if (m) itens.push({quando: m[1] + " " + m[2], k: normCode(m[3]) || m[3], c: m[3], d: m[4].trim(), antes: numBR(m[5]), p: numBR(m[6]), usuario: (m[7] || "").trim()});
  });
  if (!itens.length) throw new Error("Não encontrei produtos no relatório de alteração de preços.");
  const ult = {}; itens.forEach(i => ult[i.k] = i);   // vale a última alteração de cada produto
  const lista = Object.values(ult).map(i => ({...i, naBase: !!DB.items[i.k], baseAntes: DB.items[i.k] ? DB.items[i.k].p : null}));
  return {tipo: "precos", arquivo: file.name, periodo: per ? per[1] + " a " + per[2] : "", itens: lista, linhas: itens.length,
    avisos: lista.filter(i => i.p >= i.antes * 3 && i.antes > 1).map(i => `${i.d}: preço subiu muito (${brl(i.antes)} → ${brl(i.p)}). Confira.`)};
}
async function imLer(file){
  const el = document.getElementById("imPrev"); IMP = null;
  el.innerHTML = `<div class="im-res"><p>Lendo ${esc(file.name)}…</p></div>`;
  try{
    if (/\.pdf$/i.test(file.name) || file.type === "application/pdf"){
      const t = await tbLerPdf(file).catch(() => null);
      if (t) return tbPreview([t], el);
      IMP = await imParsePrecos(file);
    }
    else if (/\.html?$/i.test(file.name) || /html/.test(file.type)) IMP = imParseVendas(await file.text(), file.name);
    else throw new Error("Formato não reconhecido. Envie o relatório de vendas (.html) ou a alteração de preços (.pdf).");
  }catch(e){ el.innerHTML = `<div class="im-res"><h4>Não deu para importar</h4><div class="im-aviso">${esc(e.message || e)}</div><p>Nada foi gravado.</p></div>`; return; }
  imMostra();
}
function imMostra(){
  const el = document.getElementById("imPrev"), I = IMP;
  const av = (I.avisos || []).map(a => `<div class="im-aviso">⚠️ ${esc(a)}</div>`).join("");
  if (I.tipo === "vendas"){
    const tot = I.lojas.reduce((a, l) => a + l.vendido, 0), hora = iso => iso ? quando(iso) : "agora";
    el.innerHTML = `<div class="im-res"><h4>Relatório de vendas · ${mesAno(I.periodo)}</h4>
      <p>${esc(I.arquivo)} · período ${I.inicio} a ${I.fim} · atualizado ${hora(I.horas.geral)}${I.horas.eles && I.horas.eles !== I.horas.geral ? ` (Elesbão ${hora(I.horas.eles)})` : ""}</p>${av}
      <div class="im-scroll"><table class="im-tab"><tr><th>Loja</th><th style="text-align:right">Vendido</th><th style="text-align:right">Vend.</th><th style="text-align:right">Meta no relatório</th></tr>
      ${I.lojas.map(l => `<tr><td>${esc(l.loja)}</td><td class="n">${brl(l.vendido)}</td><td class="n">${l.n}</td><td class="n">${l.meta ? brl(l.meta) : "—"}</td></tr>`).join("")}
      <tr class="tot"><td>Rede</td><td class="n">${brl(tot)}</td><td class="n">${I.vend.length}</td><td></td></tr></table></div>
      <p style="margin-top:8px">Se a loja já tem meta lançada no app, ela continua valendo.</p>
      <div class="im-acoes"><button class="im-ok" id="imOk">Confirmar importação</button><button class="im-canc" id="imCanc">Cancelar</button></div></div>`;
  } else {
    const subiu = i => i.p > i.antes;
    el.innerHTML = `<div class="im-res"><h4>Alteração de preços · ${I.itens.length} produto(s)</h4>
      <p>${esc(I.arquivo)}${I.periodo ? " · " + esc(I.periodo) : ""}${I.linhas > I.itens.length ? ` · ${I.linhas - I.itens.length} alteração(ões) repetida(s): vale a última` : ""}</p>${av}
      ${DB.source === "local-import" ? `<div class="im-aviso">⚠️ Este aparelho tem alterações na base que ainda não foram publicadas. Ao importar, a base daqui será recarregada da nuvem.</div>` : ""}
      <div class="im-scroll"><table class="im-tab"><tr><th>Produto</th><th style="text-align:right">Antes</th><th style="text-align:right">Agora</th></tr>
      ${I.itens.map(i => `<tr><td>${esc(i.d)}<br><small style="color:var(--muted)">${esc(i.c)}${i.naBase ? "" : " · novo na base"}</small></td><td class="n">${brl(i.antes)}</td><td class="n ${subiu(i) ? "up" : "dn"}">${brl(i.p)}</td></tr>`).join("")}</table></div>
      <div class="im-acoes"><button class="im-ok" id="imOk">Aplicar ${I.itens.length} preço(s)</button><button class="im-canc" id="imCanc">Cancelar</button></div></div>`;
  }
  document.getElementById("imCanc").onclick = () => { IMP = null; el.innerHTML = ""; };
  document.getElementById("imOk").onclick = imGrava;
}
async function imGrava(){
  const I = IMP, b = document.getElementById("imOk"), el = document.getElementById("imPrev"); if (!I) return;
  b.disabled = true; b.textContent = "Gravando…";
  try{
    if (I.tipo === "vendas"){
      const r = await rpc("admin_importar_vendas", {p_token: SESSION.token, p_periodo: I.periodo, p_lojas: I.lojas.map(({n, ...l}) => l), p_vendedores: I.vend, p_arquivo: I.arquivo});
      const nv = (r.nao_vinculados || []);
      el.innerHTML = `<div class="im-res"><h4>✅ Vendas de ${mesNome(I.periodo)} importadas</h4><p>${r.lojas} lojas · ${r.vendedores} vendedores · ${brl(Number(r.total))}. Os colaboradores já veem os números novos.</p>
        ${nv.length ? `<details class="im-aviso"><summary>${nv.length} nome(s) do relatório sem colaborador vinculado — toque para ver</summary><p style="margin:6px 0 0;color:inherit">${nv.map(x => esc(x.nome) + " (" + esc(x.loja) + ")").join(", ")}.<br>Vincule em Colaboradores → Perfil e Linx.</p></details>` : ""}</div>`;
      VENDAS = null; REDE = null; AV.vendasAt = undefined; try{ carregaVendas(); }catch(e){}
    } else {
      const r = await rpc("admin_alterar_precos", {p_token: SESSION.token, p_itens: I.itens.map(i => ({k: i.k, d: i.d, p: i.p})), p_arquivo: I.arquivo});
      try{ const base = await rpc("get_base", {p_token: SESSION.token}); DB = fromJSON(base); DB.source = "nuvem"; await idbSet(LS_KEY, DB); renderAdmin(); renderMeta(); }catch(e){}
      el.innerHTML = `<div class="im-res"><h4>✅ Preços aplicados</h4><p>${r.atualizados} produto(s) atualizado(s)${r.novos ? ` e ${r.novos} cadastrado(s)` : ""}. Os colaboradores recebem a base nova ao abrir o app.</p></div>`;
    }
    IMP = null; imHistorico();
  }catch(e){ b.disabled = false; b.textContent = "Tentar de novo"; el.querySelector(".im-res").insertAdjacentHTML("beforeend", `<div class="im-aviso">⚠️ ${esc(msgErro(e))} — nada foi gravado.</div>`); }
}
async function imHistorico(){
  const el = document.getElementById("imHist"); if (!el) return;
  try{
    const L = await rpc("admin_importacoes", {p_token: SESSION.token});
    el.innerHTML = !L.length ? `<p>Nenhuma importação feita pelo app ainda.</p>` : L.map(x => `<div class="im-hist"><div><b>${x.tipo === "vendas" ? "Vendas · " + mesAno(x.periodo) : x.tipo === "tabloide" ? "Tabloide · " + esc(x.resumo.tabloide || "") : "Alteração de preços"}</b><small>${esc(x.arquivo || "")}</small></div>
      <div style="text-align:right">${x.tipo === "vendas" ? brl(Number(x.resumo.total || 0)) + " · " + (x.resumo.vendedores || 0) + " vend." : x.tipo === "tabloide" ? (x.resumo.produtos || 0) + " produtos" : (x.resumo.atualizados || 0) + " atualizados" + (x.resumo.novos ? " · " + x.resumo.novos + " novos" : "")}<small>${esc(quando(x.em))} · ${esc(x.por || "")}</small></div></div>`).join("");
  }catch(e){ el.innerHTML = `<p>${esc(msgErro(e))}</p>`; }
}

/* ---------- metas das lojas ---------- */
let MT = null, mtPer = null, mtOrig = {};
const somaMes = (per, n) => { const [a, m] = per.split("-").map(Number); const d = new Date(a, m - 1 + n, 1); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); };
const centavos = v => v == null || v === "" ? "" : String(Math.round(Number(v) * 100));
const fmtCent = d => { d = String(d || "").replace(/\D/g, "").replace(/^0+/, ""); if (!d) return ""; d = d.padStart(3, "0"); const int = d.slice(0, -2), dec = d.slice(-2); return Number(int).toLocaleString("pt-BR") + "," + dec; };
const valorCampo = inp => { const d = inp.value.replace(/\D/g, ""); return d ? Number(d) / 100 : 0; };
async function abreMetas(per){
  mtPer = per || mtPer || perAtual();
  const el = document.getElementById("mtCorpo"); if (!el) return;
  el.innerHTML = `<p>Carregando…</p>`;
  try{ MT = await rpc("admin_metas", {p_token: SESSION.token, p_periodo: mtPer}); }
  catch(e){ el.innerHTML = `<div class="aviso">${esc(msgErro(e))}</div>`; return; }
  mtOrig = {};
  const at = perAtual(), opc = [somaMes(at, -1), at, somaMes(at, 1)];
  const nomeM = p => MESES[+p.split("-")[1] - 1].replace(/^./, c => c.toUpperCase()) + (p.slice(0, 4) !== at.slice(0, 4) ? "/" + p.slice(2, 4) : "");
  el.innerHTML = `<div class="mt-top"><div class="mt-meses">${opc.map(p => `<button class="${p === mtPer ? "on" : ""}" data-p="${p}">${nomeM(p)}${p === at ? " · atual" : ""}</button>`).join("")}</div>
      <div class="mt-acoes"><button id="mtCopia">Copiar mês passado</button>
      <span class="mt-pct">Mês passado +<input id="mtPct" inputmode="decimal" value="5">%<button id="mtAplica">Aplicar</button></span></div></div>
    <div class="mt-grid">${MT.lojas.map(l => {
      const ref = l.meta_anterior ? `${MESC[+MT.anterior.split("-")[1] - 1].replace(/^./, c => c.toUpperCase())}: R$ ${curto(Number(l.meta_anterior))}${l.vendido_anterior ? " · bateu " + pct(l.vendido_anterior / l.meta_anterior) : ""}<button data-usa="${esc(l.loja)}">usar</button>` : `Sem meta em ${mesNome(MT.anterior)}`;
      mtOrig[l.loja] = centavos(l.meta);
      return `<div class="mt-card" data-l="${esc(l.loja)}"><b>${esc(l.loja)}</b>
        <label class="mt-campo"><span>R$</span><input inputmode="numeric" autocomplete="off" placeholder="0,00" value="${fmtCent(centavos(l.meta))}" aria-label="Meta ${esc(l.loja)}"></label>
        <div class="mt-ref">${ref}${l.vendido ? `<br>Vendido: R$ ${curto(Number(l.vendido))}` : ""}</div></div>`; }).join("")}</div>
    <div class="mt-rod"><div><small>Meta da rede em ${mesNome(mtPer)}</small><b id="mtTotal">—</b></div>
      <button class="mt-salvar" id="mtSalvar" disabled>Salvar metas</button></div>`;
  el.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { if (mtSujo() && !confirm("Há metas não salvas. Trocar de mês mesmo assim?")) return; abreMetas(b.dataset.p); });
  el.querySelectorAll(".mt-campo input").forEach(inp => {
    inp.addEventListener("input", () => { inp.value = fmtCent(inp.value).slice(0, 18); const n = inp.value.length; try{ inp.setSelectionRange(n, n); }catch(e){} mtAtualiza(); });
    inp.addEventListener("focus", () => setTimeout(() => { const n = inp.value.length; try{ inp.setSelectionRange(n, n); }catch(e){} }, 0));
  });
  const ant = l => (MT.lojas.find(x => x.loja === l) || {}).meta_anterior;
  const poe = (loja, v) => { const i = el.querySelector(`.mt-card[data-l="${CSS.escape(loja)}"] input`); if (i){ i.value = v ? fmtCent(centavos(v)) : ""; } };
  el.querySelectorAll("[data-usa]").forEach(b => b.onclick = () => { poe(b.dataset.usa, ant(b.dataset.usa)); mtAtualiza(); });
  document.getElementById("mtCopia").onclick = () => { MT.lojas.forEach(l => poe(l.loja, l.meta_anterior)); mtAtualiza(); };
  document.getElementById("mtAplica").onclick = () => {
    const p = Number(String(document.getElementById("mtPct").value).replace(",", ".")) || 0;
    MT.lojas.forEach(l => l.meta_anterior && poe(l.loja, Math.round(l.meta_anterior * (1 + p / 100) / 100) * 100)); mtAtualiza();
  };
  document.getElementById("mtSalvar").onclick = salvaMetas;
  mtAtualiza();
}
function mtSujo(){ return [...document.querySelectorAll("#mtCorpo .mt-card")].some(c => (c.querySelector("input").value.replace(/\D/g, "").replace(/^0+/, "")) !== (mtOrig[c.dataset.l] || "")); }
function mtAtualiza(){
  let tot = 0;
  document.querySelectorAll("#mtCorpo .mt-card").forEach(c => { const i = c.querySelector("input"); tot += valorCampo(i);
    c.classList.toggle("mudou", i.value.replace(/\D/g, "").replace(/^0+/, "") !== (mtOrig[c.dataset.l] || "")); });
  const t = document.getElementById("mtTotal"); if (t) t.textContent = tot ? brl(tot) : "—";
  const b = document.getElementById("mtSalvar"); if (b){ b.disabled = !mtSujo(); b.textContent = b.disabled ? "Metas salvas" : "Salvar metas"; }
}
async function salvaMetas(){
  const b = document.getElementById("mtSalvar"); b.disabled = true; b.textContent = "Salvando…";
  const metas = {};
  document.querySelectorAll("#mtCorpo .mt-card").forEach(c => { metas[c.dataset.l] = valorCampo(c.querySelector("input")); });
  try{
    await rpc("admin_salvar_metas", {p_token: SESSION.token, p_periodo: mtPer, p_metas: metas});
    toast(`Metas de ${mesNome(mtPer)} salvas. Já aparecem para os colaboradores.`);
    REDE = null; VENDAS = null; await abreMetas(mtPer);
    try{ carregaVendas && carregaVendas(); }catch(e){}
  }catch(e){ toast(msgErro(e)); b.disabled = false; b.textContent = "Salvar metas"; }
}

/* ---------- meses anteriores ---------- */
let HIST = null, histEsc = null, histMet = "geral", histSel = -1;
function variacao(M, i, met){
  if (i < 1) return `<span class="gvar eq">Primeiro mês registrado</span>`;
  const a = Number(M[i - 1][met] || 0), b = Number(M[i][met] || 0);
  if (!a) return `<span class="gvar eq">Sem comparação</span>`;
  const d = (b - a) / a, cls = Math.abs(d) < .005 ? "eq" : d > 0 ? "up" : "dn";
  return `<span class="gvar ${cls}">${cls === "up" ? "▲" : cls === "dn" ? "▼" : "="} ${pct(Math.abs(d))} vs ${MESC[+M[i - 1].periodo.split("-")[1] - 1]}</span>`;
}
const curto = v => v >= 1e6 ? (v / 1e6).toLocaleString("pt-BR", {maximumFractionDigits: 2}) + " mi" : v >= 1e3 ? (v / 1e3).toLocaleString("pt-BR", {maximumFractionDigits: 1}) + " mil" : int(Math.round(v));
function grafico(M, sel, met, comMeta, mini){
  const max = Math.max(1, ...M.map(x => Number(x[met] || 0)), ...(comMeta ? M.map(x => Number(x.meta || 0)) : [0]));
  return `<div class="graf" style="${mini ? "height:120px" : ""}">` + M.map((x, i) => {
    const v = Number(x[met] || 0), h = Math.max(3, v / max * 100), ok = comMeta && x.meta && Number(x.geral) >= Number(x.meta);
    const mt = comMeta && met === "geral" && x.meta ? `<span class="mt" style="bottom:${(Number(x.meta) / max * 100) / h * 100}%"></span>` : "";
    const parcial = x.periodo === perAtual();
    return `<button class="col ${i === sel ? "on" : ""} ${ok ? "ok" : ""}" data-g="${i}" aria-label="${mesAno(x.periodo)}">
      ${visivel || mini ? `<span class="vt" style="${i === sel ? "color:var(--ink)" : ""}">${curto(v)}</span>` : ""}
      <span class="bar" style="height:${h}%;animation-delay:${i * 40}ms">${mt}</span><small>${MESC[+x.periodo.split("-")[1] - 1]}${parcial ? "*" : ""}</small></button>`;
  }).join("") + `</div>`;
}
function escolhasHist(){
  const p = perfil();
  if (p === "vendedor") return [];
  if (p === "gerente") return [["", "Minha loja"], ["eu", "Minhas vendas"]];
  return [["*", "Rede"]].concat(LOJAS.map(l => [l, l.replace(" Veloso", "")]));
}
async function abreHist(esc){
  show("viewHist");
  const p = perfil(), E = escolhasHist();
  if (esc !== undefined) histEsc = esc; else if (histEsc === null) histEsc = E.length ? E[0][0] : "";
  histSel = -1;
  document.getElementById("hiPapel").textContent = (nomePerfil(p) + (p === "admin" ? "" : " · " + (SESSION.loja || ""))).toUpperCase();
  const ch = document.getElementById("hiEsc");
  ch.classList.toggle("hidden", !E.length);
  ch.innerHTML = E.map(([k, t]) => `<button class="${k === histEsc ? "on" : ""}" data-k="${esc_(k)}">${esc_(t)}</button>`).join("");
  ch.querySelectorAll("[data-k]").forEach(b => b.onclick = () => abreHist(b.dataset.k));
  document.getElementById("hiCard").innerHTML = `<div class="vazio">Carregando…</div>`; document.getElementById("hiLista").innerHTML = "";
  try{ HIST = await rpc("vendas_historico", {p_token: SESSION.token, p_loja: histEsc || null, p_nome: null}); }
  catch(e){ document.getElementById("hiCard").innerHTML = `<div class="vazio">${esc_(msgErro(e))}</div>`; return; }
  pintaHist();
}
const esc_ = t => esc(t);
function pintaHist(){
  const M = (HIST && HIST.meses) || [], pessoa = !!HIST.nome, rede = HIST.loja === "*";
  if (histSel < 0 || histSel >= M.length) histSel = M.length - 1;
  document.getElementById("hiOlho").innerHTML = svg(visivel ? "olhoX" : "olho");
  document.getElementById("hiSub").textContent = pessoa ? (HIST.nome + " · Loja " + HIST.loja) : rede ? "Toda a rede · 6 lojas" : "Loja " + HIST.loja;
  if (!M.length){
    document.getElementById("hiCard").innerHTML = `<div class="vazio">${perfil() === "vendedor" && !HIST.nome ? "Seus números ainda não estão ligados ao relatório de vendas. Peça ao administrador para vincular seu nome do Linx." : "Ainda não há meses importados."}</div>`;
    return;
  }
  const x = M[histSel], v = Number(x[histMet] || 0), comMeta = !pessoa;
  const metaTxt = comMeta && x.meta ? (Number(x.geral) >= Number(x.meta) ? `<span class="bmeta ok">✓ Bateu a meta</span>` : `<span class="bmeta no">${pct(Number(x.geral) / Number(x.meta))} da meta</span>`) : "";
  document.getElementById("hiCard").innerHTML = `
    <div class="cab"><span>${mesAno(x.periodo)}${x.periodo === perAtual() ? " · parcial" : ""}</span>
      <div class="seg"><button class="${histMet === "geral" ? "on" : ""}" data-met="geral">Geral</button><button class="${histMet === "genericos" ? "on" : ""}" data-met="genericos">Genéricos</button></div></div>
    <div class="big" style="margin-top:8px">${visivel ? brl(v) : OCULTO}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${variacao(M, histSel, histMet)}${histMet === "geral" ? metaTxt : ""}</div>
    ${grafico(M, histSel, histMet, comMeta, false)}
    <div class="legg"><span><i style="background:var(--red)"></i>Mês escolhido</span>${comMeta ? `<span><i style="background:#118A3E"></i>Bateu a meta</span><span><i style="border-top:2px dashed var(--ink);height:0;border-radius:0;opacity:.5"></i>Meta</span>` : ""}${M.some(m => m.periodo === perAtual()) ? "<span>* mês em andamento</span>" : ""}</div>`;
  const card = document.getElementById("hiCard");
  card.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { histSel = +b.dataset.g; pintaHist(); });
  card.querySelectorAll("[data-met]").forEach(b => b.onclick = () => { histMet = b.dataset.met; pintaHist(); });
  const podeRank = !pessoa && !rede;
  document.getElementById("hiLista").innerHTML = M.map((m, i) => ({m, i})).reverse().map(({m, i}) => {
    const val = Number(m[histMet] || 0);
    const mb = comMeta && histMet === "geral" && m.meta ? (Number(m.geral) >= Number(m.meta) ? `<span class="bmeta ok">✓ Meta</span>` : `<span class="bmeta no">${pct(Number(m.geral) / Number(m.meta))}</span>`) : "";
    let vr = "";
    if (i > 0 && Number(M[i - 1][histMet])){ const d = (val - M[i - 1][histMet]) / M[i - 1][histMet]; vr = `<span style="color:${d >= 0 ? "var(--ok)" : "#B42318"};font-weight:700">${d >= 0 ? "▲" : "▼"} ${pct(Math.abs(d))}</span>`; }
    return `<button class="hrow ${i === histSel ? "on" : ""}" data-h="${i}"><span><b>${mesAno(m.periodo)}</b><small>${vr}${vr && podeRank ? " · " : ""}${podeRank ? "toque para ver o ranking" : ""}</small></span>
      <span class="d"><b>${visivel ? brl(val) : OCULTO}</b><br>${mb}</span></button>`;
  }).join("");
  document.querySelectorAll("#hiLista [data-h]").forEach(b => b.onclick = () => {
    const i = +b.dataset.h;
    if (podeRank && i === histSel) return abreRanking(HIST.loja, M[i].periodo);
    histSel = i; pintaHist(); window.scrollTo({top: 0, behavior: "smooth"});
  });
}
document.getElementById("hiOlho").onclick = () => { visivel = !visivel; pintaHist(); };

/* ---------- painel: perfil e nome no Linx ---------- */
let NOMES_LINX = null;
colabCard = function(c){
  const p = c.perfil || (c.admin ? "admin" : "vendedor");
  const cor = {admin:"background:#1B1B1F;color:#fff", gerente:"background:#FFF4CC;color:var(--red-dark)", vendedor:"background:#EEF2FF;color:#3730A3"}[p];
  return `<div class="cb ${c.ativo ? "" : "inativo"}">
    <div class="top"><b>${esc(c.nome)}</b><span class="pill-on" style="${cor}">${nomePerfil(p).toUpperCase()}</span><span class="${c.ativo ? "pill-on" : "pill-off"}">${c.ativo ? "ATIVO" : "DESATIVADO"}</span></div>
    <div class="user">@${esc(c.usuario)} · Linx: ${c.nome_linx ? esc(c.nome_linx) : '<span style="color:var(--red)">não vinculado</span>'}</div>
    <div class="acts">
      <button class="mini" data-pw="${c.id}">Senha</button>
      <button class="mini" data-pf="${c.id}">Perfil e Linx</button>
      ${c.id && SESSION.usuario !== c.usuario ? `<button class="mini ${c.ativo ? "red" : ""}" data-tg="${c.id}" data-on="${c.ativo ? 0 : 1}">${c.ativo ? "Desativar" : "Reativar"}</button>` : ""}
    </div></div>`;
};
const bindAnt = bindColabs;
bindColabs = function(box){
  bindAnt(box);
  box.querySelectorAll("[data-pf]").forEach(b => b.onclick = () => editaPerfil(+b.dataset.pf));
};
async function editaPerfil(id){
  const c = (window.__colabs || []).find(x => x.id === id); if (!c) return;
  if (!NOMES_LINX){ try{ NOMES_LINX = await rpc("admin_nomes_linx", {p_token: SESSION.token}); }catch(e){ NOMES_LINX = {}; } }
  const p = c.perfil || (c.admin ? "admin" : "vendedor");
  const nomes = (NOMES_LINX[c.loja] || []).slice().sort((a, b) => a.localeCompare(b, "pt-BR"));
  if (c.nome_linx && !nomes.includes(c.nome_linx)) nomes.unshift(c.nome_linx);
  const d = document.getElementById("dialog");
  d.innerHTML = `<form class="box" id="pfForm"><h3>${esc(c.nome)}</h3><p>Loja ${esc(c.loja || "—")} · @${esc(c.usuario)}</p>
    <label style="font-size:13px;font-weight:600">Perfil</label>
    <select id="pfPerfil" class="search" style="width:100%;margin:6px 0 12px;padding:12px;border-radius:12px;font-size:15px">
      ${["vendedor","gerente","admin"].map(x => `<option value="${x}" ${x === p ? "selected" : ""}>${nomePerfil(x)}</option>`).join("")}</select>
    <label style="font-size:13px;font-weight:600">Nome no relatório do Linx</label>
    <select id="pfLinx" class="search" style="width:100%;margin:6px 0 4px;padding:12px;border-radius:12px;font-size:15px">
      <option value="">Não vinculado</option>${nomes.map(n => `<option ${n === c.nome_linx ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>
    <p style="font-size:12px;margin:4px 0 12px">Gerente vê o ranking só da loja dele. Administrador vê tudo e gerencia o app.</p>
    <div id="pfMsg"></div>
    <div class="row" style="margin-top:0"><button type="button" class="bigbtn btn-ghost" id="pfCancel" style="font-size:15px;padding:12px">Cancelar</button>
    <button class="bigbtn btn-red" style="font-size:15px;padding:12px">Salvar</button></div></form>`;
  d.classList.remove("hidden");
  document.getElementById("pfCancel").onclick = () => d.classList.add("hidden");
  document.getElementById("pfForm").onsubmit = async e => {
    e.preventDefault();
    try{
      await rpc("admin_definir_perfil", {p_token: SESSION.token, p_id: id, p_perfil: document.getElementById("pfPerfil").value, p_nome_linx: document.getElementById("pfLinx").value});
      d.classList.add("hidden"); toast("Perfil salvo."); renderColabs();
    }catch(err){ document.getElementById("pfMsg").innerHTML = `<div class="msg err">${esc(msgErro(err))}</div>`; }
  };
}

/* ---------- v6: cabeçalho fixo · tabloides de promoção · promoções ativas · aviso de atualização ---------- */
document.head.insertAdjacentHTML("beforeend", `<style id="promoCss">
  header{position:-webkit-sticky;position:sticky;top:0;z-index:30}
  .adm-nav{top:var(--hdr-h,0px);z-index:8}
  @media (min-width:900px){ .adm-nav{top:calc(var(--hdr-h,0px) + 16px);max-height:calc(100vh - var(--hdr-h,0px) - 32px);overflow-y:auto!important;overscroll-behavior:contain;scrollbar-width:thin} }
  #gaveta{top:var(--hdr-h,0px)} #gaveta nav{overscroll-behavior:contain}
  body:not(.na-home) #gaveta nav{padding-top:18px;border-radius:0 26px 26px 0}
  #viewPromo{max-width:560px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot));width:100%;box-sizing:border-box;min-width:0}
  .pr-busca{display:flex;align-items:center;gap:10px;background:var(--card);border-radius:18px;padding:0 16px;margin:0 0 12px;transition:background .45s}
  .pr-busca svg{width:20px;height:20px;color:var(--muted);flex:none}
  .pr-busca input{flex:1;min-width:0;border:0;background:none;padding:14px 0;font-family:inherit;font-size:15px;color:var(--ink);outline:none}
  .pr-g{background:var(--card);border-radius:24px;margin-bottom:10px;overflow:hidden;transition:background .45s}
  .pr-g .loja-h{background:none;border-radius:0;padding:16px 18px;color:var(--ink);letter-spacing:.02em}
  .pr-g .loja-h .ic{width:36px;height:36px;border-radius:18px;background:#FDECEC;color:var(--red);display:grid;place-items:center;flex:none}
  .pr-g .loja-h .ic svg{width:18px;height:18px}
  body.escuro .pr-g .loja-h .ic{background:#3A1012;color:#FF6B70}
  .pr-g .loja-h .qt{display:block;margin-top:2px}
  .pr-g .loja-b>div{gap:0}
  .pr-g.open .loja-b>div{padding-top:0}
  .pr-it{display:block;width:100%;border:0;border-top:1px solid var(--bg);background:none;color:var(--ink);font-family:inherit;text-align:left;padding:11px 18px;cursor:pointer}
  .pr-it:active{background:var(--bg)}
  .pr-it .l1{display:flex;gap:8px;align-items:baseline;min-width:0;font-size:14px;white-space:nowrap}
  .pr-it .cod{flex:none;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
  .pr-it .ds{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;font-weight:600}
  .pr-it .l2{display:flex;gap:10px;align-items:center;margin-top:4px;font-size:13px;font-variant-numeric:tabular-nums}
  .pr-it .l2 s{color:var(--muted)} .pr-it .l2 b{color:var(--red);font-size:15px;font-weight:800}
  body.escuro .pr-it .l2 b{color:#FF6B70}
  .pr-it .l2 em{font-style:normal;font-size:11px;font-weight:800;background:var(--yellow);color:#1B1B1F;border-radius:8px;padding:2px 7px}
  .pr-vazio{background:var(--card);border-radius:24px;padding:28px 20px;text-align:center;color:var(--muted);font-size:14px;line-height:1.5}
  .btn-promos{display:flex;align-items:center;justify-content:center;gap:8px}
  .btn-promos svg{width:20px;height:20px}
  .btn-promos .n{background:var(--red);color:#fff;border-radius:10px;font-size:12px;padding:1px 8px}
  /* admin: tabloides */
  .tb-card{border:1px solid #EEE9E1;border-radius:18px;padding:12px 14px;margin-top:10px;background:var(--card);transition:opacity .3s}
  body.escuro .tb-card{border-color:#2E2E33}
  .tb-card.off{opacity:.55}
  .tb-top{display:flex;align-items:center;gap:12px}
  .tb-top .nm{flex:1;min-width:0} .tb-top b{display:block;font-size:15px} .tb-top small{display:block;font-size:12px;color:var(--muted);margin-top:2px}
  .tb-sw{position:relative;width:50px;height:30px;flex:none;cursor:pointer}
  .tb-sw input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
  .tb-sw i{position:absolute;inset:0;border-radius:15px;background:#D5D1CA;transition:background .3s}
  .tb-sw i:after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
  .tb-sw input:checked+i{background:#118A3E} .tb-sw input:checked+i:after{transform:translateX(20px)}
  .tb-sw input:disabled+i{opacity:.5}
  .tb-card details{margin-top:8px} .tb-card summary{font-size:13px;font-weight:700;color:var(--red);cursor:pointer}
  .tb-row{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #EEE9E1;font-size:13px}
  body.escuro .tb-row{border-color:#2E2E33}
  .tb-row .t{flex:1;min-width:0} .tb-row .t div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .tb-row .t small{color:var(--muted)} .tb-row .v{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
  .tb-row .v s{color:var(--muted);font-size:12px;display:block} .tb-row .v b{color:var(--red)}
  .tb-x{width:30px;height:30px;border-radius:15px;border:0;background:var(--bg);color:var(--muted);font-size:16px;flex:none;cursor:pointer}
  .tb-del{border:0;background:none;color:#B42318;font-family:inherit;font-weight:700;font-size:13px;padding:8px 0 0;cursor:pointer}
  .tb-pv{border-top:1px solid #E3DED6;padding:10px 0}
  .tb-pv:first-of-type{border-top:0}
  .tb-pv .cab{display:flex;align-items:center;gap:10px}
  .tb-pv input.tb-nome{flex:1;min-width:0;font-family:inherit;font-weight:800;font-size:15px;border:1.5px solid #E3DED6;border-radius:12px;padding:9px 12px;background:var(--card);color:var(--ink);text-transform:uppercase}
  .tb-pv .qt{font-size:13px;color:var(--muted);white-space:nowrap}
  .tb-add{margin-top:16px;border-top:1px solid #EEE9E1;padding-top:14px}
  body.escuro .tb-add{border-color:#2E2E33}
  .tb-add h4{margin:0 0 8px;font-size:15px}
  .tb-add .g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .tb-add label{display:block;font-size:12px;font-weight:700;color:var(--muted)}
  .tb-add input,.tb-add select{width:100%;box-sizing:border-box;margin:4px 0 10px;font-family:inherit;font-size:15px;border:1.5px solid #E3DED6;border-radius:12px;padding:11px 12px;background:var(--card);color:var(--ink)}
  body.escuro .tb-add input,body.escuro .tb-add select,body.escuro .tb-pv input.tb-nome{border-color:#3A3A40;background:#1F1F23}
  .tb-meses{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 6px}
  .tb-meses button{border:1.5px solid #E3DED6;background:none;border-radius:12px;padding:6px 12px;font-family:inherit;font-size:12px;font-weight:700;color:var(--muted);cursor:pointer}
  .tb-meses button.on{border-color:var(--ink);color:var(--ink)}
  /* aviso de atualização */
  #avAtz{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .35s ease}
  #avAtz.on{opacity:1;pointer-events:auto}
  #avAtz .bx{width:100%;max-width:360px;background:var(--card);color:var(--ink);border-radius:30px;padding:26px 22px 18px;text-align:center;transform:translateY(24px) scale(.96);transition:transform .45s cubic-bezier(.2,.8,.2,1);box-shadow:0 20px 50px rgba(0,0,0,.25)}
  #avAtz.on .bx{transform:none}
  #avAtz .ic{width:56px;height:56px;border-radius:28px;background:#FDECEC;color:var(--red);display:grid;place-items:center;margin:0 auto 12px}
  body.escuro #avAtz .ic{background:#3A1012;color:#FF6B70}
  #avAtz .ic svg{width:28px;height:28px}
  #avAtz h3{margin:0;font-size:20px} #avAtz ul{list-style:none;margin:10px 0 18px;padding:0;font-size:14px;color:var(--muted);line-height:1.6}
  #avAtz .bt{display:flex;gap:10px}
  #avAtz .bt button{flex:1;border:0;border-radius:18px;padding:14px;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}
  #avAtz .dp{background:var(--bg);color:var(--ink)} #avAtz .ok{background:var(--red);color:#fff}
</style>`);
ICO.busca = '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>';
ICO.atz = '<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>';
ICO.chev = '<path d="M6 9l6 6 6-6"/>';

/* altura do cabeçalho vermelho -> o menu do painel e a gaveta ficam logo abaixo dele */
(function(){
  const h = document.querySelector("header"); if (!h) return;
  const set = () => document.documentElement.style.setProperty("--hdr-h", (h.getBoundingClientRect().height || 0) + "px");
  set(); if (window.ResizeObserver) new ResizeObserver(set).observe(h); window.addEventListener("resize", set);
})();

/* ---------- leitura do PDF de tabloide do Linx (cartões com descrição, De, Por e código de barras) ---------- */
function tbParse(pages){
  const MONEY = /(\d{1,3}(?:\.\d{3})*,\d{2})/, out = [], avisos = [];
  for (const items of pages){
    const its = items.filter(o => o.s && o.s.trim()).map(o => ({s: o.s.trim(), x: o.x, y: o.y, cx: o.x + (o.w || 0) / 2}));
    const bars = its.filter(o => /^\d{8,14}$/.test(o.s));
    for (const b of bars){
      const acima = bars.filter(o => o !== b && Math.abs(o.cx - b.cx) < 70 && o.y > b.y + 5).map(o => o.y);
      const teto = Math.min(b.y + 110, acima.length ? Math.min(...acima) - 1 : 1e9);
      const cand = its.filter(o => o !== b && o.y > b.y + 1 && o.y < teto && Math.abs(o.cx - b.cx) < 85);
      const din = cand.filter(o => MONEY.test(o.s) && !/^\d{8,14}$/.test(o.s)).sort((a, c) => a.y - c.y);
      if (!din.length){ avisos.push("Sem preço para o código " + b.s); continue; }
      const num = o => Number(o.s.match(MONEY)[1].replace(/\./g, "").replace(",", "."));
      let por = num(din[0]), de = din[1] ? num(din[1]) : null;
      if (de != null && de < por){ const t = de; de = por; por = t; }
      const topo = din[din.length - 1].y;
      const d = cand.filter(o => !din.includes(o) && o.y > topo + 2 && !/^(de|por|r\$)$/i.test(o.s))
        .sort((a, c) => c.y - a.y || a.x - c.x).map(o => o.s).join(" ").replace(/\s+/g, " ").trim();
      out.push({c: b.s, k: b.s.replace(/^0+/, ""), d, de, por});
    }
  }
  return {itens: out, avisos};
}
async function tbPaginas(file){
  if (!window.pdfjsLib) await loadScript(PDFJS_URL);
  pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
  const pdf = await pdfjsLib.getDocument({data: await file.arrayBuffer()}).promise, pages = [];
  for (let p = 1; p <= pdf.numPages; p++){
    const tc = await (await pdf.getPage(p)).getTextContent();
    pages.push(tc.items.map(it => ({s: it.str, x: it.transform[4], y: it.transform[5], w: it.width})));
  }
  return pages;
}
function tbNomeArquivo(n){
  let s = String(n || "").replace(/\.pdf$/i, "").replace(/_/g, " ").replace(/\s+/g, " ").trim();
  const p = s.split(/\s+-\s+/);
  if (p.length > 1) s = p[p.length - 1];
  else s = s.replace(/^promo\S*\s*/i, "").replace(new RegExp("^(" + MESES.join("|") + ")\\s*", "i"), "");
  return (s || "PROMOÇÃO").toUpperCase().trim();
}
function tbPeriodoArquivo(n){
  const t = String(n || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const i = MESES.findIndex(m => t.includes(m.normalize("NFD").replace(/[̀-ͯ]/g, "")));
  if (i < 0) return perAtual();
  const hoje = new Date(); let a = hoje.getFullYear();
  if (i - hoje.getMonth() > 6) a--; else if (hoje.getMonth() - i > 6) a++;
  return a + "-" + String(i + 1).padStart(2, "0");
}
/* devolve null quando o PDF não é um tabloide (ex.: alteração de preços) */
async function tbLerPdf(file){
  const pages = await tbPaginas(file);
  const nPor = pages.flat().filter(o => /^\s*Por(\s*R\$.*)?\s*$/i.test(o.s || "")).length;
  const r = tbParse(pages);
  if (!r.itens.length || nPor < Math.max(1, r.itens.length * 0.5)) return null;
  return {arquivo: file.name, nome: tbNomeArquivo(file.name), periodo: tbPeriodoArquivo(file.name), itens: r.itens, avisos: r.avisos};
}

/* ---------- prévia e gravação dos tabloides ---------- */
let TBP = null;
function tbPreview(lista, el){
  TBP = {lista, el};
  const tot = lista.reduce((a, t) => a + t.itens.length, 0), per = lista[0].periodo;
  const outroMes = lista.some(t => t.periodo !== perAtual());
  el.innerHTML = `<div class="im-res"><h4>${lista.length > 1 ? lista.length + " tabloides" : "Tabloide de promoção"} · ${tot} produto(s)</h4>
    <p>${esc(mesAno(per))} · confira o nome de cada tabloide. Se já existir um com o mesmo nome no mês, ele é substituído.</p>
    ${outroMes ? `<div class="im-aviso">⚠️ O nome do arquivo indica ${esc(mesAno(per))}. Só as promoções do mês atual aparecem para os colaboradores.</div>` : ""}
    ${lista.map((t, n) => {
      const ruins = t.itens.filter(i => i.de != null && i.por >= i.de);
      const novos = t.itens.filter(i => !findCode(i.c));
      return `<div class="tb-pv"><div class="cab"><input class="tb-nome" data-n="${n}" value="${esc(t.nome)}" maxlength="40" aria-label="Nome do tabloide"><span class="qt">${t.itens.length} produto(s)</span></div>
        ${t.avisos.length ? `<div class="im-aviso">⚠️ ${esc(t.avisos.join(" · "))}</div>` : ""}
        ${ruins.length ? `<div class="im-aviso">⚠️ ${ruins.length} produto(s) com “Por” igual ou maior que o “De”.</div>` : ""}
        ${novos.length ? `<p style="margin:6px 0 0">${novos.length} produto(s) ainda não estão na base e serão cadastrados.</p>` : ""}
        <details><summary style="font-size:13px;font-weight:700;color:var(--red);cursor:pointer;margin-top:6px">Ver produtos</summary>
        <div class="im-scroll"><table class="im-tab"><tr><th>Produto</th><th style="text-align:right">De</th><th style="text-align:right">Por</th></tr>
        ${t.itens.map(i => { const b = findCode(i.c); return `<tr><td>${esc((b && b.d) || i.d)}<br><small style="color:var(--muted)">${esc(i.c)}${b ? "" : " · novo na base"}</small></td><td class="n">${i.de != null ? brl(i.de) : "—"}</td><td class="n dn">${brl(i.por)}</td></tr>`; }).join("")}
        </table></div></details></div>`;
    }).join("")}
    <div class="im-acoes"><button class="im-ok" id="tbOk">Importar ${lista.length > 1 ? lista.length + " tabloides" : "tabloide"}</button><button class="im-canc" id="tbCanc">Cancelar</button></div></div>`;
  el.querySelector("#tbCanc").onclick = () => { TBP = null; el.innerHTML = ""; };
  el.querySelector("#tbOk").onclick = tbGrava;
}
async function tbArquivos(files, el){
  const pdfs = [...files].filter(f => /\.pdf$/i.test(f.name) || f.type === "application/pdf");
  if (!pdfs.length){ el.innerHTML = `<div class="im-res"><div class="im-aviso">Escolha o PDF do tabloide gerado no Linx.</div></div>`; return; }
  el.innerHTML = `<div class="im-res"><p>Lendo ${pdfs.length} arquivo(s)…</p></div>`;
  const lista = [], erros = [];
  for (const f of pdfs){
    try{ const t = await tbLerPdf(f); if (t) lista.push(t); else erros.push(f.name + ": não parece um tabloide (De/Por)"); }
    catch(e){ erros.push(f.name + ": " + (e.message || e)); }
  }
  if (!lista.length){ el.innerHTML = `<div class="im-res"><h4>Não deu para importar</h4>${erros.map(x => `<div class="im-aviso">${esc(x)}</div>`).join("")}<p>Nada foi gravado.</p></div>`; return; }
  tbPreview(lista, el);
  if (erros.length) el.querySelector(".im-res").insertAdjacentHTML("afterbegin", erros.map(x => `<div class="im-aviso">⚠️ ${esc(x)}</div>`).join(""));
}
async function tbRecarregaBase(){
  try{ const base = await rpc("get_base", {p_token: SESSION.token}); DB = fromJSON(base); DB.source = "nuvem"; await idbSet(LS_KEY, DB); renderAdmin(); renderMeta(); }catch(e){}
}
async function tbGrava(){
  const T = TBP; if (!T) return;
  const b = T.el.querySelector("#tbOk"); b.disabled = true; b.textContent = "Gravando…";
  T.el.querySelectorAll(".tb-nome").forEach(i => { T.lista[+i.dataset.n].nome = i.value.trim().toUpperCase(); });
  const feitos = [];
  try{
    for (const t of T.lista){
      if (!t.nome) throw new Error("Dê um nome para cada tabloide.");
      const r = await rpc("admin_importar_tabloide", {p_token: SESSION.token, p_nome: t.nome, p_periodo: t.periodo,
        p_itens: t.itens.map(i => ({k: i.k, c: i.c, d: i.d, de: i.de, por: i.por})), p_arquivo: t.arquivo});
      feitos.push(`${esc(t.nome)} (${r.produtos})`);
    }
  }catch(e){
    b.disabled = false; b.textContent = "Tentar de novo";
    T.el.querySelector(".im-res").insertAdjacentHTML("beforeend", `<div class="im-aviso">⚠️ ${esc(msgErro(e))}${feitos.length ? " — já gravados: " + feitos.join(", ") : " — nada foi gravado."}</div>`);
    return;
  }
  await tbRecarregaBase();
  T.el.innerHTML = `<div class="im-res"><h4>✅ ${feitos.length > 1 ? "Tabloides importados" : "Tabloide importado"}</h4><p>${feitos.join(" · ")}. As promoções já aparecem para os colaboradores em <b>Promoções ativas</b>. Ative ou desative cada tabloide em Campanha.</p></div>`;
  TBP = null; PR = null; try{ imHistorico(); }catch(e){} try{ tbAdmin(); }catch(e){}
}

/* ---------- painel: Campanha → tabloides do mês ---------- */
let TBA = null, tbPer = null;
async function tbAdmin(per){
  const el = document.getElementById("tbLista"); if (!el) return;
  if (per !== undefined) tbPer = per;
  try{ TBA = await rpc("admin_tabloides", {p_token: SESSION.token, p_periodo: tbPer || ""}); }
  catch(e){ el.innerHTML = `<p>${esc(msgErro(e))}</p>`; return; }
  const atual = TBA.periodo === TBA.atual, L = TBA.tabloides;
  document.getElementById("tbTit").textContent = "Tabloides de " + mesAno(TBA.periodo).toLowerCase();
  const meses = [...new Set([TBA.atual, ...(TBA.meses || [])])].sort().reverse().slice(0, 6);
  el.innerHTML = (meses.length > 1 ? `<div class="tb-meses">${meses.map(m => `<button data-m="${m}" class="${m === TBA.periodo ? "on" : ""}">${esc(mesAno(m))}${m === TBA.atual ? " · atual" : ""}</button>`).join("")}</div>` : "") +
    (!atual ? `<div class="im-aviso">Mês encerrado: estes tabloides ficaram desativados na virada do mês e servem só para consulta.</div>` : "") +
    (!L.length ? `<p style="margin-top:10px">Nenhum tabloide ${atual ? "importado neste mês ainda. Use o botão acima para importar os PDFs do Linx." : "neste mês."}</p>` :
    L.map(t => `<div class="tb-card ${t.ativo && atual ? "" : "off"}" data-id="${t.id}">
      <div class="tb-top"><div class="nm"><b>${esc(t.nome)}</b><small>${t.itens.length} produto(s) · ${atual ? (t.ativo ? "ativo" : "desativado") : "encerrado"} · ${esc(quando(t.criado_em))}</small></div>
      <label class="tb-sw" title="${t.ativo ? "Desativar" : "Ativar"}"><input type="checkbox" data-sw="${t.id}" ${t.ativo && atual ? "checked" : ""} ${atual ? "" : "disabled"}><i></i></label></div>
      <details><summary>Ver produtos</summary>
      ${t.itens.map(i => `<div class="tb-row"><div class="t"><div>${esc(i.d || "(sem descrição)")}</div><small>${esc(i.c)}${i.manual ? " · incluído à mão" : ""}</small></div>
        <div class="v">${i.de != null ? `<s>${brl(i.de)}</s>` : ""}<b>${brl(i.por)}</b></div>${atual ? `<button class="tb-x" data-rm="${i.id}" aria-label="Remover">×</button>` : ""}</div>`).join("")}
      </details>${atual ? `<button class="tb-del" data-del="${t.id}">Excluir tabloide</button>` : ""}</div>`).join(""));
  el.querySelectorAll("[data-m]").forEach(b => b.onclick = () => tbAdmin(b.dataset.m));
  el.querySelectorAll("[data-sw]").forEach(sw => sw.onchange = async () => {
    const card = sw.closest(".tb-card"); card.classList.toggle("off", !sw.checked); sw.disabled = true;
    try{ await rpc("admin_tabloide_ativo", {p_token: SESSION.token, p_id: +sw.dataset.sw, p_ativo: sw.checked}); toast(sw.checked ? "Tabloide ativado." : "Tabloide desativado. As promoções dele saíram do app."); PR = null; await tbRecarregaBase(); }
    catch(e){ toast(msgErro(e)); }
    tbAdmin();
  });
  el.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => confirmBox("Tirar este produto do tabloide?", async () => {
    try{ await rpc("admin_tabloide_remover_item", {p_token: SESSION.token, p_item: +b.dataset.rm}); PR = null; await tbRecarregaBase(); tbAdmin(); toast("Produto removido do tabloide."); }catch(e){ toast(msgErro(e)); }
  }, {yes: "Remover"}));
  el.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
    const t = L.find(x => x.id === +b.dataset.del);
    confirmBox(`Excluir o tabloide <b>${esc(t.nome)}</b> e os ${t.itens.length} produto(s) dele? As promoções saem do app.`, async () => {
      try{ await rpc("admin_tabloide_excluir", {p_token: SESSION.token, p_id: t.id}); PR = null; await tbRecarregaBase(); tbAdmin(); toast("Tabloide excluído."); }catch(e){ toast(msgErro(e)); }
    }, {yes: "Excluir", title: "Excluir tabloide"});
  });
  tbFormAdd();
}
function tbFormAdd(){
  const box = document.getElementById("tbAdd"); if (!box || !TBA) return;
  const ativos = TBA.periodo === TBA.atual ? TBA.tabloides.filter(t => t.ativo) : [];
  if (!ativos.length){ box.innerHTML = `<h4>Adicionar produto</h4><p>${TBA.periodo === TBA.atual ? "Ative ou importe um tabloide para poder incluir produtos." : "Volte para o mês atual para incluir produtos."}</p>`; return; }
  const sel = box.querySelector("#tbSel"), ant = sel ? sel.value : "";
  box.innerHTML = `<h4>Adicionar produto</h4>
    <label>Código de barras<input id="tbCod" inputmode="numeric" autocomplete="off" placeholder="Ex.: 7891000062661"></label>
    <label>Descrição<input id="tbDesc" autocomplete="off" placeholder="Preenche sozinho se o produto estiver na base"></label>
    <div class="g2"><label>De (R$)<input id="tbDe" inputmode="numeric" autocomplete="off" placeholder="0,00"></label><label>Por (R$)<input id="tbPor" inputmode="numeric" autocomplete="off" placeholder="0,00"></label></div>
    <label>Incluir no tabloide<select id="tbSel">${ativos.map(t => `<option value="${t.id}" ${String(t.id) === ant ? "selected" : ""}>${esc(t.nome)}</option>`).join("")}</select></label>
    <div id="tbAddMsg"></div>
    <button class="bigbtn btn-red" id="tbAddBtn" style="font-size:15px;padding:13px">Adicionar ao tabloide</button>`;
  const $i = id => document.getElementById(id);
  ["tbDe", "tbPor"].forEach(id => $i(id).addEventListener("input", () => { const x = $i(id); x.value = fmtCent(x.value).slice(0, 12); const n = x.value.length; try{ x.setSelectionRange(n, n); }catch(e){} }));
  $i("tbCod").addEventListener("input", () => {
    const it = findCode($i("tbCod").value);
    if (it){ $i("tbDesc").value = it.d || ""; if (it.p != null) $i("tbDe").value = fmtCent(centavos(it.p)); }
  });
  $i("tbAddBtn").onclick = async () => {
    const msg = $i("tbAddMsg"), cod = normCode($i("tbCod").value);
    const de = numBR($i("tbDe").value), por = numBR($i("tbPor").value);
    if (!cod || cod.length < 4){ msg.innerHTML = `<div class="msg err">Digite o código de barras.</div>`; return; }
    if (!por){ msg.innerHTML = `<div class="msg err">Digite o preço “Por”.</div>`; return; }
    if (de && por >= de){ msg.innerHTML = `<div class="msg err">O “Por” precisa ser menor que o “De”.</div>`; return; }
    $i("tbAddBtn").disabled = true;
    try{
      await rpc("admin_tabloide_item", {p_token: SESSION.token, p_tabloide: +$i("tbSel").value, p_item: {k: cod, c: $i("tbCod").value.replace(/\D/g, ""), d: $i("tbDesc").value, de, por}});
      toast("Produto incluído no tabloide."); PR = null; await tbRecarregaBase(); await tbAdmin();
    }catch(e){ msg.innerHTML = `<div class="msg err">${esc(msgErro(e))}</div>`; $i("tbAddBtn").disabled = false; }
  };
}

/* ---------- colaboradores: Promoções ativas ---------- */
let PR = null, PR_T = 0;
NOVAS.push("viewPromo");
document.querySelector(".app").insertAdjacentHTML("beforeend", `<main id="viewPromo" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button><button class="rbtn js-tema" aria-label="Tema"></button></div>
  <div class="r-tit"><small id="prMes"></small><h1>Promoções ativas</h1><p id="prSub">Carregando…</p></div>
  <label class="pr-busca">${svg("busca")}<input id="prBusca" type="search" placeholder="Buscar por nome ou código" autocomplete="off"></label>
  <div id="prLista"></div>
</main>`);
async function abrePromo(){
  show("viewPromo");
  document.getElementById("prMes").textContent = mesAno(perAtual()).toUpperCase();
  document.getElementById("prBusca").value = "";
  if (!PR || Date.now() - PR_T > 60000){
    if (!PR) document.getElementById("prLista").innerHTML = "";
    try{ PR = await rpc("promocoes_ativas", {p_token: SESSION.token}); PR_T = Date.now(); }
    catch(e){ document.getElementById("prSub").textContent = msgErro(e); return; }
  }
  desenhaPromo();
}
function desenhaPromo(abertos){
  const el = document.getElementById("prLista"), q = strip(document.getElementById("prBusca").value), qd = q.replace(/\D/g, "");
  const T = (PR && PR.tabloides) || [];
  const tot = T.reduce((a, t) => a + t.itens.length, 0);
  const fim = new Date(+perAtual().slice(0, 4), +perAtual().slice(5, 7), 0).toLocaleDateString("pt-BR", {day: "2-digit", month: "2-digit"});
  document.getElementById("prSub").textContent = T.length ? `${tot} produto(s) em ${T.length} tabloide(s) · válidas até ${fim}` : "Nenhuma promoção ativa neste mês.";
  if (!T.length){ el.innerHTML = `<div class="pr-vazio">${svg("promo")}<br>Quando o gerente ativar os tabloides do mês, os produtos aparecem aqui.</div>`; return; }
  const filtra = i => !q || strip(i.d).includes(q) || (qd && String(i.c).includes(qd));
  let algum = false;
  el.innerHTML = T.map((t, n) => {
    const its = t.itens.filter(filtra); if (!its.length) return ""; algum = true;
    const aberto = q ? true : (abertos ? abertos.has(String(t.id)) : false);
    return `<div class="loja-g pr-g ${aberto ? "open" : ""}" data-t="${t.id}"><button class="loja-h" aria-expanded="${aberto}"><span class="ic">${svg("promo")}</span><span class="nm">${esc(t.nome)}<span class="qt">${its.length}${q ? " de " + t.itens.length : ""} produto(s)</span></span>${svg("chev", "chev")}</button>
      <div class="loja-b"><div>${its.map(i => {
        const pc = i.de ? Math.round((1 - i.por / i.de) * 100) : 0;
        return `<button class="pr-it" data-c="${esc(i.c)}"><div class="l1"><span class="cod">${esc(i.c)}</span><span class="ds">${esc(i.d)}</span></div>
          <div class="l2">${i.de ? `<s>De ${brl(i.de)}</s>` : ""}<b>Por ${brl(i.por)}</b>${pc > 0 ? `<em>-${pc}%</em>` : ""}</div></button>`; }).join("")}</div></div></div>`;
  }).join("");
  if (!algum) el.innerHTML = `<div class="pr-vazio">Nenhum produto em promoção com “${esc(document.getElementById("prBusca").value)}”.</div>`;
  el.querySelectorAll(".loja-h").forEach(h => h.onclick = () => { const g = h.parentElement; g.classList.toggle("open"); h.setAttribute("aria-expanded", g.classList.contains("open")); });
  el.querySelectorAll(".pr-it").forEach(b => b.onclick = () => { try{ showResult(b.dataset.c); }catch(e){} });
}
document.getElementById("prBusca").addEventListener("input", () => {
  const abertos = new Set([...document.querySelectorAll("#prLista .pr-g.open")].map(g => g.dataset.t));
  desenhaPromo(abertos);
});
/* botão na tela de consulta */
(function(){
  const ref = document.getElementById("manualForm"); if (!ref) return;
  ref.insertAdjacentHTML("afterend", `<div class="row"><button class="bigbtn btn-ghost btn-promos" id="btnPromos" style="font-size:14px;font-weight:700">${svg("promo")}Promoções ativas</button></div>`);
  document.getElementById("btnPromos").onclick = () => irPara("promo");
})();

/* ---------- importar planilha (Preços e produtos): opção de tabloide em PDF ---------- */
(function(){
  const r = document.querySelector('input[name="impMode"][value="promo"]'); if (!r) return;
  r.closest("label").insertAdjacentHTML("afterend", `<label style="display:flex;gap:8px;align-items:flex-start"><input type="radio" name="impMode" value="tabloide"> <span><b>Tabloide de promoção</b> (PDF do Linx com De/Por). Vira um tabloide na Campanha, com o nome do arquivo. Pode escolher vários PDFs.</span></label>`);
  const fi = document.getElementById("fileInput"); if (fi) fi.multiple = true;
  if (typeof importFile === "function"){
    const impAnt = importFile;
    window.importFile = importFile = async function(file, todos){
      const modo = (document.querySelector('input[name="impMode"]:checked') || {}).value;
      const el = document.getElementById("importMsg");
      if (modo === "tabloide") return tbArquivos(todos || [file], el);
      if (/\.pdf$/i.test(file.name) || file.type === "application/pdf"){
        try{ const t = await tbLerPdf(file); if (t) return tbPreview([t], el); }catch(e){}
      }
      return impAnt(file);
    };
    if (fi) fi.onchange = e => { const f = [...e.target.files]; if (f[0]) importFile(f[0], f); e.target.value = ""; };
  }
})();

/* ---------- aviso de atualização (app novo, preços/promoções ou vendas) ---------- */
const VER_APP = (() => { const s = [...document.scripts].find(x => /inicio\.js/.test(x.src || "")); const m = s && s.src.match(/[?&]v=(\d+)/); return m ? +m[1] : 0; })();
const AV = {vendasAt: undefined, visto: "", rodando: false};
document.body.insertAdjacentHTML("beforeend", `<div id="avAtz" aria-hidden="true"><div class="bx" role="dialog" aria-modal="true" aria-labelledby="avTit">
  <div class="ic">${svg("atz")}</div><h3 id="avTit">Atualização disponível</h3><ul id="avLista"></ul>
  <div class="bt"><button class="dp" id="avDepois">Depois</button><button class="ok" id="avOk">Atualizar</button></div></div></div>`);
function avMostra(m){
  const sig = m.join(","); if (AV.visto === sig) return;
  const tx = {app: "Saiu uma versão nova do aplicativo.", precos: "Os preços e as promoções foram atualizados.", vendas: "O relatório de vendas foi atualizado."};
  document.getElementById("avLista").innerHTML = m.map(k => `<li>${tx[k]}</li>`).join("");
  const box = document.getElementById("avAtz"); box.classList.add("on"); box.setAttribute("aria-hidden", "false");
  document.getElementById("avDepois").onclick = () => { AV.visto = sig; avFecha(); };
  document.getElementById("avOk").onclick = async () => {
    const b = document.getElementById("avOk"); b.disabled = true; b.textContent = "Atualizando…";
    if (m.includes("app")){ location.replace(location.pathname + "?atz=" + Date.now() + location.hash); return; }
    try{
      if (m.includes("precos")){ const base = await rpc("get_base", {p_token: SESSION.token}); DB = fromJSON(base); DB.source = "nuvem"; await idbSet(LS_KEY, DB); renderMeta(); PR = null; }
      AV.vendasAt = undefined; VENDAS = null; REDE = null;
      if (atual === "viewHome") desenhaHome(); else if (atual === "viewPromo") abrePromo(); else if (atual === "viewAdmin"){ try{ renderAdmin(); }catch(e){} }
      toast("App atualizado.");
    }catch(e){ toast(msgErro(e)); }
    b.disabled = false; b.textContent = "Atualizar"; AV.visto = ""; avFecha(); avChecar();
  };
}
function avFecha(){ const box = document.getElementById("avAtz"); box.classList.remove("on"); box.setAttribute("aria-hidden", "true"); }
async function avChecar(){
  if (AV.rodando || document.hidden || !SESSION || !SESSION.token || !document.getElementById("viewLogin").classList.contains("hidden")) return;
  AV.rodando = true; const m = [];
  try{
    const h = await fetch("index.html?av=" + Date.now(), {cache: "no-store"}).then(r => r.ok ? r.text() : "");
    const v = h.match(/inicio\.js\?v=(\d+)/); if (v && VER_APP && +v[1] > VER_APP) m.push("app");
  }catch(e){}
  try{
    const v = await rpc("get_versao", {p_token: SESSION.token});
    if (DB.source !== "local-import" && v.updatedAt && DB.updatedAt && v.updatedAt !== DB.updatedAt) m.push("precos");
    if (AV.vendasAt === undefined) AV.vendasAt = v.vendasAt || null;
    else if (v.vendasAt && v.vendasAt !== AV.vendasAt) m.push("vendas");
  }catch(e){}
  AV.rodando = false;
  if (m.length) avMostra(m);
}
setTimeout(avChecar, 15000);
setInterval(avChecar, 120000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(avChecar, 800); });
window.FMP_AV = {checar: avChecar, rebase: () => { AV.vendasAt = undefined; }};

/* ---------- v7: vendas dia a dia (colaborador) · lembretes do dia (administrador) ---------- */
document.head.insertAdjacentHTML("beforeend", `<style id="diasCss">
  .dcard{background:var(--card);border-radius:28px;padding:18px 20px;margin-top:12px;transition:background .45s}
  .dcard .cab{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .dcard .cab span{font-size:14px;font-weight:600;color:var(--muted)}
  .dcard .ln{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-top:10px}
  .dcard .ln small{font-size:13px;color:var(--muted);font-weight:600}
  .dcard .ln b{font-size:24px;font-weight:800;letter-spacing:-.4px;font-variant-numeric:tabular-nums;white-space:nowrap}
  .dcard .ln.hj b{font-size:18px;color:var(--ok)} body.escuro .dcard .ln.hj b{color:#4ADE80}
  .dcard .vazio{font-size:13px;color:var(--muted);line-height:1.5;margin-top:8px}
  .dcard .ver{margin-top:12px;border:0;background:var(--bg);color:var(--ink);border-radius:14px;padding:10px 14px;font-family:inherit;font-weight:700;font-size:13px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;white-space:nowrap;width:auto}
  .dcard .ver svg{width:16px;height:16px}
  #viewDias{max-width:560px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot));width:100%;box-sizing:border-box;min-width:0}
  .barras{display:flex;align-items:flex-end;gap:4px;height:150px;padding:10px 2px 0;overflow-x:auto}
  .barras .b{flex:1 0 14px;max-width:34px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px}
  .barras .b i{display:block;width:100%;border-radius:6px 6px 3px 3px;background:var(--red);min-height:3px;transform-origin:bottom;animation:crescer .6s cubic-bezier(.2,.8,.2,1) both}
  .barras .b.parcial i{background:repeating-linear-gradient(135deg,var(--red) 0 5px,#F26A6E 5px 10px)}
  .barras .b small{font-size:10px;color:var(--muted);font-variant-numeric:tabular-nums}
  @keyframes crescer{from{transform:scaleY(0)}to{transform:scaleY(1)}}
  .dlist .it{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:13px 2px;border-top:1px solid var(--bg);font-size:14px}
  .dlist .it:first-child{border-top:0}
  .dlist .it span small{display:block;font-size:12px;color:var(--muted);margin-top:2px}
  .dlist .it b{font-variant-numeric:tabular-nums;font-size:16px;white-space:nowrap}
  .dlist .it.parcial b{color:var(--ok)} body.escuro .dlist .it.parcial b{color:#4ADE80}
  /* lembretes */
  .lemb{background:var(--card);border-radius:28px;padding:18px 18px 8px;margin-top:12px;transition:background .45s}
  .lemb .cab{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .lemb .cab b{font-size:16px} .lemb .cab span{font-size:13px;font-weight:700;color:var(--muted)}
  .lemb .prog{height:6px;border-radius:3px;background:var(--bg);margin:10px 0 4px;overflow:hidden}
  .lemb .prog i{display:block;height:100%;background:#118A3E;border-radius:3px;transition:width .6s cubic-bezier(.2,.8,.2,1)}
  .lt{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--bg)}
  .lt:first-of-type{border-top:0}
  .lt .ic{width:38px;height:38px;border-radius:19px;display:grid;place-items:center;flex:none;background:var(--bg);color:var(--muted)}
  .lt .ic svg{width:19px;height:19px}
  .lt.feito .ic{background:#E7F6EC;color:#118A3E} .lt.atrasado .ic{background:#FDECEC;color:var(--red)} .lt.agora .ic{background:#FFF4CC;color:#8A6400}
  body.escuro .lt.feito .ic{background:#0F2A18;color:#4ADE80} body.escuro .lt.atrasado .ic{background:#3A1012;color:#FF6B70} body.escuro .lt.agora .ic{background:#3A3000;color:#FFE27A}
  .lt .tx{flex:1;min-width:0} .lt .tx b{display:block;font-size:15px} .lt .tx small{display:block;font-size:12px;color:var(--muted);margin-top:2px}
  .lt .sl{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .lt .sl button{border:1.5px solid #E3DED6;background:none;border-radius:12px;padding:6px 10px;font-family:inherit;font-size:12px;font-weight:700;color:var(--ink);cursor:pointer;display:flex;align-items:center;gap:5px}
  body.escuro .lt .sl button{border-color:#3A3A40}
  .lt .sl button.feito{background:#E7F6EC;border-color:#E7F6EC;color:#118A3E} body.escuro .lt .sl button.feito{background:#0F2A18;border-color:#0F2A18;color:#4ADE80}
  .lt .sl button.atrasado{border-color:var(--red);color:var(--red)} body.escuro .lt .sl button.atrasado{color:#FF6B70;border-color:#FF6B70}
  .lt .sl button.agora{border-color:#E0B000;background:#FFF4CC;color:#5A4300} body.escuro .lt .sl button.agora{background:#3A3000;color:#FFE27A;border-color:#8A6400}
  .lt .sl button.depois{color:var(--muted)}
  .lt .sl button:disabled{cursor:default}
  .lt .sl button{white-space:nowrap;width:auto;min-height:0;line-height:1.2}
  .lt .tk{width:34px;height:34px;border-radius:17px;border:2px solid #D5D1CA;background:var(--card);flex:none;display:grid;place-items:center;color:transparent;cursor:pointer;padding:0;margin-top:2px;transition:background .25s,border-color .25s,color .25s,transform .15s}
  .lt .tk svg{width:18px;height:18px} .lt .tk:active{transform:scale(.9)}
  .lt .tk.on{background:#118A3E;border-color:#118A3E;color:#fff}
  .lt .tk.meio{border-color:#118A3E;color:#118A3E;font-size:11px;font-weight:800;font-family:inherit}
  body.escuro .lt .tk{border-color:#4A4A50} body.escuro .lt .tk.on{background:#1F8A4C;border-color:#1F8A4C}
  .lt .sl em{font-style:normal;font-weight:600;opacity:.75}
  .lt .sl button svg{width:14px;height:14px;flex:none}
</style>`);
ICO.banco = '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>';
ICO.preco = '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>';
ICO.chevD = '<path d="M9 6l6 6-6 6"/>';
ICO.check = '<path d="M5 12l5 5 9-10"/>';

const dataBR = d => { const [a, m, dd] = String(d).slice(0, 10).split("-"); return dd + "/" + m; };
const semanaBR = d => ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"][new Date(String(d).slice(0, 10) + "T12:00:00").getDay()];
const horaBR = t => new Date(t).toLocaleTimeString("pt-BR", {hour: "2-digit", minute: "2-digit", timeZone: "America/Fortaleza"});

/* ----- colaborador: card "Ontem você vendeu" + tela dia a dia ----- */
let DIAS = null;
const homeExtra = document.getElementById("hCard");
homeExtra.insertAdjacentHTML("afterend", `<div id="hLemb"></div><div id="hDias"></div>`);
async function carregaDias(){
  const el = document.getElementById("hDias"); if (!el) return;
  if (perfil() === "admin"){ el.innerHTML = ""; return; }
  try{ DIAS = await rpc("vendas_diarias", {p_token: SESSION.token}); }catch(e){ DIAS = null; }
  pintaDias();
}
function diasInfo(){
  if (!DIAS || !DIAS.vinculado) return null;
  const L = DIAS.dias || [], hoje = DIAS.hoje;
  const parcial = L.find(x => x.ate === hoje) || null;
  const fechados = L.filter(x => x.ate !== hoje && x.valor != null);
  return {L, hoje, parcial, ultimo: fechados[fechados.length - 1] || null};
}
function pintaDias(){
  const el = document.getElementById("hDias"); if (!el || atual !== "viewHome") return;
  const I = diasInfo();
  if (!I){ el.innerHTML = ""; return; }
  const v = x => visivel ? brl(Number(x)) : OCULTO;
  const rot = u => u.de === u.ate ? (u.ate === addDia(I.hoje, -1) ? `Ontem (${semanaBR(u.ate)}, ${dataBR(u.ate)})` : `${semanaBR(u.ate)}, ${dataBR(u.ate)}`) : `De ${dataBR(u.de)} a ${dataBR(u.ate)}`;
  let h = `<div class="cab"><span>Minhas vendas por dia</span></div>`;
  if (!I.ultimo && !(I.parcial && I.parcial.valor != null)){
    h += `<div class="vazio">A venda de cada dia aparece aqui a partir das próximas atualizações do relatório. Todo dia, o app compara o acumulado de hoje com o de ontem.</div>`;
  } else {
    if (I.ultimo) h += `<div class="ln"><small>${esc(rot(I.ultimo))}</small><b>${v(I.ultimo.valor)}</b></div>`;
    if (I.parcial && I.parcial.valor != null) h += `<div class="ln hj"><small>Hoje até ${esc(horaBR(I.parcial.em))}</small><b>${v(I.parcial.valor)}</b></div>`;
    h += `<button class="ver" id="hDiasVer">Ver dia a dia ${svg("chevD")}</button>`;
  }
  el.innerHTML = `<div class="dcard">${h}</div>`;
  const b = document.getElementById("hDiasVer"); if (b) b.onclick = () => irPara("dias");
}
function addDia(d, n){ const x = new Date(String(d).slice(0, 10) + "T12:00:00"); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); }

NOVAS.push("viewDias");
document.querySelector(".app").insertAdjacentHTML("beforeend", `<main id="viewDias" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button><button class="rbtn" id="dOlho" aria-label="Mostrar valores">${svg("olho")}</button></div>
  <div class="r-tit"><small id="dMes"></small><h1>Vendas dia a dia</h1><p id="dSub"></p></div>
  <div class="cardv" id="dGraf"></div>
  <div class="cardv dlist" id="dLista" style="margin-top:12px"></div>
  <p style="margin:14px 8px 0;font-size:12px;color:var(--muted);line-height:1.5">O valor de cada dia é a diferença entre o acumulado do mês no fechamento do dia e o do dia anterior. Quando um dia fica sem atualização, ele aparece somado ao seguinte.</p>
</main>`);
let dVis = false;
document.getElementById("dOlho").onclick = () => { dVis = !dVis; desenhaDiasTela(); };
async function abreDias(){
  show("viewDias"); dVis = visivel;
  document.getElementById("dMes").textContent = mesAno(perAtual()).toUpperCase();
  if (!DIAS) await carregaDias();
  desenhaDiasTela();
}
function desenhaDiasTela(){
  document.getElementById("dOlho").innerHTML = svg(dVis ? "olhoX" : "olho");
  const I = diasInfo(), g = document.getElementById("dGraf"), l = document.getElementById("dLista");
  const v = x => dVis ? brl(Number(x)) : OCULTO;
  const L = I ? I.L.filter(x => x.valor != null) : [];
  if (!L.length){
    document.getElementById("dSub").textContent = "Ainda sem dias para comparar";
    g.innerHTML = `<div class="vazio" style="font-size:14px;color:var(--muted);line-height:1.5">Assim que o relatório de vendas for atualizado nos próximos dias, cada dia aparece aqui com o quanto você vendeu.</div>`;
    l.style.display = "none"; return;
  }
  l.style.display = "";
  const tot = L.filter(x => x.ate !== I.hoje).reduce((a, x) => a + Number(x.valor), 0);
  const fech = L.filter(x => x.ate !== I.hoje);
  document.getElementById("dSub").textContent = fech.length ? `Média de ${dVis ? brl(tot / Math.max(1, fech.reduce((a, x) => a + diasEntre(x.de, x.ate), 0))) : OCULTO} por dia` : "Hoje em andamento";
  const max = Math.max(...L.map(x => Number(x.valor)), 1);
  g.innerHTML = `<div class="cab"><span style="font-size:14px;font-weight:600;color:var(--muted)">Quanto vendi em cada dia</span></div>
    <div class="barras">${L.map((x, i) => `<div class="b ${x.ate === I.hoje ? "parcial" : ""}" title="${dataBR(x.ate)}"><i style="height:${Math.max(2, Number(x.valor) / max * 100)}%;animation-delay:${i * 40}ms"></i><small>${x.de === x.ate ? dataBR(x.ate).slice(0, 2) : dataBR(x.de).slice(0, 2) + "–" + dataBR(x.ate).slice(0, 2)}</small></div>`).join("")}</div>`;
  l.innerHTML = L.slice().reverse().map(x => {
    const hj = x.ate === I.hoje;
    const nome = hj ? `Hoje · até ${horaBR(x.em)}` : x.de === x.ate ? `${semanaBR(x.ate)}, ${dataBR(x.ate)}` : `${dataBR(x.de)} a ${dataBR(x.ate)}`;
    const sub = hj ? "em andamento" : x.de === x.ate ? "" : `${diasEntre(x.de, x.ate)} dias somados (sem atualização no meio)`;
    return `<div class="it ${hj ? "parcial" : ""}"><span>${esc(nome)}${sub ? `<small>${esc(sub)}</small>` : ""}</span><b>${v(x.valor)}</b></div>`;
  }).join("");
}
const diasEntre = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5) + 1;

/* ----- administrador: lembretes do dia ----- */
let LEMB = null, lembTimer = null;
const LEMB_IC = {pix: "pix", metas: "meta", precos: "preco", promo: "promo", banco: "banco"};
async function carregaLemb(){
  const el = document.getElementById("hLemb"); if (!el) return;
  if (perfil() !== "admin"){ el.innerHTML = ""; return; }
  try{ LEMB = await rpc("admin_lembretes", {p_token: SESSION.token}); }catch(e){ LEMB = null; }
  pintaLemb();
}
function pintaLemb(){
  const el = document.getElementById("hLemb"); if (!el || atual !== "viewHome") return;
  if (!LEMB || !LEMB.ativo){ el.innerHTML = ""; return; }
  const T = LEMB.tarefas, slots = T.flatMap(t => t.slots), feitos = slots.filter(s => s.estado === "feito").length;
  const estadoT = t => t.slots.every(s => s.estado === "feito") ? "feito" : t.slots.some(s => s.estado === "atrasado") ? "atrasado" : t.slots.some(s => s.estado === "agora") ? "agora" : "";
  const rotSlot = (t, s) => {
    const org = s.origem === "auto" ? " <em>(app)</em>" : s.origem === "manual" ? " <em>(você)</em>" : "";
    if (s.estado === "feito") return `${svg("check")}${t.semanal ? (t.id === "banco" ? s.hora : "Feito") : s.hora.replace(":00", "h")}${s.feito && !t.semanal ? " · " + horaBR(s.feito) : ""}${org}`;
    if (t.semanal) return t.id === "banco" ? `${s.hora} da semana` : "Esta semana";
    return s.hora.replace(":00", "h") + (s.estado === "atrasado" ? " · atrasado" : s.estado === "agora" ? " · agora" : "");
  };
  el.innerHTML = `<div class="lemb"><div class="cab"><b>Lembretes de hoje</b><span>${feitos} de ${slots.length}</span></div>
    <div class="prog"><i style="width:${Math.round(feitos / Math.max(1, slots.length) * 100)}%"></i></div>
    ${T.map(t => { const fe = t.slots.filter(s => s.estado === "feito").length, tot = t.slots.length;
      return `<div class="lt ${estadoT(t)}"><div class="ic">${svg(LEMB_IC[t.id] || "doc")}</div><div class="tx"><b>${esc(t.titulo)}</b><small>${esc(t.freq)}${t.id === "banco" ? ` · ${Math.min(t.feitos, 2)} de 2 nesta semana` : ""}</small>
      <div class="sl">${t.slots.map(s => `<button class="${s.estado}" data-t="${t.id}" data-s="${s.slot}" data-e="${s.estado}" data-m="${s.manual ? 1 : 0}">${rotSlot(t, s)}</button>`).join("")}</div></div>
      <button class="tk ${fe === tot ? "on" : fe ? "meio" : ""}" data-tk="${t.id}" aria-label="${fe === tot ? "Feito" : "Marcar como feito"}">${fe === tot ? svg("check") : fe ? `${fe}/${tot}` : svg("check")}</button></div>`; }).join("")}
    <p style="font-size:11px;color:var(--muted);margin:0 0 10px">(app) = o app identificou sozinho pela importação · (você) = marcado na bolinha</p>
    ${LEMB.reta ? `<p style="font-size:12px;color:var(--muted);margin:2px 0 10px">Reta final do mês: metas 3x por dia.</p>` : ""}</div>`;
  el.querySelectorAll(".tk").forEach(b => b.onclick = () => {
    const t = LEMB.tarefas.find(x => x.id === b.dataset.tk); if (!t) return;
    const pend = t.slots.find(s => s.estado !== "feito" && (s.estado === "atrasado" || s.estado === "agora")) || t.slots.find(s => s.estado !== "feito");
    const alvo = pend ? el.querySelector(`.sl button[data-t="${t.id}"][data-s="${pend.slot}"]`)
      : [...el.querySelectorAll(`.sl button[data-t="${t.id}"]`)].reverse().find(x => x.dataset.m === "1");
    if (alvo) return alvo.click();
    toast("Já foi identificado pelo app (importação feita hoje).");
  });
  el.querySelectorAll(".sl button").forEach(b => b.onclick = async () => {
    const feito = b.dataset.e !== "feito";
    if (!feito && b.dataset.m !== "1"){ toast("Esse foi identificado pelo app pela importação — não precisa marcar."); return; }
    const vai = async () => {
      b.disabled = true;
      try{ LEMB = await rpc("admin_lembrete_feito", {p_token: SESSION.token, p_tarefa: b.dataset.t, p_slot: +b.dataset.s, p_feito: feito}); toast(feito ? "Marcado como feito." : "Lembrete desmarcado."); }
      catch(e){ toast(msgErro(e)); }
      pintaLemb();
    };
    if (feito) vai(); else confirmBox("Desmarcar este lembrete? (Os feitos automáticos, por importação, continuam marcados.)", vai, {yes: "Desmarcar"});
  });
}
function extrasHome(){ carregaLemb(); carregaDias(); carregaCombHome(); }
clearInterval(lembTimer);
lembTimer = setInterval(() => { if (!document.hidden && atual === "viewHome" && SESSION && SESSION.token) carregaLemb(); }, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden && atual === "viewHome" && SESSION && SESSION.token) extrasHome(); });

/* ---------- combustível dos automóveis (só administradores) ---------- */
document.head.insertAdjacentHTML("beforeend", `<style id="combCss">
  #viewComb{max-width:560px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot));width:100%;box-sizing:border-box;min-width:0}
  .cb-mes{display:flex;align-items:center;gap:8px}
  .cb-mes button{border:0;background:var(--card);width:30px;height:30px;border-radius:15px;display:grid;place-items:center;color:var(--ink);cursor:pointer}
  .cb-mes button svg{width:16px;height:16px} .cb-mes button:disabled{opacity:.35}
  .cb-add{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;border:0;border-radius:22px;background:var(--red);color:#fff;font-family:inherit;font-size:17px;font-weight:800;padding:17px;cursor:pointer;box-shadow:0 6px 18px rgba(200,16,26,.25)}
  .cb-add svg{width:24px;height:24px}
  .cb-sem{display:block;margin:8px auto 0;border:0;background:none;color:var(--muted);font-family:inherit;font-size:13px;text-decoration:underline;cursor:pointer}
  .cb-v{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--bg)}
  .cb-v:first-of-type{border-top:0}
  .cb-v .ic{width:42px;height:42px;border-radius:21px;background:var(--bg);display:grid;place-items:center;flex:none;color:var(--ink)}
  .cb-v .ic svg{width:22px;height:22px}
  .cb-v .g{flex:1;min-width:0} .cb-v .g b{font-size:15px} .cb-v .g small{display:block;font-size:12px;color:var(--muted);margin-top:1px}
  .cb-v .bar{height:6px;border-radius:3px;background:var(--bg);margin-top:6px;overflow:hidden}
  .cb-v .bar i{display:block;height:100%;background:var(--red);border-radius:3px;transform-origin:left;animation:cbBar .6s cubic-bezier(.2,.8,.2,1) both}
  @keyframes cbBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
  .cb-v .val{font-size:16px;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
  .cb-tot{display:flex;justify-content:space-between;align-items:baseline;padding:14px 0 2px;border-top:2px solid var(--bg);margin-top:4px}
  .cb-tot span{font-size:14px;font-weight:700;color:var(--muted)} .cb-tot b{font-size:24px;font-weight:800;font-variant-numeric:tabular-nums}
  .cb-acts{display:flex;gap:8px;margin-top:12px}
  .cb-acts button{flex:1;border:1.5px solid var(--bg);background:var(--card);border-radius:14px;padding:10px;font-family:inherit;font-weight:700;font-size:13.5px;color:var(--ink);cursor:pointer}
  .cb-it{display:flex;gap:12px;align-items:center;padding:11px 0;border-top:1px solid var(--bg)}
  .cb-it:first-of-type{border-top:0}
  .cb-it .th{width:44px;height:44px;border-radius:12px;background:var(--bg);display:grid;place-items:center;flex:none;border:0;cursor:pointer;font-size:20px;color:var(--muted)}
  .cb-it .th svg{width:20px;height:20px}
  .cb-it .g{flex:1;min-width:0} .cb-it .g b{font-size:14.5px} .cb-it .g small{display:block;font-size:12px;color:var(--muted);margin-top:1px}
  .cb-it .val{font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
  .cb-it .x{border:0;background:none;color:var(--muted);font-size:20px;line-height:1;padding:4px 6px;cursor:pointer}
  .cb-pass{display:flex;gap:6px;margin:0 0 14px}
  .cb-pass span{flex:1;height:5px;border-radius:3px;background:#E8E4DE} .cb-pass span.on{background:var(--red)}
  .cb-veis{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .cb-vb{display:flex;flex-direction:column;align-items:center;gap:8px;padding:18px 8px;border-radius:18px;border:2px solid #E3DFD8;background:#fff;font-family:inherit;font-size:15px;font-weight:800;color:#1C1C22;cursor:pointer}
  .cb-vb svg{width:34px;height:34px;color:var(--red)}
  .cb-vb.on{border-color:var(--red);background:#FFF5F5}
  .cb-foto{display:flex;gap:12px;align-items:center;margin-bottom:12px}
  .cb-foto img{width:54px;height:54px;object-fit:cover;border-radius:12px;border:1px solid #E3DFD8}
  .cb-foto small{color:#6B6B75;font-size:13px}
  .cb-valor{width:100%;font-size:34px;font-weight:800;text-align:center;border:2px solid #E3DFD8;border-radius:18px;padding:14px;font-family:inherit;box-sizing:border-box;font-variant-numeric:tabular-nums}
  .cb-valor:focus{outline:none;border-color:var(--red)}
  .cb-mini{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
  .cb-mini label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;color:#6B6B75;min-width:0}
  .cb-mini input{padding:10px;border-radius:12px;border:1.5px solid #E3DFD8;font-size:15px;font-family:inherit;min-width:0;width:100%;box-sizing:border-box}
  .cb-home{background:var(--card);border-radius:28px;padding:18px;margin-top:12px;cursor:pointer;transition:background .45s}
  .cb-home .cab{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .cb-home .cab b{font-size:16px;display:flex;align-items:center;gap:8px} .cb-home .cab b svg{width:20px;height:20px;color:var(--red)}
  .cb-home .lin{display:flex;justify-content:space-between;font-size:14px;padding:5px 0} .cb-home .lin span{color:var(--muted)}
  .cb-home .lin b{font-variant-numeric:tabular-nums}
  .cb-home .tt{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid var(--bg);margin-top:6px;padding-top:9px}
  .cb-home .tt b{font-size:20px;font-variant-numeric:tabular-nums}
  body.escuro .cb-vb,body.escuro .cb-valor,body.escuro .cb-mini input{background:#1F1F23;color:var(--ink);border-color:#2E2E33}
  body.escuro .cb-vb.on{background:#3A1214}
</style>`);
ICO.carro = '<path d="M3 16v-3.5L5.2 7.6A2 2 0 0 1 7 6.5h10a2 2 0 0 1 1.8 1.1L21 12.5V16a1 1 0 0 1-1 1h-1M3 16a1 1 0 0 0 1 1h1M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M3.5 12.5h17"/>';
ICO.moto = '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5L9.5 10h5l4 6.5M14.5 10l-1.5-3.5h-2.5M9.5 10l3 6.5h6"/>';
ICO.bomba = '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M6 9h6"/><path d="M14 10h2a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V8.5L18 5.5"/>';
ICO.camera = '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>';
ICO.direita = '<path d="M9 6l6 6-6 6"/>';

NOVAS.push("viewComb");
document.querySelector(".app").insertAdjacentHTML("beforeend", `<main id="viewComb" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button></div>
  <div class="r-tit"><div class="cb-mes"><button id="cbAnt" aria-label="Mês anterior">${svg("voltar")}</button><small id="cbMes"></small><button id="cbProx" aria-label="Próximo mês">${svg("direita")}</button></div><h1>Combustível</h1><p id="cbSub"></p></div>
  <button class="cb-add" id="cbAdd">${svg("camera")}Anexar notinha do posto</button>
  <button class="cb-sem" id="cbSemFoto">Lançar sem foto</button>
  <input type="file" id="cbArq" accept="image/*" capture="environment" hidden>
  <div class="cardv" id="cbResumo" style="margin-top:14px"></div>
  <div class="cardv" id="cbLista" style="margin-top:12px"></div>
</main>`);

let CB = null, cbPer = null;
const cbAddMes = (per, n) => { const [a, m] = per.split("-").map(Number), d = new Date(a, m - 1 + n, 1); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); };
const cbIcone = v => svg(v && v.tipo === "moto" ? "moto" : "carro");
const cbVeic = id => ((CB && CB.veiculos) || []).find(v => v.id === id) || { id, nome: id, tipo: "carro" };
const cbHoje = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

async function abreComb(per){
  if (perfil() !== "admin") return;
  show("viewComb"); cbPer = per || cbPer || perAtual();
  await carregaComb(); desenhaComb();
}
async function carregaComb(){
  try{ CB = await rpc("comb_listar", { p_token: SESSION.token, p_periodo: cbPer }); }
  catch(e){ CB = { periodo: cbPer, veiculos: [], itens: [], anterior: {} }; toast(msgErro(e)); }
}
function cbTotais(itens){
  const t = {}; (CB.veiculos || []).forEach(v => t[v.id] = { n: 0, v: 0 });
  itens.forEach(i => { (t[i.veiculo] = t[i.veiculo] || { n: 0, v: 0 }); t[i.veiculo].n++; t[i.veiculo].v += Number(i.valor); });
  return t;
}
function cbTextoResumo(){
  const t = cbTotais(CB.itens), tot = CB.itens.reduce((a, i) => a + Number(i.valor), 0);
  return `⛽ Combustível — ${mesAno(cbPer)}\n` + Object.keys(t).map(k => `${cbVeic(k).nome}: ${brl(t[k].v)} (${t[k].n} abastec.)`).join("\n") + `\nTotal: ${brl(tot)}`;
}
function desenhaComb(){
  const fim = cbPer >= perAtual();
  document.getElementById("cbMes").textContent = mesAno(cbPer).toUpperCase();
  document.getElementById("cbProx").disabled = fim;
  const itens = CB.itens || [], t = cbTotais(itens), tot = itens.reduce((a, i) => a + Number(i.valor), 0);
  const max = Math.max(1, ...Object.values(t).map(x => x.v));
  const totAnt = Object.values(CB.anterior || {}).reduce((a, x) => a + Number(x), 0);
  document.getElementById("cbSub").textContent = itens.length ? `${itens.length} abastecimento${itens.length > 1 ? "s" : ""}${fim ? " até agora" : ""}` : "Nenhum abastecimento lançado";
  document.getElementById("cbResumo").innerHTML = Object.keys(t).map(k => { const v = cbVeic(k), x = t[k];
      return `<div class="cb-v"><div class="ic">${cbIcone(v)}</div><div class="g"><b>${esc(v.nome)}</b><small>${x.n} abastecimento${x.n === 1 ? "" : "s"}${CB.anterior && CB.anterior[k] ? " · mês passado " + brl(CB.anterior[k]) : ""}</small><div class="bar"><i style="width:${x.v / max * 100}%"></i></div></div><span class="val">${brl(x.v)}</span></div>`; }).join("") +
    `<div class="cb-tot"><span>Total ${fim ? "do mês até agora" : "do mês"}</span><b>${brl(tot)}</b></div>` +
    (totAnt ? `<p style="margin:4px 0 0;font-size:12.5px;color:var(--muted)">Mês anterior: ${brl(totAnt)}</p>` : "") +
    `<div class="cb-acts"><button type="button" id="cbCopiar">Copiar resumo</button></div>`;
  document.getElementById("cbCopiar").onclick = async () => { try{ await navigator.clipboard.writeText(cbTextoResumo()); toast("Resumo copiado. É só colar no WhatsApp."); }catch(e){ toast("Não consegui copiar."); } };
  document.getElementById("cbLista").innerHTML = `<b style="font-size:16px">Lançamentos</b>` + (itens.length ? itens.map(i => { const v = cbVeic(i.veiculo);
      return `<div class="cb-it"><button class="th" ${i.foto ? `data-cbfoto="${i.id}" aria-label="Ver notinha">🧾` : `disabled aria-label="Sem foto">${cbIcone(v)}`}</button><div class="g"><b>${esc(v.nome)}</b><small>${dataBR(i.data)}${i.obs ? " · " + esc(i.obs) : ""} · ${esc(primeiroNome(i.lancado_por || ""))}</small></div><span class="val">${brl(i.valor)}</span><button class="x" data-cbdel="${i.id}" aria-label="Excluir">×</button></div>`; }).join("")
    : `<div class="vazio">Tire foto da notinha do posto toda vez que abastecer.</div>`);
  document.querySelectorAll("[data-cbfoto]").forEach(b => b.onclick = () => cbVerFoto(+b.dataset.cbfoto));
  document.querySelectorAll("[data-cbdel]").forEach(b => b.onclick = () => { const i = itens.find(x => x.id === +b.dataset.cbdel);
    confirmBox(`Excluir o lançamento de ${brl(i.valor)} do ${cbVeic(i.veiculo).nome} (${dataBR(i.data)})?`, async () => {
      try{ await rpc("comb_excluir", { p_token: SESSION.token, p_id: i.id }); toast("Lançamento excluído."); await carregaComb(); desenhaComb(); }catch(e){ toast(msgErro(e)); } }); });
}
async function cbVerFoto(id){
  try{
    const b64 = await rpc("comb_foto", { p_token: SESSION.token, p_id: id }); if (!b64) return toast("Foto não encontrada.");
    const ov = document.createElement("div"); ov.className = "overlay";
    ov.innerHTML = `<div class="sheet" style="text-align:center"><img src="data:image/jpeg;base64,${b64}" style="max-width:100%;max-height:70vh;border-radius:12px"><button class="bigbtn btn-ghost" style="margin-top:12px;font-size:15px;padding:12px">Fechar</button></div>`;
    ov.onclick = e => { if (e.target === ov || e.target.tagName === "BUTTON") ov.remove(); }; document.body.appendChild(ov);
  }catch(e){ toast(msgErro(e)); }
}
function cbComprime(file){
  return new Promise((res, rej) => { const u = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const s = Math.min(1, 1100 / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u); res(c.toDataURL("image/jpeg", 0.62)); };
    im.onerror = rej; im.src = u; });
}
/* passo a passo: foto > automóvel > valor */
function cbLancar(foto){
  const L = { foto, veiculo: null, passo: 2 };
  const ov = document.createElement("div"); ov.className = "overlay"; document.body.appendChild(ov);
  const fecha = () => ov.remove();
  ov.onclick = e => { if (e.target === ov) fecha(); };
  const topo = n => `<div class="cb-pass"><span class="on"></span><span class="${n >= 2 ? "on" : ""}"></span><span class="${n >= 3 ? "on" : ""}"></span></div>` +
    (L.foto ? `<div class="cb-foto"><img src="${L.foto}" alt=""><small>Notinha anexada ✓</small></div>` : "");
  const passo2 = () => {
    ov.innerHTML = `<div class="sheet" role="dialog" aria-label="Qual automóvel">${topo(2)}
      <h3 style="margin:0 0 12px;font-size:20px">Qual automóvel?</h3>
      <div class="cb-veis">${(CB.veiculos || []).map(v => `<button type="button" class="cb-vb ${L.veiculo === v.id ? "on" : ""}" data-v="${v.id}">${cbIcone(v)}${esc(v.nome)}</button>`).join("")}</div>
      <button class="bigbtn btn-ghost" id="cbX" style="margin-top:14px;font-size:15px;padding:12px">Cancelar</button></div>`;
    ov.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { L.veiculo = b.dataset.v; passo3(); });
    ov.querySelector("#cbX").onclick = fecha;
  };
  const passo3 = () => { const v = cbVeic(L.veiculo);
    ov.innerHTML = `<div class="sheet" role="dialog" aria-label="Valor">${topo(3)}
      <h3 style="margin:0 0 4px;font-size:20px">Quanto foi colocado?</h3>
      <p style="margin:0 0 12px;color:#6B6B75;font-size:14px;display:flex;align-items:center;gap:6px">${cbIcone(v).replace("<svg ", '<svg style="width:18px;height:18px" ')}${esc(v.nome)} · <a href="#" id="cbTroca" style="color:var(--red)">trocar</a></p>
      <input class="cb-valor" id="cbValor" inputmode="decimal" placeholder="R$ 0,00" autocomplete="off">
      <div class="cb-mini"><label>Data<input type="date" id="cbData" value="${cbHoje()}" max="${cbHoje()}"></label><label>Observação<input id="cbObs" maxlength="200" placeholder="Opcional"></label></div>
      <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="cbVolta" style="font-size:15px;padding:12px">Voltar</button><button class="bigbtn btn-red" id="cbSalva" style="font-size:15px;padding:12px">Salvar</button></div></div>`;
    const inp = ov.querySelector("#cbValor"); setTimeout(() => inp.focus(), 60);
    inp.oninput = () => { const d = inp.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 7); inp.value = d ? (Number(d) / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 }) : ""; };
    ov.querySelector("#cbTroca").onclick = e => { e.preventDefault(); passo2(); };
    ov.querySelector("#cbVolta").onclick = passo2;
    ov.querySelector("#cbSalva").onclick = async () => {
      const valor = parseMoney(inp.value), data = ov.querySelector("#cbData").value || cbHoje();
      if (!(valor > 0)) { toast("Digite o valor."); inp.focus(); return; }
      const b = ov.querySelector("#cbSalva"); b.disabled = true; b.textContent = "Salvando…";
      try{
        await rpc("comb_lancar", { p_token: SESSION.token, p_veiculo: L.veiculo, p_valor: valor, p_data: data, p_obs: ov.querySelector("#cbObs").value, p_foto: L.foto ? L.foto.split(",")[1] : null });
        fecha(); toast(`${brl(valor)} no ${v.nome} lançado.`);
        const p = data.slice(0, 7); if (p !== cbPer) cbPer = p; await carregaComb(); desenhaComb();
      }catch(e){ b.disabled = false; b.textContent = "Salvar"; toast(msgErro(e)); }
    };
  };
  passo2();
}
document.getElementById("cbAdd").onclick = () => document.getElementById("cbArq").click();
document.getElementById("cbSemFoto").onclick = () => cbLancar(null);
document.getElementById("cbArq").onchange = async e => { const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try{ cbLancar(await cbComprime(f)); }catch(err){ toast("Não consegui abrir a foto."); } };
document.getElementById("cbAnt").onclick = async () => { cbPer = cbAddMes(cbPer, -1); await carregaComb(); desenhaComb(); };
document.getElementById("cbProx").onclick = async () => { if (cbPer >= perAtual()) return; cbPer = cbAddMes(cbPer, 1); await carregaComb(); desenhaComb(); };

/* resumo do mês fechado na tela inicial (dias 1 a 5) */
document.getElementById("hDias").insertAdjacentHTML("afterend", `<div id="hComb"></div>`);
async function carregaCombHome(){
  const el = document.getElementById("hComb"); if (!el) return; el.innerHTML = "";
  if (perfil() !== "admin" || new Date().getDate() > 5) return;
  const per = cbAddMes(perAtual(), -1);
  try{
    const r = await rpc("comb_listar", { p_token: SESSION.token, p_periodo: per }); if (!r || !(r.itens || []).length) return;
    const t = {}; r.itens.forEach(i => t[i.veiculo] = (t[i.veiculo] || 0) + Number(i.valor));
    const nome = id => ((r.veiculos || []).find(v => v.id === id) || { nome: id }).nome, tot = Object.values(t).reduce((a, x) => a + x, 0);
    el.innerHTML = `<div class="cb-home" role="button"><div class="cab"><b>${svg("bomba")}Combustível de ${esc(MESES[+per.slice(5) - 1])}</b>${svg("direita", "")}</div>
      ${(r.veiculos || []).map(v => `<div class="lin"><span>${esc(v.nome)}</span><b>${brl(t[v.id] || 0)}</b></div>`).join("")}
      <div class="tt"><span style="font-weight:700;color:var(--muted)">Total</span><b>${brl(tot)}</b></div></div>`;
    el.querySelector(".cb-home svg:last-child").style.cssText = "width:18px;height:18px;color:var(--muted)";
    el.querySelector(".cb-home").onclick = () => abreComb(per);
  }catch(e){}
}

/* ---------- versão computador (tela larga): menu lateral de vidro fixo e telas mais largas ---------- */
document.head.insertAdjacentHTML("beforeend", `<style id="deskCss">
@media (min-width:1100px){
  body.desk{--sbw:268px;background:
    radial-gradient(900px 520px at 8% -6%, rgba(215,20,26,.13), transparent 60%),
    radial-gradient(760px 520px at 96% 4%, rgba(255,184,0,.18), transparent 60%),
    radial-gradient(700px 600px at 70% 108%, rgba(215,20,26,.08), transparent 60%), var(--bg);background-attachment:fixed}
  body.desk.escuro{background:
    radial-gradient(900px 520px at 8% -6%, rgba(215,20,26,.22), transparent 60%),
    radial-gradient(760px 520px at 96% 4%, rgba(255,184,0,.10), transparent 60%), #0B0B0D;background-attachment:fixed}
  body.desk.sb-on .app{max-width:none!important;margin:0 0 0 calc(var(--sbw) + 36px);padding:16px 28px 0 0;box-sizing:border-box}
  body.desk.sb-on .js-menu{display:none!important}
  /* menu lateral */
  body.desk.sb-on #gaveta{position:fixed;inset:0 auto 0 0;width:calc(var(--sbw) + 20px);pointer-events:none;z-index:40;top:0!important}
  body.desk.sb-on #gaveta .veu{display:none}
  body.desk.sb-on #gaveta nav{pointer-events:auto;transform:none!important;transition:none;top:16px;left:16px;bottom:16px;width:var(--sbw);
    border-radius:28px;padding:14px 12px 12px;display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;
    background:rgba(255,255,255,.58);-webkit-backdrop-filter:blur(22px) saturate(170%);backdrop-filter:blur(22px) saturate(170%);
    border:1px solid rgba(255,255,255,.75);box-shadow:0 18px 50px rgba(60,20,10,.12),inset 0 1px 0 rgba(255,255,255,.8)}
  body.desk.escuro.sb-on #gaveta nav{background:rgba(26,26,30,.6);border-color:rgba(255,255,255,.08);box-shadow:0 18px 50px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.05)}
  @supports not ((backdrop-filter:blur(2px)) or (-webkit-backdrop-filter:blur(2px))){ body.desk.sb-on #gaveta nav{background:rgba(255,255,255,.94)} body.desk.escuro.sb-on #gaveta nav{background:rgba(26,26,30,.96)} }
  .sb-logo{display:flex;align-items:center;justify-content:center;height:58px;border-radius:20px;margin:0 2px 12px;
    background:linear-gradient(135deg,#E5161D 0%,#B80F14 100%);box-shadow:0 8px 22px rgba(215,20,26,.28),inset 0 1px 0 rgba(255,255,255,.25);cursor:pointer;flex:none}
  .sb-logo img{height:40px;width:auto;display:block}
  .sb-quem{display:flex;align-items:center;gap:11px;padding:6px 8px 12px;flex:none}
  .sb-quem .avatar{width:40px;height:40px;font-size:14px}
  .sb-quem b{display:block;font-size:15px;line-height:1.2} .sb-quem span{font-size:10.5px;font-weight:800;color:var(--red);letter-spacing:.06em}
  .sb-rol{flex:1;overflow-y:auto;overflow-x:hidden;position:relative;margin:0 -4px;padding:0 4px;scrollbar-width:thin;overscroll-behavior:contain}
  .sb-ind{position:absolute;left:4px;right:4px;top:0;height:0;border-radius:14px;opacity:0;pointer-events:none;
    background:linear-gradient(135deg,#E5161D,#C3111A);box-shadow:0 6px 16px rgba(215,20,26,.3);
    transition:top .38s cubic-bezier(.2,.8,.2,1),height .38s cubic-bezier(.2,.8,.2,1),opacity .2s}
  .sb-gr{margin-top:6px}
  .sb-gh{display:flex;align-items:center;justify-content:space-between;width:100%;border:0;background:none;cursor:pointer;
    font-family:inherit;font-size:10.5px;font-weight:800;letter-spacing:.09em;color:var(--muted);padding:9px 10px 5px;border-radius:10px}
  .sb-gh:hover{color:var(--ink)}
  .sb-gh svg{width:14px;height:14px;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
  .sb-gr.fechado .sb-gh svg{transform:rotate(-90deg)}
  .sb-gb{display:grid;grid-template-rows:1fr;transition:grid-template-rows .34s cubic-bezier(.2,.8,.2,1),opacity .25s}
  .sb-gr.fechado .sb-gb{grid-template-rows:0fr;opacity:0}
  .sb-gb > div{overflow:hidden}
  .sb-it{position:relative;z-index:1;display:flex;align-items:center;gap:12px;width:100%;padding:10px 12px;border:0;border-radius:14px;background:none;
    color:var(--ink);font-family:inherit;font-size:14px;font-weight:600;text-align:left;cursor:pointer;transition:color .25s,background .2s}
  .sb-it svg{width:19px;height:19px;flex:none;color:var(--muted);transition:color .25s}
  .sb-it:hover{background:rgba(0,0,0,.045)} body.desk.escuro .sb-it:hover{background:rgba(255,255,255,.06)}
  .sb-it.on{color:#fff} .sb-it.on svg{color:#fff} .sb-it.on:hover{background:none}
  .sb-it .chev{margin-left:auto;width:15px;height:15px;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
  .sb-it.aberto .chev{transform:rotate(90deg)}
  .sb-sub{display:grid;grid-template-rows:0fr;transition:grid-template-rows .34s cubic-bezier(.2,.8,.2,1)}
  .sb-sub.aberto{grid-template-rows:1fr}
  .sb-sub > div{overflow:hidden;padding-left:22px;position:relative}
  .sb-sub > div::before{content:"";position:absolute;left:21px;top:6px;bottom:6px;width:2px;border-radius:1px;background:rgba(0,0,0,.08)}
  body.desk.escuro .sb-sub > div::before{background:rgba(255,255,255,.1)}
  .sb-sub .sb-it{font-size:13px;padding:8px 12px 8px 16px}
  .sb-sub .sb-it svg{width:16px;height:16px}
  .sb-pe{flex:none;display:flex;align-items:center;gap:8px;padding-top:10px;margin-top:6px;border-top:1px solid rgba(0,0,0,.07)}
  body.desk.escuro .sb-pe{border-color:rgba(255,255,255,.08)}
  .sb-tema{flex:1;display:flex;align-items:center;gap:10px;border:0;background:rgba(0,0,0,.05);border-radius:16px;padding:7px 10px 7px 7px;cursor:pointer;font-family:inherit;font-size:13px;font-weight:700;color:var(--ink)}
  body.desk.escuro .sb-tema{background:rgba(255,255,255,.07)}
  .sb-sw{position:relative;width:46px;height:26px;border-radius:13px;background:#E9E4DC;flex:none;transition:background .35s}
  body.desk.escuro .sb-sw{background:#3A3A42}
  .sb-sw i{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:10px;background:#fff;display:grid;place-items:center;color:#E0A100;
    box-shadow:0 2px 6px rgba(0,0,0,.18);transition:transform .38s cubic-bezier(.2,.8,.2,1),background .35s,color .35s}
  body.desk.escuro .sb-sw i{transform:translateX(20px);background:#1C1C22;color:#FFD15C}
  .sb-sw svg{width:13px;height:13px}
  .sb-sair{width:40px;height:40px;border-radius:14px;border:0;background:rgba(0,0,0,.05);display:grid;place-items:center;cursor:pointer;color:var(--muted)}
  .sb-sair:hover{color:var(--red)} .sb-sair svg{width:18px;height:18px}
  body.desk.escuro .sb-sair{background:rgba(255,255,255,.07)}
  /* barra vermelha do topo nas telas de atendimento */
  body.desk.sb-on .app > header{position:sticky;top:16px;border-radius:24px 24px 0 0;box-shadow:0 10px 30px rgba(215,20,26,.18)}
  body.desk.sb-on .app > .strip{border-radius:0 0 24px 24px;margin-bottom:8px}
  /* larguras */
  body.desk.sb-on #viewScan,body.desk.sb-on #viewCesta,body.desk.sb-on #viewComp{max-width:780px;width:100%;margin:0 auto;box-sizing:border-box}
  body.desk.sb-on #viewCompAdmin{max-width:1240px;width:100%;margin:0 auto}
  body.desk.sb-on #viewHome,body.desk.sb-on #viewPromo,body.desk.sb-on #viewRede,body.desk.sb-on #viewRank,body.desk.sb-on #viewHist,body.desk.sb-on #viewDias,body.desk.sb-on #viewComb{max-width:1160px!important;width:100%;margin:0 auto;padding-top:8px}
  body.desk.sb-on .h-top{min-height:8px;justify-content:flex-end}
  body.desk.sb-on .r-tit h1,body.desk.sb-on .h-ola h1,body.desk.sb-on #hNome{font-size:40px}
  /* início em duas colunas */
  body.desk.sb-on #viewHome{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);grid-template-areas:"top top" "ola ola" "card lado" "tiles lado";column-gap:24px;align-items:start}
  body.desk.sb-on #viewHome > .h-top{grid-area:top} body.desk.sb-on #viewHome > .h-ola{grid-area:ola}
  body.desk.sb-on #hCard{grid-area:card;margin-top:0} body.desk.sb-on #hLado{grid-area:lado} body.desk.sb-on #hTiles{grid-area:tiles}
  body.desk.sb-on #hLado > div > div:first-child > *:first-child,body.desk.sb-on #hLado > div > *:first-child{margin-top:0}
  body.desk.sb-on #hTiles{grid-template-columns:repeat(3,minmax(0,1fr))}
  /* listas em duas colunas */
  body.desk.sb-on #prLista,body.desk.sb-on #rdLista,body.desk.sb-on #rkLista,body.desk.sb-on #hiLista{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;align-items:start}
  body.desk.sb-on .pr-busca{max-width:560px}
  body.desk.sb-on #viewComb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:20px;align-items:start}
  body.desk.sb-on #viewComb > .h-top,body.desk.sb-on #viewComb > .r-tit{grid-column:1/-1}
  body.desk.sb-on #cbAdd{grid-column:1;max-width:none} body.desk.sb-on #cbSemFoto{grid-column:1}
  body.desk.sb-on #cbResumo{grid-column:1} body.desk.sb-on #cbLista{grid-column:2;grid-row:3 / span 3;margin-top:0!important}
  /* painel do administrador: as seções ficam no menu lateral */
  body.desk.sb-on .adm-nav{display:none!important}
  body.desk.sb-on.adm .app{max-width:none!important}
  body.desk.sb-on.adm #viewAdmin{display:block!important;max-width:1240px;margin:0 auto;padding:22px 0 40px}
  body.desk.sb-on.adm #viewAdmin.hidden{display:none!important}
  /* cartões com leve vidro */
  body.desk.sb-on .cardv,body.desk.sb-on .cp-card{box-shadow:0 1px 2px rgba(0,0,0,.04),0 10px 30px rgba(60,20,10,.06)}
}
@media (min-width:1100px) and (prefers-reduced-motion:reduce){ .sb-ind,.sb-gb,.sb-sub,.sb-sw i{transition:none!important} }
</style>`);
ICO.chevd = '<path d="M6 9l6 6 6-6"/>';
ICO.chevr = '<path d="M9 6l6 6-6 6"/>';
ICO.sol = ICO.sol || '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';

const MQ_DESK = window.matchMedia("(min-width:1100px)");
const LS_SB = "fmp_sb_fechados";
let sbFechados = []; try{ sbFechados = JSON.parse(localStorage.getItem(LS_SB) || "[]"); }catch(e){}
let sbPainelAberto = true;
const ehDesk = () => MQ_DESK.matches;

/* grupos do menu no computador */
function gruposDesk(){
  const p = perfil(), G = [];
  G.push({ k: "menu", t: "ATENDIMENTO", it: [["home","casa","Início"],["scan","scan","Consultar preço"],["promo","promo","Promoções ativas"],["cesta","cesta","Cesta / orçamento"],["comp","pix","Comprovantes PIX"]] });
  const vend = [];
  if (p !== "admin") vend.push(["meta","meta","Minha meta"],["dias","hist","Vendas dia a dia"]);
  vend.push(["hist","hist","Meses anteriores"]);
  if (p === "gerente") vend.push(["rank","ranking","Ranking da loja"]);
  G.push({ k: "vendas", t: "VENDAS", it: vend });
  if (p === "admin") G.push({ k: "gestao", t: "GESTÃO", it: [["rede","rede","Visão da rede"],["rank","ranking","Rankings das lojas"],["conc","pix","Conciliação PIX"],["comb","bomba","Combustível"],["painel","engr","Administração"]] });
  G.push({ k: "conta", t: "CONTA", it: [["senha","chave","Trocar minha senha"]] });
  return G;
}
function marcadoDesk(){
  if (atual === "viewAdmin") return "painel:" + (typeof secAtual !== "undefined" ? secAtual : "");
  if (atual === "viewCompAdmin" || !document.getElementById("viewCompAdmin").classList.contains("hidden")) return "conc";
  return {viewHome:"home",viewScan:"scan",viewCesta:"cesta",viewComp:"comp",viewRank:"rank",viewRede:"rede",viewHist:"hist",viewPromo:"promo",viewDias:"dias",viewComb:"comb"}[atual] || "";
}
function desenhaSidebar(){
  const nav = document.getElementById("gvNav"); if (!nav || !SESSION) return;
  const mk = marcadoDesk(), escuro = document.body.classList.contains("escuro");
  const assin = [perfil(), escuro, SESSION.nome, SESSION.loja].join("|");
  if (nav.dataset.sb === assin && nav.querySelector(".sb-rol")){
    nav.querySelectorAll(".sb-it[data-sbir],.sb-it[data-sbs]").forEach(b => b.classList.toggle("on", (b.dataset.sbir || "painel:" + b.dataset.sbs) === mk));
    if (mk.startsWith("painel:")){ const pb = nav.querySelector("[data-sbp]"); if (pb && !pb.classList.contains("aberto")){ pb.classList.add("aberto"); pb.nextElementSibling.classList.add("aberto"); setTimeout(sbIndicador, 360); } }
    sbIndicador(); return;
  }
  nav.dataset.sb = assin;
  const logo = (document.querySelector(".app > header .logoimg") || {}).src || "";
  const rolAnt = nav.querySelector(".sb-rol"), sc = rolAnt ? rolAnt.scrollTop : 0;
  const item = ([d, ic, t]) => {
    if (d === "painel"){
      const ab = sbPainelAberto || mk.startsWith("painel:");
      return `<button class="sb-it ${ab ? "aberto" : ""}" data-sbp="1">${svg(ic)}<span>${t}</span>${svg("chevr").replace("<svg ", '<svg class="chev" ')}</button>
        <div class="sb-sub ${ab ? "aberto" : ""}"><div>${SECOES.map(([k, i2, t2]) => `<button class="sb-it ${mk === "painel:" + k ? "on" : ""}" data-sbs="${k}">${svg(i2)}<span>${t2}</span></button>`).join("")}</div></div>`;
    }
    return `<button class="sb-it ${d === mk ? "on" : ""}" data-sbir="${d}">${svg(ic)}<span>${t}</span></button>`;
  };
  nav.innerHTML = `${logo ? `<div class="sb-logo" data-sbir="home" title="Início"><img src="${logo}" alt="Farmácia Popular"></div>` : ""}
    <div class="sb-quem"><div class="avatar">${esc(iniciais(SESSION.nome))}</div><div><b>${esc(primeiroNome(SESSION.nome))}</b><span>${esc(nomePerfil(perfil()).toUpperCase())} · ${esc((SESSION.loja || "").toUpperCase())}</span></div></div>
    <div class="sb-rol"><div class="sb-ind"></div>${gruposDesk().filter(g => g.it.length).map(g => `<div class="sb-gr ${sbFechados.includes(g.k) ? "fechado" : ""}" data-gk="${g.k}">
      <button class="sb-gh" data-sbg="${g.k}">${g.t}${svg("chevd")}</button><div class="sb-gb"><div>${g.it.map(item).join("")}</div></div></div>`).join("")}</div>
    <div class="sb-pe"><button class="sb-tema" data-sbtema="1"><span class="sb-sw"><i>${svg(escuro ? "lua" : "sol")}</i></span><span>${escuro ? "Modo noturno" : "Modo claro"}</span></button>
      <button class="sb-sair" data-sbir="sair" title="Sair" aria-label="Sair">${svg("sair")}</button></div>`;
  const rol = nav.querySelector(".sb-rol"); rol.scrollTop = sc;
  nav.querySelectorAll("[data-sbir]").forEach(b => b.onclick = () => sbIr(b.dataset.sbir));
  nav.querySelectorAll("[data-sbs]").forEach(b => b.onclick = () => { sbMarca(b); if (atual !== "viewAdmin"){ irPara("painel"); setTimeout(() => { try{ mostraSecao(b.dataset.sbs); }catch(e){} }, 260); } else mostraSecao(b.dataset.sbs); });
  nav.querySelectorAll("[data-sbg]").forEach(b => b.onclick = () => { const gr = b.parentElement, k = b.dataset.sbg;
    gr.classList.toggle("fechado"); sbFechados = gr.classList.contains("fechado") ? [...new Set([...sbFechados, k])] : sbFechados.filter(x => x !== k);
    try{ localStorage.setItem(LS_SB, JSON.stringify(sbFechados)); }catch(e){} setTimeout(sbIndicador, 360); });
  const pb = nav.querySelector("[data-sbp]");
  if (pb) pb.onclick = () => { sbPainelAberto = !pb.classList.contains("aberto"); pb.classList.toggle("aberto", sbPainelAberto); pb.nextElementSibling.classList.toggle("aberto", sbPainelAberto); setTimeout(sbIndicador, 360); };
  nav.querySelector("[data-sbtema]").onclick = () => { trocaTema(); setTimeout(desenhaSidebar, 10); };
  sbIndicador(true);
}
function sbMarca(b){ document.querySelectorAll("#gvNav .sb-it.on").forEach(x => x.classList.remove("on")); b.classList.add("on"); sbIndicador(); }
function sbIr(d){
  const b = document.querySelector(`#gvNav [data-sbir="${d}"].sb-it`); if (b) sbMarca(b);
  if (d === "sair"){ irPara("sair"); return; }
  if (d === "conc"){ irPara("comp"); setTimeout(() => { const x = document.getElementById("cpAbrirAdmin"); if (x) x.click(); setTimeout(sincronizaDesk, 120); }, 320); return; }
  irPara(d);
}
let sbIndPrimeira = true;
function sbIndicador(semAnim){
  const nav = document.getElementById("gvNav"); if (!nav) return;
  const ind = nav.querySelector(".sb-ind"), rol = nav.querySelector(".sb-rol"), on = nav.querySelector(".sb-it.on");
  if (!ind || !rol) return;
  const visivelOn = on && on.offsetParent && on.getBoundingClientRect().height > 4;
  if (!visivelOn){ ind.style.opacity = "0"; return; }
  const r = on.getBoundingClientRect(), rr = rol.getBoundingClientRect();
  if (semAnim || sbIndPrimeira){ ind.style.transition = "none"; requestAnimationFrame(() => { ind.style.transition = ""; }); sbIndPrimeira = false; }
  ind.style.top = (r.top - rr.top + rol.scrollTop) + "px"; ind.style.height = r.height + "px"; ind.style.opacity = "1";
}
/* início: lembretes, dias e combustível numa coluna ao lado */
(function(){ const h = document.getElementById("viewHome"), card = document.getElementById("hCard"); if (!h || !card || document.getElementById("hLado")) return;
  const lado = document.createElement("div"); lado.id = "hLado"; lado.style.display = "contents"; const dentro = document.createElement("div"); lado.appendChild(dentro);
  card.after(lado); ["hLemb","hDias","hComb"].forEach(id => { const el = document.getElementById(id); if (el) dentro.appendChild(el); }); })();
function sincronizaDesk(){
  const d = ehDesk(), on = d && !!SESSION && document.getElementById("viewLogin").classList.contains("hidden");
  document.body.classList.toggle("desk", d); document.body.classList.toggle("sb-on", on);
  const lado = document.getElementById("hLado"); if (lado){ lado.style.display = on ? "block" : "contents"; lado.firstElementChild.style.display = on ? "block" : "contents"; }
  const g = document.getElementById("gaveta");
  if (on){ g.classList.remove("aberta"); g.setAttribute("aria-hidden", "false"); desenhaSidebar(); }
  else if (d){ document.getElementById("gvNav").innerHTML = ""; }
}
const desenhaGavetaCel = desenhaGaveta;
desenhaGaveta = function(){ if (ehDesk() && SESSION) desenhaSidebar(); else desenhaGavetaCel(); };
const fechaGavetaCel = fechaGaveta;
fechaGaveta = function(){ if (document.body.classList.contains("sb-on")) return; fechaGavetaCel(); };
const showDesk = window.show;
window.show = show = function(view){ showDesk(view); sincronizaDesk(); };
const mostraSecaoCel = mostraSecao;
mostraSecao = function(k){ mostraSecaoCel(k); if (document.body.classList.contains("sb-on")) desenhaSidebar(); };
const trocaTemaCel = trocaTema;
trocaTema = function(){ trocaTemaCel(); if (document.body.classList.contains("sb-on")) setTimeout(desenhaSidebar, 10); };
(MQ_DESK.addEventListener ? MQ_DESK.addEventListener("change", () => { if (!ehDesk()) desenhaGavetaCel(); sincronizaDesk(); }) : MQ_DESK.addListener(sincronizaDesk));
window.addEventListener("resize", () => sbIndicador(true));
document.addEventListener("click", e => { if (e.target.closest("#cpAbrirAdmin,#cpaVoltar,#cpVoltar")) setTimeout(sincronizaDesk, 150); });
setTimeout(sincronizaDesk, 0);

/* ---------- ajustes de layout, contagem nos rankings, orçamentos salvos e encomendas entre filiais ---------- */
document.head.insertAdjacentHTML("beforeend", `<style id="extrasCss">
  /* fundo: a página inteira acompanha o fundo (sem faixa preta ao rolar) */
  body.desk{height:auto!important;min-height:100%}
  html.escuro{background:#0B0B0D}
  /* faixa amarela presa logo abaixo da barra vermelha */
  .app > .strip{position:-webkit-sticky;position:sticky;top:var(--hdr-h,0px);z-index:29}
  body.desk.sb-on .app > header{z-index:46}
  body.desk.sb-on .app > .strip{top:calc(16px + var(--hdr-h,0px));z-index:46;box-shadow:0 10px 24px rgba(0,0,0,.08)}
  /* véu no topo: nada do conteúdo aparece acima da barra vermelha ao rolar */
  body.desk.sb-on:not(.na-home)::before{content:"";position:fixed;left:calc(var(--sbw) + 30px);right:0;top:0;height:44px;z-index:45;background:inherit;pointer-events:none}
  /* ícones extras */
  .ex-badge{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:var(--red);color:#fff;font-size:11.5px;font-weight:800;margin-left:auto;box-sizing:border-box}
  .sb-it.on .ex-badge,#gaveta .it.on .ex-badge{background:#fff;color:var(--red)}
  /* telas novas */
  #viewOrc,#viewEnc{max-width:560px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot,0px));width:100%;box-sizing:border-box;min-width:0}
  body.desk.sb-on #viewOrc,body.desk.sb-on #viewEnc{max-width:1160px!important;padding-top:8px}
  .ex-busca{display:flex;align-items:center;gap:10px;background:var(--card);border-radius:18px;padding:0 14px;margin:0 0 12px}
  .ex-busca svg{width:18px;height:18px;color:var(--muted);flex:none}
  .ex-busca input{flex:1;border:0;background:none;padding:13px 0;font-family:inherit;font-size:15px;color:var(--ink);outline:none;min-width:0}
  .ex-lista{display:grid;gap:12px}
  body.desk.sb-on .ex-lista{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
  .ex-card{background:var(--card);border-radius:24px;padding:16px;box-shadow:0 1px 2px rgba(0,0,0,.04)}
  .ex-cab{display:flex;align-items:center;gap:12px}
  .ex-av{width:42px;height:42px;border-radius:21px;background:#FDECEC;color:var(--red);display:grid;place-items:center;font-weight:800;font-size:15px;flex:none}
  body.escuro .ex-av{background:#3A1012;color:#FF8A8E}
  .ex-cab .g{flex:1;min-width:0} .ex-cab b{display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ex-cab small{display:block;color:var(--muted);font-size:12.5px;margin-top:1px}
  .ex-tag{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;padding:4px 10px;border-radius:999px;background:#FFF4CC;color:#6A4D00;letter-spacing:.02em}
  body.escuro .ex-tag{background:#3A3000;color:#FFE27A}
  .ex-itens{margin:12px 0 0;padding:10px 12px;border-radius:16px;background:var(--bg);font-size:13px;line-height:1.55}
  .ex-itens div{display:flex;justify-content:space-between;gap:10px} .ex-itens span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ex-itens em{font-style:normal;color:var(--muted)}
  .ex-tot{display:flex;justify-content:space-between;align-items:baseline;margin-top:10px;font-size:13px;color:var(--muted)}
  .ex-tot b{font-size:20px;color:var(--ink);font-variant-numeric:tabular-nums}
  .ex-acoes{display:flex;gap:8px;margin-top:12px}
  .ex-acoes button{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:14px;padding:11px 10px;font-family:inherit;font-weight:700;font-size:13.5px;cursor:pointer;background:var(--bg);color:var(--ink)}
  .ex-acoes button svg{width:18px;height:18px}
  .ex-acoes .wa{background:#25D366;color:#fff;flex:1.3} .ex-acoes .wa:hover{background:#1EBE5A}
  .ex-acoes .x{flex:0 0 44px;color:var(--muted)}
  .ex-acoes .ok{background:#118A3E;color:#fff} .ex-acoes .no{background:var(--bg);color:var(--red)}
  .ex-vazio{background:var(--card);border-radius:24px;padding:28px 20px;text-align:center;color:var(--muted);font-size:14px}
  .ex-vazio svg{width:40px;height:40px;color:#C9C3BA;display:block;margin:0 auto 8px}
  .ex-seg{display:flex;gap:6px;background:var(--card);border-radius:18px;padding:5px;margin:0 0 12px;overflow-x:auto;scrollbar-width:none}
  .ex-seg button{flex:1;white-space:nowrap;border:0;background:none;border-radius:14px;padding:10px 12px;font-family:inherit;font-weight:700;font-size:13.5px;color:var(--muted);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}
  .ex-seg button.on{background:var(--ink);color:var(--card)}
  .ex-seg .ex-badge{margin-left:2px}
  .ex-add{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;border:0;border-radius:22px;background:var(--red);color:#fff;font-family:inherit;font-size:16px;font-weight:800;padding:15px;cursor:pointer;margin:0 0 14px;box-shadow:0 6px 18px rgba(200,16,26,.22)}
  .ex-add svg{width:22px;height:22px}
  .ex-chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}
  .ex-chips button{border:1.5px solid #E3DFD8;background:var(--card);color:var(--ink);border-radius:999px;padding:7px 12px;font-family:inherit;font-weight:700;font-size:12.5px;cursor:pointer}
  .ex-chips button.on{background:var(--red);border-color:var(--red);color:#fff}
  body.escuro .ex-chips button{border-color:#34343A}
  .ex-dia{font-size:11.5px;font-weight:800;letter-spacing:.08em;color:var(--muted);margin:16px 4px 8px}
  body.desk.sb-on .ex-dia{grid-column:1/-1}
  .ex-rota{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:800;color:var(--muted);letter-spacing:.04em;text-transform:uppercase}
  .ex-rota i{flex:1;height:2px;background:repeating-linear-gradient(90deg,#D8D2C9 0 6px,transparent 6px 10px);border-radius:1px}
  .ex-rota b{color:var(--ink);font-size:12px}
  .ex-prod{font-size:16.5px;font-weight:800;margin:10px 0 2px;line-height:1.25}
  .ex-cod{font-size:12.5px;color:var(--muted)}
  .ex-st{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;padding:5px 10px;border-radius:999px}
  .ex-st.pend{background:#FFF4CC;color:#6A4D00} .ex-st.ok{background:#E3F4E8;color:#118A3E} .ex-st.rec{background:#FDE3E1;color:#A50E13} .ex-st.can{background:#F0ECE6;color:#6B6B75}
  body.escuro .ex-st.pend{background:#3A3000;color:#FFE27A} body.escuro .ex-st.ok{background:#0F2A18;color:#4ADE80} body.escuro .ex-st.rec{background:#3A1214;color:#FF8A8E} body.escuro .ex-st.can{background:#2A2A30;color:#B5B5BD}
  .ex-tl{margin:12px 0 0;padding:0 0 0 18px;position:relative;font-size:13px}
  .ex-tl::before{content:"";position:absolute;left:5px;top:6px;bottom:6px;width:2px;background:#E8E4DE;border-radius:1px}
  body.escuro .ex-tl::before{background:#2E2E33}
  .ex-tl div{position:relative;padding:2px 0 8px} .ex-tl div::before{content:"";position:absolute;left:-17px;top:6px;width:10px;height:10px;border-radius:5px;background:#C9C3BA}
  .ex-tl div.ok::before{background:#118A3E} .ex-tl div.rec::before{background:var(--red)} .ex-tl div.pend::before{background:#E0A100;box-shadow:0 0 0 4px rgba(224,161,0,.18)}
  .ex-tl small{color:var(--muted)} .ex-tl em{display:block;font-style:normal;color:var(--ink);background:var(--bg);border-radius:10px;padding:6px 9px;margin-top:4px}
  .ex-home{background:var(--card);border-radius:28px;padding:18px;margin-top:12px;border:2px solid #FFD666;position:relative;overflow:hidden}
  body.escuro .ex-home{border-color:#6A4D00}
  .ex-home .cab{display:flex;align-items:center;gap:10px} .ex-home .cab b{font-size:16px;flex:1}
  .ex-home .cab .ic{width:38px;height:38px;border-radius:19px;background:#FFF4CC;color:#6A4D00;display:grid;place-items:center}
  body.escuro .ex-home .cab .ic{background:#3A3000;color:#FFE27A}
  .ex-home .cab .ic svg{width:20px;height:20px}
  .ex-home .lin{display:flex;justify-content:space-between;gap:10px;font-size:13.5px;padding:7px 0;border-top:1px solid var(--bg)}
  .ex-home .lin span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .ex-home .lin small{color:var(--muted);white-space:nowrap}
  .ex-home button.ir{width:100%;margin-top:10px;border:0;border-radius:16px;background:var(--ink);color:var(--card);padding:12px;font-family:inherit;font-weight:800;font-size:14px;cursor:pointer}
  .ex-f{display:grid;gap:10px}
  .ex-f label{display:flex;flex-direction:column;gap:5px;font-size:12.5px;font-weight:700;color:#6B6B75}
  .ex-f input,.ex-f textarea{padding:12px;border-radius:14px;border:1.5px solid #E3DFD8;font-size:16px;font-family:inherit;background:#fff;color:#1C1C22;min-width:0}
  .ex-f textarea{min-height:64px;resize:vertical}
  .ex-sug{display:grid;gap:4px;max-height:220px;overflow:auto;margin-top:4px}
  .ex-sug button{display:flex;justify-content:space-between;gap:10px;text-align:left;border:1.5px solid #EEE9E2;background:#fff;border-radius:12px;padding:9px 11px;font-family:inherit;font-size:13.5px;cursor:pointer;color:#1C1C22}
  .ex-sug button small{color:#6B6B75;white-space:nowrap}
  .ex-sug button.on{border-color:var(--red);background:#FFF5F5}
  .ex-qtd{display:flex;align-items:center;gap:10px}
  .ex-qtd button{width:40px;height:40px;border-radius:20px;border:1.5px solid #E3DFD8;background:#fff;font-size:20px;font-weight:700;cursor:pointer;color:#1C1C22}
  .ex-qtd b{min-width:34px;text-align:center;font-size:18px}
  .ex-lojas{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
  .ex-lojas button{border:2px solid #E3DFD8;background:#fff;border-radius:14px;padding:11px 8px;font-family:inherit;font-weight:800;font-size:13.5px;cursor:pointer;color:#1C1C22;text-align:left}
  .ex-lojas button small{display:block;font-weight:600;color:#6B6B75;font-size:11px}
  .ex-lojas button.on{border-color:var(--red);background:#FFF5F5}
  .ex-motivos{display:flex;flex-wrap:wrap;gap:6px}
  .ex-motivos button{border:1.5px solid #E3DFD8;background:#fff;border-radius:999px;padding:7px 11px;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;color:#1C1C22}
  .ex-motivos button.on{border-color:var(--red);color:var(--red);background:#FFF5F5}
  body.escuro .ex-f input,body.escuro .ex-f textarea,body.escuro .ex-sug button,body.escuro .ex-qtd button,body.escuro .ex-lojas button,body.escuro .ex-motivos button{background:#1F1F23;border-color:#34343A;color:var(--ink)}
  body.escuro .ex-sug button.on,body.escuro .ex-lojas button.on,body.escuro .ex-motivos button.on{background:#3A1214;border-color:#FF6B70}
  .cesta-salvos{display:inline-flex;align-items:center;gap:6px}
</style>`);
ICO.salvo = '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>';
ICO.caixa = '<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5L12 12l9-4.5M12 12v9"/>';
ICO.wa = '<path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.2A8.5 8.5 0 1 1 20.5 11.6z"/><path d="M9 8.5c.2 2.9 2.6 5.3 5.5 5.5l1.2-1.3-1.8-.9-.9.8a4 4 0 0 1-2.1-2.1l.8-.9-.9-1.8z"/>';
ICO.lupa = ICO.lupa || '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>';
ICO.lixo = '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>';
ICO.ok = '<path d="M5 12.5l4.5 4.5L19 7.5"/>';
ICO.xis = '<path d="M6 6l12 12M18 6L6 18"/>';
ICO.abrir = '<path d="M4 6h16M4 12h16M4 18h10"/>';
Object.assign(ERROS, { INFORME_CLIENTE: "Digite o nome do cliente.", CESTA_VAZIA: "A cesta está vazia.", INFORME_PRODUTO: "Escolha ou digite o produto.",
  LOJA_INVALIDA: "Escolha a loja.", MESMA_LOJA: "Escolha outra loja: essa é a sua.", INFORME_MOTIVO: "Explique o motivo da recusa.",
  JA_RESPONDIDA: "Essa encomenda já foi respondida por outra pessoa.", NAO_PODE_CANCELAR: "Essa encomenda não pode mais ser cancelada.", NAO_PODE_EXCLUIR: "Você não pode excluir esse orçamento." });
const numLoja = l => LOJAS.indexOf(l) + 1;
const quandoRel = iso => { if (!iso) return ""; const d = new Date(iso), m = Math.round((Date.now() - d) / 60000);
  if (m < 1) return "agora"; if (m < 60) return `há ${m} min`; if (m < 600 && d.toDateString() === new Date().toDateString()) return `há ${Math.round(m / 60)} h`;
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) + " " + d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); };
const diaTxt = iso => { const d = new Date(iso), h = new Date(), o = new Date(Date.now() - 864e5);
  if (d.toDateString() === h.toDateString()) return "HOJE"; if (d.toDateString() === o.toDateString()) return "ONTEM";
  return d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit" }).toUpperCase(); };
const foneFmt = n => { const d = String(n || "").replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, ""); if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`; if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`; return d; };
function folha(html, aoAbrir){
  const ov = document.createElement("div"); ov.className = "overlay"; ov.innerHTML = `<div class="sheet" role="dialog">${html}</div>`;
  document.body.appendChild(ov); ov.onclick = e => { if (e.target === ov) ov.remove(); }; if (aoAbrir) aoAbrir(ov); return ov;
}

/* ===== contagem animada nos rankings ===== */
function contaValores(box){
  if (!box) return;
  box.querySelectorAll("*").forEach(el => { if (el.children.length) return; const t = el.textContent.trim(), m = /^R\$\s?([\d.]+,\d{2})$/.exec(t); if (!m) return;
    const alvo = Number(m[1].replace(/\./g, "").replace(",", ".")); if (!(alvo > 0)) return;
    const ini = performance.now(), dur = 1100 + Math.min(600, alvo / 400);
    const passo = a => { const x = Math.min(1, (a - ini) / dur), e = 1 - Math.pow(1 - x, 3); el.textContent = brl(alvo * e); if (x < 1 && el.isConnected) requestAnimationFrame(passo); else el.textContent = t; };
    requestAnimationFrame(passo); });
}
const abreRankingAnt = abreRanking;
abreRanking = async function(...a){ const r = await abreRankingAnt.apply(this, a); contaValores(document.getElementById("rkResumo")); contaValores(document.getElementById("rkLista")); return r; };
const abreRedeAnt = abreRede;
abreRede = async function(...a){ const r = await abreRedeAnt.apply(this, a); contaValores(document.getElementById("rdResumo")); contaValores(document.getElementById("rdLista")); return r; };

/* ===== ORÇAMENTOS SALVOS ===== */
NOVAS.push("viewOrc", "viewEnc");
document.querySelector(".app").insertAdjacentHTML("beforeend", `<main id="viewOrc" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button></div>
  <div class="r-tit"><small>ATENDIMENTO</small><h1>Orçamentos salvos</h1><p id="orSub"></p></div>
  <label class="ex-busca">${svg("lupa")}<input id="orBusca" placeholder="Buscar por cliente, telefone ou produto" autocomplete="off"></label>
  <div class="ex-lista" id="orLista"></div>
</main>
<main id="viewEnc" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button></div>
  <div class="r-tit"><small id="enLoja">ENCOMENDAS ENTRE LOJAS</small><h1>Encomendas</h1><p id="enSub"></p></div>
  <button class="ex-add" id="enNova">${svg("caixa")}Pedir produto de outra loja</button>
  <div class="ex-seg" id="enSeg"></div>
  <div id="enFiltros"></div>
  <div class="ex-lista" id="enLista"></div>
</main>`);
/* botão na cesta */
(function(){
  const copiar = document.getElementById("cestaCopiar"); if (!copiar) return;
  copiar.parentElement.insertAdjacentHTML("afterend", `<div class="row"><button class="bigbtn btn-ghost" id="cestaGuardar" style="font-size:15px">${svg("salvo")}Guardar orçamento do cliente</button></div>`);
  const top = document.querySelector("#viewCesta .cesta-top h2");
  if (top) top.insertAdjacentHTML("afterend", `<button class="mini cesta-salvos" id="cestaSalvos">${svg("salvo").replace("<svg ", '<svg style="width:15px;height:15px" ')}Salvos</button>`);
  document.getElementById("cestaGuardar").onclick = () => guardarOrc();
  document.getElementById("cestaSalvos").onclick = () => abreOrc();
})();
let ORC = [], orcAtual = null;   // orcAtual: {id, cliente, whatsapp} quando a cesta veio de um orçamento salvo
function guardarOrc(){
  if (!CESTA.length){ toast("A cesta está vazia."); return; }
  const t = cestaTotal(); if (orcAtual && !orcAtual.k) orcAtual = null; const ed = orcAtual;
  folha(`<h3 style="margin:0 0 4px;font-size:20px">Guardar orçamento</h3>
    <p style="margin:0 0 12px;color:#6B6B75;font-size:14px">${CESTA.length} ${CESTA.length === 1 ? "item" : "itens"} · total ${fmt(t.total)}</p>
    <div class="ex-f"><label>Nome do cliente *<input id="ogNome" maxlength="80" autocomplete="off" value="${esc(ed ? ed.cliente : "")}" placeholder="Ex.: Dona Maria (Bairro Centro)"></label>
    <label>WhatsApp do cliente<input id="ogWa" inputmode="tel" autocomplete="off" value="${esc(ed ? foneFmt(ed.whatsapp) : "")}" placeholder="(86) 9 9999-9999"></label></div>
    ${ed ? `<label class="entrega" style="margin-top:10px"><input type="checkbox" id="ogNovo"><span>Salvar como um orçamento novo<small style="display:block;color:#6B6B75;font-weight:500;font-size:12px">Desmarcado, atualiza o orçamento de ${esc(ed.cliente)}</small></span></label>` : ""}
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="ogNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="ogSim" style="font-size:15px;padding:12px">Guardar</button></div>`, ov => {
    const wa = ov.querySelector("#ogWa"); setTimeout(() => ov.querySelector("#ogNome").focus(), 60);
    wa.oninput = () => { const d = wa.value.replace(/\D/g, "").slice(0, 11); wa.value = d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length > 10 ? 7 : 6)}${d.length > 6 ? "-" + d.slice(d.length > 10 ? 7 : 6) : ""}` : d; };
    ov.querySelector("#ogNo").onclick = () => ov.remove();
    ov.querySelector("#ogSim").onclick = async () => {
      const nome = ov.querySelector("#ogNome").value.trim(), fone = wa.value.replace(/\D/g, "");
      if (nome.length < 2){ toast("Digite o nome do cliente."); return; }
      if (fone && fone.length < 10){ toast("WhatsApp incompleto: coloque o DDD e o número."); return; }
      const b = ov.querySelector("#ogSim"); b.disabled = true; b.textContent = "Guardando…";
      try{
        const novo = !ed || nome !== ed.cliente || (ov.querySelector("#ogNovo") && ov.querySelector("#ogNovo").checked);
        const r = await rpc("orc_salvar", { p_token: SESSION.token, p_id: novo ? null : ed.id, p_cliente: nome, p_whatsapp: fone, p_itens: JSON.parse(JSON.stringify(CESTA)),
          p_total: Math.round(t.total * 100) / 100, p_texto: textoOrcamento(), p_cfg: { entrega: !!ENTREGA, mtotal: !!MTOTAL } });
        orcAtual = { id: r.id, cliente: nome, whatsapp: fone, k: assinaCesta() }; ov.remove();
        confirmBox(`Orçamento de <b>${esc(nome)}</b> guardado.${fone ? "<br>Quer mandar agora pelo WhatsApp?" : ""}`, () => { if (fone) mandaWhats({ cliente: nome, whatsapp: fone, texto: textoOrcamento() }); else abreOrc(); },
          { title: "Guardado ✅", no: "Fechar", yes: fone ? "Mandar no WhatsApp" : "Ver salvos" });
      }catch(e){ b.disabled = false; b.textContent = "Guardar"; toast(msgErro(e)); }
    };
  });
}
/* a cesta só continua "ligada" ao orçamento salvo enquanto não for esvaziada */
const assinaCesta = () => CESTA.map(x => x.k).join("|");
const salvaCestaEx = salvaCesta;
salvaCesta = function(){ salvaCestaEx(); if (!CESTA.length) orcAtual = null; };
function mandaWhats(o){
  const txt = `Olá, ${String(o.cliente).split(/\s+/)[0]}! 👋\n\n` + (o.texto || "");
  try{ navigator.clipboard.writeText(txt); }catch(e){}
  let d = String(o.whatsapp || "").replace(/\D/g, ""); if (d.length === 10 || d.length === 11) d = "55" + d;
  window.open((d ? `https://wa.me/${d}` : "https://wa.me/") + "?text=" + encodeURIComponent(txt), "_blank");
  toast("Abrindo o WhatsApp. A mensagem também foi copiada.");
}
async function abreOrc(){
  show("viewOrc"); document.getElementById("orSub").textContent = "Carregando…";
  try{ ORC = await rpc("orc_listar", { p_token: SESSION.token }) || []; }catch(e){ ORC = []; toast(msgErro(e)); }
  desenhaOrc();
}
function desenhaOrc(){
  const q = normEx(document.getElementById("orBusca").value), p = perfil();
  const l = ORC.filter(o => !q || normEx(o.cliente + " " + o.whatsapp + " " + (o.itens || []).map(x => x.snap && x.snap.d).join(" ")).includes(q));
  document.getElementById("orSub").textContent = ORC.length ? `${ORC.length} ${ORC.length === 1 ? "orçamento guardado" : "orçamentos guardados"}${p === "admin" ? " · todas as lojas" : p === "gerente" ? " · da loja" : ""}` : "Nenhum orçamento guardado ainda";
  document.getElementById("orLista").innerHTML = l.length ? l.map(o => { const it = o.itens || [];
    return `<div class="ex-card"><div class="ex-cab"><div class="ex-av">${esc(iniciais(o.cliente))}</div><div class="g"><b>${esc(o.cliente)}</b><small>${o.whatsapp ? "📱 " + esc(foneFmt(o.whatsapp)) + " · " : ""}${quandoRel(o.atualizado_em)}${o.meu ? "" : " · por " + esc(primeiroNome(o.colaborador)) + (p === "admin" ? " (" + esc(o.loja) + ")" : "")}</small></div><span class="ex-tag">${svg("salvo").replace("<svg ", '<svg style="width:12px;height:12px" ')}CLIENTE</span></div>
      <div class="ex-itens">${it.slice(0, 4).map(x => `<div><span>${x.q}x ${esc(resumo((x.snap || {}).d || ""))}</span><em>${fmt(((x.snap || {}).pp ?? (x.snap || {}).p) * x.q)}</em></div>`).join("")}${it.length > 4 ? `<div><em>+ ${it.length - 4} ${it.length - 4 === 1 ? "item" : "itens"}</em></div>` : ""}</div>
      <div class="ex-tot"><span>${it.reduce((a, x) => a + x.q, 0)} un.</span><b>${fmt(Number(o.total || 0))}</b></div>
      <div class="ex-acoes"><button class="wa" data-owa="${o.id}">${svg("wa")}WhatsApp</button><button data-oab="${o.id}">${svg("cesta")}Abrir na cesta</button>${o.meu || p === "admin" ? `<button class="x" data-oex="${o.id}" aria-label="Excluir">${svg("lixo")}</button>` : ""}</div></div>`; }).join("")
    : `<div class="ex-vazio">${svg("salvo")}${ORC.length ? "Nada encontrado com essa busca." : "Monte a cesta e toque em <b>Guardar orçamento do cliente</b>."}</div>`;
  const L = document.getElementById("orLista"), ach = id => ORC.find(o => o.id === +id);
  L.querySelectorAll("[data-owa]").forEach(b => b.onclick = () => mandaWhats(ach(b.dataset.owa)));
  L.querySelectorAll("[data-oab]").forEach(b => b.onclick = () => { const o = ach(b.dataset.oab);
    const abre = () => { CESTA = JSON.parse(JSON.stringify(o.itens || [])); salvaCesta(); orcAtual = { id: o.id, cliente: o.cliente, whatsapp: o.whatsapp, k: "aberto" }; irPara("cesta"); setTimeout(() => { try{ renderCesta(); }catch(e){} toast(`Orçamento de ${o.cliente} na cesta.`); }, 300); };
    if (CESTA.length) confirmBox("A cesta atual será substituída por este orçamento.", abre, { yes: "Abrir" }); else abre(); });
  L.querySelectorAll("[data-oex]").forEach(b => b.onclick = () => { const o = ach(b.dataset.oex);
    confirmBox(`Excluir o orçamento de <b>${esc(o.cliente)}</b>?`, async () => { try{ await rpc("orc_excluir", { p_token: SESSION.token, p_id: o.id }); ORC = ORC.filter(x => x.id !== o.id); if (orcAtual && orcAtual.id === o.id) orcAtual = null; desenhaOrc(); toast("Orçamento excluído."); }catch(e){ toast(msgErro(e)); } }, { yes: "Excluir" }); });
}
document.getElementById("orBusca").oninput = () => desenhaOrc();
const normEx = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/* ===== ENCOMENDAS ENTRE FILIAIS ===== */
let ENC = null, encAba = "pend", encFil = { loja: "", st: "", dias: 7 };
const ehAdm = () => perfil() === "admin";
const stEnc = e => e.status === "pendente" ? `<span class="ex-st pend">⏳ Aguardando ${esc(e.loja_destino)}</span>` : e.status === "transferido" ? `<span class="ex-st ok">${svg("ok").replace("<svg ", '<svg style="width:13px;height:13px" ')}Transferido</span>` : e.status === "recusado" ? `<span class="ex-st rec">Recusado</span>` : `<span class="ex-st can">Cancelado</span>`;
function cardEnc(e, modo){
  const eu = ENC && ENC.eu;
  const tl = `<div class="ex-tl"><div class="${e.status === "pendente" ? "pend" : "ok"}"><b>${esc(primeiroNome(e.solicitante))}</b> pediu <small>· ${esc(e.loja_origem)} · ${quandoRel(e.criado_em)}</small>${e.obs ? `<em>“${esc(e.obs)}”</em>` : ""}</div>
    ${e.status === "transferido" ? `<div class="ok"><b>${esc(primeiroNome(e.respondido_por))}</b> transferiu <small>· ${esc(e.loja_destino)} · ${quandoRel(e.respondido_em)}</small></div>` :
      e.status === "recusado" ? `<div class="rec"><b>${esc(primeiroNome(e.respondido_por))}</b> recusou <small>· ${esc(e.loja_destino)} · ${quandoRel(e.respondido_em)}</small><em>Motivo: ${esc(e.motivo || "")}</em></div>` :
      e.status === "cancelado" ? `<div><b>${esc(primeiroNome(e.respondido_por))}</b> cancelou <small>· ${quandoRel(e.respondido_em)}</small></div>` :
      `<div class="pend">Aguardando alguém de <b>${esc(e.loja_destino)}</b> responder</div>`}</div>`;
  const acoes = modo === "pend" && e.status === "pendente" ? `<div class="ex-acoes"><button class="ok" data-etr="${e.id}">${svg("ok")}Transferido</button><button class="no" data-erc="${e.id}">${svg("xis")}Recusar</button></div>`
    : e.status === "pendente" && (e.solicitante_id === eu || ehAdm()) ? `<div class="ex-acoes"><button class="no" data-ecn="${e.id}">Cancelar pedido</button></div>` : "";
  return `<div class="ex-card"><div class="ex-rota"><b>${numLoja(e.loja_origem)} · ${esc(e.loja_origem)}</b><i></i>${svg("caixa").replace("<svg ", '<svg style="width:15px;height:15px;color:var(--red)" ')}<i></i><b>${numLoja(e.loja_destino)} · ${esc(e.loja_destino)}</b></div>
    <div class="ex-prod">${e.qtd > 1 ? e.qtd + "x " : ""}${esc(e.descricao)}</div><div class="ex-cod">${e.codigo ? "Cód. " + esc(e.codigo) + " · " : ""}${stEnc(e)}</div>${tl}${acoes}</div>`;
}
async function carregaEnc(){
  if (!SESSION) return null;
  try{ ENC = await rpc("enc_minhas", { p_token: SESSION.token }); }catch(e){ return null; }
  pintaEncHome(); badgeEnc(); return ENC;
}
async function abreEnc(aba){
  show("viewEnc"); if (aba) encAba = aba;
  if (ehAdm()){ encAba = encAba === "pend" ? "todas" : encAba; }
  document.getElementById("enSub").textContent = "Carregando…";
  if (ehAdm()) await carregaEncAdm(); else await carregaEnc();
  desenhaEnc();
}
let ENCADM = [];
async function carregaEncAdm(){
  const fim = new Date(), ini = new Date(Date.now() - (encFil.dias - 1) * 864e5), iso = d => d.toLocaleDateString("sv-SE", { timeZone: "America/Fortaleza" });
  try{ ENCADM = await rpc("enc_admin", { p_token: SESSION.token, p_inicio: iso(ini), p_fim: iso(fim) }) || []; }catch(e){ ENCADM = []; toast(msgErro(e)); }
}
function desenhaEnc(){
  const L = document.getElementById("enLista"), seg = document.getElementById("enSeg"), fil = document.getElementById("enFiltros");
  document.getElementById("enNova").style.display = ehAdm() ? "none" : "";
  let lista = [], vazio = "";
  if (ehAdm()){
    document.getElementById("enLoja").textContent = "ADMINISTRADOR · TODAS AS LOJAS";
    const cont = s => ENCADM.filter(e => (!encFil.loja || e.loja_destino === encFil.loja || e.loja_origem === encFil.loja) && (!s || e.status === s)).length;
    seg.innerHTML = [["", "Todas"], ["pendente", "Pendentes"], ["transferido", "Concluídas"], ["recusado", "Recusadas"]].map(([k, t]) => `<button class="${encFil.st === k ? "on" : ""}" data-est="${k}">${t}${k === "pendente" && cont("pendente") ? `<span class="ex-badge">${cont("pendente")}</span>` : ""}</button>`).join("");
    fil.innerHTML = `<div class="ex-chips">${[["", "Todas as lojas"]].concat(LOJAS.map(l => [l, numLoja(l) + " · " + l])).map(([k, t]) => `<button class="${encFil.loja === k ? "on" : ""}" data-elj="${k}">${t}</button>`).join("")}</div>
      <div class="ex-chips">${[[1, "Hoje"], [7, "7 dias"], [30, "30 dias"], [90, "90 dias"]].map(([d, t]) => `<button class="${encFil.dias === d ? "on" : ""}" data-edi="${d}">${t}</button>`).join("")}</div>`;
    lista = ENCADM.filter(e => (!encFil.loja || e.loja_destino === encFil.loja || e.loja_origem === encFil.loja) && (!encFil.st || e.status === encFil.st));
    const n = s => ENCADM.filter(e => e.status === s).length;
    document.getElementById("enSub").textContent = `${n("pendente")} pendentes · ${n("transferido")} concluídas · ${n("recusado")} recusadas`;
    vazio = "Nenhuma encomenda nesse filtro.";
  } else {
    const E = ENC || { pendentes: [], historico: [] }, eu = E.eu;
    document.getElementById("enLoja").textContent = `LOJA ${numLoja(SESSION.loja)} · ${String(SESSION.loja || "").toUpperCase()}`;
    const minhas = E.historico.filter(e => e.solicitante_id === eu), hist = E.historico.filter(e => e.status !== "pendente");
    seg.innerHTML = [["pend", "Pendências", E.pendentes.length], ["minhas", "Meus pedidos", minhas.filter(e => e.status === "pendente").length], ["hist", "Histórico", 0]]
      .map(([k, t, c]) => `<button class="${encAba === k ? "on" : ""}" data-eab="${k}">${t}${c ? `<span class="ex-badge">${c}</span>` : ""}</button>`).join("");
    fil.innerHTML = "";
    lista = encAba === "pend" ? E.pendentes : encAba === "minhas" ? minhas : hist;
    vazio = encAba === "pend" ? `Nenhum pedido de outra loja para a ${esc(SESSION.loja)} agora. 👏` : encAba === "minhas" ? "Você ainda não pediu nada de outra loja." : "As transferências que você pedir ou atender aparecem aqui.";
    document.getElementById("enSub").textContent = E.pendentes.length ? `${E.pendentes.length} ${E.pendentes.length === 1 ? "pedido aguardando" : "pedidos aguardando"} a sua loja` : "Peça produtos de outras filiais e acompanhe aqui";
  }
  let html = "", dia = "";
  const modo = ehAdm() ? "adm" : encAba;
  lista.forEach(e => { const dd = diaTxt(e.criado_em); if (modo !== "pend" && dd !== dia){ dia = dd; html += `<div class="ex-dia">${dd}</div>`; } html += cardEnc(e, modo === "adm" ? "pend" : modo); });
  L.innerHTML = html || `<div class="ex-vazio">${svg("caixa")}${vazio}</div>`;
  seg.querySelectorAll("[data-eab]").forEach(b => b.onclick = () => { encAba = b.dataset.eab; desenhaEnc(); });
  seg.querySelectorAll("[data-est]").forEach(b => b.onclick = () => { encFil.st = b.dataset.est; desenhaEnc(); });
  fil.querySelectorAll("[data-elj]").forEach(b => b.onclick = () => { encFil.loja = b.dataset.elj; desenhaEnc(); });
  fil.querySelectorAll("[data-edi]").forEach(b => b.onclick = async () => { encFil.dias = +b.dataset.edi; await carregaEncAdm(); desenhaEnc(); });
  L.querySelectorAll("[data-etr]").forEach(b => b.onclick = () => responderEnc(+b.dataset.etr, "transferido"));
  L.querySelectorAll("[data-erc]").forEach(b => b.onclick = () => responderEnc(+b.dataset.erc, "recusado"));
  L.querySelectorAll("[data-ecn]").forEach(b => b.onclick = () => confirmBox("Cancelar este pedido?", async () => { try{ await rpc("enc_cancelar", { p_token: SESSION.token, p_id: +b.dataset.ecn }); toast("Pedido cancelado."); abreEnc(); }catch(e){ toast(msgErro(e)); } }, { yes: "Cancelar pedido", no: "Voltar" }));
}
function achaEnc(id){ return ((ENC && ENC.pendentes) || []).concat((ENC && ENC.historico) || [], ENCADM).find(e => e.id === id); }
function responderEnc(id, st){
  const e = achaEnc(id); if (!e) return;
  if (st === "transferido"){
    confirmBox(`Confirmar que <b>${e.qtd > 1 ? e.qtd + "x " : ""}${esc(e.descricao)}</b> foi transferido para <b>${esc(primeiroNome(e.solicitante))}</b> (${esc(e.loja_origem)})?`, async () => {
      try{ await rpc("enc_responder", { p_token: SESSION.token, p_id: id, p_status: "transferido", p_motivo: null }); toast("Transferência registrada. ✅"); await abreEnc(); }catch(x){ toast(msgErro(x)); abreEnc(); } },
      { title: "Transferido", yes: "Confirmar" });
    return;
  }
  const MOT = ["Sem estoque", "Estoque só para a loja", "Produto vencido ou avariado", "Quantidade insuficiente", "Não trabalhamos com esse produto"];
  folha(`<h3 style="margin:0 0 4px;font-size:20px">Recusar pedido</h3><p style="margin:0 0 12px;color:#6B6B75;font-size:14px">${esc(e.descricao)} · pedido por ${esc(primeiroNome(e.solicitante))} (${esc(e.loja_origem)})</p>
    <div class="ex-motivos">${MOT.map(m => `<button data-mot="${esc(m)}">${esc(m)}</button>`).join("")}</div>
    <div class="ex-f" style="margin-top:10px"><label>Motivo da recusa *<textarea id="rcMot" maxlength="300" placeholder="Explique para quem pediu"></textarea></label></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="rcNo" style="font-size:15px;padding:12px">Voltar</button><button class="bigbtn btn-red" id="rcSim" style="font-size:15px;padding:12px">Recusar</button></div>`, ov => {
    const ta = ov.querySelector("#rcMot");
    ov.querySelectorAll("[data-mot]").forEach(b => b.onclick = () => { ov.querySelectorAll("[data-mot]").forEach(x => x.classList.toggle("on", x === b)); ta.value = b.dataset.mot; ta.focus(); });
    ov.querySelector("#rcNo").onclick = () => ov.remove();
    ov.querySelector("#rcSim").onclick = async () => { if (ta.value.trim().length < 3){ toast("Explique o motivo da recusa."); return; }
      try{ await rpc("enc_responder", { p_token: SESSION.token, p_id: id, p_status: "recusado", p_motivo: ta.value.trim() }); ov.remove(); toast("Recusa registrada."); abreEnc(); }catch(x){ toast(msgErro(x)); } };
  });
}
function novaEnc(){
  const L = { loja: "", prod: null, qtd: 1 };
  folha(`<h3 style="margin:0 0 4px;font-size:20px">Pedir produto de outra loja</h3><p style="margin:0 0 12px;color:#6B6B75;font-size:14px">Todos da loja escolhida recebem o pedido.</p>
    <div class="ex-f"><label>De qual loja?<div class="ex-lojas">${LOJAS.filter(l => l !== SESSION.loja).map(l => `<button type="button" data-lj="${esc(l)}">Loja ${numLoja(l)}<small>${esc(l)}</small></button>`).join("")}</div></label>
    <label>Produto (código de barras ou nome)<input id="ncBusca" autocomplete="off" placeholder="Ex.: 7896… ou losartana 50"></label><div class="ex-sug" id="ncSug"></div>
    <label>Quantidade<div class="ex-qtd"><button type="button" id="ncMenos">−</button><b id="ncQ">1</b><button type="button" id="ncMais">+</button></div></label>
    <label>Observação (opcional)<input id="ncObs" maxlength="300" placeholder="Ex.: cliente aguardando, mandar no malote"></label></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="ncNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="ncSim" style="font-size:15px;padding:12px">Enviar pedido</button></div>`, ov => {
    const q = s => ov.querySelector(s), sug = q("#ncSug"), inp = q("#ncBusca");
    ov.querySelectorAll("[data-lj]").forEach(b => b.onclick = () => { L.loja = b.dataset.lj; ov.querySelectorAll("[data-lj]").forEach(x => x.classList.toggle("on", x === b)); });
    const pinta = () => { const t = inp.value.trim(); if (t.length < 2){ sug.innerHTML = ""; return; }
      const dg = t.replace(/\D/g, ""); let res = [];
      if (dg.length >= 6 && dg.length === t.replace(/\s/g, "").length){ const it = DB.items[normCode(dg)]; if (it) res = [it]; }
      else { try{ res = searchName(t).slice(0, 8); }catch(e){ res = []; } }
      sug.innerHTML = res.map(it => `<button type="button" data-pc="${esc(it.c)}" class="${L.prod && L.prod.c === it.c ? "on" : ""}"><span>${esc(it.d)}</span><small>${esc(it.c)}</small></button>`).join("") +
        (res.length ? "" : `<small style="color:#6B6B75">Não achei na base. O pedido vai com o texto digitado.</small>`);
      sug.querySelectorAll("[data-pc]").forEach(b => b.onclick = () => { L.prod = res.find(x => String(x.c) === b.dataset.pc); inp.value = L.prod.d; sug.innerHTML = `<button type="button" class="on"><span>${esc(L.prod.d)}</span><small>${esc(L.prod.c)}</small></button>`; }); };
    inp.oninput = () => { L.prod = null; pinta(); };
    q("#ncMenos").onclick = () => { L.qtd = Math.max(1, L.qtd - 1); q("#ncQ").textContent = L.qtd; };
    q("#ncMais").onclick = () => { L.qtd = Math.min(999, L.qtd + 1); q("#ncQ").textContent = L.qtd; };
    q("#ncNo").onclick = () => ov.remove();
    q("#ncSim").onclick = async () => {
      if (!L.loja){ toast("Escolha de qual loja."); return; }
      const desc = L.prod ? L.prod.d : inp.value.trim(); if (desc.length < 3){ toast("Escolha ou digite o produto."); inp.focus(); return; }
      const b = q("#ncSim"); b.disabled = true; b.textContent = "Enviando…";
      try{ await rpc("enc_criar", { p_token: SESSION.token, p_loja_destino: L.loja, p_codigo: L.prod ? String(L.prod.c) : (/^\d{6,}$/.test(inp.value.trim()) ? inp.value.trim() : null), p_descricao: desc, p_qtd: L.qtd, p_obs: q("#ncObs").value });
        ov.remove(); toast(`Pedido enviado para ${L.loja}. 📦`); encAba = "minhas"; abreEnc(); }
      catch(e){ b.disabled = false; b.textContent = "Enviar pedido"; toast(msgErro(e)); }
    };
  });
}
document.getElementById("enNova").onclick = () => novaEnc();
/* aviso fixo na tela inicial enquanto houver pedido para a loja */
(function(){ const d = document.createElement("div"); d.id = "hEnc"; const lado = document.querySelector("#hLado > div"); if (lado) lado.prepend(d); else document.getElementById("hCard").after(d); })();
function pintaEncHome(){
  const el = document.getElementById("hEnc"); if (!el) return;
  const P = (ENC && ENC.pendentes) || [];
  if (!SESSION || ehAdm() || !P.length){ el.innerHTML = ""; return; }
  el.innerHTML = `<div class="ex-home"><div class="cab"><span class="ic">${svg("caixa")}</span><b>Pendências: ${P.length} ${P.length === 1 ? "pedido" : "pedidos"} de outras lojas</b><span class="ex-badge">${P.length}</span></div>
    ${P.slice(0, 3).map(e => `<div class="lin"><span>${e.qtd > 1 ? e.qtd + "x " : ""}${esc(e.descricao)}</span><small>${esc(primeiroNome(e.solicitante))} · ${esc(e.loja_origem)} · ${quandoRel(e.criado_em)}</small></div>`).join("")}
    ${P.length > 3 ? `<div class="lin"><small>+ ${P.length - 3} ${P.length - 3 === 1 ? "pedido" : "pedidos"}</small></div>` : ""}
    <button class="ir" id="hEncIr">Responder agora</button></div>`;
  document.getElementById("hEncIr").onclick = () => irPara("enc");
}
function badgeEnc(){
  const n = ((ENC && ENC.pendentes) || []).length;
  document.querySelectorAll('[data-ir="enc"],[data-sbir="enc"]').forEach(b => { let s = b.querySelector(".ex-badge"); if (!n){ if (s) s.remove(); return; } if (!s){ s = document.createElement("span"); s.className = "ex-badge"; b.appendChild(s); } s.textContent = n; });
}
/* menu: itens novos */
const itensMenuAnt = itensMenu;
itensMenu = function(){ const I = itensMenuAnt(), i = I.findIndex(x => x[0] === "cesta"); I.splice(i + 1, 0, ["orc", "salvo", "Orçamentos salvos"], ["enc", "caixa", "Encomendas"]); return I; };
const gruposDeskAnt = gruposDesk;
gruposDesk = function(){ const G = gruposDeskAnt(); const a = G.find(g => g.k === "menu"); if (a){ const i = a.it.findIndex(x => x[0] === "cesta"); a.it.splice(i + 1, 0, ["orc", "salvo", "Orçamentos salvos"], ["enc", "caixa", "Encomendas"]); }
  G.forEach(g => g.it.forEach(x => { if (x[0] === "conc") x[2] = "Conciliação do caixa"; })); return G; };
const marcadoDeskAnt = marcadoDesk;
marcadoDesk = function(){ return atual === "viewOrc" ? "orc" : atual === "viewEnc" ? "enc" : marcadoDeskAnt(); };
const desenhaGavetaEx = desenhaGaveta;
desenhaGaveta = function(){ desenhaGavetaEx(); const nav = document.getElementById("gvNav"); const mk = atual === "viewOrc" ? "orc" : atual === "viewEnc" ? "enc" : null;
  if (mk && nav) nav.querySelectorAll("[data-ir]").forEach(b => b.classList.toggle("on", b.dataset.ir === mk));
  badgeEnc(); };
const irParaAnt = irPara;
irPara = function(dest){ if (dest === "orc" || dest === "enc"){ fechaGaveta(); setTimeout(() => { atendimento = true; dest === "orc" ? abreOrc() : abreEnc(); }, 180); return; } return irParaAnt(dest); };
const extrasHomeAnt = extrasHome;
extrasHome = function(){ extrasHomeAnt(); carregaEnc(); };
setInterval(() => { if (SESSION && document.visibilityState === "visible") carregaEnc().then(() => { if (atual === "viewEnc" && !ehAdm()) desenhaEnc(); }); }, 60000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && SESSION) carregaEnc(); });

ICO.lapis = ICO.lapis || '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>';
ICO.distr = '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>';
/* ===== LEITOR DE CÓDIGO DE BARRAS (para encomendas e pedidos) ===== */
document.head.insertAdjacentHTML("beforeend", `<style>
  .lc-ov{position:fixed;inset:0;z-index:80;background:#000;display:flex;flex-direction:column}
  .lc-ov video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .lc-mold{position:absolute;left:50%;top:44%;width:min(78vw,420px);height:min(34vw,180px);transform:translate(-50%,-50%);border-radius:22px;box-shadow:0 0 0 200vmax rgba(0,0,0,.55);border:2.5px solid rgba(255,255,255,.9)}
  .lc-mold::after{content:"";position:absolute;left:8%;right:8%;top:50%;height:2px;background:#FF3B3F;box-shadow:0 0 12px #FF3B3F;animation:lcLaser 1.6s ease-in-out infinite}
  @keyframes lcLaser{0%,100%{transform:translateY(-34px)}50%{transform:translateY(34px)}}
  .lc-topo{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;padding:calc(14px + env(safe-area-inset-top,0px)) 16px 0;color:#fff}
  .lc-topo b{font-size:16px}
  .lc-x{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:22px;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
  .lc-dica{position:absolute;left:0;right:0;bottom:calc(40px + env(safe-area-inset-bottom,0px));text-align:center;color:#fff;font-size:14px;z-index:2;padding:0 24px}
  .ex-campo{display:flex;gap:8px;align-items:stretch;width:100%;min-width:0}
  .ex-campo input{flex:1 1 auto;min-width:0;width:100%;box-sizing:border-box}
  .pd-itens>div{display:block!important}
  .pd-itens>div em{display:block;font-style:normal;font-size:12px;color:var(--muted);margin-top:1px}
  .pd-itens span{overflow-wrap:anywhere}
  .ex-cab .pd-dist{flex:0 1 auto;max-width:42%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ex-cam{flex:0 0 50px;border:0;border-radius:14px;background:var(--red);color:#fff;display:grid;place-items:center;cursor:pointer}
  .ex-cam svg{width:22px;height:22px}
</style>`);
function lerCodigo(titulo){
  return new Promise(async fim => {
    try{ if (typeof stopScan === "function" && typeof scanning !== "undefined" && scanning) stopScan(); }catch(e){}
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){ toast("Este aparelho não liberou a câmera. Digite o código."); fim(null); return; }
    const ov = document.createElement("div"); ov.className = "lc-ov";
    ov.innerHTML = `<video playsinline muted></video><div class="lc-mold"></div><div class="lc-topo"><b>${esc(titulo || "Aponte para o código de barras")}</b><button class="lc-x" aria-label="Fechar">×</button></div><div class="lc-dica">Centralize o código na moldura</div>`;
    document.body.appendChild(ov);
    const v = ov.querySelector("video"); let st = null, vivo = true, zx = null, t = null;
    const sai = cod => { if (!vivo) return; vivo = false; clearTimeout(t); try{ zx && zx.reset(); }catch(e){} if (st) st.getTracks().forEach(k => k.stop()); ov.remove(); fim(cod); };
    ov.querySelector(".lc-x").onclick = () => sai(null);
    const achou = c => { c = String(c || "").trim(); if (!c) return; try{ navigator.vibrate && navigator.vibrate(60); }catch(e){} sai(c); };
    try{
      const det = typeof getDetector === "function" ? await getDetector() : null;
      const cons = { audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } } };
      if (det){
        st = await navigator.mediaDevices.getUserMedia(cons); if (!vivo){ st.getTracks().forEach(k => k.stop()); return; }
        v.srcObject = st; await v.play();
        const tick = async () => { if (!vivo) return; try{ if (v.readyState >= 2){ const r = await det.detect(v); if (r && r.length){ achou(r[0].rawValue); return; } } }catch(e){} t = setTimeout(tick, 90); };
        tick();
      } else if (typeof getZX === "function"){
        zx = await getZX(); await zx.decodeFromConstraints(cons, v, res => { if (res && vivo) achou(res.getText()); }); st = v.srcObject;
      } else { toast("Leitor indisponível. Digite o código."); sai(null); }
    }catch(e){ const m = String(e && (e.name || e.message) || e); toast(/NotAllowed|Permission/i.test(m) ? "Permissão da câmera negada." : "Não foi possível abrir a câmera."); sai(null); }
  });
}
const prodPorCodigo = c => { try{ return DB.items[normCode(String(c).replace(/\D/g, ""))] || null; }catch(e){ return null; } };
/* botão de câmera no pedido entre lojas */
const novaEncSemCam = novaEnc;
novaEnc = function(){
  novaEncSemCam();
  const ov = [...document.querySelectorAll(".overlay")].pop(), inp = ov && ov.querySelector("#ncBusca"); if (!inp) return;
  const w = document.createElement("div"); w.className = "ex-campo"; inp.replaceWith(w); w.appendChild(inp);
  w.insertAdjacentHTML("beforeend", `<button type="button" class="ex-cam" aria-label="Ler código de barras">${svg("scan")}</button>`);
  w.querySelector(".ex-cam").onclick = async () => { const c = await lerCodigo("Código do produto"); if (!c) return;
    inp.value = c; inp.dispatchEvent(new Event("input"));
    const b = ov.querySelector("#ncSug [data-pc]"); if (b) b.click(); else toast("Código lido. Não achei na base: o pedido vai com o código."); };
};

/* ===== PEDIDOS DA DISTRIBUIDORA ===== */
const DISTS = ["Armazém Mateus", "Rio Piranhas"];
let encModo = "lojas", PD = null, pdSt = "pedido", pdLoja = "";
document.head.insertAdjacentHTML("beforeend", `<style>
  .ex-modo{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:var(--card);border-radius:20px;padding:5px;margin:0 0 12px}
  .ex-modo button{display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:16px;padding:12px 8px;background:transparent;color:var(--muted);font-family:inherit;font-weight:800;font-size:14px;cursor:pointer}
  .ex-modo button svg{width:18px;height:18px}
  .ex-modo button.on{background:var(--red);color:#fff;box-shadow:0 6px 16px rgba(215,20,26,.25)}
  .pd-dist{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;padding:5px 10px;border-radius:999px;background:#FFF4CC;color:#6A4D00}
  body.escuro .pd-dist{background:#3A3000;color:#FFE27A}
  .pd-it{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--line,#EEE9E2)}
  .pd-it:first-child{border-top:0}
  .pd-it span{flex:1;font-size:14px;font-weight:600}
  .pd-it small{color:var(--muted)}
  .pd-it button{border:0;background:var(--bg);color:var(--ink);width:30px;height:30px;border-radius:10px;font-weight:800;cursor:pointer}
  .pd-lista{background:var(--bg);border-radius:14px;padding:4px 12px;margin-top:6px}
  .pd-dists{display:flex;gap:6px;flex-wrap:wrap}
  .pd-dists button{border:1.5px solid #E3DFD8;background:var(--card);color:var(--ink);border-radius:12px;padding:9px 12px;font-family:inherit;font-weight:700;font-size:13px;cursor:pointer}
  .pd-dists button.on{border-color:var(--red);background:#FFF5F5;color:var(--red)}
  body.escuro .pd-dists button{background:#1F1F23;border-color:#34343A}
  body.escuro .pd-dists button.on{background:#3A1214;border-color:#FF6B70;color:#FF8A8E}
  .ex-acoes .azul{background:#1F6FEB;color:#fff}
</style>`);
(function(){
  const nova = document.getElementById("enNova");
  nova.insertAdjacentHTML("beforebegin", `<div class="ex-modo" id="enModo"><button data-emd="lojas" class="on">${svg("caixa")}Entre lojas</button><button data-emd="dist">${svg("distr")}Distribuidora</button></div>`);
  document.querySelectorAll("[data-emd]").forEach(b => b.onclick = async () => { encModo = b.dataset.emd; if (encModo === "dist" && !PD) await carregaPd(); desenhaEnc(); });
  nova.onclick = () => encModo === "dist" ? novoPd() : novaEnc();
})();
async function carregaPd(){ try{ PD = await rpc("pd_listar", { p_token: SESSION.token }) || []; }catch(e){ PD = PD || []; toast(msgErro(e)); } return PD; }
const pdTxtSt = p => p.status === "pedido" ? `<span class="ex-st pend">⏳ Aguardando chegar</span>` : p.status === "chegou" ? `<span class="ex-st ok">📦 Chegou na loja</span>` : p.status === "entregue" ? `<span class="ex-st can">✔ Entregue</span>` : `<span class="ex-st rec">Cancelado</span>`;
function cardPd(p){
  const it = p.itens || [];
  const tl = `<div class="ex-tl"><div class="ok"><b>${esc(primeiroNome(p.colaborador))}</b> registrou <small>· ${esc(p.loja)} · ${quandoRel(p.criado_em)}</small>${p.obs ? `<em>“${esc(p.obs)}”</em>` : ""}</div>
    ${p.chegou_em ? `<div class="ok"><b>${esc(primeiroNome(p.chegou_por))}</b> marcou que chegou <small>· ${quandoRel(p.chegou_em)}</small></div>` : p.status === "pedido" ? `<div class="pend">Aguardando a distribuidora entregar</div>` : ""}
    ${p.entregue_em ? `<div class="ok"><b>${esc(primeiroNome(p.entregue_por))}</b> entregou ao cliente <small>· ${quandoRel(p.entregue_em)}</small></div>` : ""}</div>`;
  const ac = p.status === "pedido" ? `<button class="ok" data-pdch="${p.id}">${svg("ok")}Chegou</button><button class="wa" data-pdwa="${p.id}">${svg("wa")}WhatsApp</button>`
    : p.status === "chegou" ? `<button class="wa" data-pdwa="${p.id}">${svg("wa")}Avisar cliente</button><button class="azul" data-pden="${p.id}">${svg("ok")}Entregue</button>`
    : `<button class="wa" data-pdwa="${p.id}">${svg("wa")}WhatsApp</button>`;
  return `<div class="ex-card"><div class="ex-cab"><div class="ex-av">${esc(iniciais(p.cliente))}</div><div class="g"><b>${esc(p.cliente)}</b><small>📱 ${esc(foneFmt(p.whatsapp))}${ehAdm() ? " · " + esc(p.loja) : ""}</small></div>${p.distribuidora ? `<span class="pd-dist">${esc(p.distribuidora)}</span>` : ""}</div>
    <div class="ex-itens pd-itens">${it.map(x => `<div><span>${x.q}x ${esc(x.d)}</span>${x.c ? `<em>Cód. ${esc(x.c)}</em>` : ""}</div>`).join("")}</div>
    <div class="ex-cod">${pdTxtSt(p)}</div>${tl}
    <div class="ex-acoes">${ac}${p.status !== "entregue" ? `<button class="x" data-pded="${p.id}" aria-label="Editar">${svg("lapis")}</button>` : ""}</div></div>`;
}
function desenhaPd(){
  const L = document.getElementById("enLista"), seg = document.getElementById("enSeg"), fil = document.getElementById("enFiltros");
  const P = (PD || []).filter(p => !pdLoja || p.loja === pdLoja), n = s => P.filter(p => p.status === s).length;
  document.getElementById("enNova").innerHTML = `${svg("cesta")}Registrar pedido do cliente`; document.getElementById("enNova").style.display = "";
  document.getElementById("enLoja").textContent = ehAdm() ? "ADMINISTRADOR · TODAS AS LOJAS" : `LOJA ${numLoja(SESSION.loja)} · ${String(SESSION.loja || "").toUpperCase()}`;
  document.getElementById("enSub").textContent = `${n("pedido")} aguardando · ${n("chegou")} na loja para entregar`;
  seg.innerHTML = [["pedido", "Aguardando", n("pedido")], ["chegou", "Chegou", n("chegou")], ["entregue", "Entregues", 0]].map(([k, t, c]) => `<button class="${pdSt === k ? "on" : ""}" data-pst="${k}">${t}${c ? `<span class="ex-badge">${c}</span>` : ""}</button>`).join("");
  fil.innerHTML = ehAdm() ? `<div class="ex-chips">${[["", "Todas as lojas"]].concat(LOJAS.map(l => [l, numLoja(l) + " · " + l])).map(([k, t]) => `<button class="${pdLoja === k ? "on" : ""}" data-plj="${k}">${t}</button>`).join("")}</div>` : "";
  const lista = P.filter(p => pdSt === "entregue" ? (p.status === "entregue" || p.status === "cancelado") : p.status === pdSt);
  let html = "", dia = ""; lista.forEach(p => { const dd = diaTxt(p.criado_em); if (dd !== dia){ dia = dd; html += `<div class="ex-dia">${dd}</div>`; } html += cardPd(p); });
  L.innerHTML = html || `<div class="ex-vazio">${svg("cesta")}${pdSt === "pedido" ? "Nenhum pedido aguardando a distribuidora.<br>Toque em <b>Registrar pedido do cliente</b> para anotar um." : pdSt === "chegou" ? "Nenhum pedido esperando o cliente buscar." : "Os pedidos entregues aparecem aqui."}</div>`;
  seg.querySelectorAll("[data-pst]").forEach(b => b.onclick = () => { pdSt = b.dataset.pst; desenhaPd(); });
  fil.querySelectorAll("[data-plj]").forEach(b => b.onclick = () => { pdLoja = b.dataset.plj; desenhaPd(); });
  const ach = id => PD.find(p => p.id === +id);
  const muda = async (p, s, msg) => { try{ const r = await rpc("pd_status", { p_token: SESSION.token, p_id: p.id, p_status: s }); Object.assign(p, r); toast(msg); desenhaPd(); return true; }catch(e){ toast(msgErro(e)); return false; } };
  L.querySelectorAll("[data-pdch]").forEach(b => b.onclick = () => { const p = ach(b.dataset.pdch);
    confirmBox(`O pedido de <b>${esc(p.cliente)}</b> chegou na loja?`, async () => { if (await muda(p, "chegou", "Marcado como chegou. 📦"))
      confirmBox(`Quer avisar <b>${esc(primeiroNome(p.cliente))}</b> pelo WhatsApp agora?`, () => waPd(p, true), { title: "Avisar o cliente", yes: "Avisar no WhatsApp", no: "Depois" }); }, { yes: "Chegou" }); });
  L.querySelectorAll("[data-pden]").forEach(b => b.onclick = () => { const p = ach(b.dataset.pden); confirmBox(`Confirmar que <b>${esc(p.cliente)}</b> já recebeu o pedido?`, () => muda(p, "entregue", "Pedido entregue. ✔"), { yes: "Entregue" }); });
  L.querySelectorAll("[data-pdwa]").forEach(b => b.onclick = () => { const p = ach(b.dataset.pdwa); waPd(p, p.status === "chegou"); });
  L.querySelectorAll("[data-pded]").forEach(b => b.onclick = () => novoPd(ach(b.dataset.pded)));
}
function waPd(p, chegou){
  const nome = String(p.cliente).split(/\s+/)[0], itens = (p.itens || []).map(x => `• ${x.q}x ${x.d}`).join("\n");
  const texto = chegou ? `Seu pedido chegou na *Farmácia Mais Popular – ${p.loja}*! 🎉\n\n${itens}\n\nJá está separado esperando por você.`
    : `Recebemos o seu pedido na *Farmácia Mais Popular – ${p.loja}*.\n\n${itens}\n\nAssim que chegar da distribuidora, avisamos você por aqui.`;
  mandaWhats({ cliente: nome, whatsapp: p.whatsapp, texto });
}
function novoPd(ed){
  const P = { itens: ed ? JSON.parse(JSON.stringify(ed.itens || [])) : [], dist: ed ? ed.distribuidora || "" : "" };
  folha(`<h3 style="margin:0 0 4px;font-size:20px">${ed ? "Editar pedido" : "Pedido da distribuidora"}</h3><p style="margin:0 0 12px;color:#6B6B75;font-size:14px">Anote o que o cliente encomendou. Quando chegar, avise pelo WhatsApp.</p>
    <div class="ex-f"><label>Nome do cliente *<input id="pdNome" maxlength="80" autocomplete="off" value="${esc(ed ? ed.cliente : "")}" placeholder="Ex.: Seu José (Rua do Sol)"></label>
    <label>WhatsApp do cliente *<input id="pdWa" inputmode="tel" autocomplete="off" value="${esc(ed ? foneFmt(ed.whatsapp) : "")}" placeholder="(86) 9 9999-9999"></label>
    <label>Distribuidora<div class="pd-dists">${DISTS.map(d => `<button type="button" data-pdd="${esc(d)}">${esc(d)}</button>`).join("")}<button type="button" data-pdd="*">Outra</button></div><input id="pdOutra" maxlength="60" placeholder="Nome da distribuidora" style="display:none;margin-top:6px"></label>
    <label>Produtos *<div class="ex-campo"><input id="pdBusca" autocomplete="off" placeholder="Código de barras ou nome"><button type="button" class="ex-cam" id="pdCam" aria-label="Ler código de barras">${svg("scan")}</button></div></label>
    <div class="ex-sug" id="pdSug"></div><div class="pd-lista" id="pdLista"></div>
    <label>Observação (opcional)<input id="pdObs" maxlength="300" value="${esc(ed && ed.obs || "")}" placeholder="Ex.: já pagou · quer na sexta"></label></div>
    <div class="row" style="margin-top:14px">${ed ? `<button class="bigbtn btn-ghost" id="pdDel" style="font-size:15px;padding:12px;flex:0 0 auto;color:var(--red)">Excluir</button>` : `<button class="bigbtn btn-ghost" id="pdNo" style="font-size:15px;padding:12px">Cancelar</button>`}<button class="bigbtn btn-red" id="pdSim" style="font-size:15px;padding:12px">${ed ? "Salvar" : "Registrar pedido"}</button></div>`, ov => {
    const q = s => ov.querySelector(s), inp = q("#pdBusca"), sug = q("#pdSug"), wa = q("#pdWa"), outra = q("#pdOutra");
    wa.oninput = () => { const d = wa.value.replace(/\D/g, "").slice(0, 11); wa.value = d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length > 10 ? 7 : 6)}${d.length > 6 ? "-" + d.slice(d.length > 10 ? 7 : 6) : ""}` : d; };
    const marcaDist = () => { const outro = P.dist && !DISTS.includes(P.dist); ov.querySelectorAll("[data-pdd]").forEach(b => b.classList.toggle("on", b.dataset.pdd === P.dist || (b.dataset.pdd === "*" && (outro || P.dist === "*")))); outra.style.display = (outro || P.dist === "*") ? "" : "none"; if (outro) outra.value = P.dist; };
    ov.querySelectorAll("[data-pdd]").forEach(b => b.onclick = () => { P.dist = P.dist === b.dataset.pdd ? "" : b.dataset.pdd; if (P.dist === "*") outra.value = ""; marcaDist(); if (P.dist === "*") outra.focus(); });
    marcaDist();
    const pintaLista = () => { const l = q("#pdLista"); l.style.display = P.itens.length ? "" : "none";
      l.innerHTML = P.itens.map((x, i) => `<div class="pd-it"><span>${esc(x.d)}${x.c ? `<br><small>${esc(x.c)}</small>` : ""}</span><button type="button" data-pm="${i}">−</button><b>${x.q}</b><button type="button" data-pp="${i}">+</button></div>`).join("");
      l.querySelectorAll("[data-pm]").forEach(b => b.onclick = () => { const x = P.itens[+b.dataset.pm]; x.q--; if (x.q < 1) P.itens.splice(+b.dataset.pm, 1); pintaLista(); });
      l.querySelectorAll("[data-pp]").forEach(b => b.onclick = () => { P.itens[+b.dataset.pp].q++; pintaLista(); }); };
    const add = (d, c) => { const j = P.itens.find(x => (c && x.c === c) || x.d === d); if (j) j.q++; else P.itens.push({ d, c: c || "", q: 1 }); inp.value = ""; sug.innerHTML = ""; pintaLista(); };
    const pinta = () => { const t = inp.value.trim(); if (t.length < 2){ sug.innerHTML = ""; return; }
      const dg = t.replace(/\D/g, ""); let res = [];
      if (dg.length >= 6 && dg.length === t.replace(/\s/g, "").length){ const it = prodPorCodigo(dg); if (it) res = [it]; } else { try{ res = searchName(t).slice(0, 6); }catch(e){} }
      sug.innerHTML = res.map(it => `<button type="button" data-pa="${esc(it.c)}"><span>${esc(it.d)}</span><small>+ adicionar</small></button>`).join("") + `<button type="button" data-plv="1"><span>Adicionar “${esc(t)}”</span><small>como escrito</small></button>`;
      sug.querySelectorAll("[data-pa]").forEach(b => b.onclick = () => { const it = res.find(x => String(x.c) === b.dataset.pa); add(it.d, String(it.c)); });
      sug.querySelector("[data-plv]").onclick = () => add(t, /^\d{6,}$/.test(dg) ? dg : ""); };
    inp.oninput = pinta; inp.onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); const b = sug.querySelector("button"); if (b) b.click(); } };
    q("#pdCam").onclick = async () => { const c = await lerCodigo("Código do produto"); if (!c) return; const it = prodPorCodigo(c); if (it) add(it.d, String(it.c)); else { inp.value = c; pinta(); toast("Não achei esse código na base. Confira e adicione."); } };
    pintaLista(); setTimeout(() => q("#pdNome").focus(), 60);
    if (q("#pdNo")) q("#pdNo").onclick = () => ov.remove();
    if (q("#pdDel")) q("#pdDel").onclick = () => confirmBox(`Excluir o pedido de <b>${esc(ed.cliente)}</b>?`, async () => { try{ await rpc("pd_excluir", { p_token: SESSION.token, p_id: ed.id }); PD = PD.filter(x => x.id !== ed.id); ov.remove(); desenhaPd(); toast("Pedido excluído."); }catch(e){ toast(msgErro(e)); } });
    q("#pdSim").onclick = async () => {
      const nome = q("#pdNome").value.trim(), fone = wa.value.replace(/\D/g, ""), dist = P.dist === "*" ? outra.value.trim() : P.dist;
      if (nome.length < 2){ toast("Digite o nome do cliente."); q("#pdNome").focus(); return; }
      if (fone.length < 10){ toast("Coloque o WhatsApp do cliente com DDD."); wa.focus(); return; }
      if (!P.itens.length){ if (inp.value.trim().length > 2) add(inp.value.trim(), ""); else { toast("Adicione pelo menos um produto."); inp.focus(); return; } }
      const b = q("#pdSim"); b.disabled = true; b.textContent = "Salvando…";
      try{ const r = await rpc("pd_salvar", { p_token: SESSION.token, p_id: ed ? ed.id : null, p_cliente: nome, p_whatsapp: fone, p_distribuidora: dist, p_itens: P.itens, p_obs: q("#pdObs").value });
        if (ed) Object.assign(ed, r); else { PD = [r].concat(PD || []); pdSt = "pedido"; }
        ov.remove(); desenhaPd();
        if (!ed) confirmBox(`Pedido de <b>${esc(nome)}</b> registrado.<br>Quer mandar a confirmação no WhatsApp?`, () => waPd(r, false), { title: "Registrado ✅", yes: "Mandar no WhatsApp", no: "Fechar" }); else toast("Pedido atualizado.");
      }catch(e){ b.disabled = false; b.textContent = ed ? "Salvar" : "Registrar pedido"; toast(msgErro(e)); }
    };
  });
}
const desenhaEncLojas = desenhaEnc;
desenhaEnc = function(){
  document.querySelectorAll("[data-emd]").forEach(b => b.classList.toggle("on", b.dataset.emd === encModo));
  if (encModo === "dist"){ desenhaPd(); return; }
  document.getElementById("enNova").innerHTML = `${svg("caixa")}Pedir produto de outra loja`;
  desenhaEncLojas();
};
const abreEncLojas = abreEnc;
abreEnc = async function(aba){ if (aba === "dist"){ encModo = "dist"; aba = undefined; } else if (aba) encModo = "lojas"; if (encModo === "dist") await carregaPd(); return abreEncLojas(aba); };
Object.assign(ERROS, { INFORME_WHATSAPP: "Coloque o WhatsApp do cliente com DDD.", INFORME_PRODUTO: "Adicione pelo menos um produto.", NAO_ENCONTRADO: "Pedido não encontrado. Atualize a tela." });

/* ===== ARTES PARA REDES SOCIAIS (templates em canvas) =====
   ART.desenha(tpl, dados) → canvas. dados = {itens:[{d, p, de, img}], titulo, selo, validade, ig, fone, logo, remedio}
   img = HTMLImageElement já com fundo recortado (ART.recorta). */
const ART = (() => {
  const RED = "#D7141A", DRED = "#A50E13", YEL = "#FFC400", CREAM = "#F4F2EE", INK = "#1F1A17";
  const F = (w, s) => `${w} ${s}px Poppins, Arial, sans-serif`;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const brl = v => (+v || 0).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const quebra = (c, t, max, linhas) => { const P = String(t).split(/\s+/), L = []; let l = "";
    P.forEach(w => { const s = l ? l + " " + w : w; if (c.measureText(s).width <= max) l = s; else { if (l) L.push(l); l = w; } }); if (l) L.push(l);
    if (L.length > linhas){ L.length = linhas; let u = L[linhas - 1]; while (u && c.measureText(u + "…").width > max) u = u.slice(0, -1); L[linhas - 1] = u.trim() + "…"; } return L; };
  const titulo = t => String(t || "").toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase()).replace(/\b(\d+)(Ml|Gr|G|Mg|Un|Und|Caps|Cprs)\b/g, (m, n, u) => n + u.toLowerCase());
  /* recorta o fundo branco/claro das bordas e corta as sobras */
  function recorta(img){
    const W = img.naturalWidth || img.width, H = img.naturalHeight || img.height, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const c = cv.getContext("2d"); c.drawImage(img, 0, 0); let d; try{ d = c.getImageData(0, 0, W, H); }catch(e){ return img; }
    const px = d.data, vis = new Uint8Array(W * H), fila = [], claro = i => px[i * 4 + 3] < 20 || (px[i * 4] > 232 && px[i * 4 + 1] > 232 && px[i * 4 + 2] > 232);
    for (let x = 0; x < W; x++){ fila.push(x, (H - 1) * W + x); } for (let y = 0; y < H; y++){ fila.push(y * W, y * W + W - 1); }
    while (fila.length){ const i = fila.pop(); if (vis[i] || !claro(i)) continue; vis[i] = 1; px[i * 4 + 3] = 0; const x = i % W, y = (i / W) | 0;
      if (x > 0) fila.push(i - 1); if (x < W - 1) fila.push(i + 1); if (y > 0) fila.push(i - W); if (y < H - 1) fila.push(i + W); }
    let x0 = W, y0 = H, x1 = 0, y1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 20){ if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 <= x0 || y1 <= y0) return img;
    c.putImageData(d, 0, 0); const o = document.createElement("canvas"); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext("2d").drawImage(cv, x0, y0, o.width, o.height, 0, 0, o.width, o.height); return o;
  }
  const dim = im => ({ w: im.naturalWidth || im.width, h: im.naturalHeight || im.height });
  /* produto encaixado numa caixa, com sombra no chão */
  function produto(c, im, x, y, w, h, sombra = true){
    if (!im) return; const { w: iw, h: ih } = dim(im), k = Math.min(w / iw, h / ih), dw = iw * k, dh = ih * k, dx = x + (w - dw) / 2, dy = y + h - dh;
    if (sombra){ c.save(); c.fillStyle = "rgba(0,0,0,.22)"; c.filter = "blur(14px)"; c.beginPath(); c.ellipse(dx + dw / 2, dy + dh - 4, dw * .42, 14, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
    c.save(); c.shadowColor = "rgba(0,0,0,.18)"; c.shadowBlur = 24; c.shadowOffsetY = 10; c.drawImage(im, dx, dy, dw, dh); c.restore();
  }
  const fundoVermelho = (c, W, H) => { const g = c.createRadialGradient(W * .3, H * .25, 40, W * .5, H * .5, Math.max(W, H) * .8); g.addColorStop(0, "#EE2A30"); g.addColorStop(.55, RED); g.addColorStop(1, "#8E0B10"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.globalAlpha = .07; c.fillStyle = "#fff"; [[.85, .12, 260], [.1, .78, 320], [.6, .95, 220]].forEach(([a, b, r]) => { c.beginPath(); c.arc(W * a, H * b, r, 0, Math.PI * 2); c.fill(); }); c.restore(); };
  const logoEm = (c, logo, x, y, h) => { if (!logo) return 0; const { w, h: lh } = dim(logo), lw = h * w / lh; c.drawImage(logo, x, y, lw, h); return lw; };
  /* selo amarelo estourado (% OFF) */
  function selo(c, cx, cy, r, l1, l2, rot = -.18){
    c.save(); c.translate(cx, cy); c.rotate(rot); c.beginPath(); const n = 18; for (let i = 0; i < n * 2; i++){ const a = i * Math.PI / n, rr2 = i % 2 ? r * .86 : r; c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } c.closePath();
    c.fillStyle = YEL; c.shadowColor = "rgba(0,0,0,.25)"; c.shadowBlur = 18; c.shadowOffsetY = 6; c.fill(); c.shadowColor = "transparent";
    c.fillStyle = DRED; c.textAlign = "center"; c.font = F(900, r * .52); c.fillText(l1, 0, r * .12); c.font = F(800, r * .24); c.fillText(l2, 0, r * .42); c.restore();
  }
  /* preço: "R$" pequeno + inteiro grande + centavos */
  function preco(c, v, x, y, tam, cor, alinha = "left"){
    const s = brl(v), [i, ct] = s.split(","); c.font = F(900, tam); const wi = c.measureText(i).width; c.font = F(900, tam * .42); const wc = c.measureText("," + ct).width, wr = c.measureText("R$").width + tam * .08;
    const tot = wr + wi + wc; let x0 = alinha === "center" ? x - tot / 2 : alinha === "right" ? x - tot : x;
    c.textAlign = "left"; c.fillStyle = cor; c.font = F(800, tam * .34); c.fillText("R$", x0, y - tam * .42); x0 += wr;
    c.font = F(900, tam); c.fillText(i, x0, y); x0 += wi; c.font = F(900, tam * .42); c.fillText("," + ct, x0, y - tam * .42); return tot;
  }
  const deTxt = (c, v, x, y, tam, cor, alinha = "left") => { c.font = F(600, tam); c.textAlign = alinha; c.fillStyle = cor; const s = "De R$ " + brl(v), w = c.measureText(s).width; c.fillText(s, x, y); const x0 = alinha === "center" ? x - w / 2 : alinha === "right" ? x - w : x; c.fillRect(x0, y - tam * .35, w, Math.max(2, tam * .08)); };
  const pct = it => it.de && it.de > it.p ? Math.round((1 - it.p / it.de) * 100) : 0;
  function rodapeIG(c, W, H, d, h = 92){
    c.fillStyle = YEL; c.fillRect(0, H - h, W, h);
    c.fillStyle = DRED; c.textAlign = "left"; c.font = F(700, 30);
    const ig = "@" + String(d.ig || "farmacia_maispopular").replace(/^@/, ""), fone = d.fone || "";
    // ícone do Instagram (desenho simples)
    const ix = 56, iy = H - h / 2 - 20; c.lineWidth = 4.5; c.strokeStyle = DRED; rr(c, ix, iy, 40, 40, 12); c.stroke(); c.beginPath(); c.arc(ix + 20, iy + 20, 9.5, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(ix + 31, iy + 9, 2.8, 0, Math.PI * 2); c.fill();
    c.fillText(ig, ix + 56, H - h / 2 + 11);
    if (fone){ c.textAlign = "right"; c.font = F(700, 30); c.fillText("WhatsApp " + fone, W - 56, H - h / 2 + 11); }
  }
  const avisos = (c, W, y, d, cor) => { c.textAlign = "center"; c.fillStyle = cor; c.font = F(400, 22);
    const t = [d.validade ? `Oferta válida até ${d.validade} ou enquanto durarem os estoques.` : "Ofertas válidas enquanto durarem os estoques.", d.remedio ? "Se persistirem os sintomas, o médico deverá ser consultado." : ""].filter(Boolean);
    t.forEach((s, i) => c.fillText(s, W / 2, y + i * 30)); };

  /* 1 · DESTAQUE (feed 1080×1350): 1 produto grande, selo % OFF, cartão de preço branco */
  function destaque(d){
    const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d"), it = d.itens[0];
    fundoVermelho(c, W, H); logoEm(c, d.logo, 56, 52, 92);
    c.textAlign = "left"; c.fillStyle = "#fff"; c.font = F(800, 70); const tt = quebra(c, d.titulo || "Oferta imperdível!", 560, 2);
    tt.forEach((l, i) => c.fillText(l, 56, 250 + i * 80));
    c.font = F(300, 30); c.fillStyle = "rgba(255,255,255,.92)"; c.fillText(d.selo || "Só na Farmácia Mais Popular", 58, 250 + tt.length * 80 + 6);
    // palco amarelo do produto
    c.fillStyle = YEL; c.beginPath(); c.arc(W * .7, 760, 330, 0, Math.PI * 2); c.fill();
    c.fillStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.arc(W * .7, 760, 250, 0, Math.PI * 2); c.fill();
    produto(c, it.img, 470, 440, 520, 600);
    const p = pct(it); if (p) selo(c, 920, 330, 118, `-${p}%`, "OFF");
    // cartão branco do preço
    const cy = 1000; c.save(); c.shadowColor = "rgba(0,0,0,.25)"; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = "#fff"; rr(c, 56, cy, 520, 200, 30); c.fill(); c.restore();
    c.fillStyle = INK; c.textAlign = "left"; c.font = F(700, 30); const nm = quebra(c, titulo(it.d), 460, 2); nm.forEach((l, i) => c.fillText(l, 86, cy + 52 + i * 36));
    if (it.de && it.de > it.p) deTxt(c, it.de, 86, cy + 52 + nm.length * 36 + 4, 24, "#8A817A");
    preco(c, it.p, 546, cy + 178, 92, RED, "right");
    rodapeIG(c, W, H, d); avisos(c, W, H - 112, d, "rgba(255,255,255,.85)");
    return cv;
  }
  /* 2 · OFERTAS DA SEMANA (feed 1080×1350): tabloide com até 6 produtos */
  function semana(d){
    const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d"), I = d.itens.slice(0, 6), n = I.length;
    c.fillStyle = CREAM; c.fillRect(0, 0, W, H);
    fundoVermelho(c, W, 330); c.fillStyle = CREAM; c.beginPath(); c.moveTo(0, 300); c.quadraticCurveTo(W / 2, 360, W, 300); c.lineTo(W, 340); c.lineTo(0, 340); c.fill();
    logoEm(c, d.logo, 56, 44, 78);
    c.textAlign = "right"; c.fillStyle = "#fff"; c.font = F(900, 92); c.fillText("OFERTAS", W - 56, 150); c.fillStyle = YEL; c.font = F(900, 74); c.fillText(String(d.titulo || "DA SEMANA").toUpperCase(), W - 56, 230);
    c.font = F(300, 26); c.fillStyle = "#fff"; c.fillText(d.selo || "Aproveite enquanto durarem os estoques", W - 58, 278);
    const cols = n <= 2 ? n : n <= 4 ? 2 : 3, rows = Math.ceil(n / cols), gx = 56, gy = 360, gw = W - 2 * gx, gh = H - gy - 170, gap = 22;
    const cw = (gw - gap * (cols - 1)) / cols, ch = (gh - gap * (rows - 1)) / rows;
    I.forEach((it, k) => { const x = gx + (k % cols) * (cw + gap), y = gy + Math.floor(k / cols) * (ch + gap);
      c.save(); c.shadowColor = "rgba(80,20,10,.12)"; c.shadowBlur = 18; c.shadowOffsetY = 6; c.fillStyle = "#fff"; rr(c, x, y, cw, ch, 26); c.fill(); c.restore();
      const bw = cols === 3 ? 172 : 230, bh = cols === 3 ? 62 : 78, lh = cols === 3 ? 25 : 30, nmY = y + ch - bh - 30 - lh;
      produto(c, it.img, x + 20, y + 22, cw - 40, nmY - lh - y - 36, false);
      c.fillStyle = INK; c.textAlign = "left"; c.font = F(600, cols === 3 ? 21 : 26); quebra(c, titulo(it.d), cw - 40, 2).forEach((l, i) => c.fillText(l, x + 20, nmY + i * lh)); c.fillStyle = RED; rr(c, x + cw - bw - 14, y + ch - bh - 14, bw, bh, bh / 2); c.fill();
      preco(c, it.p, x + cw - 14 - bw / 2, y + ch - 14 - bh * .26, cols === 3 ? 40 : 52, "#fff", "center");
      const p = pct(it); if (p) selo(c, x + cw - 50, y + 52, cols === 3 ? 44 : 56, `-${p}%`, "OFF"); });
    rodapeIG(c, W, H, d); avisos(c, W, H - 116, d, "#8A817A");
    return cv;
  }
  /* 3 · DUPLA (feed quadrado 1080×1080): coluna vermelha com preço, produto no branco */
  function dupla(d){
    const W = 1080, H = 1080, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d"), it = d.itens[0];
    c.fillStyle = YEL; c.fillRect(0, 0, W, H);
    c.fillStyle = "#fff"; rr(c, 470, 190, 560, 700, 60); c.fill();
    c.fillStyle = DRED; rr(c, -40, 360, 560, 470, 40); c.fill();
    c.textAlign = "left"; c.fillStyle = DRED; c.font = F(900, 66); const tt = quebra(c, (d.titulo || "ofertas para você se cuidar").toLowerCase(), 400, 3); tt.forEach((l, i) => c.fillText(l, 56, 110 + i * 70));
    logoEm(c, d.logo, 680, 70, 84);
    produto(c, it.img, 520, 250, 460, 560);
    c.fillStyle = "#fff"; c.font = F(700, 32); const nm = quebra(c, titulo(it.d).toUpperCase(), 400, 3); nm.forEach((l, i) => c.fillText(l, 56, 430 + i * 40));
    let y = 430 + nm.length * 40 + 30; if (it.de && it.de > it.p){ deTxt(c, it.de, 56, y, 28, "rgba(255,255,255,.8)"); y += 20; }
    c.fillStyle = "#fff"; c.font = F(800, 30); c.fillText("POR", 56, y + 110); preco(c, it.p, 132, y + 140, 118, YEL);
    const p = pct(it); if (p) selo(c, 990, 230, 82, `-${p}%`, "OFF", .2);
    c.fillStyle = DRED; rr(c, 56, 930, 380, 64, 32); c.fill(); c.fillStyle = "#fff"; c.font = F(700, 24); c.textAlign = "center"; c.fillText("@" + String(d.ig || "farmacia_maispopular").replace(/^@/, ""), 246, 972);
    c.textAlign = "right"; c.fillStyle = DRED; c.font = F(400, 18); [d.validade ? `Válido até ${d.validade} ou enquanto durarem os estoques.` : "Enquanto durarem os estoques.", d.remedio ? "Se persistirem os sintomas, o médico deverá ser consultado." : "Imagens ilustrativas."].forEach((s, i) => c.fillText(s, W - 56, 950 + i * 28));
    return cv;
  }
  /* 4 · STORY (1080×1920): até 3 produtos, cada um com seu preço */
  function story(d){
    const W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d"), I = d.itens.slice(0, 3), n = I.length;
    fundoVermelho(c, W, H); if (d.logo){ const { w, h } = dim(d.logo); logoEm(c, d.logo, (W - 110 * w / h) / 2, 100, 110); }
    c.textAlign = "center"; c.fillStyle = "#fff"; c.font = F(900, 96); const tt = quebra(c, String(d.titulo || "Preço baixo é aqui!").toUpperCase(), 940, 2); tt.forEach((l, i) => c.fillText(l, W / 2, 330 + i * 104));
    let y = 330 + tt.length * 104; c.fillStyle = YEL; c.font = F(800, 40); const sw = c.measureText(d.selo || "OFERTAS DA SEMANA").width + 70; rr(c, (W - sw) / 2, y - 22, sw, 70, 35); c.fill(); c.fillStyle = DRED; c.fillText(d.selo || "OFERTAS DA SEMANA", W / 2, y + 27);
    const top = y + 100, area = H - top - 230;
    if (n === 1){ const it = I[0]; c.fillStyle = YEL; c.beginPath(); c.arc(W / 2, top + area * .45, 380, 0, Math.PI * 2); c.fill(); produto(c, it.img, 190, top, 700, area - 250);
      c.save(); c.shadowColor = "rgba(0,0,0,.25)"; c.shadowBlur = 30; c.fillStyle = "#fff"; rr(c, 130, top + area - 230, 820, 230, 36); c.fill(); c.restore();
      c.fillStyle = INK; c.font = F(700, 38); c.textAlign = "center"; quebra(c, titulo(it.d), 740, 1).forEach(l => c.fillText(l, W / 2, top + area - 170)); if (it.de && it.de > it.p) deTxt(c, it.de, W / 2, top + area - 120, 30, "#8A817A", "center");
      preco(c, it.p, W / 2, top + area - 30, 100, RED, "center"); const p = pct(it); if (p) selo(c, 880, top + 80, 120, `-${p}%`, "OFF"); }
    else { const rh = area / n; I.forEach((it, k) => { const y0 = top + k * rh, esq = k % 2 === 0;
      c.save(); c.shadowColor = "rgba(0,0,0,.2)"; c.shadowBlur = 24; c.fillStyle = "#fff"; rr(c, 70, y0 + 10, W - 140, rh - 30, 40); c.fill(); c.restore();
      c.fillStyle = YEL; c.beginPath(); c.arc(esq ? 300 : W - 300, y0 + rh / 2, rh * .36, 0, Math.PI * 2); c.fill();
      produto(c, it.img, esq ? 110 : W - 490, y0 + 40, 380, rh - 90, false);
      const tx = esq ? 540 : 110; c.textAlign = "left"; c.fillStyle = INK; c.font = F(700, 36); const nm = quebra(c, titulo(it.d), 420, 2); nm.forEach((l, i) => c.fillText(l, tx, y0 + 84 + i * 44));
      if (it.de && it.de > it.p) deTxt(c, it.de, tx, y0 + 84 + nm.length * 44 + 4, 28, "#8A817A");
      preco(c, it.p, tx, y0 + rh - 56, 88, RED); const p = pct(it); if (p) selo(c, esq ? 140 : W - 140, y0 + 70, 62, `-${p}%`, "OFF"); }); }
    rodapeIG(c, W, H, d, 120); avisos(c, W, H - 160, d, "rgba(255,255,255,.88)");
    return cv;
  }
  const TPL = { destaque: { t: "Destaque", sub: "1 produto · feed", max: 1, fn: destaque }, semana: { t: "Ofertas da semana", sub: "até 6 · feed", max: 6, fn: semana },
    dupla: { t: "Vinho e amarelo", sub: "1 produto · quadrado", max: 1, fn: dupla }, story: { t: "Story", sub: "até 3 · vertical", max: 3, fn: story } };
  return { TPL, recorta, desenha: (k, d) => TPL[k].fn(d), brl };
})();

/* ===== POST PARA REDES SOCIAIS (Cesta → arte pronta para Instagram/WhatsApp) =====
   Medicamentos ficam de fora (propaganda proibida). O WhatsApp é o da loja do colaborador.
   Fotos: banco da farmácia (Supabase Storage) → Cosmos pelo código de barras → busca na internet → câmera. */
ICO.post = '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1"/>';
const POST_FONE = { "Valença": "(89) 9 9939-7352", "Novo Oriente": "(89) 9 9983-8238", "Inhuma": "(89) 9 9983-8265", "Ipiranga": "(89) 9 9983-8266", "Pimenteiras": "(89) 9 9983-8236", "Elesbão Veloso": "(86) 9 9968-6373" };
const POST_IG = "farmacia_maispopular";
const POST_FN = SUPA_URL + "/functions/v1/img-produto", POST_PUB = SUPA_URL + "/storage/v1/object/public/produtos/";
/* laboratórios que só (ou quase só) vendem medicamento */
const POST_LAB_MED = new Set(["NOVA QUIMICA","TORRENT MEDICAMENTOS","SANDOZ DO BRASIL","MEDLEY","PHARLAB","APSEN","BIOLAB","NEO QUIMICA","PRATI-DONADUZZI","LIBBS","BIOSINTETICA","GERMED","MOMENTA","NOVARTIS","LEGRAND","SIGMA PHARMA","MEDQUIMICA","MERCK","TEUTO","SUPERA","MULTILAB","EUROFARMA","EMS","GEOLAB","MARJAN","BRK LABORATORIOS EIRELI","ACHE","MYRALIS","ALTHAIA","UNIAO QUIMIC","GLOBO","ASPEN","SANOFI","ABBOTT","AVENTIS","HYPERMARCAS","FARMOQUIMICA","CRISTALIA","KRESS","NATULAB","AIRELA","BAYER","DOVALE","ARESE PHARMA","CATARINENSE","GLAXOSMITHKLINE","FQM","GENOM","CIMED"]);
const POST_RX_MED = /(\d[\d.,]*\s?(MG|MCG|UI)\b|\b(CPRS?|COMP|CAPS|CPS|DRG|GOTAS|XPE|XAROPE|SUSP|SUSPENSAO|AMP|INJ|ENV|POMADA|POM|COLIRIO|SOL ORAL|COMPRIMIDOS?|CAPSULAS?|EFERV|SUPOS|OVULOS?|INAL|ADESIVOS)\b)/i;
function postEhMed(x){
  const it = (DB.items && DB.items[x.k]) || {}, d = (it.d || (x.snap && x.snap.d) || "");
  return POST_RX_MED.test(d) || POST_LAB_MED.has(String(it.f || "").toUpperCase().trim());
}
const POST_TIT = { destaque: "Oferta imperdível!", semana: "da semana", dupla: "ofertas para você se cuidar", story: "Preço baixo é aqui!" };
const POST_SELO = { destaque: "Só na Farmácia Mais Popular", semana: "Aproveite enquanto durarem os estoques", dupla: "", story: "OFERTAS DA SEMANA" };
const POST_FOTO = {};     // k → {img, origem, salva, prev}
let POST = null, postT = 0;
const postFone = () => POST_FONE[SESSION && SESSION.loja] || POST_FONE["Valença"];
const postLojaTxt = () => POST_FONE[SESSION && SESSION.loja] ? SESSION.loja : "Valença";
const postValDef = () => { const d = new Date(Date.now() + 6 * 864e5), z = n => String(n).padStart(2, "0"); return `${z(d.getDate())}/${z(d.getMonth() + 1)}/${d.getFullYear()}`; };

document.head.insertAdjacentHTML("beforeend", `<style>
  .po-tpls{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0 4px}
  .po-tpl{border:0;border-radius:16px;padding:8px 6px 9px;background:var(--bg);color:var(--ink);font-family:inherit;cursor:pointer;text-align:center;min-width:0}
  .po-tpl.on{box-shadow:0 0 0 2.5px var(--red) inset;background:color-mix(in srgb,var(--red) 7%,var(--card))}
  .po-tpl i{display:block;margin:0 auto 6px;border-radius:6px;background:var(--red);position:relative;overflow:hidden}
  .po-tpl i::after{content:"";position:absolute;background:var(--yellow);border-radius:50%}
  .po-tpl[data-t=destaque] i{width:30px;height:38px}.po-tpl[data-t=destaque] i::after{width:22px;height:22px;right:-4px;top:12px}
  .po-tpl[data-t=semana] i{width:30px;height:38px;background:linear-gradient(var(--red) 0 30%,#fff 30%)}.po-tpl[data-t=semana] i::after{width:7px;height:7px;left:5px;top:18px;box-shadow:12px 0 var(--yellow),0 10px var(--yellow),12px 10px var(--yellow)}
  .po-tpl[data-t=dupla] i{width:36px;height:36px;background:linear-gradient(90deg,var(--red-dark) 0 50%,var(--yellow) 50%)}.po-tpl[data-t=dupla] i::after{width:14px;height:14px;right:3px;top:11px;background:#fff;border-radius:4px}
  .po-tpl[data-t=story] i{width:22px;height:38px}.po-tpl[data-t=story] i::after{width:14px;height:6px;left:4px;top:12px;border-radius:2px;background:#fff;box-shadow:0 9px #fff,0 18px #fff}
  .po-tpl b{display:block;font-size:12px;line-height:1.2}
  .po-tpl small{display:block;font-size:10.5px;color:var(--muted);margin-top:2px}
  .po-aviso{margin:12px 0 0;padding:10px 12px;border-radius:14px;background:var(--yellow-soft);color:#7A5600;font-size:13px;font-weight:600}
  body.escuro .po-aviso{background:#3a2f0b;color:#FFD866}
  body.escuro .po-th,body.escuro .po-cand{background:#fff}
  .po-sec{display:flex;justify-content:space-between;align-items:baseline;font-weight:800;font-size:14px;margin:18px 0 8px}
  .po-sec small{font-weight:700;color:var(--muted);font-size:12px}
  .po-it{display:flex;align-items:center;gap:10px;padding:8px;border-radius:16px;background:var(--bg);margin-bottom:8px;cursor:pointer;opacity:.62;transition:opacity .15s}
  .po-it.on{opacity:1;box-shadow:0 0 0 2px var(--red) inset}
  .po-th{flex:0 0 auto;width:60px;height:60px;border-radius:12px;border:0;background:#fff;padding:4px;display:grid;place-items:center;cursor:pointer;position:relative;font-family:inherit;box-sizing:border-box;min-width:0}
  .po-th img{width:auto!important;height:auto!important;max-width:52px!important;max-height:52px!important;object-fit:contain;display:block}
  .po-th em{font-style:normal;font-size:10px;font-weight:700;color:#8A817A;line-height:1.1}
  .po-th .ld{width:18px;height:18px;border-radius:50%;border:2.5px solid #ddd;border-top-color:var(--red);animation:poGira .8s linear infinite}
  .po-th s{position:absolute;right:-4px;bottom:-4px;z-index:1;width:22px;height:22px;border-radius:50%;background:var(--red);color:#fff;display:grid;place-items:center;text-decoration:none}
  .po-th s svg{width:12px;height:12px}
  @keyframes poGira{to{transform:rotate(360deg)}}
  .po-it .g{flex:1;min-width:0}
  .po-it .g b{display:block;font-size:13.5px;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
  .po-it .g small{display:block;font-size:12px;color:var(--muted);margin-top:2px}
  .po-it .g small b{display:inline;color:var(--red);font-size:12.5px}
  .po-ck{flex:0 0 auto;width:26px;height:26px;border-radius:50%;border:2px solid var(--muted);display:grid;place-items:center;color:transparent}
  .po-it.on .po-ck{background:var(--red);border-color:var(--red);color:#fff}
  .po-ck svg{width:14px;height:14px}
  .po-f{display:block;margin-bottom:8px}
  .po-f span{display:block;font-size:12px;font-weight:700;color:var(--muted);margin:0 0 4px 4px}
  .po-f input{width:100%;box-sizing:border-box;border:0;border-radius:14px;padding:12px 14px;background:var(--bg);color:var(--ink);font:600 15px inherit;font-family:inherit}
  .po-prev{margin:16px 0 6px;border-radius:18px;overflow:hidden;background:var(--bg);display:grid;place-items:center;min-height:120px}
  .po-prev img{width:100%;display:block}
  .po-info{font-size:12px;color:var(--muted);text-align:center;margin-bottom:6px}
  .po-cands{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0 6px}
  .po-cand{border:0;border-radius:14px;background:#fff;aspect-ratio:1;padding:8px;min-width:0;width:100%;box-sizing:border-box;overflow:hidden;cursor:pointer;position:relative;display:grid;place-items:center;box-shadow:0 0 0 1px rgba(0,0,0,.08) inset;font-family:inherit}
  .po-cand img{width:auto!important;height:auto!important;max-width:100%!important;max-height:100%!important;object-fit:contain;display:block}
  .po-cand.on{box-shadow:0 0 0 3px var(--red) inset}
  .po-cand u{position:absolute;left:6px;top:6px;text-decoration:none;font-size:9.5px;font-weight:800;background:var(--yellow);color:var(--red-dark);padding:2px 6px;border-radius:999px}
  .po-cam{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
  .po-cam label{display:flex;align-items:center;justify-content:center;gap:8px;border-radius:16px;padding:13px;background:var(--bg);font-weight:800;font-size:14px;cursor:pointer}
  .po-cam svg{width:20px;height:20px}
  .po-nota{font-size:12px;color:var(--muted);margin-top:8px;text-align:center}
</style>`);

const postSvg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const POST_I = { ok: '<path d="M5 12l5 5 9-10"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', gal: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>', troca: '<path d="M4 9h13l-3-3M20 15H7l3 3"/>' };
function postImg(url, cors){
  return new Promise((ok, err) => { const im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = () => ok(im); im.onerror = () => err(new Error("SEM_FOTO")); im.src = url; });
}
async function postImgBlob(url){
  const r = await fetch(url); if (!r.ok) throw new Error("SEM_FOTO");
  const b = await r.blob(), u = URL.createObjectURL(b); try{ return await postImg(u); } finally { setTimeout(() => URL.revokeObjectURL(u), 3000); }
}
/* reduz e recorta o fundo branco */
function postPrepara(im, max = 900){
  const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, k = Math.min(1, max / Math.max(w, h));
  const c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
  return ART.recorta(c);
}
function postMini(img){
  if (!img) return ""; const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, k = 112 / Math.max(w, h);
  const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); return c.toDataURL("image/png");
}
let POST_FONTE = null;   // produtos escolhidos na aba Marketing → Posts: {k, c, d, p, de}
function postLista(){
  const it = [], meds = [];
  (POST_FONTE || []).forEach(x => { if (postEhMed({ k: x.k, snap: { d: x.d } })) { meds.push(x); return; } if (x.p == null) return; it.push(x); });
  return { it, meds };
}
const postMax = () => ART.TPL[POST.tpl].max;
function postAbre(){
  if (!(POST_FONTE || []).length){ toast("Escolha os produtos do post."); return; }
  const { it, meds } = postLista();
  if (!it.length){ toast("Na lista só há medicamentos — eles não podem ser anunciados nas redes sociais."); return; }
  const tpl = it.length === 1 ? "destaque" : it.length <= 3 ? "story" : "semana";
  POST = { it, meds: meds.length, tpl, sel: it.slice(0, ART.TPL[tpl].max).map(x => x.k), titulo: null, selo: null, validade: postValDef(), canvas: null };
  const ov = folha(`<span class="tag y">📣 Post para redes sociais</span>
    <div class="po-tpls">${Object.entries(ART.TPL).map(([k, t]) => `<button class="po-tpl" data-t="${k}"><i></i><b>${t.t}</b><small>${t.sub}</small></button>`).join("")}</div>
    ${meds.length ? `<div class="po-aviso">💊 ${meds.length === 1 ? "1 medicamento ficou" : meds.length + " medicamentos ficaram"} de fora — medicamento não pode ser anunciado.</div>` : ""}
    <div class="po-sec">Produtos <small id="poCont"></small></div><div id="poLista"></div>
    <div class="po-sec">Textos</div>
    <label class="po-f"><span>Título</span><input id="poTit" maxlength="40"></label>
    <label class="po-f" id="poSeloF"><span>Frase de apoio</span><input id="poSelo" maxlength="45"></label>
    <label class="po-f"><span>Oferta válida até</span><input id="poVal" maxlength="10" inputmode="numeric"></label>
    <div class="po-prev"><img id="poImg" alt="Prévia do post"></div>
    <div class="po-info">WhatsApp da loja ${esc(postLojaTxt())}: ${postFone()} · @${POST_IG}</div>
    <div class="row" style="margin-top:10px"><button class="bigbtn btn-red" id="poShare">${postSvg('<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13"/>')}Compartilhar post</button></div>
    ${appNativo() ? "" : `<div class="row"><button class="bigbtn btn-ghost" id="poBaixa" style="font-size:15px">Baixar imagem</button></div>`}
    <div class="row"><button class="bigbtn btn-ghost" id="poFecha" style="font-size:14px;border:0;color:var(--muted)">Fechar</button></div>`, ov => {
    ov.classList.add("po-ov");
    ov.querySelectorAll(".po-tpl").forEach(b => b.onclick = () => { POST.tpl = b.dataset.t; const m = postMax(); if (POST.sel.length > m) POST.sel = POST.sel.slice(0, m); if (!POST.sel.length) POST.sel = [POST.it[0].k]; postTela(); });
    const lig = (id, campo) => { const e = ov.querySelector(id); e.oninput = () => { POST[campo] = e.value; postDesenha(); }; };
    lig("#poTit", "titulo"); lig("#poSelo", "selo");
    const v = ov.querySelector("#poVal"); v.value = POST.validade;
    v.oninput = () => { let d = v.value.replace(/\D/g, "").slice(0, 8); if (d.length > 4) d = d.slice(0, 2) + "/" + d.slice(2, 4) + "/" + d.slice(4); else if (d.length > 2) d = d.slice(0, 2) + "/" + d.slice(2); v.value = d; POST.validade = d; postDesenha(); };
    ov.querySelector("#poFecha").onclick = () => ov.remove();
    ov.querySelector("#poShare").onclick = () => postEntrega(true);
    const bx = ov.querySelector("#poBaixa"); if (bx) bx.onclick = () => postEntrega(false);
  });
  POST.ov = ov; postTela(); postFotos();
}
function postTela(){
  const ov = POST.ov; if (!ov || !ov.isConnected) return;
  ov.querySelectorAll(".po-tpl").forEach(b => b.classList.toggle("on", b.dataset.t === POST.tpl));
  const m = postMax(); ov.querySelector("#poCont").textContent = m === 1 ? "escolha 1" : `${POST.sel.length} de até ${m}`;
  ov.querySelector("#poTit").value = POST.titulo ?? POST_TIT[POST.tpl];
  ov.querySelector("#poSelo").value = POST.selo ?? POST_SELO[POST.tpl];
  ov.querySelector("#poSeloF").style.display = POST.tpl === "dupla" ? "none" : "";
  ov.querySelector("#poLista").innerHTML = POST.it.map(x => { const f = POST_FOTO[x.k], on = POST.sel.includes(x.k);
    const th = f === undefined ? '<span class="ld"></span>' : f && f.img ? `<img src="${f.prev}" alt="">` : "<em>sem<br>foto</em>";
    return `<div class="po-it ${on ? "on" : ""}" data-k="${esc(x.k)}"><button class="po-th" data-foto="${esc(x.k)}" aria-label="Trocar foto">${th}<s>${postSvg(POST_I.troca)}</s></button>
      <div class="g"><b>${esc(titCase(x.d))}</b><small>${x.de ? `<s>${fmt(x.de)}</s> ` : ""}<b>${fmt(x.p)}</b></small></div><span class="po-ck">${postSvg(POST_I.ok)}</span></div>`; }).join("");
  ov.querySelectorAll(".po-it").forEach(el => el.onclick = e => { if (e.target.closest("[data-foto]")) return; const k = el.dataset.k, m = postMax();
    if (POST.sel.includes(k)){ if (POST.sel.length > 1) POST.sel = POST.sel.filter(z => z !== k); }
    else if (m === 1) POST.sel = [k];
    else if (POST.sel.length >= m){ toast(`Este modelo aceita até ${m} produtos.`); return; }
    else POST.sel.push(k);
    postTela(); });
  ov.querySelectorAll("[data-foto]").forEach(b => b.onclick = () => postEscolheFoto(b.dataset.foto));
  postDesenha();
}
const titCase = t => String(t || "").toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase());
/* fotos: banco da farmácia → Cosmos */
async function postFotos(){
  const falta = POST.it.filter(x => POST_FOTO[x.k] === undefined);
  if (!falta.length) return;
  let vers = {}; const cods = falta.map(x => x.c).filter(Boolean);
  if (cods.length) try{ vers = await rpc("img_listar", { p_token: SESSION.token, p_codigos: cods }) || {}; }catch(e){}
  await Promise.all(falta.map(async x => {
    let f = null;
    if (x.c && vers[x.c]) try{ const im = await postImg(POST_PUB + x.c + ".png?v=" + vers[x.c], true); f = { img: im, origem: "banco", salva: true, versao: vers[x.c] }; }catch(e){}
    if (!f && x.c) try{ const im = postPrepara(await postImgBlob(`${POST_FN}?t=${encodeURIComponent(SESSION.token)}&ean=${x.c}`)); f = { img: im, origem: "cosmos", salva: false }; }catch(e){}
    if (f) f.prev = postMini(f.img);
    POST_FOTO[x.k] = f; if (POST && POST.ov && POST.ov.isConnected) postTela();
  }));
}
function postDados(){
  const by = Object.fromEntries(POST.it.map(x => [x.k, x]));
  return { logo: document.querySelector("header .logoimg"), ig: POST_IG, fone: postFone(), validade: /^\d\d\/\d\d\/\d{4}$/.test(POST.validade) ? POST.validade : "",
    titulo: (POST.titulo ?? POST_TIT[POST.tpl]).trim() || POST_TIT[POST.tpl], selo: (POST.selo ?? POST_SELO[POST.tpl]).trim(),
    itens: POST.sel.map(k => by[k]).filter(Boolean).map(x => ({ d: x.d, p: x.p, de: x.de, img: POST_FOTO[x.k] && POST_FOTO[x.k].img })) };
}
function postDesenha(){
  clearTimeout(postT); postT = setTimeout(async () => {
    if (!POST || !POST.ov || !POST.ov.isConnected) return;
    try{ await document.fonts.ready; }catch(e){}
    POST.canvas = ART.desenha(POST.tpl, postDados());
    const img = POST.ov.querySelector("#poImg"); if (img) img.src = POST.canvas.toDataURL("image/jpeg", .86);
  }, 120);
}
/* escolher a foto de um produto */
async function postEscolheFoto(k){
  const x = POST.it.find(z => z.k === k); if (!x) return;
  const atual = POST_FOTO[k];
  const ov = folha(`<span class="tag y">📷 Foto do produto</span>
    <div style="font-weight:800;margin-top:12px;font-size:15px;line-height:1.3">${esc(titCase(x.d))}</div>
    <div class="po-cands" id="pfC"><div class="po-nota" style="grid-column:1/-1">Procurando fotos…</div></div>
    <div class="po-cam"><label>${postSvg(POST_I.cam)}Tirar foto<input type="file" accept="image/*" capture="environment" hidden id="pfCam"></label><label>${postSvg(POST_I.gal)}Da galeria<input type="file" accept="image/*" hidden id="pfGal"></label></div>
    <div class="po-nota" id="pfNota">A foto escolhida fica salva para todas as lojas quando o post for compartilhado.</div>
    <div class="row"><button class="bigbtn btn-ghost" id="pfFecha" style="font-size:14px;border:0;color:var(--muted)">Voltar</button></div>`);
  ov.querySelector("#pfFecha").onclick = () => ov.remove();
  const usa = (img, origem) => { POST_FOTO[k] = { img, origem, salva: false, prev: postMini(img) }; if (!POST.sel.includes(k)){ if (postMax() === 1) POST.sel = [k]; else if (POST.sel.length < postMax()) POST.sel.push(k); } ov.remove(); postTela(); };
  const arquivo = async inp => { const f = inp.files && inp.files[0]; if (!f) return; try{ const u = URL.createObjectURL(f), im = await postImg(u); URL.revokeObjectURL(u); usa(postPrepara(im, 1100), "foto"); }catch(e){ toast("Não consegui abrir essa foto."); } };
  ov.querySelector("#pfCam").onchange = e => arquivo(e.target); ov.querySelector("#pfGal").onchange = e => arquivo(e.target);
  const C = []; if (atual && atual.img) C.push({ prev: atual.prev, rot: "atual", img: atual.img, origem: atual.origem, on: true });
  if (x.c && !(atual && atual.origem === "cosmos")) try{ const im = postPrepara(await postImgBlob(`${POST_FN}?t=${encodeURIComponent(SESSION.token)}&ean=${x.c}`)); C.push({ prev: postMini(im), rot: "código", img: im, origem: "cosmos" }); }catch(e){}
  let busca = null; try{ const r = await fetch(`${POST_FN}?t=${encodeURIComponent(SESSION.token)}&q=${encodeURIComponent(x.d)}`); busca = await r.json(); }catch(e){}
  if (busca && busca.itens) busca.itens.forEach(b => C.push({ prev: b.thumb, rot: "", url: b.url, thumb: b.thumb, origem: "busca" }));
  const box = ov.querySelector("#pfC"); if (!box) return;
  box.innerHTML = C.length ? C.map((c, i) => `<button class="po-cand ${c.on ? "on" : ""}" data-i="${i}"><img src="${esc(c.prev)}" alt="" loading="lazy" referrerpolicy="no-referrer">${c.rot ? `<u>${c.rot}</u>` : ""}</button>`).join("")
    : `<div class="po-nota" style="grid-column:1/-1">Não achei foto deste produto na internet. Tire uma foto dele com o fundo branco.</div>`;
  if (busca && busca.semChave) ov.querySelector("#pfNota").textContent = "A busca de fotos na internet ainda não foi ativada — por enquanto, use o código de barras ou tire uma foto.";
  box.querySelectorAll("[data-i]").forEach(b => b.onclick = async () => { const c = C[+b.dataset.i];
    if (c.img) return usa(c.img, c.origem);
    b.style.opacity = ".5";
    for (const u of [c.url, c.thumb]) try{ return usa(postPrepara(await postImgBlob(`${POST_FN}?t=${encodeURIComponent(SESSION.token)}&url=${encodeURIComponent(u)}`)), "busca"); }catch(e){}
    b.style.opacity = ""; toast("Essa imagem não pôde ser baixada. Escolha outra."); });
}
/* compartilhar / baixar e guardar as fotos no banco da farmácia */
async function postEntrega(share){
  if (!POST || !POST.canvas){ toast("Aguarde a prévia ficar pronta."); return; }
  const blob = await new Promise(r => POST.canvas.toBlob(r, "image/png")), nome = `post-farmacia-${POST.tpl}.png`;
  try{
    if (share && appNativo()){
      const b64 = await new Promise((ok, err) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1]); f.onerror = err; f.readAsDataURL(blob); });
      const P = window.Capacitor.Plugins, w = await P.Filesystem.writeFile({ path: nome, data: b64, directory: "CACHE" });
      await P.Share.share({ title: "Post", files: [w.uri], dialogTitle: "Postar ou enviar" });
    } else {
      const file = new File([blob], nome, { type: "image/png" });
      if (share && navigator.canShare && navigator.canShare({ files: [file] })){ try{ await navigator.share({ files: [file] }); }catch(e){ if (e && e.name === "AbortError") return; throw e; } }
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); if (share) toast("Imagem baixada — é só postar."); }
    }
  }catch(e){ toast("Não consegui compartilhar: " + msgErro(e)); return; }
  postGuarda();
}
async function postGuarda(){
  const by = Object.fromEntries(POST.it.map(x => [x.k, x]));
  for (const k of POST.sel){ const x = by[k], f = POST_FOTO[k]; if (!x || !x.c || !f || !f.img || f.salva) continue;
    try{
      const w = f.img.width, h = f.img.height, s = Math.min(1, 700 / Math.max(w, h)), c = document.createElement("canvas"); c.width = Math.round(w * s); c.height = Math.round(h * s); c.getContext("2d").drawImage(f.img, 0, 0, c.width, c.height);
      const r = await fetch(POST_FN, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ t: SESSION.token, codigo: x.c, png: c.toDataURL("image/png"), origem: f.origem }) });
      if (r.ok) f.salva = true;
    }catch(e){}
  }
}

/* ===== NOVIDADES DO APP (tutorial das funções novas) =====
   Para anunciar uma novidade: acrescente um bloco no INÍCIO de NOVIDADES com um id novo (data).
   Cada colaborador vê o tutorial uma vez, ao abrir o app. Enquanto não vê, fica em Menu → Novidades do app; depois de visto, some até a próxima novidade. */
const NOVIDADES = [
  { id: "2026-12-24b", itens: [
    { e: "👆", t: "Ponto pelo app", x: "Na tela inicial tem o botão <b>Bater ponto</b>. Ele só funciona dentro da loja (até 75 m) e você confirma com a <b>digital, o Face ID ou a senha</b>. Esqueceu? Toque em <b>Esqueci de bater</b> e informe o horário.", ir: "escala", btn: "Ver meu ponto" }
  ] },
  { id: "2026-12-24", itens: [
    { e: "🕘", t: "Sua escala no app", x: "Na tela inicial aparece o seu horário do dia: <b>entrada, intervalo, volta e saída</b>, ou o aviso de folga.", ir: "escala", btn: "Ver minha escala" },
    { e: "⚠️", t: "Pendências para o Romeu e o Pedro", x: "Algo deu problema na loja? Lance uma <b>pendência</b> (sistema, equipamento, financeiro…), com foto se quiser. Quando resolverem, você recebe o aviso.", ir: "pend", btn: "Lançar pendência" }
  ] },
  { id: "2026-12-23", itens: [
    { e: "📌", t: "Tarefas e lembretes", x: "Na nova aba <b>Marketing</b>, aparecem as tarefas e os lembretes que o gerente mandou para você. A tarefa fica <b>fixada</b> até você tocar em <b>Marcar como feita</b>, e a cor mostra se o prazo está perto.", ir: "mkt", btn: "Abrir Marketing" },
    { e: "📣", t: "Posts agora ficam no Marketing", x: "O <b>post para redes sociais</b> saiu da Cesta e foi para <b>Marketing → Posts</b>. Busque o produto, leia o código ou escolha direto das <b>promoções ativas</b>. Medicamentos não entram.", ir: "mkt:posts", btn: "Criar um post" }
  ] },
  { id: "2026-12-12", itens: [
    { e: "✨", t: "Visual novo: Liquid Glass", x: "O app ficou com cara de vidro, inspirado no iPhone: cartões translúcidos, botões em gel e luzes que se mexem no fundo. Funciona no tema claro e no escuro." },
    { e: "🧭", t: "Barra de atalhos", x: "Embaixo da tela agora tem uma barra flutuante com <b>Início, Consultar, Cesta, Encomendas e Menu</b>. Ela encolhe quando você rola e mostra quantos itens tem na cesta." },
    { e: "🚚", t: "Pedidos da distribuidora", x: "Em <b>Encomendas → Distribuidora</b>, registre o que o cliente encomendou, com nome e WhatsApp. Quando chegar, toque em <b>Chegou</b> e avise o cliente com um toque.", ir: "dist", btn: "Abrir pedidos" },
    { e: "📷", t: "Leitor de código nas encomendas", x: "Ao pedir produto de outra loja ou da distribuidora, toque no botão vermelho da <b>câmera</b> e leia o código de barras: o produto entra sozinho." , ir: "enc", btn: "Abrir encomendas" }
  ] },
  { id: "2026-12-11", itens: [
    { e: "💾", t: "Orçamentos salvos", x: "Na cesta, toque em <b>Guardar orçamento do cliente</b>. Coloque o nome e o WhatsApp: o orçamento fica salvo e você manda para o cliente com um toque.", ir: "orc", btn: "Ver orçamentos" },
    { e: "📦", t: "Encomendas entre filiais", x: "Precisa de um produto de outra loja? Em <b>Encomendas</b>, peça pelo código ou nome. A outra loja recebe o aviso de <b>Pendências</b> e responde <b>Transferido</b> ou <b>Recusado</b>.", ir: "enc", btn: "Abrir encomendas" },
    { e: "💳", t: "Conciliação do caixa", x: "A conciliação agora confere também as vendas no <b>cartão de crédito e débito</b>, com os mesmos 3 arquivos de sempre.", ir: "conc", btn: "Abrir conciliação", adm: true },
    { e: "🌙", t: "Tema escuro e nova abertura", x: "O app ganhou uma abertura em vídeo e o tema escuro ficou mais confortável de ler. Troque o tema pelo botão da lua, no topo." }
  ] }
];
ICO.novid = '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>';
document.head.insertAdjacentHTML("beforeend", `<style>
  .nv-ov{position:fixed;inset:0;z-index:70;background:rgba(8,8,12,.62);display:grid;place-items:center;padding:18px;animation:nvFade .2s ease}
  .nv-card{width:100%;max-width:380px;background:var(--card);color:var(--ink);border-radius:26px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.35);animation:nvSobe .28s cubic-bezier(.2,.9,.3,1.15)}
  .nv-topo{position:relative;height:150px;background:radial-gradient(120% 140% at 20% 0%,#FF5A47 0%,#D7141A 55%,#9E0D12 100%);display:grid;place-items:center;overflow:hidden}
  .nv-topo::before,.nv-topo::after{content:"";position:absolute;border-radius:50%;background:rgba(255,255,255,.08)}
  .nv-topo::before{width:220px;height:220px;right:-70px;top:-90px}.nv-topo::after{width:140px;height:140px;left:-50px;bottom:-70px}
  .nv-emo{font-size:62px;line-height:1;filter:drop-shadow(0 8px 14px rgba(0,0,0,.25));animation:nvPula .5s cubic-bezier(.2,.9,.3,1.4)}
  .nv-tag{position:absolute;left:16px;top:14px;background:#FFE600;color:#1A1A1A;font-weight:900;font-size:11px;letter-spacing:.6px;padding:5px 10px;border-radius:999px}
  .nv-cont{position:absolute;right:16px;top:14px;color:rgba(255,255,255,.85);font-weight:700;font-size:12px}
  .nv-corpo{padding:20px 22px 8px;min-height:150px}
  .nv-corpo h3{margin:0 0 8px;font-size:21px;line-height:1.2}
  .nv-corpo p{margin:0;color:var(--muted);font-size:14.5px;line-height:1.5}
  .nv-corpo p b{color:var(--ink)}
  .nv-ver{margin-top:14px;border:1.5px solid var(--red);color:var(--red);background:transparent;border-radius:12px;padding:9px 14px;font-family:inherit;font-weight:700;font-size:13.5px;cursor:pointer}
  .nv-pts{display:flex;justify-content:center;gap:6px;padding:10px 0 4px}
  .nv-pts i{width:7px;height:7px;border-radius:99px;background:var(--muted);opacity:.35;transition:all .25s}
  .nv-pts i.on{width:22px;background:var(--red);opacity:1}
  .nv-pe{display:flex;gap:10px;padding:12px 22px 20px}
  .nv-pe button{flex:1;border-radius:14px;padding:13px;font-family:inherit;font-weight:800;font-size:15px;cursor:pointer;border:0}
  .nv-pular{background:transparent;color:var(--muted);flex:.6!important}
  .nv-prox{background:var(--red);color:#fff}
  body.escuro .nv-ov{background:rgba(0,0,0,.72)}
  body.escuro .nv-card{box-shadow:0 0 0 1px rgba(255,255,255,.08),0 24px 60px rgba(0,0,0,.6)}
  @keyframes nvFade{from{opacity:0}}
  @keyframes nvSobe{from{opacity:0;transform:translateY(24px) scale(.97)}}
  @keyframes nvPula{from{transform:scale(.4) rotate(-12deg);opacity:0}}
</style>`);
const nvChave = () => "fmp_novid_" + ((SESSION && SESSION.usuario) || "");
const nvItens = () => { const adm = ehAdm(); return NOVIDADES[0].itens.filter(i => !i.adm || adm); };
const nvVisto = () => { try{ return localStorage.getItem(nvChave()) === NOVIDADES[0].id; }catch(e){ return true; } };
function abreNovidades(){
  if (!SESSION || document.querySelector(".nv-ov")) return;
  const I = nvItens(); let k = 0;
  const ov = document.createElement("div"); ov.className = "nv-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Novidades do app");
  const marca = () => { try{ localStorage.setItem(nvChave(), NOVIDADES[0].id); }catch(e){} document.querySelectorAll('[data-ir="novid"] .ex-badge,[data-sbir="novid"] .ex-badge').forEach(s => s.remove()); };
  const fecha = () => { marca(); ov.remove(); try{ if (document.body.classList.contains("desk") && typeof desenhaSidebar === "function") desenhaSidebar(); }catch(e){} };
  const pinta = () => {
    const it = I[k], ult = k === I.length - 1;
    ov.innerHTML = `<div class="nv-card"><div class="nv-topo"><span class="nv-tag">NOVIDADE</span><span class="nv-cont">${k + 1} de ${I.length}</span><span class="nv-emo">${it.e}</span></div>
      <div class="nv-corpo"><h3>${it.t}</h3><p>${it.x}</p>${it.ir ? `<button class="nv-ver" data-nvir="${it.ir}">${it.btn || "Ver agora"} →</button>` : ""}</div>
      <div class="nv-pts">${I.map((_, j) => `<i class="${j === k ? "on" : ""}"></i>`).join("")}</div>
      <div class="nv-pe">${ult ? "" : `<button class="nv-pular">Pular</button>`}<button class="nv-prox">${ult ? "Entendi!" : "Próximo"}</button></div></div>`;
    const p = ov.querySelector(".nv-pular"); if (p) p.onclick = fecha;
    ov.querySelector(".nv-prox").onclick = () => { if (ult) fecha(); else { k++; pinta(); } };
    const v = ov.querySelector("[data-nvir]"); if (v) v.onclick = () => { const d = v.dataset.nvir; fecha(); if (d === "dist"){ fechaGaveta(); setTimeout(() => { atendimento = true; abreEnc("dist"); }, 180); return; } if (d === "conc"){ if (typeof sbIr === "function" && document.body.classList.contains("desk")) sbIr("conc"); else { irPara("comp"); setTimeout(() => { const x = document.getElementById("cpAbrirAdmin"); if (x) x.click(); }, 420); } } else irPara(d); };
  };
  let x0 = null;
  ov.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, {passive:true});
  ov.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (dx < -50 && k < I.length - 1){ k++; pinta(); } else if (dx > 50 && k > 0){ k--; pinta(); } }, {passive:true});
  pinta(); document.body.appendChild(ov);
}
/* menu: Novidades do app (com selo até ver) */
const itensMenuNv = itensMenu;
itensMenu = function(){ const I = itensMenuNv(); if (!SESSION || nvVisto()) return I; const i = I.findIndex(x => x[0] === "tema"); I.splice(i < 0 ? I.length : i, 0, ["novid", "novid", "Novidades do app"]); return I; };
const gruposDeskNv = gruposDesk;
gruposDesk = function(){ const G = gruposDeskNv(), c = G.find(g => g.k === "conta"); if (c && SESSION && !nvVisto()) c.it.unshift(["novid", "novid", "Novidades do app"]); return G; };
const desenhaGavetaNv = desenhaGaveta;
desenhaGaveta = function(){ desenhaGavetaNv(); if (SESSION && !nvVisto()) document.querySelectorAll('[data-ir="novid"],[data-sbir="novid"]').forEach(b => { if (!b.querySelector(".ex-badge")){ const s = document.createElement("span"); s.className = "ex-badge"; s.textContent = "novo"; b.appendChild(s); } }); };
const irParaNv = irPara;
irPara = function(dest){ if (dest === "novid"){ fechaGaveta(); setTimeout(abreNovidades, 180); return; } return irParaNv(dest); };
/* abre sozinho uma vez, na tela inicial */
const extrasHomeNv = extrasHome;
extrasHome = function(){ extrasHomeNv(); if (SESSION && !nvVisto()) setTimeout(() => { if (atual === "viewHome" && !nvVisto() && !document.getElementById("intro")) abreNovidades(); else if (!nvVisto()) setTimeout(() => { if (atual === "viewHome" && !nvVisto()) abreNovidades(); }, 4000); }, 1200); };

/* tema escuro: aviso rápido (toast) e botão OK da consulta manual estavam branco no branco */
document.head.insertAdjacentHTML("beforeend", `<style>
  body.escuro .toast{background:#2A2A31;color:#F2F2F5;border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 28px rgba(0,0,0,.55)}
  body.escuro .manual button{color:#0B0B0D}
</style>`);

/* ===== VISUAL LIQUID GLASS (vidro) =====
   Fundo com manchas de luz vermelha/amarela + superfícies de vidro (desfoque, brilho na borda e reflexo).
   No Chrome/Android (e no APK) os botões flutuantes também refratam o que passa por trás. */
document.body.classList.add("vidro");
document.body.insertAdjacentHTML("afterbegin", `<div id="lgFundo" aria-hidden="true"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lgRefr" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="r"/>
  <feGaussianBlur in="r" stdDeviation="2" result="rb"/>
  <feDisplacementMap in="SourceGraphic" in2="rb" scale="38" xChannelSelector="R" yChannelSelector="G"/>
</filter></svg>`);
document.head.insertAdjacentHTML("beforeend", `<style>
  html{background:#F4EFEA} html.escuro{background:#060607}
  body.vidro{background:transparent!important}
  #lgFundo{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
  #lgFundo i{position:absolute;border-radius:50%;filter:blur(60px);opacity:.75;will-change:transform}
  #lgFundo .a{width:70vmax;height:70vmax;left:-25vmax;top:-30vmax;background:radial-gradient(circle,#FF4A3D 0%,rgba(255,74,61,0) 65%);animation:lgA 26s ease-in-out infinite alternate}
  #lgFundo .b{width:60vmax;height:60vmax;right:-25vmax;top:10vh;background:radial-gradient(circle,#FFD21F 0%,rgba(255,210,31,0) 65%);animation:lgB 32s ease-in-out infinite alternate}
  #lgFundo .c{width:55vmax;height:55vmax;left:-10vmax;bottom:-30vmax;background:radial-gradient(circle,#FF8A3D 0%,rgba(255,138,61,0) 65%);animation:lgC 28s ease-in-out infinite alternate}
  #lgFundo .d{width:45vmax;height:45vmax;right:-5vmax;bottom:-20vmax;background:radial-gradient(circle,#D7141A 0%,rgba(215,20,26,0) 65%);opacity:.5;animation:lgA 36s ease-in-out infinite alternate-reverse}
  body.escuro #lgFundo i{opacity:.32} body.escuro #lgFundo .b{opacity:.16}
  @keyframes lgA{to{transform:translate(18vw,14vh) scale(1.15)}} @keyframes lgB{to{transform:translate(-22vw,18vh) scale(.9)}} @keyframes lgC{to{transform:translate(20vw,-12vh) scale(1.1)}}
  @media (prefers-reduced-motion:reduce){#lgFundo i{animation:none}}

  /* superfícies de vidro */
  body.vidro :is(.cardv,.tile:not(.larga),.lista,.panel,.ex-card,.ex-home,.ex-busca,.ex-vazio,.lemb,.dcard,.cb-home,.tb-card,.pr-g,.ci,.ctotal,.cvazia,.entrega,.sel,.mt-rod,.cp-card,.cp-sum,.cp-tile){
    background:radial-gradient(130% 70% at 0% 0%,rgba(255,255,255,.55),rgba(255,255,255,0) 55%),linear-gradient(160deg,rgba(255,255,255,.62),rgba(255,255,255,.38))!important;
    -webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);
    border:1px solid rgba(255,255,255,.75)!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.35),0 10px 30px rgba(120,30,20,.10)!important}
  body.vidro.escuro :is(.cardv,.tile:not(.larga),.lista,.panel,.ex-card,.ex-home,.ex-busca,.ex-vazio,.lemb,.dcard,.cb-home,.tb-card,.pr-g,.ci,.ctotal,.cvazia,.entrega,.sel,.mt-rod,.cp-card,.cp-sum,.cp-tile){
    background:radial-gradient(130% 70% at 0% 0%,rgba(255,255,255,.10),rgba(255,255,255,0) 55%),linear-gradient(160deg,rgba(38,38,44,.62),rgba(20,20,24,.46))!important;
    border-color:rgba(255,255,255,.10)!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 -1px 0 rgba(255,255,255,.04),0 12px 34px rgba(0,0,0,.45)!important}

  /* controles flutuantes: vidro mais transparente, com refração no Chrome/Android */
  body.vidro :is(.rbtn,.ex-seg,.ex-modo,.chips,.mchips button,.lg-dock){
    background:linear-gradient(160deg,rgba(255,255,255,.55),rgba(255,255,255,.22))!important;
    -webkit-backdrop-filter:blur(14px) saturate(190%);backdrop-filter:blur(14px) saturate(190%);
    border:1px solid rgba(255,255,255,.8)!important;
    box-shadow:inset 0 1px 1px rgba(255,255,255,1),inset 0 -2px 6px rgba(255,255,255,.35),0 8px 24px rgba(120,30,20,.14)!important}
  body.vidro.escuro :is(.rbtn,.ex-seg,.ex-modo,.chips,.mchips button,.lg-dock){
    background:linear-gradient(160deg,rgba(60,60,68,.55),rgba(24,24,28,.32))!important;border-color:rgba(255,255,255,.14)!important;
    box-shadow:inset 0 1px 1px rgba(255,255,255,.22),inset 0 -2px 6px rgba(255,255,255,.05),0 10px 28px rgba(0,0,0,.5)!important}
  body.vidro :is(.ex-seg,.ex-modo) button.on{background:linear-gradient(160deg,rgba(255,255,255,.95),rgba(255,255,255,.7))!important;color:var(--ink)!important;box-shadow:inset 0 1px 0 #fff,0 4px 14px rgba(0,0,0,.10)!important}
  body.vidro.escuro :is(.ex-seg,.ex-modo) button.on{background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.10))!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 4px 14px rgba(0,0,0,.3)!important}
  body.vidro .ex-modo button.on{color:var(--red)!important} body.vidro.escuro .ex-modo button.on{color:#FF6B70!important}

  /* botões vermelhos viram "gel" vermelho translúcido */
  body.vidro :is(.btn-red,.ex-add,.nv-prox,.ex-cam,.tile.larga){
    color:#fff!important;background:linear-gradient(180deg,rgba(240,46,52,.92),rgba(196,14,20,.92))!important;
    -webkit-backdrop-filter:blur(10px) saturate(160%);backdrop-filter:blur(10px) saturate(160%);
    box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -2px 4px rgba(120,0,0,.25),0 10px 24px rgba(215,20,26,.32)!important;border:1px solid rgba(255,255,255,.25)!important}

  /* folhas (pop-ups de baixo), avisos e o menu lateral */
  body.vidro .overlay{background:rgba(20,10,10,.28);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
  body.vidro :is(.sheet,.nv-card,#dialog .box,.dialog .box){
    background:linear-gradient(170deg,rgba(255,255,255,.86),rgba(255,255,255,.72))!important;
    -webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%);
    box-shadow:inset 0 1px 0 #fff,0 -10px 40px rgba(0,0,0,.18)!important;border:1px solid rgba(255,255,255,.8)}
  body.vidro.escuro :is(.sheet,.nv-card,#dialog .box,.dialog .box){background:linear-gradient(170deg,rgba(36,36,42,.88),rgba(20,20,24,.82))!important;border-color:rgba(255,255,255,.10);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 -10px 40px rgba(0,0,0,.6)!important}
  body.vidro:not(.desk) #gaveta nav{background:linear-gradient(170deg,rgba(255,255,255,.78),rgba(255,255,255,.62))!important;-webkit-backdrop-filter:blur(28px) saturate(180%);backdrop-filter:blur(28px) saturate(180%);border-right:1px solid rgba(255,255,255,.8)}
  body.vidro.escuro:not(.desk) #gaveta nav{background:linear-gradient(170deg,rgba(30,30,36,.82),rgba(16,16,20,.74))!important;border-right-color:rgba(255,255,255,.08)}
  body.vidro .toast{background:linear-gradient(170deg,rgba(40,40,46,.82),rgba(24,24,28,.78))!important;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.18);color:#fff!important}

  /* dock flutuante (celular) */
  .lg-dock{position:fixed;left:12px;right:12px;margin:0 auto;max-width:440px;bottom:calc(12px + var(--safe-bot,0px));box-sizing:border-box;transform:translate3d(0,0,0);will-change:transform;backface-visibility:hidden;contain:layout paint;z-index:15;display:flex;gap:2px;padding:6px;border-radius:30px;transition:opacity .2s,visibility .2s;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
  .lg-dock button{flex:1 1 0;min-width:0!important}
  .lg-dock.oculto{opacity:0;visibility:hidden;pointer-events:none}
  .lg-dock .lente.segura{transition:transform .2s;transform:scale(1.1,1.06)}
  .lg-dock.arrasta .lente{transition:none!important}
  .lg-dock.arrasta button.quase{color:var(--red)} body.escuro .lg-dock.arrasta button.quase{color:#FF6B70}
  .lg-dock button{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:62px;padding:7px 8px 6px;border:0;background:transparent;color:var(--ink);font-family:inherit;font-size:10.5px;font-weight:700;border-radius:24px;cursor:pointer;transition:color .2s,min-width .3s,padding .3s}
  .lg-dock button svg{width:22px;height:22px}
  .lg-dock button.on{color:var(--red)}
  body.escuro .lg-dock button.on{color:#FF6B70}
  .lg-dock .lente{position:absolute;z-index:0;top:6px;bottom:6px;border-radius:24px;background:linear-gradient(160deg,rgba(255,255,255,.98),rgba(255,255,255,.82));box-shadow:inset 0 1px 0 #fff,inset 0 -1px 2px rgba(0,0,0,.06),0 4px 12px rgba(0,0,0,.10);transition:left .45s cubic-bezier(.3,1.4,.4,1),width .45s cubic-bezier(.3,1.4,.4,1),transform .2s}
  body.escuro .lg-dock .lente{background:linear-gradient(160deg,rgba(70,70,78,.95),rgba(44,44,50,.92));box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 4px 12px rgba(0,0,0,.4)}
  .lg-dock .lente.aperta{transform:scale(1.12,.9)}
  .lg-dock .bd{position:absolute;top:2px;right:12px;min-width:16px;height:16px;border-radius:8px;background:var(--red);color:#fff;font-size:10px;font-weight:800;display:grid;place-items:center;padding:0 4px}
  body.desk .lg-dock,body.no-dock .lg-dock{display:none}
  body.vidro:not(.desk) .app{padding-bottom:calc(96px + var(--safe-bot,0px))}
  body.vidro:not(.desk):not(.no-dock) :is(#viewScan,#viewCesta,#viewComp,#viewCompAdmin,#viewAdmin){padding-bottom:calc(96px + var(--safe-bot,0px))!important}
  body.vidro:not(.desk):not(.no-dock) .cestabar{bottom:calc(92px + var(--safe-bot,0px))}
</style>`);
(function(){
  const D = [["home","casa","Início"],["scan","scan","Consultar"],["cesta","cesta","Cesta"],["enc","caixa","Encomendas"],["menu","menu","Menu"]];
  const dock = document.createElement("nav"); dock.className = "lg-dock"; dock.setAttribute("aria-label", "Atalhos");
  dock.innerHTML = `<span class="lente"></span>` + D.map(([k, ic, t]) => `<button data-dk="${k}">${svg(ic)}<span>${t}</span></button>`).join("");
  document.body.appendChild(dock);
  const lente = dock.querySelector(".lente");
  const marca = () => {
    const vis = id => { const e = document.getElementById(id); return e && !e.classList.contains("hidden"); };
    const k = vis("viewHome") ? "home" : vis("viewScan") ? "scan" : vis("viewCesta") ? "cesta" : vis("viewEnc") ? "enc" : "";
    dock.querySelectorAll("[data-dk]").forEach(b => b.classList.toggle("on", b.dataset.dk === k));
    const b = dock.querySelector(`[data-dk="${k}"]`);
    if (b){ lente.style.opacity = 1; lente.style.left = b.offsetLeft + "px"; lente.style.width = b.offsetWidth + "px"; } else lente.style.opacity = 0;
    const login = vis("viewLogin") || !SESSION; document.body.classList.toggle("no-dock", !!login);
    const n = (typeof CESTA !== "undefined" && CESTA) ? CESTA.reduce((a, x) => a + (x.q || 1), 0) : 0, nb = dock.querySelector('[data-dk="cesta"]');
    let s = nb.querySelector(".bd"); if (n){ if (!s){ s = document.createElement("i"); s.className = "bd"; nb.appendChild(s); } s.textContent = n; } else if (s) s.remove();
    const pe = (typeof ENC !== "undefined" && ENC && ENC.pendentes) ? ENC.pendentes.length : 0, eb = dock.querySelector('[data-dk="enc"]');
    let t = eb.querySelector(".bd"); if (pe){ if (!t){ t = document.createElement("i"); t.className = "bd"; eb.appendChild(t); } t.textContent = pe; } else if (t) t.remove();
  };
  const vai = k => { lente.classList.add("aperta"); setTimeout(() => lente.classList.remove("aperta"), 220);
    if (k === "menu"){ abreGaveta(); return; } if (k === "scan") atendimento = true;
    irPara(k); setTimeout(marca, 260); setTimeout(marca, 700); };
  let ignora = false, arr = null;
  dock.addEventListener("click", e => { const b = e.target.closest("[data-dk]"); if (!b) return; if (ignora){ ignora = false; return; } vai(b.dataset.dk); });
  /* segurar e deslizar: a bolha acompanha o dedo; ao soltar, abre a aba onde ela parou */
  const perto = x => { let m = null, d = 1e9; dock.querySelectorAll("[data-dk]").forEach(b => { const r = b.getBoundingClientRect(), dd = Math.abs(r.left + r.width / 2 - x); if (dd < d){ d = dd; m = b; } }); return m; };
  const leva = x => { const r = dock.getBoundingClientRect(), w = lente.offsetWidth || 70; lente.style.opacity = 1;
    lente.style.left = Math.max(6, Math.min(r.width - w - 6, x - r.left - w / 2)) + "px";
    const m = perto(x); dock.querySelectorAll("[data-dk]").forEach(b => b.classList.toggle("quase", b === m)); };
  dock.addEventListener("pointerdown", e => { if (e.button > 0) return; arr = { x0: e.clientX, id: e.pointerId, mov: false }; lente.classList.add("segura"); });
  dock.addEventListener("pointermove", e => { if (!arr) return;
    if (!arr.mov && Math.abs(e.clientX - arr.x0) > 8){ arr.mov = true; dock.classList.add("arrasta"); try{ dock.setPointerCapture(arr.id); }catch(x){} try{ navigator.vibrate && navigator.vibrate(8); }catch(x){} }
    if (arr.mov) leva(e.clientX); });
  const solta = (e, cancela) => { if (!arr) return; const mov = arr.mov; arr = null; lente.classList.remove("segura"); dock.classList.remove("arrasta");
    dock.querySelectorAll(".quase").forEach(b => b.classList.remove("quase"));
    if (mov){ ignora = true; setTimeout(() => ignora = false, 400); if (!cancela){ const m = perto(e.clientX); if (m){ const b0 = m; lente.style.left = b0.offsetLeft + "px"; lente.style.width = b0.offsetWidth + "px"; vai(b0.dataset.dk); return; } } }
    marca(); };
  dock.addEventListener("pointerup", e => solta(e, false));
  dock.addEventListener("pointercancel", e => solta(e, true));
  /* some quando o menu lateral abre ou quando o teclado aparece */
  const gv = document.getElementById("gaveta"); let tec = false;
  const esconde = () => dock.classList.toggle("oculto", (gv && gv.classList.contains("aberta")) || tec);
  if (gv) new MutationObserver(esconde).observe(gv, { attributes: true, attributeFilter: ["class"] });
  if (window.visualViewport) visualViewport.addEventListener("resize", () => { tec = window.innerHeight - visualViewport.height > 140; esconde(); });
  document.addEventListener("focusin", e => { if (e.target.matches && e.target.matches("input:not([type=checkbox]):not([type=radio]),textarea,select")){ tec = true; esconde(); } });
  document.addEventListener("focusout", () => setTimeout(() => { const a = document.activeElement; tec = !!(a && a.matches && a.matches("input:not([type=checkbox]):not([type=radio]),textarea,select")); esconde(); }, 120));
  const showLg = window.show; window.show = show = function(v){ const r = showLg.apply(this, arguments); setTimeout(marca, 30); return r; };
  setInterval(marca, 1500); setTimeout(marca, 300);
})();

/* ===== MODO LEVE (celulares mais simples) =====
   Tira o vidro (desfoque), as luzes animadas do fundo e as sombras grandes, que são o que mais pesa ao rolar.
   "auto": liga sozinho em celular com pouca memória/processador ou quando a tela está travando. */
ICO.leve = '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>';
const LS_LEVE = "fmp_leve";
const leveModo = () => { const v = lsGet(LS_LEVE); return v === "on" || v === "off" ? v : "auto"; };
let leveTravou = false;
const leveFraco = () => { const n = navigator, m = n.deviceMemory, c = n.hardwareConcurrency;
  return (m && m <= 4) || (c && c <= 4) || !!(n.connection && n.connection.saveData) || matchMedia("(prefers-reduced-motion: reduce)").matches || leveTravou; };
function aplicaLeve(){ const m = leveModo(); document.body.classList.toggle("leve", m === "on" || (m === "auto" && leveFraco())); }
document.head.insertAdjacentHTML("beforeend", `<style>
  body.leve #lgFundo{display:none}
  html:has(body.leve){background:linear-gradient(180deg,#FBEDE6 0%,#F6F2EC 45%,#F4EFEA 100%) fixed}
  html.escuro:has(body.leve){background:#060607}
  body.leve *,body.leve *::before,body.leve *::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
  body.leve.vidro :is(.cardv,.tile:not(.larga),.lista,.panel,.ex-card,.ex-home,.ex-busca,.ex-vazio,.lemb,.dcard,.cb-home,.tb-card,.pr-g,.ci,.ctotal,.cvazia,.entrega,.sel,.mt-rod,.cp-card,.cp-sum,.cp-tile){
    background:#fff!important;border:1px solid rgba(0,0,0,.05)!important;box-shadow:0 1px 3px rgba(80,30,20,.08)!important}
  body.leve.vidro.escuro :is(.cardv,.tile:not(.larga),.lista,.panel,.ex-card,.ex-home,.ex-busca,.ex-vazio,.lemb,.dcard,.cb-home,.tb-card,.pr-g,.ci,.ctotal,.cvazia,.entrega,.sel,.mt-rod,.cp-card,.cp-sum,.cp-tile){
    background:#17171A!important;border-color:rgba(255,255,255,.07)!important;box-shadow:none!important}
  body.leve.vidro :is(.rbtn,.ex-seg,.ex-modo,.chips,.mchips button){background:#fff!important;border:1px solid rgba(0,0,0,.06)!important;box-shadow:0 1px 2px rgba(0,0,0,.06)!important}
  body.leve.vidro.escuro :is(.rbtn,.ex-seg,.ex-modo,.chips,.mchips button){background:#222226!important;border-color:rgba(255,255,255,.08)!important;box-shadow:none!important}
  body.leve.vidro .lg-dock{background:rgba(255,255,255,.97)!important;border:1px solid rgba(0,0,0,.06)!important;box-shadow:0 4px 14px rgba(0,0,0,.12)!important}
  body.leve.vidro.escuro .lg-dock{background:rgba(28,28,32,.97)!important;border-color:rgba(255,255,255,.08)!important;box-shadow:0 4px 14px rgba(0,0,0,.5)!important}
  body.leve.vidro :is(.btn-red,.ex-add,.nv-prox,.ex-cam,.tile.larga){background:var(--red)!important;box-shadow:0 3px 8px rgba(215,20,26,.25)!important;border:0!important}
  body.leve.vidro .overlay{background:rgba(10,6,6,.45)}
  body.leve.vidro :is(.sheet,.nv-card,#dialog .box,.dialog .box){background:var(--card)!important;box-shadow:0 -4px 16px rgba(0,0,0,.15)!important}
  body.leve.vidro:not(.desk) #gaveta nav{background:var(--card)!important}
  body.leve.vidro .toast{background:#26262B!important}
  body.leve main:not(.hidden){animation:none}
  body.leve .cardv .atz i{animation:none}
  body.leve :is(.graf .bar,.barras .b i,.cb-v .bar i){animation:none}
  .gv-leve small{display:block;font-size:11px;font-weight:600;color:var(--muted);margin-top:1px}
</style>`);
aplicaLeve();
/* no automático, mede a fluidez nos primeiros segundos: se a tela estiver travando, liga o modo leve */
(function mede(){
  if (leveModo() !== "auto" || document.body.classList.contains("leve")) return;
  let n = 0, lentos = 0, ult = 0; const ini = performance.now() + 1500;
  const q = t => { if (t > ini){ if (ult){ n++; if (t - ult > 34) lentos++; } ult = t; }
    if (n < 90) requestAnimationFrame(q);
    else if (lentos / n > .25 && !document.hidden){ leveTravou = true; aplicaLeve(); } };
  requestAnimationFrame(q);
})();
/* item no menu: Modo leve (Automático → Ligado → Desligado) */
const desenhaGavetaLeve = desenhaGaveta;
desenhaGaveta = function(){
  desenhaGavetaLeve();
  const nav = document.getElementById("gvNav"), tema = nav && nav.querySelector("[data-tema]"); if (!tema) return;
  const m = leveModo(), ativo = document.body.classList.contains("leve");
  const txt = m === "auto" ? `Automático · ${ativo ? "ligado" : "desligado"} neste celular` : m === "on" ? "Ligado" : "Desligado";
  tema.insertAdjacentHTML("afterend", `<button class="it gv-leve" data-leve="1">${svg("leve")}<span>Modo leve<small>${txt}</small></span></button>`);
  nav.querySelector("[data-leve]").onclick = () => { const p = { auto: "on", on: "off", off: "auto" }[m]; lsSet(LS_LEVE, p); aplicaLeve(); desenhaGaveta();
    toast(p === "on" ? "Modo leve ligado: sem efeito de vidro, mais rápido." : p === "off" ? "Modo leve desligado." : "Modo leve no automático."); };
};

/* ===== FUNÇÕES ESPECIAIS (frota / marketing) ===== */
let FUN = { frota: false, avisar: false };
async function carregaFun(){
  if (!SESSION) return;
  try{ FUN = await rpc("minhas_funcoes", { p_token: SESSION.token }) || FUN; }catch(e){}
  const n = document.getElementById("gvNav"); if (n) n.dataset.sb = "";
  if (document.body.classList.contains("sb-on")) try{ desenhaSidebar(); }catch(e){}
}

/* ===== VEÍCULOS: MANUTENÇÃO DAS MOTOS E DO CARRO ===== */
ICO.moto = '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5h6l3-6h3.5M14.5 10.5L13 7h-3M18.5 16.5l-2.5-6"/>';
ICO.carro = '<path d="M5 17h14M3 17v-4.5L5.5 7h13L21 12.5V17"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M3.5 12.5h17"/>';
ICO.chave2 = '<path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-3 3-2.3-2.3a4 4 0 0 1-5-5L3 18.5 5.5 21l8.7-8.7"/>';
const VI = { oleo: ["Troca de óleo", "🛢️"], revisao: ["Revisão", "🔧"], pneu: ["Pneus", "🛞"], freio: ["Freio", "🛑"], corrente: ["Corrente / relação", "⛓️"],
  ipva: ["IPVA", "📄"], licenciamento: ["Licenciamento", "📄"], seguro: ["Seguro", "🛡️"], conserto: ["Conserto", "🔨"], peca: ["Peça trocada", "⚙️"], outro: ["Outro serviço", "📝"] };
/* sugestão do próximo, para já vir preenchido (o responsável pode mudar) */
const VI_PROX = { moto: { oleo: [1000, 3], revisao: [3000, 6], pneu: [12000, 0], freio: [8000, 0], corrente: [10000, 0] },
                  carro: { oleo: [5000, 6], revisao: [10000, 12], pneu: [40000, 0], freio: [20000, 0] } };
const VI_DOC = ["ipva", "licenciamento", "seguro"];
const vfResp = () => (FUN.funcoes || []).includes("frota");   // o aviso na tela inicial é só para o responsável
let VEIC = null;
document.head.insertAdjacentHTML("beforeend", `<style>
  #viewFrota{max-width:560px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot,0px));width:100%;box-sizing:border-box;min-width:0}
  body.desk.sb-on #viewFrota{max-width:1160px!important;padding-top:8px}
  .vf-res{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 12px}
  .vf-res div{background:var(--card);border-radius:18px;padding:12px;text-align:center}
  .vf-res b{display:block;font-size:24px;line-height:1.1} .vf-res small{font-size:11.5px;font-weight:700;color:var(--muted)}
  .vf-res .v b{color:#D7141A} .vf-res .p b{color:#C77700} .vf-res .o b{color:#118A3E}
  body.escuro .vf-res .v b{color:#FF6B70} body.escuro .vf-res .p b{color:#FFC14D} body.escuro .vf-res .o b{color:#4ADE80}
  .vf-card{background:var(--card);border-radius:24px;padding:16px}
  .vf-top{display:flex;align-items:center;gap:12px}
  .vf-ic{width:48px;height:48px;border-radius:16px;background:#FDECEC;color:var(--red);display:grid;place-items:center;flex:none}
  .vf-ic svg{width:28px;height:28px} body.escuro .vf-ic{background:#3A1012;color:#FF8A8E}
  .vf-top .g{flex:1;min-width:0} .vf-top b{display:block;font-size:17px} .vf-top small{display:block;font-size:12.5px;color:var(--muted);margin-top:1px}
  .vf-placa{display:inline-block;font:800 11.5px/1 ui-monospace,monospace;letter-spacing:.08em;border:1.5px solid var(--ink);border-radius:6px;padding:3px 6px;margin-right:6px;color:var(--ink)}
  .vf-km{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0 4px;padding:10px 12px;background:var(--bg);border-radius:14px}
  .vf-km b{font-size:20px;font-variant-numeric:tabular-nums} .vf-km small{font-size:11.5px;color:var(--muted);display:block}
  .vf-km button{border:0;border-radius:12px;background:var(--ink);color:var(--card);padding:9px 12px;font:800 13px inherit;font-family:inherit;cursor:pointer;white-space:nowrap}
  .vf-its{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}
  .vf-it{display:flex;gap:8px;align-items:flex-start;border:0;text-align:left;border-radius:14px;padding:9px 10px;background:var(--bg);font-family:inherit;color:var(--ink);cursor:pointer;min-width:0;position:relative}
  .vf-it::before{content:"";flex:none;width:9px;height:9px;border-radius:50%;margin-top:4px;background:#C9C3BA}
  .vf-it.ok::before{background:#118A3E} .vf-it.perto::before{background:#E0A100;box-shadow:0 0 0 4px rgba(224,161,0,.2)} .vf-it.vencido::before{background:#D7141A;box-shadow:0 0 0 4px rgba(215,20,26,.18)}
  .vf-it.vencido{background:#FDECEC} .vf-it.perto{background:#FFF6DA}
  body.escuro .vf-it.vencido{background:#3A1214} body.escuro .vf-it.perto{background:#33290A}
  .vf-it span{min-width:0} .vf-it b{display:block;font-size:12.5px} .vf-it small{display:block;font-size:11.5px;color:var(--muted);line-height:1.3}
  .vf-it.vencido small{color:#B3121A;font-weight:700} .vf-it.perto small{color:#8A5A00;font-weight:700}
  body.escuro .vf-it.vencido small{color:#FF8A8E} body.escuro .vf-it.perto small{color:#FFD27A}
  .vf-acts{display:flex;gap:8px;margin-top:12px}
  .vf-acts button{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;border:0;border-radius:14px;padding:11px;font:800 13.5px inherit;font-family:inherit;cursor:pointer;background:var(--bg);color:var(--ink)}
  .vf-acts button.p{background:var(--red);color:#fff} .vf-acts svg{width:17px;height:17px}
  .vf-hist{display:grid;gap:8px;margin-top:6px}
  .vf-h{display:flex;gap:10px;padding:10px 12px;border-radius:14px;background:var(--bg);font-size:13px}
  .vf-h .e{font-size:20px;line-height:1} .vf-h .g{flex:1;min-width:0} .vf-h b{display:block} .vf-h small{display:block;color:var(--muted);line-height:1.35}
  .vf-h .v{font-weight:800;white-space:nowrap} .vf-h button{border:0;background:none;color:var(--muted);cursor:pointer;padding:0 0 0 4px}
  .vf-h button svg{width:16px;height:16px}
  .vf-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
  .vf-grid button{border:1.5px solid #E3DFD8;background:var(--card);border-radius:14px;padding:9px 4px;font:700 11.5px inherit;font-family:inherit;color:var(--ink);cursor:pointer;line-height:1.2}
  .vf-grid button i{display:block;font-style:normal;font-size:19px;margin-bottom:3px}
  .vf-grid button.on{border-color:var(--red);background:#FFF5F5;color:var(--red)}
  body.escuro .vf-grid button{border-color:#34343A} body.escuro .vf-grid button.on{background:#3A1214;border-color:#FF6B70;color:#FF8A8E}
  .vf-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
  .vf-2>label{min-width:0} .vf-2 input{width:100%;box-sizing:border-box;min-width:0}
  .vf-sec{font-size:11.5px;font-weight:800;letter-spacing:.08em;color:var(--muted);margin:14px 2px 6px}
  .vf-dica{font-size:12px;color:var(--muted);margin:2px 2px 0}
  body.desk.sb-on #vfLista{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
</style>`);
NOVAS.push("viewFrota");
document.querySelector(".app").insertAdjacentHTML("beforeend", `<main id="viewFrota" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button></div>
  <div class="r-tit"><small>MANUTENÇÃO</small><h1>Veículos</h1><p id="vfSub"></p></div>
  <div class="vf-res" id="vfRes"></div>
  <div class="ex-lista" id="vfLista"></div>
  <button class="ex-add" id="vfNovo" style="margin-top:12px">${svg("mais")}Cadastrar moto ou carro</button>
</main>`);
if (!ICO.mais) ICO.mais = '<path d="M12 5v14M5 12h14"/>';
document.getElementById("vfNovo").innerHTML = `${svg("mais")}Cadastrar moto ou carro`;
const kmFmt = n => (n == null ? "—" : Number(n).toLocaleString("pt-BR")) ;
const dataBRc = d => d ? String(d).slice(0, 10).split("-").reverse().join("/") : "";
function vfTxt(it, v){
  if (it.situacao === "sem") return "Sem registro";
  const p = [];
  if (it.falta_km != null) p.push(it.falta_km <= 0 ? `passou ${kmFmt(-it.falta_km)} km` : `faltam ${kmFmt(it.falta_km)} km`);
  if (it.falta_dias != null) p.push(it.falta_dias < 0 ? `venceu há ${-it.falta_dias} ${-it.falta_dias === 1 ? "dia" : "dias"}` : it.falta_dias === 0 ? "vence hoje" : it.falta_dias <= 45 ? `vence em ${it.falta_dias} ${it.falta_dias === 1 ? "dia" : "dias"}` : `vence ${dataBRc(it.prox_data)}`);
  if (!p.length) p.push(`feito em ${dataBRc(it.data)}`);
  return p.join(" · ");
}
async function abreFrota(){
  show("viewFrota"); document.getElementById("vfSub").textContent = "Carregando…";
  try{ VEIC = (await rpc("veic_listar", { p_token: SESSION.token })).veiculos || []; }catch(e){ VEIC = []; toast(msgErro(e)); }
  desenhaFrota(); pintaFrotaHome();
}
function vfConta(){ let v = 0, p = 0, o = 0; (VEIC || []).filter(x => x.ativo).forEach(x => x.itens.forEach(i => { if (i.situacao === "vencido") v++; else if (i.situacao === "perto") p++; else if (i.situacao === "ok") o++; })); return { v, p, o }; }
function desenhaFrota(){
  const L = document.getElementById("vfLista"), ativos = (VEIC || []).filter(v => v.ativo), c = vfConta();
  const gasto = ativos.reduce((a, v) => a + Number(v.gasto_ano || 0), 0);
  document.getElementById("vfSub").textContent = VEIC.length ? `${ativos.length} ${ativos.length === 1 ? "veículo" : "veículos"} · gasto em ${new Date().getFullYear()}: ${fmt(gasto)}` : "Cadastre as motos e o carro para começar.";
  document.getElementById("vfRes").innerHTML = VEIC.length ? `<div class="v"><b>${c.v}</b><small>Vencidos</small></div><div class="p"><b>${c.p}</b><small>Chegando</small></div><div class="o"><b>${c.o}</b><small>Em dia</small></div>` : "";
  L.innerHTML = VEIC.length ? VEIC.map(v => `<div class="vf-card" style="${v.ativo ? "" : "opacity:.55"}">
      <div class="vf-top"><span class="vf-ic">${svg(v.tipo)}</span><div class="g"><b>${esc(v.nome)}</b><small>${v.placa ? `<span class="vf-placa">${esc(v.placa)}</span>` : ""}${esc(v.loja || "")}${v.ativo ? "" : " · desativado"}</small></div></div>
      <div class="vf-km"><div><small>QUILOMETRAGEM</small><b>${kmFmt(v.km)} km</b><small>${v.km_em ? "atualizada " + quandoRel(v.km_em) : ""}</small></div><button data-vkm="${v.id}">Atualizar km</button></div>
      <div class="vf-its">${v.itens.map(i => `<button class="vf-it ${i.situacao}" data-vit="${v.id}:${i.item}"><span><b>${VI[i.item][0]}</b><small>${vfTxt(i, v)}</small></span></button>`).join("")}</div>
      <div class="vf-acts"><button class="p" data-vreg="${v.id}">${svg("chave2")}Registrar serviço</button><button data-vhis="${v.id}">Histórico</button></div></div>`).join("")
    : `<div class="ex-vazio">${svg("moto")}Nenhum veículo cadastrado ainda.</div>`;
  const ach = id => VEIC.find(v => v.id === +id);
  L.querySelectorAll("[data-vkm]").forEach(b => b.onclick = () => vfKm(ach(b.dataset.vkm)));
  L.querySelectorAll("[data-vreg]").forEach(b => b.onclick = () => vfRegistrar(ach(b.dataset.vreg)));
  L.querySelectorAll("[data-vit]").forEach(b => b.onclick = () => { const [id, it] = b.dataset.vit.split(":"); vfRegistrar(ach(id), it); });
  L.querySelectorAll("[data-vhis]").forEach(b => b.onclick = () => vfHistorico(ach(b.dataset.vhis)));
}
document.getElementById("vfNovo").onclick = () => vfEditar();
const vfTroca = (v, nv) => { const i = VEIC.findIndex(x => x.id === nv.id); if (i >= 0) VEIC[i] = nv; else VEIC.push(nv); desenhaFrota(); pintaFrotaHome(); };
function vfEditar(v){
  let tipo = v ? v.tipo : "moto";
  folha(`<span class="tag y">${v ? "Editar veículo" : "Novo veículo"}</span>
    <div class="vf-sec">TIPO</div><div class="ex-lojas" id="vfTipo"><button data-t="moto">🏍️ Moto</button><button data-t="carro">🚗 Carro</button></div>
    <div class="ex-f" style="margin-top:12px"><label>Nome *<input id="vfNome" maxlength="40" value="${esc(v ? v.nome : "")}" placeholder="Ex.: Moto entrega Valença / Strada"></label>
    <div class="vf-2"><label>Placa<input id="vfPlaca" maxlength="8" value="${esc(v ? v.placa || "" : "")}" placeholder="ABC1D23" style="text-transform:uppercase"></label>
    <label>Km atual<input id="vfKmI" inputmode="numeric" value="${v ? v.km : ""}" placeholder="0"></label></div>
    <label>Loja onde fica<select id="vfLoja" style="padding:12px;border-radius:14px;border:1.5px solid #E3DFD8;font-size:16px;font-family:inherit;background:var(--card);color:var(--ink)"><option value="">—</option>${LOJAS.map(l => `<option ${v && v.loja === l ? "selected" : ""}>${l}</option>`).join("")}</select></label></div>
    ${v ? `<label class="entrega" style="margin-top:12px"><input type="checkbox" id="vfAtivo" ${v.ativo ? "" : "checked"}><span>Desativar (vendido ou parado)</span></label>` : ""}
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="vfNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="vfOk" style="font-size:15px;padding:12px">Salvar</button></div>`, ov => {
    const q = s => ov.querySelector(s), pt = () => ov.querySelectorAll("#vfTipo button").forEach(b => b.classList.toggle("on", b.dataset.t === tipo));
    ov.querySelectorAll("#vfTipo button").forEach(b => b.onclick = () => { tipo = b.dataset.t; pt(); }); pt();
    q("#vfKmI").oninput = e => e.target.value = e.target.value.replace(/\D/g, "").slice(0, 7);
    q("#vfNo").onclick = () => ov.remove();
    q("#vfOk").onclick = async () => {
      const nome = q("#vfNome").value.trim(); if (nome.length < 2){ toast("Dê um nome para o veículo."); return; }
      const b = q("#vfOk"); b.disabled = true;
      try{ const r = await rpc("veic_salvar", { p_token: SESSION.token, p_id: v ? v.id : null, p_tipo: tipo, p_nome: nome, p_placa: q("#vfPlaca").value, p_loja: q("#vfLoja").value,
          p_km: q("#vfKmI").value === "" ? (v ? v.km : 0) : +q("#vfKmI").value, p_ativo: v ? !q("#vfAtivo").checked : true });
        ov.remove(); vfTroca(v, r); toast(v ? "Veículo atualizado." : "Veículo cadastrado."); }
      catch(e){ b.disabled = false; toast(msgErro(e)); }
    };
  });
}
function vfKm(v){
  folha(`<span class="tag y">Atualizar km</span><div style="font-weight:800;font-size:17px;margin-top:12px">${esc(v.nome)}</div>
    <p style="margin:2px 0 12px;color:var(--muted);font-size:13px">Última: ${kmFmt(v.km)} km ${v.km_em ? "· " + quandoRel(v.km_em) : ""}</p>
    <div class="ex-f"><label>Quilometragem do painel agora<input id="vkNum" inputmode="numeric" placeholder="${v.km}" style="font-size:24px;font-weight:800"></label></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="vkNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="vkOk" style="font-size:15px;padding:12px">Salvar</button></div>`, ov => {
    const i = ov.querySelector("#vkNum"); setTimeout(() => i.focus(), 60);
    i.oninput = () => i.value = i.value.replace(/\D/g, "").slice(0, 7);
    ov.querySelector("#vkNo").onclick = () => ov.remove();
    ov.querySelector("#vkOk").onclick = async () => {
      const km = +i.value; if (!i.value){ toast("Digite a quilometragem."); return; }
      const ok = async () => { try{ const r = await rpc("veic_km", { p_token: SESSION.token, p_id: v.id, p_km: km }); ov.remove(); vfTroca(v, r); toast("Quilometragem atualizada."); }catch(e){ toast(msgErro(e)); } };
      if (km < v.km) confirmBox(`O km digitado (${kmFmt(km)}) é menor que o último (${kmFmt(v.km)}). Salvar assim mesmo?`, ok, { yes: "Salvar" }); else ok();
    };
  });
}
function vfRegistrar(v, item0, reg){
  let item = item0 || (reg && reg.item) || "oleo";
  const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Fortaleza" });
  const lista = (v.tipo === "moto" ? ["oleo", "revisao", "pneu", "freio", "corrente"] : ["oleo", "revisao", "pneu", "freio"]).concat(VI_DOC, ["conserto", "peca", "outro"]);
  folha(`<span class="tag y">${reg ? "Editar registro" : "Registrar serviço"}</span><div style="font-weight:800;font-size:16px;margin-top:10px">${esc(v.nome)} ${v.placa ? `<span class="vf-placa">${esc(v.placa)}</span>` : ""}</div>
    <div class="vf-sec">O QUE FOI FEITO</div><div class="vf-grid" id="vrIt">${lista.map(k => `<button data-k="${k}"><i>${VI[k][1]}</i>${VI[k][0]}</button>`).join("")}</div>
    <div class="ex-f" style="margin-top:12px">
      <div class="vf-2"><label id="vrDataL">Data<input id="vrData" type="date" value="${reg ? reg.data : hoje}"></label><label id="vrKmL">Km no dia<input id="vrKm" inputmode="numeric" value="${reg ? reg.km ?? "" : v.km}"></label></div>
      <div class="vf-2"><label>Valor (R$)<input id="vrVal" inputmode="decimal" value="${reg && reg.valor != null ? String(reg.valor).replace(".", ",") : ""}" placeholder="0,00"></label><label>Onde<input id="vrLoc" maxlength="60" value="${esc(reg ? reg.local || "" : "")}" placeholder="Oficina / loja"></label></div>
      <label>Observação<input id="vrObs" maxlength="200" value="${esc(reg ? reg.obs || "" : "")}" placeholder="Ex.: óleo 20W50, filtro trocado"></label>
    </div>
    <div class="vf-sec" id="vrProxT">PRÓXIMA VEZ</div>
    <div class="ex-f"><div class="vf-2"><label id="vrPkL">No km<input id="vrPk" inputmode="numeric"></label><label id="vrPdL">Ou na data<input id="vrPd" type="date"></label></div></div>
    <p class="vf-dica" id="vrDica"></p>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="vrNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="vrOk" style="font-size:15px;padding:12px">Salvar</button></div>`, ov => {
    const q = s => ov.querySelector(s);
    const sugere = (manual) => {
      const doc = VI_DOC.includes(item), avul = ["conserto", "peca", "outro"].includes(item), s = (VI_PROX[v.tipo] || {})[item];
      q("#vrKmL").style.display = doc ? "none" : ""; q("#vrPkL").style.display = doc || avul ? "none" : "";
      q("#vrProxT").textContent = doc ? "PRÓXIMO VENCIMENTO" : "PRÓXIMA VEZ"; q("#vrPdL").firstChild.textContent = doc ? "Vence em" : "Ou na data";
      q("#vrProxT").style.display = q("#vrPdL").parentElement.parentElement.style.display = avul ? "none" : "";
      if (reg && !manual){ q("#vrPk").value = reg.prox_km ?? ""; q("#vrPd").value = reg.prox_data || ""; }
      else if (manual){
        const km = +q("#vrKm").value || v.km;
        q("#vrPk").value = s && s[0] && !doc ? km + s[0] : "";
        if (s && s[1]){ const d = new Date(q("#vrData").value + "T12:00:00"); d.setMonth(d.getMonth() + s[1]); q("#vrPd").value = d.toISOString().slice(0, 10); }
        else if (doc){ const d = new Date(q("#vrData").value + "T12:00:00"); d.setFullYear(d.getFullYear() + 1); q("#vrPd").value = d.toISOString().slice(0, 10); }
        else q("#vrPd").value = "";
      }
      q("#vrDica").textContent = doc ? "O app avisa 15 dias antes de vencer." : avul ? "Fica guardado no histórico e no gasto do ano." :
        s ? `Sugestão para ${v.tipo}: a cada ${kmFmt(s[0])} km${s[1] ? ` ou ${s[1]} meses` : ""}. Pode mudar. O app avisa ${v.tipo === "moto" ? "200" : "500"} km antes.` : "";
      ov.querySelectorAll("#vrIt button").forEach(b => b.classList.toggle("on", b.dataset.k === item));
    };
    ov.querySelectorAll("#vrIt button").forEach(b => b.onclick = () => { item = b.dataset.k; sugere(true); });
    q("#vrKm").oninput = () => { q("#vrKm").value = q("#vrKm").value.replace(/\D/g, "").slice(0, 7); if (!reg) sugere(true); };
    q("#vrPk").oninput = () => q("#vrPk").value = q("#vrPk").value.replace(/\D/g, "").slice(0, 7);
    q("#vrData").onchange = () => { if (!reg) sugere(true); };
    sugere(!reg);
    q("#vrNo").onclick = () => ov.remove();
    q("#vrOk").onclick = async () => {
      const num = s => s === "" ? null : +s, val = q("#vrVal").value.replace(/\./g, "").replace(",", ".");
      if (!q("#vrData").value){ toast("Coloque a data."); return; }
      const b = q("#vrOk"); b.disabled = true;
      try{ const r = await rpc("veic_registrar", { p_token: SESSION.token, p_id: reg ? reg.id : null, p_veiculo: v.id, p_item: item, p_data: q("#vrData").value,
          p_km: VI_DOC.includes(item) ? null : num(q("#vrKm").value), p_valor: val === "" ? null : +val, p_local: q("#vrLoc").value, p_obs: q("#vrObs").value,
          p_prox_km: q("#vrPkL").style.display === "none" ? null : num(q("#vrPk").value), p_prox_data: q("#vrPd").value || null });
        ov.remove(); vfTroca(v, r); toast(`${VI[item][0]} registrado.`); }
      catch(e){ b.disabled = false; toast(msgErro(e)); }
    };
  });
}
async function vfHistorico(v){
  const ov = folha(`<span class="tag y">Histórico</span><div class="vf-top" style="margin-top:12px"><span class="vf-ic">${svg(v.tipo)}</span><div class="g"><b>${esc(v.nome)}</b><small>${v.placa ? `<span class="vf-placa">${esc(v.placa)}</span>` : ""}${kmFmt(v.km)} km · gasto no ano ${fmt(Number(v.gasto_ano || 0))}</small></div></div>
    <div class="vf-hist" id="vhL"><div class="vf-dica">Carregando…</div></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="vhEd" style="font-size:14px;padding:12px">Editar veículo</button><button class="bigbtn btn-ghost" id="vhNo" style="font-size:14px;padding:12px">Fechar</button></div>`);
  ov.querySelector("#vhNo").onclick = () => ov.remove();
  ov.querySelector("#vhEd").onclick = () => { ov.remove(); vfEditar(v); };
  let H = []; try{ H = await rpc("veic_historico", { p_token: SESSION.token, p_veiculo: v.id }) || []; }catch(e){ toast(msgErro(e)); }
  const L = ov.querySelector("#vhL"); if (!L) return;
  L.innerHTML = H.length ? H.map(r => `<div class="vf-h"><span class="e">${VI[r.item][1]}</span><div class="g"><b>${VI[r.item][0]}</b><small>${dataBRc(r.data)}${r.km != null ? " · " + kmFmt(r.km) + " km" : ""}${r.local ? " · " + esc(r.local) : ""}</small>
      ${r.obs ? `<small>${esc(r.obs)}</small>` : ""}${r.prox_km || r.prox_data ? `<small>Próxima: ${[r.prox_km ? kmFmt(r.prox_km) + " km" : "", r.prox_data ? dataBRc(r.prox_data) : ""].filter(Boolean).join(" ou ")}</small>` : ""}</div>
      <span class="v">${r.valor != null ? fmt(Number(r.valor)) : ""}</span><button data-hed="${r.id}" aria-label="Editar">${svg("lapis")}</button><button data-hex="${r.id}" aria-label="Excluir">${svg("lixo")}</button></div>`).join("")
    : `<div class="vf-dica" style="padding:12px 2px">Nada registrado ainda.</div>`;
  L.querySelectorAll("[data-hed]").forEach(b => b.onclick = () => { ov.remove(); vfRegistrar(v, null, H.find(r => r.id === +b.dataset.hed)); });
  L.querySelectorAll("[data-hex]").forEach(b => b.onclick = () => { const r = H.find(x => x.id === +b.dataset.hex);
    confirmBox(`Excluir o registro de <b>${VI[r.item][0]}</b> de ${dataBRc(r.data)}?`, async () => { try{ const nv = await rpc("veic_excluir_reg", { p_token: SESSION.token, p_id: r.id }); vfTroca(v, nv); ov.remove(); vfHistorico(nv); }catch(e){ toast(msgErro(e)); } }, { yes: "Excluir" }); });
}
if (!ICO.lapis) ICO.lapis = '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>';
/* aviso na tela inicial para o responsável */
(function(){ const d = document.createElement("div"); d.id = "hFrota"; const h = document.getElementById("hEnc"); if (h) h.after(d); else { const lado = document.querySelector("#hLado > div"); if (lado) lado.prepend(d); else document.getElementById("hCard").after(d); } })();
async function carregaFrotaHome(){
  if (!vfResp()){ pintaFrotaHome(); return; }
  try{ VEIC = (await rpc("veic_listar", { p_token: SESSION.token })).veiculos || []; }catch(e){ return; }
  pintaFrotaHome();
}
function pintaFrotaHome(){
  const el = document.getElementById("hFrota"); if (!el) return;
  const alerta = []; (VEIC || []).filter(v => v.ativo).forEach(v => v.itens.forEach(i => { if (i.situacao === "vencido" || i.situacao === "perto") alerta.push({ v, i }); }));
  if (!SESSION || !vfResp() || !alerta.length){ el.innerHTML = ""; return; }
  alerta.sort((a, b) => (a.i.situacao === "vencido" ? 0 : 1) - (b.i.situacao === "vencido" ? 0 : 1));
  el.innerHTML = `<div class="ex-home"><div class="cab"><span class="ic">${svg("chave2")}</span><b>Manutenção: ${alerta.length} ${alerta.length === 1 ? "aviso" : "avisos"}</b><span class="ex-badge">${alerta.length}</span></div>
    ${alerta.slice(0, 3).map(a => `<div class="lin"><span>${a.i.situacao === "vencido" ? "🔴" : "🟡"} ${VI[a.i.item][0]} · ${esc(a.v.nome)}</span><small>${vfTxt(a.i, a.v)}</small></div>`).join("")}
    ${alerta.length > 3 ? `<div class="lin"><small>+ ${alerta.length - 3} ${alerta.length - 3 === 1 ? "aviso" : "avisos"}</small></div>` : ""}
    <button class="ir" id="hFrotaIr">Ver veículos</button></div>`;
  document.getElementById("hFrotaIr").onclick = () => irPara("frota");
}

/* ===== MARKETING: TAREFAS (PINS), LEMBRETES, POSTS ===== */
ICO.mkt = '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>';
ICO.pin = '<path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/><path d="M12 14v7"/>';
ICO.sino = '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>';
ICO.enviar = '<path d="M4 12l16-8-6 16-3-7z"/><path d="M11 13l9-9"/>';
if (!ICO.mais) ICO.mais = '<path d="M12 5v14M5 12h14"/>';
let AVS = null, AVENV = null, mkAba = "tarefas";
const LS_MKP = "fmp_mk_post";
let MKP = lsGet(LS_MKP) || [];
document.head.insertAdjacentHTML("beforeend", `<style>
  #viewMkt{max-width:560px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot,0px));width:100%;box-sizing:border-box;min-width:0}
  body.desk.sb-on #viewMkt{max-width:1160px!important;padding-top:8px}
  .mk-pins{display:grid;gap:12px}
  body.desk.sb-on .mk-pins{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
  .mk-pin{position:relative;background:#FFF8D6;border-radius:6px 20px 20px 20px;padding:18px 16px 14px;box-shadow:0 2px 0 rgba(150,110,0,.12),0 6px 16px rgba(120,80,0,.08);color:#2A2412}
  .mk-pin::before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;border-radius:6px 0 0 20px;background:#2E9E5B}
  .mk-pin.perto::before{background:#E0A100} .mk-pin.hoje::before,.mk-pin.amanha::before{background:#F06A1D} .mk-pin.atrasada::before{background:#D7141A}
  .mk-pin.feita{background:#EFEDE8;color:#6B6B75;box-shadow:none} .mk-pin.feita::before{background:#B9B3AA}
  body.escuro .mk-pin{background:#2B2614;color:#F3EBD2;box-shadow:none} body.escuro .mk-pin.feita{background:#1C1C20;color:#8A8A93}
  .mk-pin .tach{position:absolute;top:-9px;right:18px;width:26px;height:26px;border-radius:50%;background:var(--red);color:#fff;display:grid;place-items:center;box-shadow:0 3px 6px rgba(0,0,0,.25)}
  .mk-pin.feita .tach{background:#B9B3AA} .mk-pin .tach svg{width:14px;height:14px}
  .mk-pin h4{margin:0 30px 4px 0;font-size:16.5px;line-height:1.25}
  .mk-pin.feita h4{text-decoration:line-through;text-decoration-thickness:1.5px}
  .mk-pin p{margin:0 0 8px;font-size:13.5px;line-height:1.4;white-space:pre-wrap}
  .mk-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12px;color:#7A6F55} body.escuro .mk-meta{color:#B8AE92}
  .mk-chip{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;padding:4px 9px;border-radius:999px;background:#E3F4E8;color:#118A3E}
  .mk-chip.perto{background:#FFF0C2;color:#8A5A00} .mk-chip.hoje,.mk-chip.amanha{background:#FFE3D2;color:#B34700} .mk-chip.atrasada{background:#FDE3E1;color:#A50E13} .mk-chip.feita{background:#E8E5DF;color:#6B6B75} .mk-chip.sem{background:#F0ECE6;color:#6B6B75}
  body.escuro .mk-chip{background:#0F2A18;color:#4ADE80} body.escuro .mk-chip.perto{background:#3A3000;color:#FFE27A} body.escuro .mk-chip.hoje,body.escuro .mk-chip.amanha{background:#3A1E0A;color:#FFB07A} body.escuro .mk-chip.atrasada{background:#3A1214;color:#FF8A8E} body.escuro .mk-chip.feita,body.escuro .mk-chip.sem{background:#2A2A30;color:#B5B5BD}
  .mk-ok{margin-top:12px;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:14px;padding:12px;font:800 14px inherit;font-family:inherit;cursor:pointer;background:#118A3E;color:#fff}
  .mk-ok svg{width:18px;height:18px} .mk-ok.des{background:transparent;color:#6B6B75;border:1.5px solid #D8D2C9;padding:9px}
  .mk-lem{display:flex;gap:12px;background:var(--card);border-radius:22px;padding:14px 16px;position:relative}
  .mk-lem .ic{flex:none;width:40px;height:40px;border-radius:20px;background:#FDECEC;color:var(--red);display:grid;place-items:center}
  .mk-lem .ic svg{width:20px;height:20px} body.escuro .mk-lem .ic{background:#3A1012;color:#FF8A8E}
  .mk-lem .g{flex:1;min-width:0} .mk-lem b{display:block;font-size:15.5px;line-height:1.3} .mk-lem p{margin:3px 0 0;font-size:13.5px;line-height:1.4;white-space:pre-wrap}
  .mk-lem small{display:block;color:var(--muted);font-size:12px;margin-top:5px}
  .mk-lem.novo{box-shadow:0 0 0 2px var(--red) inset} .mk-lem.novo::after{content:"";position:absolute;top:14px;right:14px;width:9px;height:9px;border-radius:50%;background:var(--red)}
  .mk-lem.lido{opacity:.62}
  .mk-lem button{margin-top:10px;border:0;border-radius:12px;padding:9px 14px;font:800 13px inherit;font-family:inherit;background:var(--ink);color:var(--card);cursor:pointer}
  .mk-env{background:var(--card);border-radius:22px;padding:14px 16px}
  .mk-env .t{display:flex;gap:8px;align-items:flex-start} .mk-env .t b{flex:1;font-size:15px;line-height:1.3}
  .mk-bar{height:8px;border-radius:4px;background:var(--bg);margin:10px 0 6px;overflow:hidden} .mk-bar i{display:block;height:100%;background:#118A3E;border-radius:4px}
  .mk-env small{color:var(--muted);font-size:12px}
  .mk-env details{margin-top:8px;font-size:13px} .mk-env summary{cursor:pointer;font-weight:700;color:var(--ink)}
  .mk-env ul{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:4px} .mk-env li{display:flex;justify-content:space-between;gap:8px} .mk-env li em{font-style:normal;color:var(--muted);white-space:nowrap}
  .mk-env .arq{border:0;background:none;color:var(--muted);cursor:pointer;padding:0} .mk-env .arq svg{width:17px;height:17px}
  .mk-dest{max-height:270px;overflow:auto;border-radius:14px;background:var(--bg);padding:6px}
  .mk-dest .lj{font-size:11px;font-weight:800;letter-spacing:.06em;color:var(--muted);margin:8px 6px 4px;display:flex;justify-content:space-between;align-items:center}
  .mk-dest .lj button{border:0;background:none;color:var(--red);font:800 11px inherit;font-family:inherit;cursor:pointer}
  .mk-dest label{display:flex;align-items:center;gap:10px;padding:8px 8px;border-radius:10px;font-size:14px;cursor:pointer;color:var(--ink)}
  .mk-dest label small{color:var(--muted);font-size:11.5px;margin-left:auto}
  .mk-dest input{width:18px;height:18px;accent-color:var(--red)}
  .mk-tipo{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .mk-tipo button{border:2px solid #E3DFD8;background:var(--card);border-radius:16px;padding:12px;font-family:inherit;text-align:left;cursor:pointer;color:var(--ink)}
  .mk-tipo button b{display:block;font-size:15px} .mk-tipo button small{color:var(--muted);font-size:11.5px}
  .mk-tipo button.on{border-color:var(--red);background:#FFF5F5} body.escuro .mk-tipo button{border-color:#34343A} body.escuro .mk-tipo button.on{background:#3A1214;border-color:#FF6B70}
  .mk-prod{display:grid;gap:8px}
  .mk-p{display:flex;align-items:center;gap:10px;background:var(--card);border-radius:16px;padding:10px 12px}
  .mk-p .g{flex:1;min-width:0} .mk-p b{display:block;font-size:13.5px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .mk-p small{font-size:12px;color:var(--muted)} .mk-p small s{margin-right:4px} .mk-p small em{font-style:normal;color:var(--red);font-weight:800}
  .mk-p button{border:0;background:none;color:var(--muted);cursor:pointer} .mk-p button svg{width:18px;height:18px}
  .mk-add{display:flex;gap:8px;margin:0 0 10px}
  .mk-add .ex-busca{flex:1;min-width:0;margin:0;box-sizing:border-box}
  .mk-add > button{flex:none;width:50px;border:0;border-radius:18px;background:var(--red);color:#fff;display:grid;place-items:center;cursor:pointer}
  .mk-add > button svg{width:22px;height:22px}
  .mk-sug{display:grid;gap:6px;margin:-4px 0 12px}
  .mk-sug button{display:flex;justify-content:space-between;gap:10px;text-align:left;border:0;background:var(--card);border-radius:14px;padding:11px 12px;font-family:inherit;font-size:13.5px;cursor:pointer;color:var(--ink)}
  .mk-sug button small{color:var(--muted);white-space:nowrap} .mk-sug button.med{opacity:.5}
  .mk-promo{width:100%;display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px dashed #D8D2C9;background:none;border-radius:16px;padding:12px;font:800 14px inherit;font-family:inherit;color:var(--ink);cursor:pointer;margin:0 0 12px}
  .mk-promo svg{width:18px;height:18px;color:var(--red)}
  .mk-pl{display:grid;gap:6px;max-height:52vh;overflow:auto}
  .mk-pl label{display:flex;align-items:center;gap:10px;padding:10px;border-radius:12px;background:var(--bg);font-size:13.5px;cursor:pointer}
  .mk-pl label .g{flex:1;min-width:0} .mk-pl label small{display:block;color:var(--muted);font-size:12px}
  .mk-pl input{width:18px;height:18px;accent-color:var(--red)}
  .mk-vazio2{font-size:13px;color:var(--muted);text-align:center;padding:10px}
</style>`);
NOVAS.push("viewMkt");
document.querySelector(".app").insertAdjacentHTML("beforeend", `<main id="viewMkt" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button></div>
  <div class="r-tit"><small id="mkSm">MARKETING</small><h1>Marketing</h1><p id="mkSub"></p></div>
  <button class="ex-add" id="mkNovo" style="display:none">${svg("mais")}Novo lembrete ou tarefa</button>
  <div class="ex-seg" id="mkSeg"></div>
  <div id="mkCorpo"></div>
</main>`);
const hojeISO = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Fortaleza" });
function avSit(a){
  if (a.feito_em) return ["feita", "Feita " + quandoRel(a.feito_em)];
  if (!a.prazo) return ["sem", "Sem prazo"];
  const d = Math.round((new Date(a.prazo + "T12:00:00") - new Date(hojeISO() + "T12:00:00")) / 864e5);
  if (d < 0) return ["atrasada", `Atrasada ${-d} ${-d === 1 ? "dia" : "dias"}`];
  if (d === 0) return ["hoje", "Vence hoje"];
  if (d === 1) return ["amanha", "Vence amanhã"];
  const sem = new Date(a.prazo + "T12:00:00").toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" }).replace(".", "");
  return [d <= 3 ? "perto" : "ok", `Até ${sem}`];
}
const avPend = () => { const I = (AVS && AVS.itens) || []; return { t: I.filter(a => a.tipo === "tarefa" && !a.feito_em).length, l: I.filter(a => a.tipo === "lembrete" && !a.lido_em).length }; };
async function carregaAv(){
  if (!SESSION) return null;
  try{ AVS = await rpc("av_meus", { p_token: SESSION.token }); }catch(e){ return null; }
  pintaAvHome(); badgeMkt(); return AVS;
}
async function abreMkt(aba){
  show("viewMkt"); if (aba) mkAba = aba;
  document.getElementById("mkSub").textContent = "Carregando…";
  await carregaAv(); if (FUN.avisar && mkAba === "enviados") await carregaEnv();
  desenhaMkt();
}
async function carregaEnv(){ try{ AVENV = await rpc("av_enviados", { p_token: SESSION.token }) || []; }catch(e){ AVENV = []; toast(msgErro(e)); } }
function desenhaMkt(){
  const p = avPend(), podeCriar = !!(AVS && AVS.pode_criar) || FUN.avisar;
  document.getElementById("mkNovo").style.display = podeCriar ? "" : "none";
  document.getElementById("mkSub").textContent = p.t || p.l ? [p.t ? `${p.t} ${p.t === 1 ? "tarefa pendente" : "tarefas pendentes"}` : "", p.l ? `${p.l} ${p.l === 1 ? "lembrete novo" : "lembretes novos"}` : ""].filter(Boolean).join(" · ") : "Tudo em dia por aqui ✨";
  const abas = [["tarefas", "Tarefas", p.t], ["lembretes", "Lembretes", p.l], ["posts", "Posts", 0]].concat(podeCriar ? [["enviados", "Enviados", 0]] : []);
  if (!abas.some(a => a[0] === mkAba)) mkAba = "tarefas";
  const seg = document.getElementById("mkSeg");
  seg.innerHTML = abas.map(([k, t, n]) => `<button class="${mkAba === k ? "on" : ""}" data-mka="${k}">${t}${n ? `<span class="ex-badge">${n}</span>` : ""}</button>`).join("");
  seg.querySelectorAll("[data-mka]").forEach(b => b.onclick = async () => { mkAba = b.dataset.mka; if (mkAba === "enviados"){ await carregaEnv(); } desenhaMkt(); });
  const C = document.getElementById("mkCorpo"), I = (AVS && AVS.itens) || [];
  if (mkAba === "tarefas"){
    const T = I.filter(a => a.tipo === "tarefa");
    C.innerHTML = T.length ? `<div class="mk-pins">${T.map(a => { const [k, txt] = avSit(a);
      return `<div class="mk-pin ${k}"><span class="tach">${svg("pin")}</span><h4>${esc(a.titulo)}</h4>${a.texto ? `<p>${esc(a.texto)}</p>` : ""}
        <div class="mk-meta"><span class="mk-chip ${k}">${txt}</span><span>${esc(primeiroNome(a.autor))} pediu · ${quandoRel(a.criado_em)}</span></div>
        ${a.feito_em ? `<button class="mk-ok des" data-avd="${a.id}">Desfazer</button>` : `<button class="mk-ok" data-avf="${a.id}">${svg("ok")}Marcar como feita</button>`}</div>`; }).join("")}</div>`
      : `<div class="ex-vazio">${svg("pin")}Nenhuma tarefa para você agora.</div>`;
  } else if (mkAba === "lembretes"){
    const L = I.filter(a => a.tipo === "lembrete");
    C.innerHTML = L.length ? `<div class="ex-lista">${L.map(a => `<div class="mk-lem ${a.lido_em ? "lido" : "novo"}"><span class="ic">${svg("sino")}</span><div class="g"><b>${esc(a.titulo)}</b>${a.texto ? `<p>${esc(a.texto)}</p>` : ""}
        <small>${esc(primeiroNome(a.autor))} · ${quandoRel(a.criado_em)}${a.prazo ? " · para " + dataBRc(a.prazo) : ""}</small>${a.lido_em ? "" : `<button data-avl="${a.id}">Ok, entendi</button>`}</div></div>`).join("")}</div>`
      : `<div class="ex-vazio">${svg("sino")}Nenhum lembrete novo.</div>`;
  } else if (mkAba === "enviados"){
    const E = AVENV || [];
    C.innerHTML = E.length ? `<div class="ex-lista">${E.map(a => { const D = a.dest || [], ok = D.filter(d => a.tipo === "tarefa" ? d.feito_em : d.lido_em).length, [k, txt] = avSit({ prazo: a.prazo });
      return `<div class="mk-env"><div class="t"><span class="mk-chip ${a.tipo === "tarefa" ? k : "sem"}">${a.tipo === "tarefa" ? "📌 " + txt : "🔔 Lembrete"}</span><b>${esc(a.titulo)}</b>${a.meu || ehAdm() ? `<button class="arq" data-ava="${a.id}" aria-label="Arquivar">${svg("lixo")}</button>` : ""}</div>
        <div class="mk-bar"><i style="width:${D.length ? Math.round(ok / D.length * 100) : 0}%"></i></div>
        <small>${ok} de ${D.length} ${a.tipo === "tarefa" ? (ok === 1 ? "fez" : "fizeram") : (ok === 1 ? "leu" : "leram")}${a.meu ? "" : " · enviado por " + esc(primeiroNome(a.autor))} · ${quandoRel(a.criado_em)}</small>
        <details><summary>Ver quem</summary><ul>${D.map(d => `<li><span>${(a.tipo === "tarefa" ? d.feito_em : d.lido_em) ? "✅" : "⏳"} ${esc(d.nome)}</span><em>${esc(d.loja)}</em></li>`).join("")}</ul></details></div>`; }).join("")}</div>`
      : `<div class="ex-vazio">${svg("enviar")}Você ainda não mandou lembretes nem tarefas.</div>`;
  } else desenhaMkPosts(C);
  const marca = async (id, acao) => { try{ await rpc("av_marcar", { p_token: SESSION.token, p_id: id, p_acao: acao }); await carregaAv(); desenhaMkt(); if (acao === "feito") toast("Tarefa concluída ✅"); }catch(e){ toast(msgErro(e)); } };
  C.querySelectorAll("[data-avf]").forEach(b => b.onclick = () => marca(+b.dataset.avf, "feito"));
  C.querySelectorAll("[data-avd]").forEach(b => b.onclick = () => marca(+b.dataset.avd, "desfazer"));
  C.querySelectorAll("[data-avl]").forEach(b => b.onclick = () => marca(+b.dataset.avl, "lido"));
  C.querySelectorAll("[data-ava]").forEach(b => b.onclick = () => confirmBox("Arquivar este aviso? Ele some da tela de todo mundo.", async () => {
    try{ await rpc("av_arquivar", { p_token: SESSION.token, p_id: +b.dataset.ava }); await carregaEnv(); desenhaMkt(); }catch(e){ toast(msgErro(e)); } }, { yes: "Arquivar" }));
}
document.getElementById("mkNovo").onclick = () => avNovo();
async function avNovo(){
  let tipo = "tarefa", D = [], sel = new Set(), busca = "";
  const ov = folha(`<span class="tag y">Novo aviso</span>
    <div class="mk-tipo" style="margin-top:14px"><button data-t="tarefa"><b>📌 Tarefa</b><small>Fica fixada até a pessoa marcar como feita</small></button><button data-t="lembrete"><b>🔔 Lembrete</b><small>Um recado para ler</small></button></div>
    <div class="ex-f" style="margin-top:12px"><label>Título *<input id="naTit" maxlength="120" placeholder="Ex.: Arrumar a gôndola de protetor solar"></label>
    <label>Detalhes<textarea id="naTxt" maxlength="600" placeholder="Opcional"></textarea></label>
    <label id="naPzL">Prazo<input id="naPz" type="date" min="${hojeISO()}"></label></div>
    <div class="vf-sec" style="display:flex;justify-content:space-between">PARA QUEM <span id="naCnt" style="color:var(--red)"></span></div>
    <label class="ex-busca" style="margin:0 0 8px;background:var(--bg)">${svg("lupa")}<input id="naBusca" placeholder="Buscar pessoa" autocomplete="off"></label>
    <div class="mk-dest" id="naDest"><div class="mk-vazio2">Carregando…</div></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="naNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="naOk" style="font-size:15px;padding:12px">${svg("enviar")}Enviar</button></div>`);
  const q = s => ov.querySelector(s);
  const pt = () => { ov.querySelectorAll(".mk-tipo button").forEach(b => b.classList.toggle("on", b.dataset.t === tipo)); q("#naPzL").firstChild.textContent = tipo === "tarefa" ? "Prazo" : "Para o dia (opcional)"; };
  ov.querySelectorAll(".mk-tipo button").forEach(b => b.onclick = () => { tipo = b.dataset.t; pt(); }); pt();
  q("#naNo").onclick = () => ov.remove();
  const pinta = () => {
    const nq = normEx(busca), V = D.filter(d => !nq || normEx(d.nome + " " + d.loja).includes(nq)), lojas = [...new Set(V.map(d => d.loja))];
    q("#naDest").innerHTML = V.length ? (lojas.length > 1 && !nq ? `<div class="lj"><span>TODOS (${D.length})</span><button data-all="1">${D.every(d => sel.has(d.id)) ? "Desmarcar" : "Marcar"} todos</button></div>` : "") +
      lojas.map(l => { const P = V.filter(d => d.loja === l), todos = P.every(d => sel.has(d.id));
        return `<div class="lj"><span>${esc((l || "SEM LOJA").toUpperCase())}</span><button data-lj="${esc(l)}">${todos ? "Desmarcar" : "Loja inteira"}</button></div>` +
          P.map(d => `<label><input type="checkbox" data-id="${d.id}" ${sel.has(d.id) ? "checked" : ""}>${esc(d.nome)}<small>${d.perfil === "gerente" ? "gerente" : ""}</small></label>`).join(""); }).join("")
      : `<div class="mk-vazio2">Ninguém encontrado.</div>`;
    q("#naCnt").textContent = sel.size ? `${sel.size} ${sel.size === 1 ? "pessoa" : "pessoas"}` : "";
    q("#naDest").querySelectorAll("[data-id]").forEach(c => c.onchange = () => { c.checked ? sel.add(+c.dataset.id) : sel.delete(+c.dataset.id); q("#naCnt").textContent = sel.size ? `${sel.size} ${sel.size === 1 ? "pessoa" : "pessoas"}` : ""; });
    q("#naDest").querySelectorAll("[data-lj]").forEach(b => b.onclick = () => { const P = V.filter(d => d.loja === b.dataset.lj), todos = P.every(d => sel.has(d.id)); P.forEach(d => todos ? sel.delete(d.id) : sel.add(d.id)); pinta(); });
    q("#naDest").querySelectorAll("[data-all]").forEach(b => b.onclick = () => { const todos = D.every(d => sel.has(d.id)); D.forEach(d => todos ? sel.delete(d.id) : sel.add(d.id)); pinta(); });
  };
  q("#naBusca").oninput = e => { busca = e.target.value; pinta(); };
  try{ D = await rpc("av_destinatarios", { p_token: SESSION.token }) || []; }catch(e){ toast(msgErro(e)); }
  if (q("#naDest")) pinta();
  q("#naOk").onclick = async () => {
    const tit = q("#naTit").value.trim(); if (tit.length < 3){ toast("Escreva o título."); return; }
    if (!sel.size){ toast("Escolha para quem vai."); return; }
    const b = q("#naOk"); b.disabled = true;
    try{ const r = await rpc("av_criar", { p_token: SESSION.token, p_tipo: tipo, p_titulo: tit, p_texto: q("#naTxt").value, p_prazo: q("#naPz").value || null, p_dest: [...sel] });
      ov.remove(); toast(`${tipo === "tarefa" ? "Tarefa" : "Lembrete"} enviado para ${r.enviados} ${r.enviados === 1 ? "pessoa" : "pessoas"}.`); mkAba = "enviados"; abreMkt(); }
    catch(e){ b.disabled = false; toast(msgErro(e)); }
  };
}
/* ----- aba Posts: monta a lista de produtos e abre o gerador ----- */
const mkSalva = () => lsSet(LS_MKP, MKP);
function mkDoItem(it){ const p = precoAtual(it); return { k: normCode(String(it.c)) || String(it.c), c: String(it.c).replace(/\D/g, ""), d: it.d, p, de: isPromo(it) && it.p > p ? it.p : null }; }
function mkAdd(o){
  if (postEhMed({ k: o.k, snap: { d: o.d } })){ toast("Medicamento não pode ser anunciado nas redes sociais."); return false; }
  if (MKP.some(x => x.k === o.k)){ toast("Esse produto já está na lista."); return false; }
  if (o.p == null){ toast("Produto sem preço na base."); return false; }
  MKP.push(o); mkSalva(); return true;
}
function desenhaMkPosts(C){
  C.innerHTML = `<div class="mk-add"><label class="ex-busca">${svg("lupa")}<input id="mkBusca" placeholder="Buscar produto pelo nome ou código" autocomplete="off"></label><button id="mkCam" aria-label="Ler código de barras">${svg("scan")}</button></div>
    <div class="mk-sug" id="mkSug"></div>
    <button class="mk-promo" id="mkPromo">${svg("promo")}Escolher das promoções ativas</button>
    <div class="vf-sec" style="display:flex;justify-content:space-between">PRODUTOS DO POST <span>${MKP.length ? `<a href="#" id="mkLimpa" style="color:var(--red);text-decoration:none">Limpar</a>` : ""}</span></div>
    <div class="mk-prod">${MKP.length ? MKP.map((x, i) => `<div class="mk-p"><div class="g"><b>${esc(titCase(x.d))}</b><small>${x.de ? `<s>${fmt(x.de)}</s>` : ""}<em>${fmt(x.p)}</em></small></div><button data-mkx="${i}" aria-label="Tirar">${svg("xis")}</button></div>`).join("")
      : `<div class="ex-vazio" style="padding:18px">${svg("post")}Busque, leia o código ou escolha das promoções.<br><small>Medicamentos não entram.</small></div>`}</div>
    <button class="ex-add" id="mkCriar" style="margin-top:14px" ${MKP.length ? "" : "disabled"}>${postSvg(ICO.post)}Criar post${MKP.length ? ` com ${MKP.length} ${MKP.length === 1 ? "produto" : "produtos"}` : ""}</button>`;
  const inp = C.querySelector("#mkBusca"), sug = C.querySelector("#mkSug");
  const add = it => { if (mkAdd(mkDoItem(it))){ inp.value = ""; desenhaMkPosts(C); } };
  inp.oninput = () => { const t = inp.value.trim(); if (t.length < 2){ sug.innerHTML = ""; return; }
    const dg = t.replace(/\D/g, ""); let res = [];
    if (dg.length >= 6 && dg.length === t.replace(/\s/g, "").length){ const it = prodPorCodigo(dg); if (it) res = [it]; } else { try{ res = searchName(t).slice(0, 8); }catch(e){} }
    sug.innerHTML = res.map((it, i) => { const m = postEhMed({ k: normCode(String(it.c)), snap: { d: it.d } });
      return `<button data-si="${i}" class="${m ? "med" : ""}"><span>${esc(titCase(it.d))}</span><small>${m ? "💊 remédio" : fmt(precoAtual(it))}</small></button>`; }).join("");
    sug.querySelectorAll("[data-si]").forEach(b => b.onclick = () => add(res[+b.dataset.si])); };
  C.querySelector("#mkCam").onclick = async () => { const c = await lerCodigo("Código do produto"); if (!c) return; const it = prodPorCodigo(c); if (it) add(it); else toast("Não achei esse código na base."); };
  C.querySelector("#mkPromo").onclick = () => mkPromos(C);
  const lp = C.querySelector("#mkLimpa"); if (lp) lp.onclick = e => { e.preventDefault(); MKP = []; mkSalva(); desenhaMkPosts(C); };
  C.querySelectorAll("[data-mkx]").forEach(b => b.onclick = () => { MKP.splice(+b.dataset.mkx, 1); mkSalva(); desenhaMkPosts(C); });
  C.querySelector("#mkCriar").onclick = () => { POST_FONTE = MKP.slice(); postAbre(); };
}
async function mkPromos(C){
  const ov = folha(`<span class="tag y">Promoções ativas</span><p style="margin:10px 0;color:var(--muted);font-size:13px">Marque os produtos do post. Medicamentos não aparecem.</p>
    <label class="ex-busca" style="margin:0 0 8px;background:var(--bg)">${svg("lupa")}<input id="mpB" placeholder="Filtrar" autocomplete="off"></label>
    <div class="mk-pl" id="mpL"><div class="mk-vazio2">Carregando…</div></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="mpNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="mpOk" style="font-size:15px;padding:12px">Adicionar</button></div>`);
  ov.querySelector("#mpNo").onclick = () => ov.remove();
  let R = null; try{ R = await rpc("promocoes_ativas", { p_token: SESSION.token }); }catch(e){ toast(msgErro(e)); }
  const vis = new Map();
  ((R && R.tabloides) || []).forEach(t => (t.itens || []).forEach(i => { const k = normCode(String(i.c || i.k)) || String(i.k); if (vis.has(k) || i.por == null) return;
    if (postEhMed({ k, snap: { d: i.d } })) return; vis.set(k, { k, c: String(i.c || i.k).replace(/\D/g, ""), d: i.d, p: Number(i.por), de: i.de != null && Number(i.de) > Number(i.por) ? Number(i.de) : null, tab: t.nome }); }));
  const P = [...vis.values()], sel = new Set();
  const pinta = f => { const nq = normEx(f || ""), V = P.filter(x => !nq || normEx(x.d).includes(nq));
    ov.querySelector("#mpL").innerHTML = V.length ? V.map(x => `<label><input type="checkbox" data-k="${esc(x.k)}" ${sel.has(x.k) || MKP.some(m => m.k === x.k) ? "checked" : ""} ${MKP.some(m => m.k === x.k) ? "disabled" : ""}><span class="g">${esc(titCase(x.d))}<small>${x.de ? `<s>${fmt(x.de)}</s> ` : ""}<b style="color:var(--red)">${fmt(x.p)}</b> · ${esc(x.tab || "")}</small></span></label>`).join("")
      : `<div class="mk-vazio2">${P.length ? "Nada com esse nome." : "Nenhuma promoção ativa (fora remédios)."}</div>`;
    ov.querySelectorAll("#mpL [data-k]").forEach(c => c.onchange = () => c.checked ? sel.add(c.dataset.k) : sel.delete(c.dataset.k)); };
  ov.querySelector("#mpB").oninput = e => pinta(e.target.value); pinta();
  ov.querySelector("#mpOk").onclick = () => { P.filter(x => sel.has(x.k)).forEach(x => { if (!MKP.some(m => m.k === x.k)) MKP.push({ k: x.k, c: x.c, d: x.d, p: x.p, de: x.de }); }); mkSalva(); ov.remove(); desenhaMkPosts(C); if (sel.size) toast(`${sel.size} ${sel.size === 1 ? "produto adicionado" : "produtos adicionados"}.`); };
}
if (!ICO.post) ICO.post = '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/>';
/* ----- tela inicial: pins pendentes e lembretes novos ----- */
(function(){ const d = document.createElement("div"); d.id = "hAv"; const lado = document.querySelector("#hLado > div"); if (lado) lado.prepend(d); else document.getElementById("hCard").after(d); })();
function pintaAvHome(){
  const el = document.getElementById("hAv"); if (!el) return;
  const I = ((AVS && AVS.itens) || []).filter(a => (a.tipo === "tarefa" && !a.feito_em) || (a.tipo === "lembrete" && !a.lido_em));
  if (!SESSION || !I.length){ el.innerHTML = ""; return; }
  const p = avPend();
  el.innerHTML = `<div class="ex-home"><div class="cab"><span class="ic">${svg("pin")}</span><b>${[p.t ? `${p.t} ${p.t === 1 ? "tarefa" : "tarefas"}` : "", p.l ? `${p.l} ${p.l === 1 ? "lembrete" : "lembretes"}` : ""].filter(Boolean).join(" e ")} para você</b><span class="ex-badge">${I.length}</span></div>
    ${I.slice(0, 3).map(a => { const [k, txt] = a.tipo === "tarefa" ? avSit(a) : ["sem", "lembrete"]; return `<div class="lin"><span>${a.tipo === "tarefa" ? "📌" : "🔔"} ${esc(a.titulo)}</span><small class="mk-chip ${k}" style="padding:2px 8px">${txt}</small></div>`; }).join("")}
    <button class="ir" id="hAvIr">Abrir</button></div>`;
  document.getElementById("hAvIr").onclick = () => irPara(p.t ? "mkt" : "mkt:lembretes");
}
function badgeMkt(){
  const p = avPend(), n = p.t + p.l;
  document.querySelectorAll('[data-ir="mkt"],[data-sbir="mkt"]').forEach(b => { let s = b.querySelector(".ex-badge"); if (!n){ if (s) s.remove(); return; } if (!s){ s = document.createElement("span"); s.className = "ex-badge"; b.appendChild(s); } s.textContent = n; });
}
/* ----- menu, sidebar e navegação ----- */
const itensMenuMk = itensMenu;
itensMenu = function(){ const I = itensMenuMk(), i = I.findIndex(x => x[0] === "enc"); I.splice(i + 1, 0, ["mkt", "mkt", "Marketing"]);
  if (FUN.frota){ const j = I.findIndex(x => x[0] === "#" && x[2] === "CONTA"); I.splice(j < 0 ? I.length : j, 0, ["frota", "moto", "Veículos"]); } return I; };
const gruposDeskMk = gruposDesk;
gruposDesk = function(){ const G = gruposDeskMk(), a = G.find(g => g.k === "menu"); if (a){ const i = a.it.findIndex(x => x[0] === "enc"); a.it.splice(i < 0 ? a.it.length : i + 1, 0, ["mkt", "mkt", "Marketing"]); }
  if (FUN.frota){ const g = G.find(g => g.k === "gestao"); if (g) g.it.push(["frota", "moto", "Veículos"]); else G.splice(G.length - 1, 0, { k: "frota", t: "MANUTENÇÃO", it: [["frota", "moto", "Veículos"]] }); }
  return G; };
const marcadoDeskMk = marcadoDesk;
marcadoDesk = function(){ return atual === "viewMkt" ? "mkt" : atual === "viewFrota" ? "frota" : marcadoDeskMk(); };
const desenhaGavetaMk = desenhaGaveta;
desenhaGaveta = function(){ desenhaGavetaMk(); const nav = document.getElementById("gvNav"), mk = atual === "viewMkt" ? "mkt" : atual === "viewFrota" ? "frota" : null;
  if (mk && nav) nav.querySelectorAll("[data-ir]").forEach(b => b.classList.toggle("on", b.dataset.ir === mk)); badgeMkt(); };
const irParaMk = irPara;
irPara = function(dest){
  if (dest === "mkt" || String(dest).startsWith("mkt:") || dest === "frota"){ fechaGaveta(); setTimeout(() => dest === "frota" ? abreFrota() : abreMkt(String(dest).split(":")[1] || null), 180); return; }
  return irParaMk(dest);
};
const extrasHomeMk = extrasHome;
extrasHome = function(){ extrasHomeMk(); carregaFun().then(() => carregaFrotaHome()); carregaAv(); };
setInterval(() => { if (SESSION && document.visibilityState === "visible") carregaAv().then(() => { if (atual === "viewMkt" && mkAba !== "posts") desenhaMkt(); }); }, 90000);

/* ===== PENDÊNCIAS: qualquer um lança, Romeu e Pedro resolvem (bolha flutuante) ===== */
ICO.alerta = '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>';
const PD_TIPOS = { sistema: ["💻", "Sistema"], equipamento: ["🖨️", "Equipamento"], financeiro: ["💰", "Financeiro"], outro: ["📝", "Outro"] };
let PEND = null, PDMIN = null;
Object.assign(ERROS, { PEND_TITULO: "Escreva qual é a pendência.", PEND_FOTO: "Foto muito grande. Tente de novo.", PEND_SEM_DEST: "Escolha para quem vai." });
document.head.insertAdjacentHTML("beforeend", `<style>
  #pdBolha{position:fixed;right:16px;bottom:calc(96px + var(--safe-bot,0px));z-index:18;width:60px;height:60px;border-radius:50%;border:0;background:var(--red);color:#fff;display:none;place-items:center;cursor:pointer;
    box-shadow:0 10px 24px rgba(215,20,26,.38),0 2px 6px rgba(0,0,0,.18);font-family:inherit}
  #pdBolha.on{display:grid} #pdBolha svg{width:26px;height:26px}
  #pdBolha b{position:absolute;top:-4px;right:-4px;min-width:24px;height:24px;padding:0 6px;box-sizing:border-box;border-radius:12px;background:#FFD400;color:#2A2412;font-size:13px;font-weight:900;display:grid;place-items:center;border:2px solid #fff}
  #pdBolha.urg{animation:pdPulsa 1.6s ease-in-out infinite}
  @keyframes pdPulsa{0%,100%{box-shadow:0 10px 24px rgba(215,20,26,.38),0 0 0 0 rgba(215,20,26,.45)}50%{box-shadow:0 10px 24px rgba(215,20,26,.38),0 0 0 12px rgba(215,20,26,0)}}
  body.desk #pdBolha{bottom:28px;right:28px}
  body.leve #pdBolha.urg{animation:none}
  .pd-card{background:var(--card);border-radius:20px;padding:14px 14px 12px;position:relative;border:1.5px solid transparent}
  .sheet .pd-card{background:var(--bg)}
  .pd-card.urg{border-color:var(--red)} .pd-card.ok{opacity:.6}
  .pd-card .t{display:flex;gap:10px;align-items:flex-start}
  .pd-card .t i{font-style:normal;font-size:20px;line-height:1;flex:none;width:38px;height:38px;border-radius:12px;background:var(--card);display:grid;place-items:center}
  .sheet .pd-card .t i{background:var(--card)}
  .pd-card .t div{flex:1;min-width:0} .pd-card b{display:block;font-size:15px;line-height:1.3}
  .pd-card p{margin:6px 0 0;font-size:13.5px;line-height:1.4;white-space:pre-wrap}
  .pd-card small{display:block;color:var(--muted);font-size:12px;margin-top:4px}
  .pd-urg{display:inline-block;background:var(--red);color:#fff;font-size:10.5px;font-weight:900;letter-spacing:.05em;padding:3px 7px;border-radius:6px;margin-right:6px;vertical-align:1px}
  .pd-acoes{display:flex;gap:8px;margin-top:10px}
  .pd-acoes button{flex:1;border:0;border-radius:12px;padding:10px;font:800 13.5px inherit;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}
  .pd-acoes svg{width:17px;height:17px}
  .pd-res{background:#118A3E;color:#fff} .pd-foto{background:var(--card);color:var(--ink);border:1.5px solid #E3DFD8!important} body.escuro .pd-foto{border-color:#34343A!important}
  .pd-nota{margin-top:8px;font-size:12.5px;background:#E3F4E8;color:#0C5A2A;border-radius:10px;padding:7px 10px} body.escuro .pd-nota{background:#0F2A18;color:#7EE2A2}
  .pd-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .pd-seg button,.pd-tipos button,.pd-para button{border:2px solid #E3DFD8;background:var(--card);border-radius:14px;padding:11px 8px;font:700 14px inherit;font-family:inherit;color:var(--ink);cursor:pointer}
  body.escuro :is(.pd-seg,.pd-tipos,.pd-para) button{border-color:#34343A}
  .pd-seg button.on{border-color:#118A3E;background:#E3F4E8;color:#0C5A2A} .pd-seg button.on.u{border-color:var(--red);background:#FFF0F0;color:#A50E13}
  body.escuro .pd-seg button.on{background:#0F2A18;color:#7EE2A2} body.escuro .pd-seg button.on.u{background:#3A1214;color:#FF8A8E}
  .pd-tipos{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
  .pd-tipos button{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;padding:9px 2px;min-width:0;overflow:hidden;text-overflow:ellipsis} .pd-tipos button span{font-size:20px}
  .pd-tipos button.on,.pd-para button.on{border-color:var(--red);background:#FFF5F5} body.escuro :is(.pd-tipos,.pd-para) button.on{background:#3A1214;border-color:#FF6B70}
  .pd-para{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
  .pd-fotobox{display:flex;align-items:center;gap:10px;border:1.5px dashed #D8D2C9;border-radius:14px;padding:10px 12px;cursor:pointer;font-size:14px;font-weight:700;color:var(--ink)}
  .pd-fotobox svg{width:20px;height:20px;color:var(--red)} .pd-fotobox img{width:46px;height:46px;object-fit:cover;border-radius:10px;margin-left:auto}
  .pd-lst{display:grid;gap:10px;max-height:60vh;overflow:auto;margin-top:12px}
  .pd-sub{font-size:11.5px;font-weight:800;letter-spacing:.08em;color:var(--muted);margin:16px 2px 6px}
</style>`);
document.body.insertAdjacentHTML("beforeend", `<button id="pdBolha" aria-label="Pendências">${svg("alerta")}<b>0</b></button>`);
const pdEhResolvedor = () => !!(FUN && FUN.pend);
async function carregaPend(){
  if (!SESSION) return;
  if (pdEhResolvedor()){ try{ PEND = await rpc("pend_abertas", { p_token: SESSION.token }); }catch(e){} }
  pintaBolha();
  try{ PDMIN = await rpc("pend_minhas", { p_token: SESSION.token }); }catch(e){ return; }
  (PDMIN.resolvidas_agora || []).forEach((p, i) => setTimeout(() => toast(`✅ Sua pendência “${p.titulo}” foi resolvida por ${primeiroNome(p.resolvido_por || "")}.`), 600 + i * 4500));
}
const pdAbertas = () => ((PEND && PEND.itens) || []).filter(p => p.status === "aberta");
function pintaBolha(){
  const b = document.getElementById("pdBolha"), A = pdAbertas();
  const mostra = !!SESSION && pdEhResolvedor() && A.length > 0 && atual !== "viewLogin";
  b.classList.toggle("on", mostra); b.classList.toggle("urg", A.some(p => p.urgente));
  b.querySelector("b").textContent = A.length;
}
document.getElementById("pdBolha").onclick = () => pdLista();
function pdCard(p, resolver){
  const [ic, nm] = PD_TIPOS[p.tipo] || PD_TIPOS.outro;
  return `<div class="pd-card ${p.urgente && p.status === "aberta" ? "urg" : ""} ${p.status === "resolvida" ? "ok" : ""}"><div class="t"><i>${ic}</i><div>
    <b>${p.urgente && p.status === "aberta" ? `<span class="pd-urg">URGENTE</span>` : ""}${esc(p.titulo)}</b>${p.texto ? `<p>${esc(p.texto)}</p>` : ""}
    <small>${nm} · ${esc(p.loja || "")}${resolver ? " · " + esc(primeiroNome(p.autor)) : ""} · ${quandoRel(p.criado_em)}${resolver ? "" : " · para " + esc((p.para || []).join(" e "))}</small></div></div>
    ${p.status === "resolvida" ? `<div class="pd-nota">✅ Resolvida por ${esc(primeiroNome(p.resolvido_por || ""))} ${quandoRel(p.resolvido_em)}${p.nota ? " — " + esc(p.nota) : ""}</div>` : ""}
    ${(p.tem_foto || (resolver && p.status === "aberta")) ? `<div class="pd-acoes">${p.tem_foto ? `<button class="pd-foto" data-pdf="${p.id}">${svg("camera")}Ver foto</button>` : ""}
      ${resolver && p.status === "aberta" ? `<button class="pd-res" data-pdr="${p.id}">${svg("ok")}Resolvido</button>` : ""}${resolver && p.status === "resolvida" ? `<button class="pd-foto" data-pdx="${p.id}">Reabrir</button>` : ""}</div>`
      : (resolver && p.status === "resolvida" ? `<div class="pd-acoes"><button class="pd-foto" data-pdx="${p.id}">Reabrir</button></div>` : "")}</div>`;
}
async function pdVerFoto(id){
  try{ const f = await rpc("pend_foto", { p_token: SESSION.token, p_id: id }); if (!f) return toast("Foto não encontrada.");
    const ov = document.createElement("div"); ov.className = "overlay";
    ov.innerHTML = `<div class="sheet" style="text-align:center"><img src="${f}" style="max-width:100%;max-height:70vh;border-radius:12px"><button class="bigbtn btn-ghost" style="margin-top:12px;font-size:15px;padding:12px">Fechar</button></div>`;
    ov.onclick = e => { if (e.target === ov || e.target.tagName === "BUTTON") ov.remove(); }; document.body.appendChild(ov);
  }catch(e){ toast(msgErro(e)); }
}
function pdLigaCards(box, recarrega){
  box.querySelectorAll("[data-pdf]").forEach(b => b.onclick = () => pdVerFoto(+b.dataset.pdf));
  box.querySelectorAll("[data-pdr]").forEach(b => b.onclick = () => {
    const ov = folha(`<span class="tag y">Marcar como resolvida</span><div class="ex-f" style="margin-top:12px"><label>O que foi feito? (opcional)<textarea id="pdNota" maxlength="300" placeholder="Ex.: Troquei o cabo da impressora"></textarea></label></div>
      <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="pdNo" style="font-size:15px;padding:12px">Voltar</button><button class="bigbtn btn-red" id="pdSim" style="font-size:15px;padding:12px;background:#118A3E">${svg("ok")}Resolvida</button></div>`);
    ov.querySelector("#pdNo").onclick = () => ov.remove();
    ov.querySelector("#pdSim").onclick = async () => { try{ await rpc("pend_resolver", { p_token: SESSION.token, p_id: +b.dataset.pdr, p_nota: ov.querySelector("#pdNota").value, p_reabrir: false });
      ov.remove(); toast("Pendência resolvida ✅ Quem lançou vai ser avisado."); await carregaPend(); recarrega(); }catch(e){ toast(msgErro(e)); } };
  });
  box.querySelectorAll("[data-pdx]").forEach(b => b.onclick = async () => { try{ await rpc("pend_resolver", { p_token: SESSION.token, p_id: +b.dataset.pdx, p_nota: null, p_reabrir: true }); await carregaPend(); recarrega(); }catch(e){ toast(msgErro(e)); } });
}
/* lista para quem resolve (Romeu e Pedro) */
function pdLista(){
  const ov = folha(`<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><span class="tag y">Pendências</span><button class="pd-foto" id="pdNova" style="border:0;border-radius:12px;padding:8px 12px;font:800 13px inherit;font-family:inherit;cursor:pointer;display:flex;gap:6px;align-items:center">${svg("mais")}Lançar</button></div>
    <div id="pdCorpo"></div>`);
  const pinta = () => { const I = (PEND && PEND.itens) || [], A = I.filter(p => p.status === "aberta"), R = I.filter(p => p.status === "resolvida"), c = ov.querySelector("#pdCorpo"); if (!c) return;
    c.innerHTML = `<p style="margin:10px 2px 0;color:var(--muted);font-size:13px">${A.length ? `${A.length} ${A.length === 1 ? "aberta" : "abertas"}${A.some(p => p.urgente) ? ` · ${A.filter(p => p.urgente).length} urgente` : ""}` : "Nenhuma pendência aberta 🎉"}</p>
      <div class="pd-lst">${A.map(p => pdCard(p, true)).join("")}${R.length ? `<div class="pd-sub">RESOLVIDAS NOS ÚLTIMOS 7 DIAS</div>${R.map(p => pdCard(p, true)).join("")}` : ""}</div>`;
    pdLigaCards(c, pinta); };
  ov.querySelector("#pdNova").onclick = () => { ov.remove(); pdNova(); };
  pinta(); carregaPend().then(pinta);
}
/* lançar e acompanhar (todo mundo) */
async function pdAbre(){
  if (pdEhResolvedor()) return pdLista();
  const ov = folha(`<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><span class="tag y">Pendências</span></div>
    <button class="ex-add" id="pdNova" style="margin-top:12px">${svg("mais")}Lançar pendência</button>
    <div class="pd-sub">MINHAS PENDÊNCIAS</div><div class="pd-lst" id="pdMin" style="margin-top:0"><div class="mk-vazio2">Carregando…</div></div>`);
  ov.querySelector("#pdNova").onclick = () => { ov.remove(); pdNova(); };
  try{ PDMIN = await rpc("pend_minhas", { p_token: SESSION.token }); }catch(e){}
  const I = (PDMIN && PDMIN.itens) || [], box = ov.querySelector("#pdMin"); if (!box) return;
  box.innerHTML = I.length ? I.map(p => pdCard(p, false)).join("") : `<div class="mk-vazio2">Você não tem pendências lançadas.</div>`;
  pdLigaCards(box, () => {});
}
async function pdNova(){
  let urg = false, tipo = null, para = "dois", foto = null, R = [];
  const ov = folha(`<span class="tag y">Nova pendência</span>
    <div class="vf-sec">PRIORIDADE</div><div class="pd-seg" id="pdU"><button data-u="0" class="on">Normal</button><button data-u="1" class="u">🔴 Urgente</button></div>
    <div class="vf-sec">TIPO</div><div class="pd-tipos" id="pdT">${Object.entries(PD_TIPOS).map(([k, [i, n]]) => `<button data-t="${k}"><span>${i}</span>${n}</button>`).join("")}</div>
    <div class="ex-f" style="margin-top:12px"><label>O que está acontecendo? *<input id="pdTit" maxlength="140" placeholder="Ex.: Impressora fiscal travando"></label>
    <label>Detalhes<textarea id="pdTxt" maxlength="800" placeholder="Opcional"></textarea></label></div>
    <label class="pd-fotobox" id="pdFb">${svg("camera")}<span>Tirar ou escolher foto</span><input type="file" accept="image/*" capture="environment" hidden id="pdArq"></label>
    <div class="vf-sec">PARA QUEM</div><div class="pd-para" id="pdP"><button data-p="romeu">Romeu</button><button data-p="pedro">Pedro</button><button data-p="dois" class="on">Os dois</button></div>
    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="pdNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="pdOk" style="font-size:15px;padding:12px">${svg("enviar")}Lançar</button></div>`);
  const q = s => ov.querySelector(s);
  q("#pdU").querySelectorAll("button").forEach(b => b.onclick = () => { urg = b.dataset.u === "1"; q("#pdU").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); });
  q("#pdT").querySelectorAll("button").forEach(b => b.onclick = () => { tipo = b.dataset.t; q("#pdT").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); });
  q("#pdP").querySelectorAll("button").forEach(b => b.onclick = () => { para = b.dataset.p; q("#pdP").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); });
  q("#pdArq").onchange = async e => { const f = e.target.files[0]; if (!f) return; try{ foto = await cbComprime(f);
    q("#pdFb span").textContent = "Foto anexada"; let im = q("#pdFb img"); if (!im){ im = document.createElement("img"); q("#pdFb").appendChild(im); } im.src = foto; }catch(er){ toast("Não consegui ler a foto."); } };
  q("#pdNo").onclick = () => ov.remove();
  try{ R = await rpc("pend_resolvedores", { p_token: SESSION.token }) || []; }catch(e){}
  q("#pdOk").onclick = async () => {
    const tit = q("#pdTit").value.trim(); if (tit.length < 3) return toast("Escreva qual é a pendência.");
    if (!tipo) return toast("Escolha o tipo.");
    const ids = para === "dois" ? R.map(r => r.id) : R.filter(r => r.nome.toLowerCase() === para).map(r => r.id);
    const b = q("#pdOk"); b.disabled = true;
    try{ await rpc("pend_criar", { p_token: SESSION.token, p_tipo: tipo, p_urgente: urg, p_titulo: tit, p_texto: q("#pdTxt").value, p_foto: foto, p_para: ids.length ? ids : null });
      ov.remove(); toast(`Pendência lançada para ${para === "dois" ? "Romeu e Pedro" : para === "romeu" ? "Romeu" : "Pedro"}.`); carregaPend(); }
    catch(e){ b.disabled = false; toast(msgErro(e)); }
  };
}
/* menu, sidebar, navegação */
const itensMenuPd = itensMenu;
itensMenu = function(){ const I = itensMenuPd(), i = I.findIndex(x => x[0] === "mkt"); I.splice(i < 0 ? I.length : i + 1, 0, ["pend", "alerta", "Pendências"]); return I; };
const gruposDeskPd = gruposDesk;
gruposDesk = function(){ const G = gruposDeskPd(), a = G.find(g => g.k === "menu"); if (a){ const i = a.it.findIndex(x => x[0] === "mkt"); a.it.splice(i < 0 ? a.it.length : i + 1, 0, ["pend", "alerta", "Pendências"]); } return G; };
const irParaPd = irPara;
irPara = function(dest){ if (dest === "pend"){ fechaGaveta(); setTimeout(pdAbre, 180); return; } return irParaPd(dest); };
const showPd = show;
show = function(v){ const r = showPd.apply(this, arguments); pintaBolha(); return r; };
setInterval(() => { if (SESSION && document.visibilityState === "visible") carregaPend(); }, 60000);

/* ---------- escala: núcleo (leitor da planilha + cálculo do dia) ---------- */
const ESC_DIAS = ["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
const ESC_DCURTO = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
function escNorm(s){ return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim(); }
const ESC_ALIAS = { "ana beatriz":"bia", "helena":"helenaura", "juliane":"julianne", "winer":"winner", "lanna":"lana", "yasmim":"yasmin", "mirele":"mirelly", "francyane":"fran", "allan bruno":"bruno" };
function escMin(hhmm){ const [h,m]=String(hhmm).split(":").map(Number); return h*60+(m||0); }
function escHM(min){ min=Math.max(0,Math.round(min)); return String(Math.floor(min/60)).padStart(2,"0")+":"+String(min%60).padStart(2,"0"); }
function escHBR(hhmm){ if(!hhmm) return ""; const [h,m]=hhmm.split(":"); return (+h)+"h"+(m!=="00"?m:""); }
function escISO(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function escDiaNum(t){ const n=escNorm(t); const i=["domingo","segunda","terca","quarta","quinta","sexta","sabado"].findIndex(d=>n.startsWith(d)); return i; }

/* lê o .md de horários e devolve {pessoas, notas, avisos} */
function escLerPlanilha(md, ano, mes){
  const linhas = String(md).replace(/\r/g,"").split("\n");
  const P = {};            // chave -> {chave,loja,apelido,ordem,horas:{dia:{setor:Set}}, folgas:Set, fd, datas:{}, fixo:{}}
  const notas = [], avisos = [];
  let loja = null, setor = "Loja", modo = null, cab = null, ordem = 0, altTxt = null;
  const nomeKey = (l,a)=>{ let n=escNorm(a); n=ESC_ALIAS[n]||n; return l+"|"+n; };
  const pessoa = (a)=>{
    a=String(a).replace(/\*/g,"").trim(); if(!a||a==="—"||a==="-") return null;
    const k=nomeKey(loja,a);
    if(!P[k]) P[k]={chave:k,loja,apelido:a,ordem:ordem++,horas:{},folgas:new Set(),fd:null,datas:{},fixo:{},grupo:{}};
    return P[k];
  };
  const nomes = (cel)=>String(cel||"").split(/,| e /).map(s=>s.trim()).filter(s=>s&&s!=="—"&&s!=="-");
  const celulas = (l)=>l.trim().replace(/^\||\|$/g,"").split("|").map(s=>s.trim());
  const ddmm = (t)=>{ const m=String(t).match(/(\d{1,2})\/(\d{1,2})/); if(!m) return null; let a=ano; const mm=+m[2]; if(mm<mes-6) a=ano+1; return escISO(new Date(a,mm-1,+m[1])); };
  for(let i=0;i<linhas.length;i++){
    const l=linhas[i], t=l.trim();
    let m;
    if((m=t.match(/^##\s+(?:Filial\s+)?(.+)$/)) && !t.startsWith("###")){
      const nm=m[1].trim();
      if(/^dep[oó]sito/i.test(nm)){ loja="Valença"; setor="Depósito"; } else { loja=nm; setor="Loja"; }
      modo=null; continue;
    }
    if((m=t.match(/^###\s+(.+)$/))){
      const nm=escNorm(m[1]);
      if(nm.includes("folga do domingo")){ setor="Online"; modo="alt"; altTxt=[]; notas.push({loja,tipo:"alt",titulo:m[1].trim(),linhas:altTxt}); }
      else if(nm.includes("online")){ setor="Online"; modo=null; }
      else { setor="Loja"; modo=null; }
      continue;
    }
    if(/^\*\*Domingos\*\*/.test(t)){ modo="dom"; continue; }
    if(t.startsWith("|")){
      const c=celulas(t);
      if(/^-+$/.test(c[0].replace(/[:\s]/g,""))) continue;
      if(escNorm(c[0])==="horario"){ cab=c.slice(1); if(modo!=="alt") modo="grade"; continue; }
      if(escNorm(c[0])==="domingo"){ modo="dom"; continue; }
      if(modo==="alt"){ altTxt.push(c[0]+": "+c.slice(1).map((x,j)=>(cab[j]||"")+" → "+x).join(" · ")); continue; }
      if(modo==="dom"){
        const dt=ddmm(c[0]); const quem=nomes(c[1]);
        quem.forEach(a=>{ const p=pessoa(a); if(p&&dt) p.datas[dt]={trab:true,s:null,dom:true}; });
        const fol=String(c[2]||"");
        if(/definir/i.test(fol)){ quem.forEach(a=>{ const p=pessoa(a); if(p) p.datas[dt].fp="a definir"; }); avisos.push(loja+": folga da semana do domingo "+c[0]+" está a definir."); }
        else fol.split("·").forEach(pt=>{
          const mm=pt.match(/^\s*([^:]+):\s*(.+)$/); if(!mm) return;
          const p=pessoa(mm[1]); if(!p) return;
          let d=ddmm(mm[2]);
          if(!d && dt){ const wd=escDiaNum(mm[2]); if(wd>0){ const base=new Date(dt+"T12:00:00"); base.setDate(base.getDate()+wd); d=escISO(base); } }
          if(d){ p.datas[d]={folga:true,motivo:"Folga do domingo "+c[0].trim()}; if(p.datas[dt]) p.datas[dt].fp=d; }
        });
        continue;
      }
      if(modo==="grade" && cab){
        const rot=c[0].replace(/\*/g,"").trim();
        const dias=cab.map(escDiaNum);
        if(/^folga do domingo$/i.test(rot)){ c.slice(1).forEach((cel,j)=>nomes(cel).forEach(a=>{ const p=pessoa(a); if(p) p.fd=dias[j]; })); continue; }
        if(/^folga$/i.test(rot)){ c.slice(1).forEach((cel,j)=>nomes(cel).forEach(a=>{ const p=pessoa(a); if(p) p.folgas.add(dias[j]); })); continue; }
        const hm=rot.match(/^(\d{1,2})h\s*às\s*(\d{1,2})h/i); if(!hm) continue;
        const h=+hm[1];
        c.slice(1).forEach((cel,j)=>nomes(cel).forEach(a=>{ const p=pessoa(a); if(!p) return; const d=dias[j];
          p.horas[d]=p.horas[d]||{}; (p.horas[d][setor]=p.horas[d][setor]||new Set()).add(h);
          p.grupo[setor==="Depósito"?"dep":"loja"]=1; }));
        continue;
      }
      continue;
    }
    if(modo==="alt" && t && !t.startsWith("|")) { altTxt.push(t); continue; }
    // "- Sandy abre e fecha a farmácia na segunda ... sai às 11h24."
    if((m=t.match(/^-\s+(\S+)\s+abre e fecha.*?\bn[ao]s?\s+(.+?)\.\s.*sai às\s+(\d{1,2})h(\d{2})?/i))){
      const p=pessoa(m[1]); if(p){ m[2].split(/,| e /).forEach(x=>{ const d=escDiaNum(x.replace(/^\s*(na|no)\s+/i,"")); if(d>0) p.fixo[d]=String(m[3]).padStart(2,"0")+":"+(m[4]||"00"); }); }
      continue;
    }
    if(t && !t.startsWith("#") && !/^\*\*Observa/i.test(t) && loja){
      if(!notas.some(n=>n.loja===loja && n.txt===t)) notas.push({loja,tipo:"txt",txt:t.replace(/\*\*/g,"")});
    } else if(/^\*\*Observa/i.test(t) && !notas.some(n=>n.tipo==="regra")) notas.push({loja:null,tipo:"regra",txt:t.replace(/\*\*/g,"")});
  }
  // abertura/fechamento por loja, grupo e dia
  const lim={};
  Object.values(P).forEach(p=>Object.entries(p.horas).forEach(([d,ss])=>Object.entries(ss).forEach(([s,set])=>{
    const g=p.loja+"|"+(s==="Depósito"?"dep":"loja")+"|"+d; const a=Math.min(...set), b=Math.max(...set)+1;
    lim[g]=lim[g]?[Math.min(lim[g][0],a),Math.max(lim[g][1],b)]:[a,b];
  })));
  const pessoas=Object.values(P).map(p=>{
    const semana={};
    for(let d=1;d<=6;d++){
      if(p.folgas.has(d)){ semana[d]={folga:true}; continue; }
      const ss=p.horas[d]; if(!ss){ semana[d]={folga:true,vazio:true}; continue; }
      const g=p.loja+"|"+(ss["Depósito"]?"dep":"loja")+"|"+d;
      semana[d]=escMontaSegs(ss, lim[g]||[0,99], p.fixo[d]);
    }
    semana[0]={folga:true};
    if(p.fd!=null) semana.fd=p.fd;
    return {chave:p.chave,loja:p.loja,apelido:p.apelido,ordem:p.ordem,semana,datas:p.datas,colaborador_id:null};
  });
  return {pessoas,notas,avisos};
}

/* jornada diária (min) e minutos extras de quem abre/fecha (0 desde 24/12/2026: jornada de 8h) */
const ESC_JORNADA = 480, ESC_EXTRA = 0;
/* horas cheias por setor -> turnos com a regra dos minutos extras. L = [hora que abre, hora que fecha] */
function escMontaSegs(ss, L, fixoFim){
  let seg=[];
  Object.entries(ss).forEach(([s,set])=>{ const hs=[...set].sort((a,b)=>a-b); if(!hs.length) return; let ini=hs[0], ant=hs[0];
    for(let k=1;k<=hs.length;k++){ if(k<hs.length && hs[k]===ant+1){ ant=hs[k]; continue; } seg.push([ini*60,(ant+1)*60,s]); if(k<hs.length){ ini=hs[k]; ant=hs[k]; } } });
  if(!seg.length) return {folga:true};
  seg.sort((a,b)=>a[0]-b[0]);
  const abre=seg[0][0]===L[0]*60, fecha=seg[seg.length-1][1]===L[1]*60;
  let r;
  if(fixoFim){ seg[0][1]=escMin(fixoFim); r="abre_fecha"; }
  else if(abre&&fecha){ seg[0][1]+=ESC_EXTRA; r="abre_fecha"; }
  else if(fecha){ seg[0][0]-=ESC_EXTRA; r="fecha"; }
  else { seg[seg.length-1][1]+=ESC_EXTRA; r=abre?"abre":"meio"; }
  return {s:seg.map(x=>[escHM(x[0]),escHM(x[1]),x[2]]),r};
}
/* turnos -> horas cheias por setor (a hora conta se o meio dela está dentro do turno) */
function escHorasDe(s){ const o={}; (s||[]).forEach(([a,b,st])=>{ const A=escMin(a),B=escMin(b); for(let h=0;h<24;h++){ const m=h*60+30; if(m>A&&m<B) (o[st||"Loja"]=o[st||"Loja"]||new Set()).add(h); } }); return o; }
/* o dia de uma pessoa numa data: {tipo:'trab'|'folga'|'dom_def', s:[[ini,fim,setor]], motivo} */
function escDia(p, iso, regras){
  const dt=new Date(iso+"T12:00:00"), wd=dt.getDay();
  const x=(p.datas||{})[iso];
  if(x){
    if(x.folga) return {tipo:"folga",motivo:x.motivo||"Folga",extra:true};
    if(x.trab){ const s=x.s||((regras&&regras.domingo&&regras.domingo[p.loja])||null); return s&&s.length?{tipo:"trab",s,dom:!!x.dom,extra:true}:{tipo:"dom_def",dom:true,extra:true}; }
  }
  const w=(p.semana||{})[wd];
  if(!w||w.folga) return {tipo:"folga",motivo:wd===0?"Domingo":(w&&w.vazio?"Sem horário na escala":"Folga da semana")};
  return {tipo:"trab",s:w.s||[]};
}
function escMarcos(s){ // entrada, intervalo, volta, saída
  if(!s||!s.length) return [];
  const m=[{k:"Entrada",h:s[0][0]}];
  for(let i=0;i<s.length-1;i++){ if(s[i][1]!==s[i+1][0]){ m.push({k:"Intervalo",h:s[i][1]}); m.push({k:"Volta",h:s[i+1][0]}); } }
  m.push({k:"Saída",h:s[s.length-1][1]});
  return m;
}
function escTotal(s){ return (s||[]).reduce((t,x)=>t+escMin(x[1])-escMin(x[0]),0); }

/* liga apelido da planilha ao cadastro do app */
function escVincular(pessoas, colabs, salvos){
  const lojaOk=(a,b)=>escNorm(a).split(" ")[0]===escNorm(b).split(" ")[0];
  pessoas.forEach(p=>{
    if(p.colaborador_id) return;
    const sv=(salvos||{})[p.loja+"|"+p.apelido]; if(sv){ p.colaborador_id=sv; return; }
    const ap=escNorm(p.apelido), ap2=Object.keys(ESC_ALIAS).filter(k=>ESC_ALIAS[k]===ap);
    const cands=colabs.filter(c=>lojaOk(c.loja,p.loja)).map(c=>{
      const nm=escNorm(c.nome), us=escNorm(c.usuario.replace(/[._]/g," ")), toks=(nm+" "+us).split(" ");
      let sc=0;
      [ap,...ap2].forEach(a=>{
        if(a.includes(" ") && a.split(" ").every(w=>toks.includes(w))) sc=Math.max(sc,10);
        else if(toks.includes(a)) sc=Math.max(sc,a===nm.split(" ")[0]?10:8);
        else if(toks.some(t=>t.length>3&&(t.startsWith(a)||a.startsWith(t)))) sc=Math.max(sc,6);
        else if(a.length>3 && toks.some(t=>t.length>3 && escLev(t,a)<=2)) sc=Math.max(sc,4);
      });
      return {c,sc};
    }).filter(x=>x.sc>0).sort((a,b)=>b.sc-a.sc);
    if(cands.length && (cands.length===1 || cands[0].sc>cands[1].sc)) { p.colaborador_id=cands[0].c.id; p.auto=true; }
    else p.duvida=cands.map(x=>x.c.id);
  });
  return pessoas;
}
function escLev(a,b){ const m=[...Array(b.length+1).keys()]; for(let i=1;i<=a.length;i++){ let prev=m[0]; m[0]=i; for(let j=1;j<=b.length;j++){ const t=m[j]; m[j]=Math.min(m[j]+1,m[j-1]+1,prev+(a[i-1]===b[j-1]?0:1)); prev=t; } } return m[b.length]; }

/* ===== ESCALA DE TRABALHO: aba do Pedro, pedido de troca dos gerentes, lembretes do funcionário ===== */
ICO.relogio = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
ICO.cal = '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>';
ICO.troca = '<path d="M4 8h13l-3-3M20 16H7l3 3"/>';
ICO.pdf = '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M9.5 14h1.2a1.3 1.3 0 0 1 0 2.6H9.5V12M14 12v5M14 12h2M14 14.5h1.6"/>';
ICO.link = '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>';
Object.assign(ERROS, { SO_ESCALA: "Só quem cuida da escala pode mexer aqui.", ESC_MES: "Mês inválido.", ESC_PEDIDO_TEXTO: "Escreva o que precisa mudar." });
const ESC_SETOR_COR = { Loja: "#D7141A", Online: "#2563EB", "Depósito": "#118A3E", Entrega: "#C2410C", "Serviços gerais": "#0E7490" };
const escMesHoje = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Fortaleza" }).slice(0, 7);
const escHojeISO = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Fortaleza" });
const escAgoraMin = () => { const t = new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Fortaleza", hour12: false }).split(":"); return +t[0] * 60 + +t[1]; };
const escMesNome = m => { const [a, n] = m.split("-"); return MESES[+n - 1].replace(/^./, c => c.toUpperCase()) + " de " + a; };
const escDiasDoMes = m => { const [a, n] = m.split("-").map(Number), q = new Date(a, n, 0).getDate(); return Array.from({ length: q }, (_, i) => escISO(new Date(a, n - 1, i + 1))); };
const escDomingos = m => escDiasDoMes(m).filter(d => new Date(d + "T12:00:00").getDay() === 0);
const escDdMm = iso => iso.slice(8, 10) + "/" + iso.slice(5, 7);
const escTurnoTxt = s => (s || []).map(x => `${x[0]}–${x[1]}`).join(" · ");
const escDur = min => `${Math.floor(min / 60)}h${String(min % 60).padStart(2, "0")}`;
let ESC = null, escLoja = null, escAba = "pessoa", escDiaTl = 1, escModo = "editor", ESCMINHA = null;
document.head.insertAdjacentHTML("beforeend", `<style>
  #viewEscala{max-width:620px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot,0px));width:100%;box-sizing:border-box;min-width:0}
  body.desk.sb-on #viewEscala{max-width:1240px!important;padding-top:8px}
  .es-bar{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}
  .es-bar button{display:inline-flex;align-items:center;gap:7px;border:0;border-radius:14px;padding:10px 13px;font:800 13.5px inherit;font-family:inherit;cursor:pointer;background:var(--card);color:var(--ink)}
  .es-bar button svg{width:17px;height:17px} .es-bar button.pri{background:var(--red);color:#fff} .es-bar .ex-badge{margin-left:2px}
  .es-mes{display:flex;align-items:center;gap:6px;margin:0 0 10px} body.desk .es-mes{max-width:340px} .es-mes select{flex:1;min-width:0;border:0;border-radius:14px;padding:11px 12px;font:800 15px inherit;font-family:inherit;background:var(--card);color:var(--ink)}
  .es-wrap{overflow:auto;border-radius:20px;background:var(--card);-webkit-overflow-scrolling:touch}
  .es-tab{border-collapse:separate;border-spacing:0;font-size:12.5px;min-width:100%}
  .es-tab th{position:sticky;top:0;background:var(--card);z-index:2;font-size:11px;letter-spacing:.06em;color:var(--muted);font-weight:800;padding:10px 6px;text-align:center;border-bottom:1px solid var(--bg)}
  .es-tab th:first-child,.es-tab td:first-child{position:sticky;left:0;z-index:3;background:var(--card);text-align:left;padding-left:12px;min-width:92px;max-width:120px}
  .es-tab th:first-child{z-index:4}
  .es-tab td{padding:6px 4px;border-bottom:1px solid var(--bg);text-align:center;vertical-align:middle}
  .es-tab td:first-child b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .es-tab td:first-child small{color:var(--muted);font-size:10.5px}
  .es-c{display:block;width:100%;min-width:84px;border:0;border-radius:10px;padding:6px 4px;font:700 11.5px/1.35 inherit;font-family:inherit;background:var(--bg);color:var(--ink);cursor:pointer;white-space:nowrap}
  .es-c i{font-style:normal;display:block} .es-c em{font-style:normal;font-size:9.5px;font-weight:800;letter-spacing:.04em}
  .es-c.folga{background:repeating-linear-gradient(-45deg,#F4F1EC 0 6px,#ECE8E1 6px 12px);color:#8A8478;font-weight:900;letter-spacing:.05em}
  body.escuro .es-c.folga{background:repeating-linear-gradient(-45deg,#1D1D21 0 6px,#26262B 6px 12px);color:#8A8A93}
  .es-c.dom{background:#FFF6CC;color:#6B5200} body.escuro .es-c.dom{background:#3A3000;color:#FFE27A}
  .es-c.aviso{box-shadow:0 0 0 1.5px #E0A100 inset}
  .es-c:disabled{cursor:default}
  .es-h td .es-c{min-width:96px;white-space:normal;text-align:left;padding:6px 7px}
  .es-nm{display:inline-block;margin:1px 2px 1px 0;padding:2px 6px;border-radius:6px;background:var(--card);font-size:11px;font-weight:700}
  .es-nm.Online{color:#2563EB} .es-nm.Depósito{color:#118A3E}
  .es-hz{font-weight:800;font-size:12px;white-space:nowrap}
  .es-tl{background:var(--card);border-radius:20px;padding:12px 12px 8px;overflow-x:auto}
  .es-tl > .in{min-width:640px}
  #esSeg button{white-space:normal;line-height:1.15;padding:9px 6px;font-size:12.5px}
  .es-tl .reg{position:relative;height:20px;margin-left:96px;font-size:10px;color:var(--muted)}
  .es-tl .reg span{position:absolute;transform:translateX(-50%)}
  .es-tl .ln{display:flex;align-items:center;height:34px;border-top:1px solid var(--bg)}
  .es-tl .ln > b{flex:none;width:96px;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:6px}
  .es-tl .trilho{position:relative;flex:1;height:22px;border-radius:7px;background:repeating-linear-gradient(90deg,transparent 0 calc(6.25% - 1px),var(--bg) calc(6.25% - 1px) 6.25%);cursor:pointer}
  .es-tl .bar{position:absolute;top:0;bottom:0;border-radius:7px;color:#fff;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap}
  .es-tl .itv{position:absolute;top:9px;height:4px;border-radius:2px;background:repeating-linear-gradient(90deg,#B9B3AA 0 4px,transparent 4px 7px)}
  .es-tl .fg{font-size:11px;font-weight:900;letter-spacing:.06em;color:var(--muted);padding-left:6px}
  .es-tl .cob{display:flex;height:26px;margin-left:96px;gap:1px;margin-top:6px}
  .es-tl .cob i{flex:1;border-radius:4px;font-style:normal;font-size:10px;font-weight:800;display:grid;place-items:center;background:#E3F4E8;color:#0C5A2A}
  .es-tl .cob i.um{background:#FFF0C2;color:#8A5A00} .es-tl .cob i.zero{background:#FDE3E1;color:#A50E13} .es-tl .cob i.fora{background:transparent;color:transparent}
  body.escuro .es-tl .cob i{background:#0F2A18;color:#7EE2A2} body.escuro .es-tl .cob i.um{background:#3A3000;color:#FFE27A} body.escuro .es-tl .cob i.zero{background:#3A1214;color:#FF8A8E}
  .es-leg{display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--muted);margin:8px 2px 0} .es-leg span{display:inline-flex;align-items:center;gap:5px} .es-leg i{width:12px;height:12px;border-radius:4px;display:inline-block}
  .es-alerta{background:#FFF0C2;color:#6B4500;border-radius:14px;padding:10px 12px;font-size:13px;margin:10px 0 0;line-height:1.4} body.escuro .es-alerta{background:#3A3000;color:#FFE27A}
  .es-dom{display:grid;gap:10px} body.desk.sb-on .es-dom{grid-template-columns:repeat(3,minmax(0,1fr))}
  .es-dc{background:var(--card);border-radius:20px;padding:14px}
  .es-dc .d{display:flex;align-items:baseline;gap:8px} .es-dc .d b{font-size:22px} .es-dc .d small{color:var(--muted);font-size:12px}
  .es-dc ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}
  .es-dc li{display:flex;align-items:center;gap:8px;font-size:13.5px;background:var(--bg);border-radius:12px;padding:8px 10px}
  .es-dc li span{flex:1;min-width:0} .es-dc li small{color:var(--muted);font-size:11.5px;white-space:nowrap}
  .es-dc li button{border:0;background:none;color:var(--muted);cursor:pointer;padding:0} .es-dc li button svg{width:16px;height:16px}
  .es-dc .add{margin-top:8px;width:100%;border:1.5px dashed #D8D2C9;background:none;border-radius:12px;padding:9px;font:800 13px inherit;font-family:inherit;color:var(--ink);cursor:pointer}
  .es-seg-ed{display:grid;gap:8px}
  .es-seg-ed .l{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) 34px;gap:6px;align-items:center}
  .es-seg-ed input,.es-seg-ed select{width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:11px 8px;font:700 15px inherit;font-family:inherit;background:var(--bg);color:var(--ink)}
  .es-seg-ed .l button{border:0;background:none;color:var(--muted);cursor:pointer} .es-seg-ed .l button svg{width:18px;height:18px}
  .es-tot{display:flex;justify-content:space-between;font-size:13px;margin-top:8px;color:var(--muted)} .es-tot b{color:var(--ink)} .es-tot b.ruim{color:#B34700}
  .es-chk{display:grid;gap:4px;max-height:46vh;overflow:auto;background:var(--bg);border-radius:14px;padding:6px}
  .es-chk label{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:10px;font-size:14px;cursor:pointer}
  .es-chk label small{margin-left:auto;color:var(--muted);font-size:11.5px} .es-chk input{width:18px;height:18px;accent-color:var(--red)}
  .es-vin{display:grid;gap:8px;max-height:56vh;overflow:auto}
  .es-vin .l{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:8px;align-items:center;background:var(--bg);border-radius:12px;padding:8px 10px}
  .es-vin .l b{font-size:14px} .es-vin .l small{display:block;color:var(--muted);font-size:11px}
  .es-vin select{width:100%;border:0;border-radius:10px;padding:9px 6px;font:600 13px inherit;font-family:inherit;background:var(--card);color:var(--ink)}
  .es-vin .l.falta{box-shadow:0 0 0 1.5px #E0A100 inset}
  .es-mods{display:grid;gap:8px} .es-mods button{display:flex;gap:12px;align-items:center;text-align:left;border:2px solid #E3DFD8;background:var(--card);border-radius:16px;padding:10px 12px;font-family:inherit;cursor:pointer;color:var(--ink)}
  body.escuro .es-mods button{border-color:#34343A} .es-mods button.on{border-color:var(--red);background:#FFF5F5} body.escuro .es-mods button.on{background:#3A1214;border-color:#FF6B70}
  .es-mods svg.mini{flex:none;width:58px;height:42px} .es-mods b{display:block;font-size:14.5px} .es-mods small{color:var(--muted);font-size:12px;line-height:1.3}
  .es-ped{background:var(--card);border-radius:18px;padding:12px 14px} .es-ped b{display:block;font-size:14.5px} .es-ped p{margin:4px 0 0;font-size:13.5px;white-space:pre-wrap} .es-ped small{color:var(--muted);font-size:12px}
  .es-ped .pd-acoes button.no{background:var(--bg);color:var(--ink)}
  .es-st{display:inline-block;font-size:11px;font-weight:800;padding:3px 8px;border-radius:999px;background:#FFF0C2;color:#8A5A00} .es-st.aprovado{background:#E3F4E8;color:#118A3E} .es-st.recusado{background:#FDE3E1;color:#A50E13}
  .es-lj{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 0 10px;padding:1px}
  .es-lj button{flex:none;border:0;border-radius:999px;padding:9px 14px;font:800 13px inherit;font-family:inherit;background:var(--card);color:var(--muted);cursor:pointer}
  .es-lj button.on{background:var(--red);color:#fff}
  .ex-f select{padding:12px;border-radius:14px;border:1.5px solid #E3DFD8;font-size:16px;font-family:inherit;background:#fff;color:#1C1C22;min-width:0;width:100%;box-sizing:border-box}
  body.escuro .ex-f select{background:#1F1F23;border-color:#34343A;color:var(--ink)}
  /* tela inicial do funcionário */
  #hEsc:empty{display:none}
  .es-home{background:var(--card);border-radius:24px;padding:16px;margin:0 0 14px;position:relative;overflow:hidden}
  .es-home .msg{font-size:15.5px;line-height:1.4;font-weight:600} .es-home .msg b{font-weight:900}
  .es-home .tl{display:flex;margin:14px 0 2px;position:relative}
  .es-home .tl::before{content:"";position:absolute;left:12px;right:12px;top:11px;height:3px;border-radius:2px;background:var(--bg)}
  .es-home .tl > div{flex:1;text-align:center;position:relative;font-size:11px;color:var(--muted)}
  .es-home .tl i{display:block;width:24px;height:24px;margin:0 auto 5px;border-radius:50%;background:var(--bg);border:3px solid var(--card);box-sizing:border-box;position:relative}
  .es-home .tl b{display:block;font-size:14px;color:var(--ink)}
  .es-home .tl > div.ok i{background:#118A3E} .es-home .tl > div.ag i{background:var(--red);box-shadow:0 0 0 4px rgba(215,20,26,.18)}
  .es-home .tl > div.ok b{color:var(--muted)}
  .es-home .ponto{margin-top:12px;background:#FFF6CC;border-radius:16px;padding:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  body.escuro .es-home .ponto{background:#3A3000}
  .es-home .ponto span{flex:1 1 100%;font-weight:800;font-size:14px;color:#6B4500} body.escuro .es-home .ponto span{color:#FFE27A}
  .es-home .ponto button{flex:1;border:0;border-radius:12px;padding:10px;font:800 13.5px inherit;font-family:inherit;cursor:pointer}
  .es-home .ponto .sim{background:#118A3E;color:#fff} .es-home .ponto .dep{background:rgba(0,0,0,.06);color:var(--ink)}
  .es-home .ver{margin-top:10px;border:0;background:none;color:var(--red);font:800 13px inherit;font-family:inherit;cursor:pointer;padding:0;display:inline-flex;align-items:center;gap:5px}
  .es-home .ver svg{width:16px;height:16px}
  .es-home.folga{background:linear-gradient(135deg,#E3F4E8,#F5FBF7)} body.escuro .es-home.folga{background:linear-gradient(135deg,#0F2A18,#17171A)}
  .es-mm{display:grid;gap:6px;max-height:60vh;overflow:auto}
  .es-mm div{display:flex;gap:10px;align-items:center;background:var(--bg);border-radius:12px;padding:9px 12px;font-size:13.5px}
  .es-mm div b{width:74px;flex:none} .es-mm div span{flex:1} .es-mm div.hoje{box-shadow:0 0 0 2px var(--red) inset} .es-mm div.fg span{color:var(--muted);font-weight:800}
</style>`);
NOVAS.push("viewEscala");
document.querySelector(".app").insertAdjacentHTML("beforeend", `<main id="viewEscala" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button></div>
  <div class="r-tit"><small id="esSm">ESCALA DE TRABALHO</small><h1>Escala</h1><p id="esSub"></p></div>
  <div class="es-mes"><select id="esMes"></select></div>
  <div class="es-bar" id="esBar"></div>
  <div class="es-lj" id="esLojas"></div>
  <div class="ex-seg" id="esSeg"></div>
  <div id="esCorpo"></div>
</main>`);

/* ----- carregar e desenhar a aba ----- */
const escEditor = () => escModo === "editor";
const escLojasDe = () => { const L = [...new Set((ESC && ESC.pessoas || []).map(p => p.loja))]; return LOJAS.filter(l => L.includes(l)).concat(L.filter(l => !LOJAS.includes(l))); };
const escPessoasDa = loja => (ESC && ESC.pessoas || []).filter(p => p.loja === loja).sort((a, b) => a.ordem - b.ordem);
const escSemVinculo = () => (ESC && ESC.pessoas || []).filter(p => !p.colaborador_id);
async function abreEscala(aba){
  await carregaFun();
  if (FUN.escala) escModo = "editor"; else if (FUN.gerente) escModo = "gerente"; else return escMinhaFolha();
  show("viewEscala"); if (aba) escAba = aba;
  document.getElementById("esSub").textContent = "Carregando…";
  await carregaEsc(ESC && ESC.mes || escMesHoje());
  desenhaEsc();
}
async function carregaEsc(mes){
  try{
    if (escEditor()) ESC = await rpc("esc_editor", { p_token: SESSION.token, p_mes: mes });
    else { const r = await rpc("esc_loja", { p_token: SESSION.token, p_mes: mes }); ESC = { mes, pessoas: r.pessoas || [], regras: r.regras || {}, notas: r.notas || [], pedidos: r.pedidos || [], loja: r.loja, meses: [] }; escLoja = r.loja; }
    ESC.mes = mes; ESC.regras = ESC.regras || {};
  }catch(e){ toast(msgErro(e)); ESC = ESC || { mes, pessoas: [], regras: {}, pedidos: [], meses: [] }; }
}
function desenhaEsc(){
  const M = [...new Set([escMesHoje(), escISO(new Date(new Date(escMesHoje() + "-15T12:00:00").setMonth(new Date(escMesHoje() + "-15T12:00:00").getMonth() + 1))).slice(0, 7), ...(ESC.meses || []), ESC.mes])].sort().reverse();
  const sel = document.getElementById("esMes");
  sel.innerHTML = M.map(m => `<option value="${m}" ${m === ESC.mes ? "selected" : ""}>${escMesNome(m)}${(ESC.meses || []).includes(m) || m === ESC.mes && ESC.pessoas.length ? "" : " · vazio"}</option>`).join("");
  sel.onchange = async () => { document.getElementById("esSub").textContent = "Carregando…"; await carregaEsc(sel.value); desenhaEsc(); };
  const L = escLojasDe(); if (!L.includes(escLoja)) escLoja = L[0] || null;
  const P = ESC.pessoas || [], pend = (ESC.pedidos || []).filter(p => p.status === "pendente").length, semV = escSemVinculo().length;
  document.getElementById("esSm").textContent = escEditor() ? "ESCALA DE TRABALHO" : "ESCALA DA LOJA";
  document.getElementById("esSub").textContent = P.length ? `${escMesNome(ESC.mes)} · ${P.length} pessoas${escEditor() ? ` em ${L.length} ${L.length === 1 ? "loja" : "lojas"}` : ""}` : `${escMesNome(ESC.mes)} · ainda sem escala`;
  const bar = document.getElementById("esBar");
  bar.innerHTML = escEditor()
    ? `<button class="pri" id="esImp">${svg("baixar")}Importar planilha</button><button id="esPdf" ${P.length ? "" : "disabled"}>${svg("pdf")}Gerar PDF</button><button id="esVin">${svg("link")}Nomes${semV ? `<span class="ex-badge">${semV}</span>` : ""}</button><button id="esFuros" ${P.length ? "" : "disabled"}>${svg("alerta")}Furos e brechas${P.length && escLoja ? (n => n ? `<span class="ex-badge">${n}</span>` : "")(escFuros(escLoja).filter(f => f.g === "alta").length) : ""}</button><button id="esRep" ${P.length ? "" : "disabled"}>${svg("cal")}Replicar para outro mês</button>`
    : `<button class="pri" id="esPedir">${svg("troca")}Pedir troca</button><button id="esPdf" ${P.length ? "" : "disabled"}>${svg("pdf")}Gerar PDF</button>`;
  const lj = document.getElementById("esLojas");
  lj.style.display = escEditor() && L.length > 1 ? "" : "none";
  lj.innerHTML = L.map(l => `<button class="${l === escLoja ? "on" : ""}" data-l="${esc(l)}">${esc(l)}</button>`).join("");
  lj.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { escLoja = b.dataset.l; desenhaEsc(); });
  const abas = [["pessoa", "Por pessoa"], ["mes", "Mês"], ["hora", "Por horário"], ["tempo", "Linha do tempo"], ["dom", "Domingos"]].concat(escEditor() ? [["fer", "Feriados", escFerQtd()]] : []).concat([["ped", escEditor() ? "Pedidos" : "Meus pedidos", escEditor() ? pend : 0]]);
  const seg = document.getElementById("esSeg");
  seg.innerHTML = abas.map(([k, t, n]) => `<button class="${escAba === k ? "on" : ""}" data-a="${k}">${t}${n ? `<span class="ex-badge">${n}</span>` : ""}</button>`).join("");
  seg.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { escAba = b.dataset.a; desenhaEsc(); });
  const q = id => document.getElementById(id);
  if (q("esImp")) q("esImp").onclick = escImportar;
  if (q("esVin")) q("esVin").onclick = escVincularFolha;
  if (q("esFuros")) q("esFuros").onclick = () => escFurosFolha();
  if (q("esRep")) q("esRep").onclick = escReplicar;
  if (q("esPedir")) q("esPedir").onclick = escPedirTroca;
  if (q("esPdf")) q("esPdf").onclick = escPdfFolha;
  const C = q("esCorpo");
  if (!P.length && escAba !== "ped"){
    C.innerHTML = `<div class="ex-vazio">${svg("cal")}${escEditor() ? "Nenhuma escala neste mês.<br><small>Toque em “Importar planilha” e escolha o arquivo de horários (.md).</small>" : "O Pedro ainda não publicou a escala deste mês."}</div>`; return;
  }
  ({ pessoa: escVerPessoa, mes: escVerMes, hora: escVerHora, tempo: escVerTempo, dom: escVerDom, fer: escVerFeriados, ped: escVerPed }[escAba] || escVerPessoa)(C);
  const ab = seg.querySelector("button.on"); if (ab) seg.scrollLeft = ab.offsetLeft - seg.clientWidth / 2 + ab.offsetWidth / 2;
}
/* --- grade por pessoa --- */
function escCelula(p, wd){
  const w = (p.semana || {})[wd];
  if (!w || w.folga) return `<button class="es-c folga" data-p="${esc(p.chave)}" data-d="${wd}" ${escEditor() ? "" : "disabled"}>${w && w.vazio ? "—" : "FOLGA"}</button>`;
  const t = escTotal(w.s), set = [...new Set(w.s.map(x => x[2]))].filter(x => x !== "Loja");
  return `<button class="es-c ${t !== ESC_JORNADA ? "aviso" : ""}" data-p="${esc(p.chave)}" data-d="${wd}" ${escEditor() ? "" : "disabled"} title="${escDur(t)}">${w.s.map(x => `<i>${x[0]}–${x[1]}</i>`).join("")}${set.length ? `<em style="color:${ESC_SETOR_COR[set[0]]}">${set.join("/").toUpperCase()}</em>` : ""}</button>`;
}
function escVerPessoa(C){
  const P = escPessoasDa(escLoja), D = escDomingos(ESC.mes);
  const avisos = P.filter(p => [1, 2, 3, 4, 5, 6].some(d => { const w = p.semana[d]; return w && w.s && escTotal(w.s) !== ESC_JORNADA; })).map(p => p.apelido);
  C.innerHTML = `<div class="es-wrap"><table class="es-tab"><thead><tr><th>PESSOA</th>${[1, 2, 3, 4, 5, 6].map(d => `<th>${ESC_DCURTO[d].toUpperCase()}</th>`).join("")}<th>DOM</th></tr></thead><tbody>
    ${P.map(p => { const doms = D.filter(d => p.datas[d] && p.datas[d].trab);
      return `<tr><td><b>${esc(p.apelido)}</b><small>${p.colaborador_id ? "" : "⚠️ sem cadastro"}</small></td>${[1, 2, 3, 4, 5, 6].map(d => `<td>${escCelula(p, d)}</td>`).join("")}
        <td><button class="es-c ${doms.length ? "dom" : "folga"}" data-dom="${esc(p.chave)}">${doms.length ? doms.map(d => `<i>${escDdMm(d)}</i>`).join("") : "—"}</button></td></tr>`; }).join("")}
    </tbody></table></div>
    <div class="es-leg"><span><i style="background:#FFF6CC"></i>Domingo trabalhado</span><span><i style="box-shadow:0 0 0 1.5px #E0A100 inset"></i>Jornada diferente de 8h</span>${escEditor() ? "<span>Toque num horário para mudar</span>" : ""}</div>
    ${avisos.length && escEditor() ? `<div class="es-alerta">⚠️ Jornada diferente de 8h em algum dia: <b>${avisos.map(esc).join(", ")}</b>. Confira se está certo.</div>` : ""}`;
  C.querySelectorAll("[data-p]").forEach(b => b.onclick = () => escEditar(ESC.pessoas.find(p => p.chave === b.dataset.p), +b.dataset.d));
  C.querySelectorAll("[data-dom]").forEach(b => b.onclick = () => { escAba = "dom"; desenhaEsc(); });
}
/* --- grade por horário (o formato da planilha) --- */
let escSetorH = "Loja";
function escSetoresDa(loja){ const S = new Set(); escPessoasDa(loja).forEach(p => [1, 2, 3, 4, 5, 6].forEach(d => ((p.semana[d] || {}).s || []).forEach(x => S.add(x[2])))); return ["Loja", "Online", "Depósito", "Entrega", "Serviços gerais"].filter(s => S.has(s)); }
function escFaixa(P, setor){ let a = 24, b = 0; P.forEach(p => [1, 2, 3, 4, 5, 6].forEach(d => { const H = escHorasDe((p.semana[d] || {}).s)[setor]; if (H) H.forEach(h => { a = Math.min(a, h); b = Math.max(b, h + 1); }); })); return a < b ? [a, b] : [7, 21]; }
function escVerHora(C){
  const SS = escSetoresDa(escLoja); if (!SS.includes(escSetorH)) escSetorH = SS[0] || "Loja";
  const P = escPessoasDa(escLoja), [a, b] = escFaixa(P, escSetorH);
  const nomes = (d, h) => P.filter(p => { const H = escHorasDe((p.semana[d] || {}).s)[escSetorH]; return H && H.has(h); });
  C.innerHTML = `${SS.length > 1 ? `<div class="es-lj">${SS.map(s => `<button class="${s === escSetorH ? "on" : ""}" data-s="${s}">${s === "Loja" ? "Balcão" : s}</button>`).join("")}</div>` : ""}
    <div class="es-wrap es-h"><table class="es-tab"><thead><tr><th>HORÁRIO</th>${[1, 2, 3, 4, 5, 6].map(d => `<th>${ESC_DIAS[d].toUpperCase()}</th>`).join("")}</tr></thead><tbody>
    ${Array.from({ length: b - a }, (_, i) => a + i).map(h => `<tr><td><span class="es-hz">${h}h–${h + 1}h</span></td>${[1, 2, 3, 4, 5, 6].map(d => { const N = nomes(d, h);
      return `<td><button class="es-c" style="${N.length === 0 ? "background:#FDE3E1" : ""}" data-h="${h}" data-d="${d}" ${escEditor() ? "" : "disabled"}>${N.length ? N.map(p => `<span class="es-nm">${esc(p.apelido)}</span>`).join("") : "<em style='color:#A50E13'>NINGUÉM</em>"}</button></td>`; }).join("")}</tr>`).join("")}
    <tr><td><b>Folga</b></td>${[1, 2, 3, 4, 5, 6].map(d => `<td><div class="es-c folga" style="white-space:normal">${P.filter(p => (p.semana[d] || {}).folga && !(p.semana[d] || {}).vazio && escSetorDe(p) === escSetorH).map(p => esc(p.apelido)).join(", ") || "—"}</div></td>`).join("")}</tr>
    </tbody></table></div>${escEditor() ? `<div class="es-leg"><span>Toque num horário para marcar quem está nele.</span></div>` : ""}`;
  C.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { escSetorH = b.dataset.s; escVerHora(C); });
  C.querySelectorAll("[data-h]").forEach(b => b.onclick = () => escEditarHora(+b.dataset.d, +b.dataset.h));
}
const escSetorDe = p => { const c = {}; [1, 2, 3, 4, 5, 6].forEach(d => ((p.semana[d] || {}).s || []).forEach(x => c[x[2]] = (c[x[2]] || 0) + 1)); return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || "Loja"; };
/* --- linha do tempo do dia --- */
let escTlData = null;
function escVerTempo(C){
  const P = escPessoasDa(escLoja), H0 = 6, H1 = 23, span = (H1 - H0) * 60, pos = m => ((m - H0 * 60) / span * 100).toFixed(2) + "%";
  const dia = p => escTlData ? escDia(p, escTlData, ESC.regras) : (() => { const w = p.semana[escDiaTl]; return !w || w.folga ? { tipo: "folga", motivo: w && w.vazio ? "—" : "FOLGA" } : { tipo: "trab", s: w.s }; })();
  const R = P.map(p => ({ p, d: dia(p) }));
  const [a, b] = (() => { let x = 24, y = 0; R.forEach(r => (r.d.s || []).forEach(s => { x = Math.min(x, Math.floor(escMin(s[0]) / 60)); y = Math.max(y, Math.ceil(escMin(s[1]) / 60)); })); return x < y ? [x, y] : [7, 21]; })();
  const cob = Array.from({ length: H1 - H0 }, (_, i) => { const h = H0 + i; if (h < a || h >= b) return null; const m = h * 60 + 30; return R.filter(r => (r.d.s || []).some(s => escMin(s[0]) < m && escMin(s[1]) > m)).length; });
  const buracos = cob.map((n, i) => n === 0 ? `${H0 + i}h` : null).filter(Boolean);
  C.innerHTML = `<div class="es-lj">${[1, 2, 3, 4, 5, 6].map(d => `<button class="${!escTlData && escDiaTl === d ? "on" : ""}" data-td="${d}">${ESC_DIAS[d]}</button>`).join("")}
      <button class="${escTlData ? "on" : ""}" id="esTlDt">${svg("cal").replace("<svg", "<svg style='width:15px;height:15px;vertical-align:-3px'")} ${escTlData ? escDdMm(escTlData) + " " + ESC_DCURTO[new Date(escTlData + "T12:00:00").getDay()] : "Data"}</button></div>
    <div class="es-tl"><div class="in"><div class="reg">${Array.from({ length: (H1 - H0) / 2 + 1 }, (_, i) => H0 + i * 2).map(h => `<span style="left:${pos(h * 60)}">${h}h</span>`).join("")}</div>
    ${R.map(({ p, d }) => `<div class="ln"><b>${esc(p.apelido)}</b><div class="trilho" data-p="${esc(p.chave)}">${d.tipo === "trab"
      ? d.s.map((s, i) => `<div class="bar" style="left:${pos(escMin(s[0]))};width:calc(${pos(escMin(s[1]))} - ${pos(escMin(s[0]))});background:${ESC_SETOR_COR[s[2]] || "#D7141A"}">${s[0]}–${s[1]}</div>${i < d.s.length - 1 && s[1] !== d.s[i + 1][0] ? `<div class="itv" style="left:${pos(escMin(s[1]))};width:calc(${pos(escMin(d.s[i + 1][0]))} - ${pos(escMin(s[1]))})"></div>` : ""}`).join("")
      : `<span class="fg">${d.tipo === "dom_def" ? "DOMINGO · HORÁRIO A DEFINIR" : esc(String(d.motivo || "FOLGA").toUpperCase())}</span>`}</div></div>`).join("")}
    <div class="cob">${cob.map(n => `<i class="${n == null ? "fora" : n === 0 ? "zero" : n === 1 ? "um" : ""}">${n == null ? "" : n}</i>`).join("")}</div></div></div>
    <div class="es-leg"><span><i style="background:${ESC_SETOR_COR.Loja}"></i>Balcão</span><span><i style="background:${ESC_SETOR_COR.Online}"></i>Online</span><span><i style="background:${ESC_SETOR_COR["Depósito"]}"></i>Depósito</span><span><i style="background:#FFF0C2"></i>1 pessoa</span><span><i style="background:#FDE3E1"></i>ninguém</span></div>
    ${buracos.length ? `<div class="es-alerta">⚠️ Sem ninguém às ${buracos.join(", ")}.</div>` : ""}`;
  C.querySelectorAll("[data-td]").forEach(b => b.onclick = () => { escDiaTl = +b.dataset.td; escTlData = null; escVerTempo(C); });
  C.querySelector("#esTlDt").onclick = () => { const ov = folha(`<span class="tag y">Ver um dia do mês</span><div class="ex-f" style="margin-top:12px"><label>Data<input type="date" id="esDt" min="${ESC.mes}-01" max="${escDiasDoMes(ESC.mes).slice(-1)[0]}" value="${escTlData || escHojeISO()}"></label></div>
      <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="esDtX" style="font-size:15px;padding:12px">Semana padrão</button><button class="bigbtn btn-red" id="esDtOk" style="font-size:15px;padding:12px">Ver</button></div>`);
    ov.querySelector("#esDtX").onclick = () => { escTlData = null; ov.remove(); escVerTempo(C); };
    ov.querySelector("#esDtOk").onclick = () => { const v = ov.querySelector("#esDt").value; if (v){ escTlData = v; } ov.remove(); escVerTempo(C); }; };
  if (escEditor()) C.querySelectorAll(".trilho[data-p]").forEach(t => t.onclick = () => { const p = ESC.pessoas.find(x => x.chave === t.dataset.p); if (escTlData) escEditar(p, new Date(escTlData + "T12:00:00").getDay(), escTlData); else escEditar(p, escDiaTl); });
}
/* --- domingos --- */
function escVerDom(C){
  const P = escPessoasDa(escLoja), D = escDomingos(ESC.mes), hd = ((ESC.regras.domingo || {})[escLoja]) || null;
  C.innerHTML = `<div class="es-ped" style="margin-bottom:10px;display:flex;align-items:center;gap:10px"><span style="font-size:22px">🕘</span><div style="flex:1"><b>Horário do domingo — ${esc(escLoja)}</b><small>${hd ? escTurnoTxt(hd) : "Não definido: o funcionário vê “horário a confirmar”."}</small></div>${escEditor() ? `<button class="pd-foto" id="esHd" style="border:0;border-radius:12px;padding:8px 12px;font:800 13px inherit;font-family:inherit;cursor:pointer">${hd ? "Mudar" : "Definir"}</button>` : ""}</div>
    <div class="es-dom">${D.map(d => { const T = P.filter(p => p.datas[d] && p.datas[d].trab).sort((a, b) => a.apelido.localeCompare(b.apelido, "pt-BR", { sensitivity: "base" }));
      return `<div class="es-dc"><div class="d"><b>${escDdMm(d)}</b><small>domingo</small></div>
        <ul>${T.length ? T.map(p => { const fp = p.datas[d].fp; return `<li><span>${esc(p.apelido)}</span><small>${fp && fp !== "a definir" ? "folga " + ESC_DCURTO[new Date(fp + "T12:00:00").getDay()].toLowerCase() + " " + escDdMm(fp) : "folga a definir"}</small>${escEditor() ? `<button data-rm="${esc(p.chave)}" data-dd="${d}" aria-label="Tirar">${svg("xis")}</button>` : ""}</li>`; }).join("") : `<li><span style="color:var(--muted)">Ninguém escalado</span></li>`}</ul>
        ${escEditor() ? `<button class="add" data-add="${d}">+ Escalar pessoa</button>` : ""}</div>`; }).join("")}</div>`;
  const q = C.querySelector("#esHd"); if (q) q.onclick = () => escEditarSegs({ titulo: `Horário do domingo — ${escLoja}`, segs: hd || [["07:00", "12:00", "Loja"]], podeFolga: false, salvar: async segs => {
    ESC.regras.domingo = Object.assign({}, ESC.regras.domingo, { [escLoja]: segs }); await rpc("esc_salvar_regras", { p_token: SESSION.token, p_mes: ESC.mes, p_regras: ESC.regras }); escVerDom(C); } });
  C.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { const p = ESC.pessoas.find(x => x.chave === b.dataset.rm), d = b.dataset.dd, fp = p.datas[d] && p.datas[d].fp;
    confirmBox(`Tirar ${p.apelido} do domingo ${escDdMm(d)}?${fp && fp !== "a definir" ? " A folga do dia " + escDdMm(fp) + " também sai." : ""}`, async () => { delete p.datas[d]; if (fp && p.datas[fp] && p.datas[fp].folga) delete p.datas[fp]; await escSalvaP(p); escVerDom(C); }, { yes: "Tirar" }); });
  C.querySelectorAll("[data-add]").forEach(b => b.onclick = () => escAddDomingo(b.dataset.add, () => escVerDom(C)));
}
function escAddDomingo(d, cb){
  const P = escPessoasDa(escLoja).filter(p => !(p.datas[d] && p.datas[d].trab)).sort((a, b) => a.apelido.localeCompare(b.apelido, "pt-BR", { sensitivity: "base" })), sel = new Set();
  const ov = folha(`<span class="tag y">Domingo ${escDdMm(d)} — ${esc(escLoja)}</span>
    <div class="vf-sec">QUEM TRABALHA</div><div class="es-chk">${P.map(p => `<label><input type="checkbox" data-c="${esc(p.chave)}">${esc(p.apelido)}<small>${p.semana.fd ? "folga do domingo: " + ESC_DIAS[p.semana.fd].toLowerCase() : ""}</small></label>`).join("")}</div>
    <div class="vf-sec">FOLGA NA SEMANA</div><div id="esFp" class="es-seg-ed"><div class="mk-vazio2">Marque quem trabalha.</div></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="esNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="esOk" style="font-size:15px;padding:12px">Salvar</button></div>`);
  const sug = p => { if (!p.semana.fd) return ""; const x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + p.semana.fd); return escISO(x); };
  const pinta = () => { ov.querySelector("#esFp").innerHTML = sel.size ? [...sel].map(k => { const p = P.find(x => x.chave === k); return `<div class="l" style="grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)"><b style="font-size:14px">${esc(p.apelido)}</b><input type="date" data-fp="${esc(k)}" value="${sug(p)}"></div>`; }).join("") : `<div class="mk-vazio2">Marque quem trabalha.</div>`; };
  ov.querySelectorAll("[data-c]").forEach(c => c.onchange = () => { c.checked ? sel.add(c.dataset.c) : sel.delete(c.dataset.c); pinta(); });
  ov.querySelector("#esNo").onclick = () => ov.remove();
  ov.querySelector("#esOk").onclick = async () => { if (!sel.size) return toast("Marque quem trabalha.");
    try{ for (const k of sel){ const p = P.find(x => x.chave === k), fp = ov.querySelector(`[data-fp="${CSS.escape(k)}"]`).value;
        p.datas[d] = { trab: true, s: null, dom: true, fp: fp || "a definir" }; if (fp) p.datas[fp] = { folga: true, motivo: "Folga do domingo " + escDdMm(d) }; await escSalvaP(p); }
      ov.remove(); toast("Domingo salvo."); cb(); }catch(e){ toast(msgErro(e)); } };
}
/* --- pedidos de troca --- */
function escVerPed(C){
  const I = ESC.pedidos || [];
  C.innerHTML = I.length ? `<div class="ex-lista">${I.map(p => `<div class="es-ped"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>${p.tipo === "troca_folga" ? "🔁 Troca de folga" : p.tipo === "horario" ? "🕘 Mudança de horário" : "📝 Pedido"}</b><span class="es-st ${p.status}">${p.status}</span></div>
      <p>${esc(p.texto)}</p><small>${escEditor() ? esc(primeiroNome(p.autor || "")) + " · " + esc(p.loja || "") + " · " : ""}${quandoRel(p.criado_em)}${p.resposta ? " · resposta: " + esc(p.resposta) : ""}</small>
      ${escEditor() && p.status === "pendente" ? `<div class="pd-acoes"><button class="no" data-rec="${p.id}">Recusar</button><button class="pd-res" data-apr="${p.id}">${svg("ok")}Aprovar</button></div>` : ""}</div>`).join("")}</div>`
    : `<div class="ex-vazio">${svg("troca")}${escEditor() ? "Nenhum pedido de troca esperando." : "Você ainda não pediu trocas."}</div>`;
  const resp = (id, ok) => { const ov = folha(`<span class="tag y">${ok ? "Aprovar" : "Recusar"} pedido</span><div class="ex-f" style="margin-top:12px"><label>Resposta para o gerente (opcional)<textarea id="esRsp" maxlength="300" placeholder="${ok ? "Ex.: Feito, já troquei na escala" : "Ex.: Nessa semana não dá"}"></textarea></label></div>
      ${ok ? `<p style="font-size:12.5px;color:var(--muted);margin:8px 2px 0">Lembre de fazer a mudança na escala (Por pessoa ou Domingos).</p>` : ""}
      <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="esNo" style="font-size:15px;padding:12px">Voltar</button><button class="bigbtn btn-red" id="esOk" style="font-size:15px;padding:12px;${ok ? "background:#118A3E" : ""}">${ok ? "Aprovar" : "Recusar"}</button></div>`);
    ov.querySelector("#esNo").onclick = () => ov.remove();
    ov.querySelector("#esOk").onclick = async () => { try{ await rpc("esc_responder", { p_token: SESSION.token, p_id: id, p_aprovar: ok, p_resposta: ov.querySelector("#esRsp").value }); ov.remove(); ESC.pedidos = ESC.pedidos.filter(x => x.id !== id); toast(ok ? "Pedido aprovado." : "Pedido recusado."); desenhaEsc(); }catch(e){ toast(msgErro(e)); } }; };
  C.querySelectorAll("[data-apr]").forEach(b => b.onclick = () => resp(+b.dataset.apr, true));
  C.querySelectorAll("[data-rec]").forEach(b => b.onclick = () => resp(+b.dataset.rec, false));
}
function escPedirTroca(){
  const P = escPessoasDa(escLoja);
  const ov = folha(`<span class="tag y">Pedir troca para o Pedro</span>
    <div class="vf-sec">O QUE PRECISA</div><div class="pd-seg" id="esTp"><button data-t="troca_folga" class="on">🔁 Trocar folga</button><button data-t="horario">🕘 Mudar horário</button></div>
    <div class="ex-f" style="margin-top:12px"><label>Quem<select id="esQm"><option value="">Escolha</option>${P.map(p => `<option>${esc(p.apelido)}</option>`).join("")}</select></label>
    <label>Data<input type="date" id="esQd" min="${escHojeISO()}"></label>
    <label>Explique *<textarea id="esQt" maxlength="500" placeholder="Ex.: Laiane folga na quarta 16/12 em vez de quinta 17/12 (consulta médica)"></textarea></label></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="esNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="esOk" style="font-size:15px;padding:12px">${svg("enviar")}Enviar</button></div>`);
  let tipo = "troca_folga";
  ov.querySelectorAll("#esTp button").forEach(b => b.onclick = () => { tipo = b.dataset.t; ov.querySelectorAll("#esTp button").forEach(x => x.classList.toggle("on", x === b)); });
  ov.querySelector("#esNo").onclick = () => ov.remove();
  ov.querySelector("#esOk").onclick = async () => { const qm = ov.querySelector("#esQm").value, dt = ov.querySelector("#esQd").value, tx = ov.querySelector("#esQt").value.trim();
    if (tx.length < 5) return toast("Explique o que precisa mudar.");
    const texto = [qm, dt ? "dia " + escDdMm(dt) : "", tx].filter(Boolean).join(" — ");
    try{ await rpc("esc_pedir", { p_token: SESSION.token, p_mes: ESC.mes, p_tipo: tipo, p_texto: texto, p_dados: { pessoa: qm, data: dt } });
      ov.remove(); toast("Pedido enviado para o Pedro."); await carregaEsc(ESC.mes); escAba = "ped"; desenhaEsc(); }catch(e){ toast(msgErro(e)); } };
}

/* ----- edição ----- */
async function escSalvaP(p){
  const o = { chave: p.chave, loja: p.loja, apelido: p.apelido, colaborador_id: p.colaborador_id || null, ordem: p.ordem, semana: p.semana, datas: p.datas };
  await rpc("esc_salvar_pessoa", { p_token: SESSION.token, p_mes: ESC.mes, p_pessoa: o });
}
/* folha genérica de turnos: {titulo, segs, podeFolga, folga, escopo:{iso}, salvar(segs|null, escopo)} */
function escEditarSegs(o){
  let segs = (o.segs || []).map(x => x.slice()), folga = !!o.folga, soData = false;
  const ov = folha(`<span class="tag y">${esc(o.titulo)}</span>
    ${o.podeFolga ? `<div class="pd-seg" id="esFg" style="margin-top:14px"><button data-f="0">Trabalha</button><button data-f="1">Folga</button></div>` : ""}
    <div id="esSg" style="margin-top:12px"></div>
    ${o.escopo ? `<div class="vf-sec">VALE PARA</div><div class="pd-seg" id="esEsc"><button data-e="0" class="on">Toda ${ESC_DIAS[o.escopo.wd].toLowerCase()}</button><button data-e="1">Só ${escDdMm(o.escopo.iso || "")}</button></div>
      <div class="ex-f" id="esEscD" style="display:none;margin-top:8px"><label>Data<input type="date" id="esEscDt" value="${o.escopo.iso || ""}" min="${ESC.mes}-01" max="${escDiasDoMes(ESC.mes).slice(-1)[0]}"></label></div>` : ""}
    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="esNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="esOk" style="font-size:15px;padding:12px">Salvar</button></div>`);
  const q = s => ov.querySelector(s);
  const pinta = () => {
    if (o.podeFolga) q("#esFg").querySelectorAll("button").forEach(b => b.classList.toggle("on", (b.dataset.f === "1") === folga));
    if (folga){ q("#esSg").innerHTML = `<div class="mk-vazio2">Dia de folga.</div>`; return; }
    const t = segs.reduce((a, x) => a + Math.max(0, escMin(x[1]) - escMin(x[0])), 0);
    q("#esSg").innerHTML = `<div class="es-seg-ed">${segs.map((x, i) => `<div class="l"><input type="time" value="${x[0]}" data-i="${i}" data-k="0"><input type="time" value="${x[1]}" data-i="${i}" data-k="1">
        <select data-i="${i}" data-k="2">${["Loja", "Online", "Depósito", "Entrega", "Serviços gerais"].map(s => `<option value="${s}" ${x[2] === s ? "selected" : ""}>${s === "Loja" ? "Balcão" : s === "Entrega" ? "Entrega (moto)" : s === "Serviços gerais" ? "Aux. serviços gerais" : s}</option>`).join("")}</select><button data-x="${i}" aria-label="Tirar turno">${svg("xis")}</button></div>`).join("")}</div>
      <button class="es-dc add" id="esAdd" style="display:block;border:1.5px dashed #D8D2C9;background:none;border-radius:12px;padding:9px;font:800 13px inherit;font-family:inherit;color:var(--ink);cursor:pointer;width:100%;margin-top:8px">+ Turno</button>
      <div class="es-tot"><span>Entrada → saída, com intervalo</span><b class="${t !== ESC_JORNADA ? "ruim" : ""}">${escDur(t)}${t !== ESC_JORNADA ? " (jornada é 8h)" : " ✓"}</b></div>`;
    q("#esSg").querySelectorAll("[data-i]").forEach(el => el.onchange = () => { segs[+el.dataset.i][+el.dataset.k] = el.value; pinta(); });
    q("#esSg").querySelectorAll("[data-x]").forEach(b => b.onclick = () => { segs.splice(+b.dataset.x, 1); pinta(); });
    q("#esAdd").onclick = () => { const u = segs[segs.length - 1]; segs.push(u ? [escHM(escMin(u[1]) + 60), escHM(Math.min(escMin(u[1]) + 300, 1380)), u[2]] : ["08:00", "12:00", "Loja"]); pinta(); };
  };
  if (o.podeFolga) q("#esFg").querySelectorAll("button").forEach(b => b.onclick = () => { folga = b.dataset.f === "1"; if (!folga && !segs.length) segs = [["07:00", "11:00", "Loja"], ["14:00", "18:00", "Loja"]]; pinta(); });
  if (o.escopo) q("#esEsc").querySelectorAll("button").forEach(b => b.onclick = () => { soData = b.dataset.e === "1"; q("#esEsc").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); q("#esEscD").style.display = soData ? "" : "none"; });
  q("#esNo").onclick = () => ov.remove();
  q("#esOk").onclick = async () => {
    if (!folga){ segs.sort((a, b) => escMin(a[0]) - escMin(b[0])); if (!segs.length) return toast("Coloque pelo menos um turno ou marque folga.");
      if (segs.some(x => escMin(x[1]) <= escMin(x[0]))) return toast("Tem turno com a saída antes da entrada."); }
    const dt = soData ? q("#esEscDt").value : null; if (soData && !dt) return toast("Escolha a data.");
    try{ await o.salvar(folga ? null : segs, dt); ov.remove(); toast("Escala salva."); }catch(e){ toast(msgErro(e)); }
  };
  pinta();
}
function escEditar(p, wd, iso){
  if (!escEditor() || !p) return;
  const x = iso && p.datas[iso], w = p.semana[wd] || { folga: true };
  const base = x ? (x.folga ? { folga: true } : { s: x.s || (ESC.regras.domingo || {})[p.loja] || [] }) : w;
  escEditarSegs({ titulo: `${p.apelido} · ${iso ? ESC_DIAS[wd] + " " + escDdMm(iso) : ESC_DIAS[wd]}`, segs: base.s || [], folga: !!base.folga, podeFolga: true,
    escopo: wd === 0 ? null : { wd, iso: iso || escProxDia(wd) },
    salvar: async (segs, dt) => {
      const alvo = iso && !dt && wd === 0 ? iso : dt;
      if (alvo){ p.datas[alvo] = segs ? { trab: true, s: segs, dom: new Date(alvo + "T12:00:00").getDay() === 0 } : { folga: true, motivo: "Folga" }; }
      else p.semana[wd] = segs ? { s: segs, r: "manual" } : { folga: true };
      await escSalvaP(p); desenhaEsc();
    } });
}
function escProxDia(wd){ const D = escDiasDoMes(ESC.mes), h = escHojeISO(); return D.find(d => d >= h && new Date(d + "T12:00:00").getDay() === wd) || D.find(d => new Date(d + "T12:00:00").getDay() === wd); }
/* marcar quem está num horário (grade por horário) */
function escEditarHora(wd, h){
  const P = escPessoasDa(escLoja), setor = escSetorH;
  const tem = p => { const H = escHorasDe((p.semana[wd] || {}).s)[setor]; return !!(H && H.has(h)); };
  const ov = folha(`<span class="tag y">${ESC_DIAS[wd]} · ${h}h às ${h + 1}h${setor !== "Loja" ? " · " + setor : ""}</span>
    <div class="es-chk" style="margin-top:12px">${P.map(p => `<label><input type="checkbox" data-c="${esc(p.chave)}" ${tem(p) ? "checked" : ""}>${esc(p.apelido)}<small>${(p.semana[wd] || {}).folga ? "folga" : escTurnoTxt((p.semana[wd] || {}).s)}</small></label>`).join("")}</div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="esNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="esOk" style="font-size:15px;padding:12px">Salvar</button></div>`);
  ov.querySelector("#esNo").onclick = () => ov.remove();
  ov.querySelector("#esOk").onclick = async () => {
    const mud = [];
    ov.querySelectorAll("[data-c]").forEach(c => { const p = P.find(x => x.chave === c.dataset.c); if (c.checked !== tem(p)) mud.push([p, c.checked]); });
    if (!mud.length){ ov.remove(); return; }
    // horas cheias de todo mundo do dia, com a mudança
    const HH = new Map(P.map(p => [p, escHorasDe((p.semana[wd] || {}).s)]));
    mud.forEach(([p, on]) => { const H = HH.get(p); H[setor] = H[setor] || new Set(); on ? H[setor].add(h) : H[setor].delete(h); });
    const grupo = s => s === "Depósito" ? "dep" : "loja", lim = {};
    HH.forEach(H => Object.entries(H).forEach(([s, set]) => { if (!set.size) return; const g = grupo(s), a = Math.min(...set), b = Math.max(...set) + 1; lim[g] = lim[g] ? [Math.min(lim[g][0], a), Math.max(lim[g][1], b)] : [a, b]; }));
    try{
      for (const [p] of mud){ const H = HH.get(p); Object.keys(H).forEach(k => { if (!H[k].size) delete H[k]; });
        p.semana[wd] = Object.keys(H).length ? escMontaSegs(H, lim[H["Depósito"] ? "dep" : "loja"] || [0, 99]) : { folga: true }; await escSalvaP(p); }
      ov.remove(); toast("Horário salvo."); desenhaEsc();
    }catch(e){ toast(msgErro(e)); }
  };
}
/* ----- importar a planilha (.md) ----- */
function escImportar(){
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".md,.txt,text/markdown,text/plain";
  inp.onchange = async () => {
    const f = inp.files[0]; if (!f) return;
    const txt = await f.text();
    const mt = txt.match(/hor[aá]rios?\s+de\s+([a-zç]+)\s+(\d{4})/i); let mes = ESC.mes;
    if (mt){ const i = MESES.findIndex(m => escNorm(m) === escNorm(mt[1])); if (i >= 0) mes = mt[2] + "-" + String(i + 1).padStart(2, "0"); }
    const [a, m] = mes.split("-").map(Number);
    const R = escLerPlanilha(txt, a, m);
    if (!R.pessoas.length) return toast("Não achei nenhuma tabela de horários nesse arquivo.");
    let cols = ESC.colaboradores || [];
    escVincular(R.pessoas, cols, Object.fromEntries(Object.entries(ESC.apelidos || {}).map(([k, v]) => [k, v])));
    const lojas = [...new Set(R.pessoas.map(p => p.loja))], ok = R.pessoas.filter(p => p.colaborador_id).length, jaTem = (ESC.meses || []).includes(mes);
    const ov = folha(`<span class="tag y">Importar escala</span>
      <div class="es-ped" style="margin-top:12px;background:var(--bg)"><b>${escMesNome(mes)}</b><p>${R.pessoas.length} pessoas em ${lojas.length} lojas: ${lojas.map(esc).join(", ")}.</p>
      <small>${ok} ligadas ao cadastro do app${R.pessoas.length - ok ? ` · <b style="color:#B34700">${R.pessoas.length - ok} para conferir</b>` : ""}</small></div>
      ${R.avisos.length ? `<div class="es-alerta">${R.avisos.map(esc).join("<br>")}</div>` : ""}
      <div class="es-alerta">🕘 A planilha não traz o horário dos domingos. Depois de importar, defina na aba <b>Domingos</b> de cada loja.</div>
      ${jaTem ? `<div class="es-alerta" style="background:#FDE3E1;color:#A50E13">Já existe escala de ${escMesNome(mes)}. Importar substitui a escala inteira do mês.</div>` : ""}
      <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="esNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="esOk" style="font-size:15px;padding:12px">Importar</button></div>`);
    ov.querySelector("#esNo").onclick = () => ov.remove();
    ov.querySelector("#esOk").onclick = async () => { const b = ov.querySelector("#esOk"); b.disabled = true;
      try{ await rpc("esc_salvar_mes", { p_token: SESSION.token, p_mes: mes, p_pessoas: R.pessoas.map(p => ({ chave: p.chave, loja: p.loja, apelido: p.apelido, colaborador_id: p.colaborador_id, ordem: p.ordem, semana: p.semana, datas: p.datas })),
          p_notas: R.notas, p_regras: (mes === ESC.mes ? ESC.regras : {}) || {}, p_fonte: f.name });
        ov.remove(); toast("Escala importada ✅"); await carregaEsc(mes); escAba = "pessoa"; desenhaEsc(); if (escSemVinculo().length) setTimeout(escVincularFolha, 500); }
      catch(e){ b.disabled = false; toast(msgErro(e)); } };
  };
  inp.click();
}
/* ----- ligar o nome da planilha ao cadastro ----- */
function escVincularFolha(){
  const P = ESC.pessoas.slice().sort((a, b) => (!!a.colaborador_id - !!b.colaborador_id) || a.ordem - b.ordem), C = ESC.colaboradores || [];
  const lojaOk = (a, b) => escNorm(a).split(" ")[0] === escNorm(b).split(" ")[0];
  const ov = folha(`<span class="tag y">Nomes da escala</span><p style="font-size:13px;color:var(--muted);margin:10px 2px">Ligue cada nome da planilha ao cadastro do app. Assim cada um vê a própria escala. O app lembra para os próximos meses.</p>
    <div class="es-vin">${P.map(p => `<div class="l ${p.colaborador_id ? "" : "falta"}"><div><b>${esc(p.apelido)}</b><small>${esc(p.loja)}</small></div>
      <select data-c="${esc(p.chave)}"><option value="">— não está no app —</option>${C.filter(c => lojaOk(c.loja, p.loja)).concat(C.filter(c => !lojaOk(c.loja, p.loja) && c.id === p.colaborador_id)).map(c => `<option value="${c.id}" ${c.id === p.colaborador_id ? "selected" : ""}>${esc(c.nome)} (${esc(c.usuario)})</option>`).join("")}
      <optgroup label="Outras lojas">${C.filter(c => !lojaOk(c.loja, p.loja) && c.id !== p.colaborador_id).map(c => `<option value="${c.id}">${esc(c.nome)} · ${esc(c.loja)}</option>`).join("")}</optgroup></select></div>`).join("")}</div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-red" id="esOk" style="font-size:15px;padding:12px">Pronto</button></div>`);
  ov.querySelectorAll("[data-c]").forEach(s => s.onchange = async () => { const p = ESC.pessoas.find(x => x.chave === s.dataset.c); p.colaborador_id = s.value ? +s.value : null;
    s.closest(".l").classList.toggle("falta", !p.colaborador_id); try{ await escSalvaP(p); }catch(e){ toast(msgErro(e)); } });
  ov.querySelector("#esOk").onclick = () => { ov.remove(); desenhaEsc(); };
}
/* ----- funcionário: saudação, linha do tempo do dia e “já bateu o ponto?” ----- */
const LS_PONTO = "fmp_ponto";
async function carregaEscHome(){
  if (!SESSION) return;
  const m = escMesHoje();
  try{ ESCMINHA = await rpc("esc_minha", { p_token: SESSION.token, p_mes: m }); ESCMINHA.mes = m; }catch(e){ ESCMINHA = null; }
  if (ESCMINHA && ESCMINHA.linhas && ESCMINHA.linhas.length) await carregaPontoMeu(true);
  pintaEscHome();
}
const escMinhaLinha = () => ESCMINHA && ESCMINHA.linhas && ESCMINHA.linhas[0] ? Object.assign({ loja: ESCMINHA.linhas[0].loja }, ESCMINHA.linhas[0]) : null;
function escMeuDia(iso){ const p = escMinhaLinha(); if (!p) return null; return escDia(p, iso, ESCMINHA.regras || {}); }
function escProxTrabalho(iso){ for (let i = 1; i <= 8; i++){ const x = new Date(iso + "T12:00:00"); x.setDate(x.getDate() + i); const k = escISO(x); if (k.slice(0, 7) !== ESCMINHA.mes) return null; const d = escMeuDia(k); if (d && d.tipo !== "folga") return [k, d]; } return null; }
function pintaEscHome(){
  let el = document.getElementById("hEsc");
  if (!el){ el = document.createElement("div"); el.id = "hEsc"; const ola = document.querySelector("#viewHome .h-ola"); if (ola) ola.after(el); else return; }
  const hoje = escHojeISO(), d = escMeuDia(hoje);
  if (!SESSION || !d){ el.innerHTML = ""; return; }
  const nome = primeiroNome(SESSION.nome || ""), agora = escAgoraMin();
  let msg = "", tl = "", ponto = "";
  if (d.tipo === "folga"){
    const px = escProxTrabalho(hoje);
    msg = `Olá, <b>${esc(nome)}</b>! Hoje é seu <b>dia de folga</b>. Bom descanso 😊${px ? `<br><span style="font-size:13.5px;color:var(--muted);font-weight:600">Próximo dia: ${ESC_DIAS[new Date(px[0] + "T12:00:00").getDay()].toLowerCase()} ${escDdMm(px[0])}${px[1].s ? ", às " + px[1].s[0][0] : ""}.</span>` : ""}`;
  } else if (d.tipo === "dom_def"){
    msg = `Olá, <b>${esc(nome)}</b>! Hoje você trabalha no <b>domingo</b>. O horário ainda vai ser confirmado pelo Pedro.`;
  } else {
    const M = escMarcos(d.s).map(x => Object.assign(x, { m: escMin(x.h) }));
    const prox = M.find(x => x.m > agora), ult = [...M].reverse().find(x => x.m <= agora);
    if (!ult) msg = `Olá, <b>${esc(nome)}</b>! Hoje sua escala começa às <b>${M[0].h}</b>.${ptDisp() ? "" : " Não esqueça de bater seu ponto."}`;
    else if (!prox) msg = `Olá, <b>${esc(nome)}</b>! Seu expediente de hoje acabou às ${M[M.length - 1].h}. Até a próxima! 👋`;
    else { const falta = prox.m - agora, txt = { Intervalo: "seu intervalo", Volta: "voltar do intervalo", "Saída": "sua saída" }[prox.k] || prox.k.toLowerCase();
      msg = falta <= 10 ? `Olá, <b>${esc(nome)}</b>! Faltam <b>${falta} ${falta === 1 ? "minuto" : "minutos"}</b> para ${txt}.${ptDisp() ? "" : " Não esqueça de bater seu ponto."}`
        : ult.k === "Intervalo" ? `Olá, <b>${esc(nome)}</b>! Você está no intervalo. A volta é às <b>${prox.h}</b>.`
        : `Olá, <b>${esc(nome)}</b>! ${prox.k === "Saída" ? "Sua saída é" : prox.k === "Intervalo" ? "Seu intervalo é" : "Sua entrada é"} às <b>${prox.h}</b>.`; }
    const BT = ptBatidasDia(hoje);
    if (ptDisp()) tl = `<div class="tl">${M.map(x => `<div class="${x === prox ? "ag" : x.m <= agora ? "ok" : ""}"><i></i><b>${x.h}</b>${x.k}</div>`).join("")}</div>`; else tl = `<div class="tl">${M.map(x => { const bt = BT[ptTipoDe(x.k)]; return `<div class="${bt ? "ok" : x.m + 10 <= agora ? "falta" : x === prox ? "ag" : ""}"><i></i><b>${x.h}</b>${x.k}${bt ? `<em>bateu ${bt.hm}</em>` : x.m + 10 <= agora ? `<em class="f">não bateu</em>` : ""}</div>`; }).join("")}</div>`;
    // pergunta do ponto: do marco até 20 min depois, se ainda não respondeu
    ponto = ptHomeHtml(M, agora);
  }
  if (d.tipo !== "trab") ponto = ptHomeHtml(null, agora);
  el.innerHTML = `<div class="es-home ${d.tipo === "folga" ? "folga" : ""}"><div class="msg">${msg}</div>${tl}${ponto}<button class="ver" id="esMinha">${svg("cal")}Ver minha escala e meu ponto</button></div>`;
  ptLigaHome(el);
  el.querySelector("#esMinha").onclick = escMinhaFolha;
}
async function escMinhaFolha(){
  if (!ESCMINHA) await carregaEscHome();
  await carregaPontoMeu(true);
  const p = escMinhaLinha();
  if (!p) return folha(`<span class="tag y">Minha escala</span><div class="ex-vazio" style="margin-top:12px">${svg("cal")}Sua escala deste mês ainda não está no app.<br><small>Fale com o Pedro.</small></div>`);
  const hoje = escHojeISO();
  folha(`<span class="tag y">Minha escala e ponto · ${escMesNome(ESCMINHA.mes)}</span><p style="margin:8px 2px 10px;color:var(--muted);font-size:13px">${esc(p.loja)} · jornada de 8h por dia</p>
    <div class="es-mm">${escDiasDoMes(ESCMINHA.mes).map(iso => { const d = escDia(p, iso, ESCMINHA.regras || {}), wd = new Date(iso + "T12:00:00").getDay();
      return `<div class="${iso === hoje ? "hoje" : ""} ${d.tipo !== "trab" ? "fg" : ""}"><b>${ESC_DCURTO[wd]} ${escDdMm(iso)}</b><span>${d.tipo === "trab" ? d.s.map(x => `${x[0]}–${x[1]}`).join(" · ") : d.tipo === "dom_def" ? "Domingo · horário a confirmar" : (wd === 0 ? "—" : esc(d.motivo === "Folga da semana" ? "Folga" : d.motivo))}${ptMiniDia(iso)}</span></div>`; }).join("")}</div>`,
    ov => { const h = ov.querySelector(".es-mm .hoje"); if (h) setTimeout(() => h.scrollIntoView({ block: "center" }), 50); });
}
/* ----- menu, sidebar, navegação ----- */
const itensMenuEs = itensMenu;
itensMenu = function(){ const I = itensMenuEs(), i = I.findIndex(x => x[0] === "pend"); I.splice(i < 0 ? I.length : i, 0, ["escala", "relogio", FUN.escala ? "Escala de trabalho" : FUN.gerente ? "Escala da loja" : "Minha escala"]); return I; };
const gruposDeskEs = gruposDesk;
gruposDesk = function(){ const G = gruposDeskEs(), a = G.find(g => g.k === "menu"); if (a){ const i = a.it.findIndex(x => x[0] === "pend"); a.it.splice(i < 0 ? a.it.length : i, 0, ["escala", "relogio", FUN.escala ? "Escala de trabalho" : FUN.gerente ? "Escala da loja" : "Minha escala"]); } return G; };
const marcadoDeskEs = marcadoDesk;
marcadoDesk = function(){ return atual === "viewEscala" ? "escala" : marcadoDeskEs(); };
const irParaEs = irPara;
irPara = function(dest){ if (dest === "escala"){ fechaGaveta(); setTimeout(() => abreEscala(), 180); return; } return irParaEs(dest); };
const carregaFunEs = carregaFun;
let escFunPromessa = null;
carregaFun = function(){ if (escFunPromessa) return escFunPromessa; escFunPromessa = carregaFunEs().then(r => { setTimeout(() => { escFunPromessa = null; }, 20000); if (SESSION){ carregaPend(); carregaEscHome(); } return r; }); return escFunPromessa; };
setInterval(() => { if (SESSION && atual === "viewHome" && document.visibilityState === "visible") pintaEscHome(); }, 30000);

/* ----- PDFs A4 da escala (jsPDF, carregado só quando precisa) ----- */
const ESC_JSPDF = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
const ESC_PDF_MODS = [
  ["loja", "Quadro da loja", "Paisagem · pessoas × dias da semana, com os domingos", '<rect x="1" y="6" width="56" height="34" rx="3" fill="#fff" stroke="#D8D2C9"/><rect x="1" y="6" width="56" height="7" rx="3" fill="#D7141A"/><path d="M4 18h50M4 23h50M4 28h50M4 33h50M14 15v22M24 15v22M34 15v22M44 15v22" stroke="#D8D2C9"/>'],
  ["ficha", "Ficha individual", "Retrato · uma página por funcionário, com o calendário do mês", '<rect x="15" y="1" width="28" height="40" rx="3" fill="#fff" stroke="#D8D2C9"/><rect x="15" y="1" width="28" height="7" rx="3" fill="#D7141A"/><path d="M19 12h14M19 16h20M19 21h20M19 25h20M19 29h20M19 33h20" stroke="#D8D2C9"/>'],
  ["hora", "Quadro por horário", "Paisagem · o formato atual da planilha, quem está em cada hora", '<rect x="1" y="6" width="56" height="34" rx="3" fill="#fff" stroke="#D8D2C9"/><rect x="1" y="6" width="56" height="7" rx="3" fill="#D7141A"/><rect x="5" y="16" width="8" height="3" rx="1" fill="#FFD400"/><rect x="5" y="21" width="8" height="3" rx="1" fill="#FFD400"/><rect x="5" y="26" width="8" height="3" rx="1" fill="#FFD400"/><path d="M16 17.5h36M16 22.5h36M16 27.5h36M16 32.5h36" stroke="#D8D2C9" stroke-dasharray="3 2"/>'],
  ["dom", "Calendário dos domingos", "Retrato · quem trabalha em cada domingo e a folga na semana", '<rect x="15" y="1" width="28" height="40" rx="3" fill="#fff" stroke="#D8D2C9"/><rect x="15" y="1" width="28" height="7" rx="3" fill="#D7141A"/><rect x="18" y="11" width="10" height="9" rx="2" fill="#FFF6CC"/><rect x="30" y="11" width="10" height="9" rx="2" fill="#FFF6CC"/><rect x="18" y="23" width="10" height="9" rx="2" fill="#FFF6CC"/><rect x="30" y="23" width="10" height="9" rx="2" fill="#FFF6CC"/>']
];
function escPdfFolha(){
  let mod = "loja", loja = escLoja, quem = "";
  const L = escEditor() ? escLojasDe() : [escLoja];
  const ov = folha(`<span class="tag y">Gerar PDF (A4)</span>
    <div class="vf-sec">MODELO</div><div class="es-mods">${ESC_PDF_MODS.map(([k, t, d, ic]) => `<button data-m="${k}"><svg class="mini" viewBox="0 0 58 42">${ic}</svg><span><b>${t}</b><small>${d}</small></span></button>`).join("")}</div>
    <div class="vf-sec">LOJA</div><div class="es-lj" id="pfL">${(L.length > 1 ? ["Todas"] : []).concat(L).map(l => `<button data-l="${esc(l)}">${esc(l)}</button>`).join("")}</div>
    <div id="pfQ" class="ex-f"></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="pfNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="pfOk" style="font-size:15px;padding:12px">${svg("pdf")}Gerar PDF</button></div>`);
  const pinta = () => {
    ov.querySelectorAll("[data-m]").forEach(b => b.classList.toggle("on", b.dataset.m === mod));
    ov.querySelectorAll("[data-l]").forEach(b => b.classList.toggle("on", b.dataset.l === loja));
    ov.querySelector("#pfQ").innerHTML = mod === "ficha" && loja !== "Todas" ? `<label>Funcionário<select id="pfP"><option value="">Todos da loja (uma página cada)</option>${escPessoasDa(loja).map(p => `<option value="${esc(p.chave)}" ${quem === p.chave ? "selected" : ""}>${esc(p.apelido)}</option>`).join("")}</select></label>` : "";
    const s = ov.querySelector("#pfP"); if (s) s.onchange = () => quem = s.value;
  };
  ov.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mod = b.dataset.m; pinta(); });
  ov.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { loja = b.dataset.l; quem = ""; pinta(); });
  ov.querySelector("#pfNo").onclick = () => ov.remove();
  ov.querySelector("#pfOk").onclick = async () => { const b = ov.querySelector("#pfOk"); b.disabled = true; b.lastChild.textContent = "Gerando…";
    try{ const { blob, nome } = await escGerarPdf(mod, loja === "Todas" ? L : [loja], quem); ov.remove(); await escEntregaPdf(blob, nome); }
    catch(e){ b.disabled = false; b.lastChild.textContent = "Gerar PDF"; toast("Não consegui gerar o PDF. " + (e && e.message || "")); } };
  pinta();
}
async function escEntregaPdf(blob, nome){
  if (typeof appNativo === "function" && appNativo()){
    const b64 = await new Promise((ok, err) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1]); f.onerror = err; f.readAsDataURL(blob); });
    const P = window.Capacitor.Plugins, w = await P.Filesystem.writeFile({ path: nome, data: b64, directory: "CACHE" });
    await P.Share.share({ title: nome, files: [w.uri], dialogTitle: "Enviar ou imprimir a escala" }); return;
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000);
  toast("PDF baixado.");
}
function escLogoPng(){
  const im = document.querySelector("header .logoimg"); if (!im || !im.naturalWidth) return null;
  const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext("2d").drawImage(im, 0, 0);
  try{ return { src: c.toDataURL("image/png"), r: im.naturalWidth / im.naturalHeight }; }catch(e){ return null; }
}
const PDFC = { ink: [28, 28, 34], mut: [110, 110, 120], red: [215, 20, 26], yel: [255, 212, 0], soft: [246, 244, 240], line: [226, 222, 214], folga: [236, 233, 227], dom: [255, 246, 204], blue: [37, 99, 235], green: [17, 138, 62] };
const escPdfTxt = s => String(s == null ? "" : s).replace(/[–—\u2212]/g, "-").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[^\x00-\xFF]/g, "");
async function escGerarPdf(mod, lojas, quem){
  if (!window.jspdf) await loadScript(ESC_JSPDF);
  const { jsPDF } = window.jspdf, paisagem = mod === "loja" || mod === "hora";
  const doc = new jsPDF({ orientation: paisagem ? "landscape" : "portrait", unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), logo = escLogoPng();
  const T = (s, x, y, o) => doc.text(escPdfTxt(s), x, y, o);
  const cor = (k, tipo) => { const c = PDFC[k] || k; tipo === "f" ? doc.setFillColor(...c) : tipo === "d" ? doc.setDrawColor(...c) : doc.setTextColor(...c); };
  const fonte = (tam, peso) => { doc.setFont("helvetica", peso || "normal"); doc.setFontSize(tam); };
  let primeira = true;
  const pagina = (titulo, sub) => {
    if (!primeira) doc.addPage(); primeira = false;
    cor("red", "f"); doc.rect(0, 0, W, 24, "F"); cor("yel", "f"); doc.rect(0, 24, W, 1.4, "F");
    if (logo) doc.addImage(logo.src, "PNG", 10, 5, 14 * logo.r, 14); else { cor([255, 255, 255]); fonte(15, "bold"); T("Farmácia Mais Popular", 10, 15); }
    cor([255, 255, 255]); fonte(16, "bold"); T(titulo, W - 10, 12, { align: "right" }); fonte(10); T(sub, W - 10, 18.5, { align: "right" });
    cor("mut"); fonte(7.5);
    T("Jornada diária de 8 horas.", 10, H - 6);
    T(`Gerado em ${new Date().toLocaleDateString("pt-BR")} pelo app da Farmácia Mais Popular`, W - 10, H - 6, { align: "right" });
    return 32;
  };
  const mesTxt = escMesNome(ESC.mes);
  const turno = s => s.map(x => `${x[0]} - ${x[1]}`);
  const setorTag = s => { const S = [...new Set(s.map(x => x[2]))].filter(x => x !== "Loja"); return S.length ? S.join("/").toUpperCase() : ""; };
  const doms = escDomingos(ESC.mes);
  if (mod === "loja") for (const loja of lojas){
    const P = escPessoasDa(loja); if (!P.length) continue;
    let y = pagina("ESCALA DE TRABALHO", `Filial ${loja} · ${mesTxt}`);
    const x0 = 10, wN = 40, wD = 31, wDom = W - 20 - wN - wD * 6, cols = [wN, ...Array(6).fill(wD), wDom];
    const hCab = 9, disp = H - y - 14 - hCab;
    const linhas = P.map(p => Math.max(2, ...[1, 2, 3, 4, 5, 6].map(d => { const w = p.semana[d] || {}; return w.s ? w.s.length + (setorTag(w.s) ? 1 : 0) : 1; }), doms.filter(d => p.datas[d] && p.datas[d].trab).length));
    const lh = Math.min(5.2, (disp - P.length * 3) / linhas.reduce((a, b) => a + b, 0)), fs = Math.max(6.5, Math.min(9.5, lh * 2.1));
    cor("ink", "f"); doc.roundedRect(x0, y, W - 20, hCab, 2, 2, "F"); doc.rect(x0, y + 4, W - 20, hCab - 4, "F");
    cor([255, 255, 255]); fonte(8.5, "bold");
    let cx = x0; ["FUNCIONÁRIO", ...[1, 2, 3, 4, 5, 6].map(d => ESC_DIAS[d].toUpperCase()), "DOMINGOS"].forEach((t, i) => { T(t, i === 0 ? cx + 3 : cx + cols[i] / 2, y + 6, i === 0 ? {} : { align: "center" }); cx += cols[i]; });
    y += hCab;
    P.forEach((p, ri) => {
      const rh = linhas[ri] * lh + 3;
      if (ri % 2){ cor("soft", "f"); doc.rect(x0, y, W - 20, rh, "F"); }
      cor("ink"); fonte(fs + .6, "bold"); T(p.apelido, x0 + 3, y + rh / 2 + 1.2);
      let cx = x0 + wN;
      [1, 2, 3, 4, 5, 6].forEach(d => { const w = p.semana[d] || {};
        if (!w.s){ cor("folga", "f"); doc.roundedRect(cx + 1.2, y + 1, wD - 2.4, rh - 2, 1.5, 1.5, "F"); cor("mut"); fonte(fs - .5, "bold"); T(w.vazio ? "-" : "FOLGA", cx + wD / 2, y + rh / 2 + 1.2, { align: "center" }); }
        else { const L = turno(w.s), tg = setorTag(w.s), tot = L.length + (tg ? 1 : 0); let ty = y + rh / 2 - (tot - 1) * lh / 2 + 1.2;
          cor("ink"); fonte(fs); L.forEach(t => { T(t, cx + wD / 2, ty, { align: "center" }); ty += lh; });
          if (tg){ cor(tg.startsWith("ONLINE") ? "blue" : "green"); fonte(fs - 1.8, "bold"); T(tg, cx + wD / 2, ty, { align: "center" }); } }
        cx += wD; });
      const Ds = doms.filter(d => p.datas[d] && p.datas[d].trab);
      if (Ds.length){ let ty = y + rh / 2 - (Ds.length - 1) * lh / 2 + 1.2; fonte(fs - .6);
        Ds.forEach(d => { const fp = p.datas[d].fp; cor("ink"); T(`${escDdMm(d)}  ·  folga ${fp && fp !== "a definir" ? ESC_DCURTO[new Date(fp + "T12:00:00").getDay()].toLowerCase() + " " + escDdMm(fp) : "a definir"}`, cx + 3, ty); ty += lh; }); }
      else { cor("mut"); fonte(fs); T(p.semana.fd ? `folga do dom.: ${ESC_DCURTO[p.semana.fd].toLowerCase()}` : "-", cx + 3, y + rh / 2 + 1.2); }
      cor("line", "d"); doc.setLineWidth(.2); doc.line(x0, y + rh, W - 10, y + rh);
      y += rh;
    });
    const hd = (ESC.regras.domingo || {})[loja];
    cor("mut"); fonte(8); T(`Horário do domingo: ${hd ? turno(hd).join(" e ") : "a confirmar"}.${P.some(p => p.semana.fd) ? "  A folga do domingo vale só na semana em que a pessoa trabalhar no domingo." : ""}`, 10, Math.min(y + 6, H - 11));
  }
  if (mod === "hora") for (const loja of lojas){
    const P = escPessoasDa(loja); if (!P.length) continue;
    for (const setor of escSetoresDa(loja)){
      const [a, b] = escFaixa(P, setor), nomes = (d, h) => P.filter(p => { const S = escHorasDe((p.semana[d] || {}).s)[setor]; return S && S.has(h); }).map(p => p.apelido);
      let y = pagina("QUADRO DE HORÁRIOS", `Filial ${loja}${setor !== "Loja" ? " · " + (setor === "Online" ? "Equipe online" : setor === "Entrega" ? "Entregas (motoboys)" : setor === "Serviços gerais" ? "Serviços gerais" : "Depósito") : ""} · ${mesTxt}`);
      const x0 = 10, wH = 24, wD = (W - 20 - wH) / 6, n = b - a + 1, rh = Math.min(10.5, (H - y - 16 - 9) / n), fs = Math.max(6.5, Math.min(8.5, rh * .85));
      cor("ink", "f"); doc.roundedRect(x0, y, W - 20, 9, 2, 2, "F"); doc.rect(x0, y + 4, W - 20, 5, "F"); cor([255, 255, 255]); fonte(8.5, "bold");
      T("HORÁRIO", x0 + 3, y + 6); [1, 2, 3, 4, 5, 6].forEach((d, i) => T(ESC_DIAS[d].toUpperCase(), x0 + wH + wD * i + wD / 2, y + 6, { align: "center" })); y += 9;
      for (let h = a; h < b; h++){
        if ((h - a) % 2){ cor("soft", "f"); doc.rect(x0, y, W - 20, rh, "F"); }
        cor("yel", "f"); doc.roundedRect(x0 + 1.5, y + 1.2, wH - 3, rh - 2.4, 1.5, 1.5, "F"); cor("ink"); fonte(fs, "bold"); T(`${h}h às ${h + 1}h`, x0 + wH / 2, y + rh / 2 + 1.1, { align: "center" });
        [1, 2, 3, 4, 5, 6].forEach((d, i) => { const N = nomes(d, h), cx = x0 + wH + wD * i; fonte(fs);
          if (!N.length){ cor("red"); fonte(fs, "bold"); T("ninguém", cx + wD / 2, y + rh / 2 + 1.1, { align: "center" }); return; }
          cor("ink"); const t = doc.splitTextToSize(escPdfTxt(N.join(", ")), wD - 3); doc.text(t.slice(0, 2), cx + wD / 2, y + rh / 2 + 1.1 - (Math.min(t.length, 2) - 1) * fs * .18, { align: "center" }); });
        cor("line", "d"); doc.setLineWidth(.2); doc.line(x0, y + rh, W - 10, y + rh); y += rh;
      }
      cor("folga", "f"); doc.rect(x0, y, W - 20, rh, "F"); cor("ink"); fonte(fs, "bold"); T("FOLGA", x0 + wH / 2, y + rh / 2 + 1.1, { align: "center" });
      [1, 2, 3, 4, 5, 6].forEach((d, i) => { const N = P.filter(p => (p.semana[d] || {}).folga && !(p.semana[d] || {}).vazio && escSetorDe(p) === setor).map(p => p.apelido); fonte(fs); T(N.join(", ") || "-", x0 + wH + wD * i + wD / 2, y + rh / 2 + 1.1, { align: "center" }); });
    }
  }
  if (mod === "ficha") for (const loja of lojas){
    const P = escPessoasDa(loja).filter(p => !quem || p.chave === quem);
    for (const p of P){
      let y = pagina("ESCALA INDIVIDUAL", `Filial ${loja} · ${mesTxt}`);
      const nome = p.colaborador_id && ESC.colaboradores ? ((ESC.colaboradores.find(c => c.id === p.colaborador_id) || {}).nome || p.apelido) : p.apelido;
      cor("ink"); fonte(18, "bold"); T(titCase(nome), 12, y + 6); cor("mut"); fonte(10); T(`${p.apelido} · Filial ${loja} · ${mesTxt}`, 12, y + 12); y += 20;
      cor("ink"); fonte(10, "bold"); T("SEMANA PADRÃO", 12, y); y += 3;
      const cw = [34, 30, 30, 30, 30, 32], hd = ["Dia", "Entrada", "Intervalo", "Volta", "Saída", "Total"];
      cor("ink", "f"); doc.roundedRect(12, y, W - 24, 8, 2, 2, "F"); doc.rect(12, y + 4, W - 24, 4, "F"); cor([255, 255, 255]); fonte(8.5, "bold");
      let cx = 12; hd.forEach((t, i) => { T(t.toUpperCase(), i ? cx + cw[i] / 2 : cx + 3, y + 5.5, i ? { align: "center" } : {}); cx += cw[i]; }); y += 8;
      [1, 2, 3, 4, 5, 6].forEach((d, i) => { const w = p.semana[d] || {}, rh = 8;
        if (i % 2){ cor("soft", "f"); doc.rect(12, y, W - 24, rh, "F"); }
        cor("ink"); fonte(9.5, "bold"); T(ESC_DIAS[d], 15, y + 5.3);
        if (!w.s){ cor("mut"); fonte(9, "bold"); T(w.vazio ? "Sem horário" : "FOLGA", 12 + cw[0] + (W - 24 - cw[0]) / 2, y + 5.3, { align: "center" }); }
        else { const M = escMarcos(w.s), g = k => (M.find(x => x.k === k) || {}).h || "-"; let cx = 12 + cw[0]; fonte(9.5); cor("ink");
          [g("Entrada"), g("Intervalo"), g("Volta"), g("Saída"), escDur(escTotal(w.s))].forEach((t, j) => { T(t, cx + cw[j + 1] / 2, y + 5.3, { align: "center" }); cx += cw[j + 1]; }); }
        cor("line", "d"); doc.line(12, y + rh, W - 12, y + rh); y += rh; });
      y += 9; cor("ink"); fonte(10, "bold"); T("CALENDÁRIO DO MÊS", 12, y); y += 3;
      const D = escDiasDoMes(ESC.mes), pri = new Date(D[0] + "T12:00:00").getDay(), sem = Math.ceil((pri + D.length) / 7), cw2 = (W - 24) / 7, ch = Math.min(22, (H - y - 34) / sem - 1);
      fonte(8, "bold"); cor("mut"); ESC_DCURTO.forEach((t, i) => T(t.toUpperCase(), 12 + cw2 * i + cw2 / 2, y + 4, { align: "center" })); y += 6;
      D.forEach((iso, k) => { const pos = pri + k, cx = 12 + (pos % 7) * cw2, cy = y + Math.floor(pos / 7) * (ch + 1), dd = escDia(p, iso, ESC.regras);
        cor(dd.tipo === "trab" ? (new Date(iso + "T12:00:00").getDay() === 0 ? "dom" : "soft") : dd.tipo === "dom_def" ? "dom" : "folga", "f"); doc.roundedRect(cx + .5, cy, cw2 - 1, ch, 2, 2, "F");
        cor("ink"); fonte(9, "bold"); T(String(+iso.slice(8)), cx + 2.5, cy + 4.5);
        fonte(7.2); if (dd.tipo === "trab"){ dd.s.forEach((s, j) => T(`${s[0]}-${s[1]}`, cx + cw2 / 2, cy + 9.5 + j * 3.6, { align: "center" })); }
        else { cor("mut"); fonte(7, "bold"); T(dd.tipo === "dom_def" ? "DOMINGO" : new Date(iso + "T12:00:00").getDay() === 0 ? "" : "FOLGA", cx + cw2 / 2, cy + ch / 2 + 2, { align: "center" }); if (dd.tipo === "dom_def"){ fonte(6.5); T("horário a confirmar", cx + cw2 / 2, cy + ch / 2 + 5.5, { align: "center" }); } } });
      const yA = H - 22; cor("ink", "d"); doc.setLineWidth(.3); doc.line(14, yA, 90, yA); doc.line(W - 90, yA, W - 14, yA);
      cor("mut"); fonte(8); T("Assinatura do funcionário", 52, yA + 4, { align: "center" }); T("Responsável pela escala", W - 52, yA + 4, { align: "center" });
    }
  }
  if (mod === "dom"){
    let y = pagina("DOMINGOS DO MÊS", `${lojas.length > 1 ? "Todas as filiais" : "Filial " + lojas[0]} · ${mesTxt}`);
    for (const loja of lojas){
      const P = escPessoasDa(loja); if (!P.length) continue;
      const hd = (ESC.regras.domingo || {})[loja], nD = Math.max(1, doms.length), cw = (W - 20 - (nD - 1) * 4) / nD, ch = Math.max(34, 16 + Math.max(...doms.map(d => P.filter(p => p.datas[d] && p.datas[d].trab).length), 1) * 8.4);
      if (y + ch + 14 > H - 12){ y = pagina("DOMINGOS DO MÊS", `${lojas.length > 1 ? "Todas as filiais" : "Filial " + loja} · ${mesTxt}`); }
      cor("ink"); fonte(12, "bold"); T(`Filial ${loja}`, 10, y + 4); cor("mut"); fonte(8.5); T(`Horário: ${hd ? turno(hd).join(" e ") : "a confirmar"}`, W - 10, y + 4, { align: "right" }); y += 7;
      doms.forEach((d, i) => { const cx = 10 + i * (cw + 4), T2 = P.filter(p => p.datas[d] && p.datas[d].trab);
        cor(T2.length ? "dom" : "soft", "f"); doc.roundedRect(cx, y, cw, ch, 3, 3, "F");
        cor("red"); fonte(15, "bold"); T(escDdMm(d), cx + 3, y + 7.5);
        let ty = y + 13; if (!T2.length){ cor("mut"); fonte(8); T("ninguém escalado", cx + 3, ty); }
        T2.forEach(p => { const fp = p.datas[d].fp; cor("ink"); fonte(9, "bold"); T(p.apelido, cx + 3, ty); cor("mut"); fonte(7.5); T(`folga: ${fp && fp !== "a definir" ? ESC_DCURTO[new Date(fp + "T12:00:00").getDay()].toLowerCase() + " " + escDdMm(fp) : "a definir"}`, cx + 3, ty + 3.6); ty += 8.4; }); });
      y += ch + 9;
    }
  }
  if (primeira) throw new Error("Nada para imprimir.");
  const nome = `Escala ${({ loja: "quadro", ficha: "ficha", hora: "horarios", dom: "domingos" })[mod]} ${lojas.length > 1 ? "todas" : lojas[0]} ${ESC.mes}.pdf`;
  return { blob: doc.output("blob"), nome, doc };
}

/* ----- assistente de furos e brechas da escala ----- */
const escHM2 = m => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
function escFuros(loja){
  const P = escPessoasDa(loja), F = [], W = [1, 2, 3, 4, 5, 6];
  const add = (g, t, x, acao) => F.push({ g, t, x, acao });
  const segs = (p, d) => (p.semana[d] || {}).s || null;
  // 1) cobertura por dia e setor
  W.forEach(d => {
    const porSetor = {};
    P.forEach(p => { const H = escHorasDe(segs(p, d)); Object.entries(H).forEach(([s, set]) => { porSetor[s] = porSetor[s] || {}; set.forEach(h => { porSetor[s][h] = (porSetor[s][h] || 0) + 1; }); }); });
    Object.entries(porSetor).forEach(([s, cont]) => {
      const hs = Object.keys(cont).map(Number); const a = Math.min(...hs), b = Math.max(...hs) + 1;
      const buracos = [], um = [];
      if (s !== "Loja") return;   // online e depósito param no almoço; só o balcão precisa de cobertura contínua
      for (let h = a; h < b; h++){ const n = cont[h] || 0; if (!n) buracos.push(h); else if (n === 1) um.push(h); }
      const faixas = L => { const o = []; L.forEach(h => { const u = o[o.length - 1]; if (u && u[1] === h) u[1] = h + 1; else o.push([h, h + 1]); }); return o.map(([x, y]) => `${x}h–${y}h`).join(", "); };
      const nome = s === "Loja" ? "balcão" : s === "Online" ? "online" : "depósito";
      if (buracos.length) add("alta", `${ESC_DIAS[d]}: ninguém no ${nome}`, `Das ${faixas(buracos)} não tem ninguém escalado.`, { aba: "hora", setor: s, d });
      if (um.length) add("media", `${ESC_DIAS[d]}: só 1 pessoa no balcão`, `Das ${faixas(um)} fica uma pessoa só (sem cobertura para intervalo ou falta).`, { aba: "hora", setor: s, d });
    });
  });
  // 2) jornada, intervalo, interjornada e folga por pessoa
  P.forEach(p => {
    const jor = [], semInt = [], intCurto = [], intLongo = [], vazio = [];
    W.forEach(d => { const w = p.semana[d] || {};
      if (w.vazio){ vazio.push(ESC_DCURTO[d]); return; } if (!w.s) return;
      const t = escTotal(w.s); if (t !== ESC_JORNADA) jor.push(`${ESC_DCURTO[d]} ${escHM2(t)}`);
      const M = escMarcos(w.s), it = M.find(x => x.k === "Intervalo"), vo = M.find(x => x.k === "Volta");
      if (!it && t > 360) semInt.push(ESC_DCURTO[d]);
      if (it && vo){ const g = escMin(vo.h) - escMin(it.h); if (g < 60) intCurto.push(`${ESC_DCURTO[d]} ${g} min`); else if (g > 120) intLongo.push(`${ESC_DCURTO[d]} ${escHM2(g)}`); } });
    const ac = d => ({ pessoa: p.chave, d });
    const primeiroDia = L => W.find(d => L.some(x => x.startsWith(ESC_DCURTO[d]))) || 1;
    if (semInt.length) add("alta", `${p.apelido}: jornada sem intervalo`, `${semInt.join(", ")}: mais de 6h corridas sem intervalo. A CLT pede no mínimo 1h de intervalo.`, ac(primeiroDia(semInt)));
    if (intCurto.length) add("alta", `${p.apelido}: intervalo menor que 1h`, intCurto.join(", ") + ".", ac(primeiroDia(intCurto)));
    if (jor.length) add("media", `${p.apelido}: jornada diferente de 8h`, jor.join(" · ") + ".", ac(primeiroDia(jor)));
    if (vazio.length) add("media", `${p.apelido}: dias sem horário`, `${vazio.join(", ")} estão sem horário e sem folga marcada.`, ac(W.find(d => (p.semana[d] || {}).vazio)));
    if (intLongo.length) add("baixa", `${p.apelido}: intervalo maior que 2h`, `${intLongo.join(", ")}. Acima de 2h precisa de acordo escrito.`, ac(primeiroDia(intLongo)));
    // interjornada (11h entre um dia e outro)
    for (let d = 1; d < 6; d++){ const a = segs(p, d), b = segs(p, d + 1); if (!a || !b) continue;
      const desc = 24 * 60 - escMin(a[a.length - 1][1]) + escMin(b[0][0]);
      if (desc < 660) add("alta", `${p.apelido}: descanso curto entre ${ESC_DCURTO[d]} e ${ESC_DCURTO[d + 1]}`, `Sai às ${a[a.length - 1][1]} e entra às ${b[0][0]}: só ${escHM2(desc)} de descanso (mínimo 11h).`, ac(d + 1)); }
    // folga semanal
    const folgas = W.filter(d => (p.semana[d] || {}).folga && !(p.semana[d] || {}).vazio).length;
    if (!folgas && !vazio.length && escDomingos(ESC.mes).some(d => p.datas[d] && p.datas[d].trab)) add("media", `${p.apelido}: sem folga fixa na semana`, "Trabalha de segunda a sábado e também em domingo do mês. Confira a folga da semana do domingo.", { aba: "dom" });
    if (!p.colaborador_id) add("media", `${p.apelido}: sem cadastro no app`, "Não vê a própria escala nem bate ponto até ser ligado ao cadastro.", { vin: true });
  });
  // 3) domingos
  const D = escDomingos(ESC.mes), hd = (ESC.regras.domingo || {})[loja];
  D.forEach(d => { const T = P.filter(p => p.datas[d] && p.datas[d].trab).sort((a, b) => a.apelido.localeCompare(b.apelido, "pt-BR", { sensitivity: "base" }));
    T.filter(p => !p.datas[d].fp || p.datas[d].fp === "a definir").forEach(p => add("alta", `${p.apelido}: folga do domingo ${escDdMm(d)} não definida`, "Quem trabalha no domingo precisa de uma folga na semana.", { aba: "dom" }));
    if (!T.length) add("baixa", `Domingo ${escDdMm(d)} sem ninguém escalado`, "Se a loja abre nesse domingo, escale quem vai trabalhar.", { aba: "dom" }); });
  if (D.some(d => P.some(p => p.datas[d] && p.datas[d].trab)) && !hd) add("media", "Horário do domingo não definido", "Quem trabalha no domingo vê “horário a confirmar”.", { aba: "dom" });
  // 4) muita gente de folga no mesmo dia
  W.forEach(d => { const f = P.filter(p => (p.semana[d] || {}).folga && !(p.semana[d] || {}).vazio); if (P.length >= 5 && f.length / P.length >= .34) add("baixa", `${ESC_DIAS[d]}: ${f.length} pessoas de folga`, f.map(p => p.apelido).join(", ") + ".", { aba: "tempo", d }); });
  const ord = { alta: 0, media: 1, baixa: 2 };
  return F.sort((a, b) => ord[a.g] - ord[b.g]);
}
function escFurosFolha(){
  const L = escLoja, F = escFuros(L), n = g => F.filter(f => f.g === g).length;
  const cor = { alta: ["#FDE3E1", "#A50E13", "Importante"], media: ["#FFF0C2", "#6B4500", "Atenção"], baixa: ["#EEF2F7", "#3B4A5E", "Dica"] };
  const ov = folha(`<span class="tag y">Furos e brechas · ${esc(L)}</span>
    <div class="pt-sum" style="margin-top:12px"><div class="r"><b>${n("alta")}</b><small>importantes</small></div><div class="a"><b>${n("media")}</b><small>atenção</small></div><div><b>${n("baixa")}</b><small>dicas</small></div><div class="v"><b>${escPessoasDa(L).length}</b><small>pessoas</small></div></div>
    <div class="ex-lista" style="max-height:58vh;overflow:auto">${F.length ? F.map((f, i) => `<button data-i="${i}" style="display:block;width:100%;text-align:left;border:0;border-radius:16px;padding:11px 13px;background:${cor[f.g][0]};color:${cor[f.g][1]};font-family:inherit;cursor:pointer">
        <small style="font-size:10.5px;font-weight:900;letter-spacing:.06em">${cor[f.g][2].toUpperCase()}</small><b style="display:block;font-size:14.5px;margin:2px 0">${esc(f.t)}</b><span style="font-size:13px;line-height:1.35;display:block">${esc(f.x)}</span><small style="font-weight:800;opacity:.8">Toque para resolver ›</small></button>`).join("")
      : `<div class="ex-vazio">✅ Nenhum furo encontrado nesta loja.</div>`}</div>
    <p style="font-size:11.5px;color:var(--muted);margin:10px 2px 0">Regras usadas: jornada de 8h, intervalo de 1h a 2h quando passa de 6h, 11h de descanso entre um dia e outro e uma folga na semana de quem trabalha no domingo.</p>`);
  ov.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const a = F[+b.dataset.i].acao; ov.remove(); if (!a) return;
    if (a.vin) return escVincularFolha();
    if (a.pessoa){ escAba = "pessoa"; desenhaEsc(); return escEditar(ESC.pessoas.find(p => p.chave === a.pessoa), a.d); }
    if (a.aba === "hora"){ escAba = "hora"; if (a.setor) escSetorH = a.setor; desenhaEsc(); return; }
    if (a.aba === "tempo"){ escAba = "tempo"; escTlData = null; if (a.d) escDiaTl = a.d; desenhaEsc(); return; }
    escAba = a.aba || "pessoa"; desenhaEsc(); });
}
/* ----- replicar a escala para outro mês ----- */
function escReplicar(){
  const base = new Date(ESC.mes + "-15T12:00:00"), M = [1, 2, 3].map(i => { const x = new Date(base); x.setMonth(x.getMonth() + i); return escISO(x).slice(0, 7); });
  let alvo = M[0], hor = false, dom = true;
  const ov = folha(`<span class="tag y">Replicar escala de ${escMesNome(ESC.mes)}</span>
    <p style="font-size:13px;color:var(--muted);margin:10px 2px 0">Copia as ${ESC.pessoas.length} pessoas das ${escLojasDe().length} lojas (com o cadastro ligado) para o mês escolhido.</p>
    <div class="vf-sec">PARA QUAL MÊS</div><div class="es-lj" id="rpM">${M.map(m => `<button data-m="${m}">${escMesNome(m)}${(ESC.meses || []).includes(m) ? " ⚠️" : ""}</button>`).join("")}</div>
    <div class="vf-sec">HORÁRIOS</div><div class="pd-seg" id="rpH"><button data-h="0">Zerados</button><button data-h="1">Copiar a semana</button></div>
    <p id="rpHx" style="font-size:12.5px;color:var(--muted);margin:6px 2px 0"></p>
    <label style="display:flex;gap:10px;align-items:center;margin:12px 2px 0;font-size:14px"><input type="checkbox" id="rpD" checked style="width:18px;height:18px;accent-color:var(--red)">Manter o horário de domingo de cada loja</label>
    <div id="rpAv"></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="rpNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="rpOk" style="font-size:15px;padding:12px">${svg("cal")}Replicar</button></div>`);
  const q = s => ov.querySelector(s);
  const pinta = () => {
    q("#rpM").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.m === alvo));
    q("#rpH").querySelectorAll("button").forEach(b => b.classList.toggle("on", (b.dataset.h === "1") === hor));
    q("#rpHx").textContent = hor ? "Copia os horários de segunda a sábado e as folgas. Domingos e trocas de datas não são copiados." : "Só os nomes. Todos os dias ficam sem horário para o Pedro preencher.";
    q("#rpAv").innerHTML = (ESC.meses || []).includes(alvo) ? `<div class="es-alerta" style="background:#FDE3E1;color:#A50E13">${escMesNome(alvo)} já tem escala. Replicar substitui a escala inteira desse mês.</div>` : "";
  };
  q("#rpM").querySelectorAll("button").forEach(b => b.onclick = () => { alvo = b.dataset.m; pinta(); });
  q("#rpH").querySelectorAll("button").forEach(b => b.onclick = () => { hor = b.dataset.h === "1"; pinta(); });
  q("#rpNo").onclick = () => ov.remove();
  q("#rpOk").onclick = async () => { const bt = q("#rpOk"); bt.disabled = true; dom = q("#rpD").checked;
    const vazio = () => { const o = {}; [1, 2, 3, 4, 5, 6].forEach(d => o[d] = { folga: true, vazio: true }); o[0] = { folga: true }; return o; };
    const pessoas = ESC.pessoas.map(p => { const s = hor ? JSON.parse(JSON.stringify(p.semana)) : vazio(); if (hor && p.semana.fd != null) s.fd = p.semana.fd;
      return { chave: p.chave, loja: p.loja, apelido: p.apelido, colaborador_id: p.colaborador_id || null, ordem: p.ordem, semana: s, datas: {} }; });
    const regras = dom ? { domingo: Object.assign({}, ESC.regras.domingo || {}) } : {};
    if (typeof ecModelos === "function"){ const mods = {}; escLojasDe().forEach(l => { const M = ecModelos(l).map(m => m.s); if (M.length) mods[l] = M; }); regras.modelos = mods; }
    try{ await rpc("esc_salvar_mes", { p_token: SESSION.token, p_mes: alvo, p_pessoas: pessoas, p_notas: [], p_regras: regras, p_fonte: `Cópia de ${escMesNome(ESC.mes)}` });
      ov.remove(); toast(`Escala de ${escMesNome(alvo)} criada com ${pessoas.length} pessoas.`); await carregaEsc(alvo); escAba = "pessoa"; desenhaEsc(); }
    catch(e){ bt.disabled = false; toast(msgErro(e)); } };
  pinta();
}

/* ===== Escala: horários em cards arrastáveis ===== */
(() => { const st = document.createElement("style"); st.textContent = `
  .ec-tray{position:sticky;top:6px;z-index:6;background:var(--card);border-radius:20px;padding:10px 0 8px;margin-bottom:10px;box-shadow:0 8px 22px rgba(0,0,0,.08)}
  .ec-tit{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10.5px;font-weight:900;letter-spacing:.07em;color:var(--muted);margin:0 12px 2px 14px}
  .ec-tit button{border:0;background:none;color:var(--muted);font:800 11px inherit;font-family:inherit;cursor:pointer;padding:2px 4px}
  .ec-cards{display:flex;gap:8px;overflow-x:auto;padding:8px 12px 4px;scrollbar-width:none;scroll-snap-type:x proximity} .ec-cards::-webkit-scrollbar{display:none} .ec-cards>*{flex:0 0 auto;scroll-snap-align:start}
  .ec-card{position:relative;border:0;border-radius:14px;padding:8px 10px 7px;min-width:96px;text-align:left;font:800 12.5px/1.3 inherit;font-family:inherit;color:#3B2F00;background:#FFF3C4;cursor:grab;
    user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;transition:transform .16s cubic-bezier(.2,.8,.2,1),box-shadow .16s,opacity .16s}
  .ec-card i{font-style:normal;display:block;white-space:nowrap} .ec-card small{display:block;font-size:10px;font-weight:800;opacity:.7;margin-top:2px;letter-spacing:.02em}
  .ec-card .ec-n{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;border-radius:10px;background:var(--ink);color:var(--card);font-size:10.5px;display:grid;place-items:center;padding:0 5px}
  .ec-card.tarde{background:#DCEBFF;color:#0F2F5C} .ec-card.outro{background:#EDE7FF;color:#2F1D6B}
  .ec-card.folga{min-width:78px;background:repeating-linear-gradient(-45deg,#F4F1EC 0 6px,#ECE8E1 6px 12px);color:#6F695E;display:grid;place-items:center;min-height:52px;letter-spacing:.06em}
  .ec-card.novo{background:none;border:1.5px dashed #CFC8BC;color:var(--muted);display:grid;place-items:center;min-height:52px;min-width:78px;text-align:center;cursor:pointer}
  body.escuro .ec-card{background:#3A3000;color:#FFE27A} body.escuro .ec-card.tarde{background:#10294A;color:#A9CCFF} body.escuro .ec-card.outro{background:#251A4A;color:#CDBFFF}
  body.escuro .ec-card.folga{min-width:78px;background:repeating-linear-gradient(-45deg,#1D1D21 0 6px,#26262B 6px 12px);color:#8A8A93}
  .ec-card.pega{transform:scale(.94);opacity:.45}
  .ec-dica{font-size:12px;color:var(--muted);margin:10px 4px 0;line-height:1.45}
  .ec-guia{background:#FFF6CC;color:#5A4500;border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.45;margin-bottom:10px} body.escuro .ec-guia{background:#3A3000;color:#FFE27A}
  .ec-guia b{font-weight:900}
  .ec-ghost{position:fixed;left:0;top:0;z-index:99999;pointer-events:none;will-change:transform;margin:0;
    box-shadow:0 18px 40px rgba(0,0,0,.28),0 4px 10px rgba(0,0,0,.15);border-radius:14px;transition:none}
  .ec-ghost .ec-n{display:none}
  .ec-ghost.volta{transition:transform .22s cubic-bezier(.2,.8,.2,1),opacity .22s}
  .es-c.ec-src{opacity:.4}
  .es-c.ec-alvo{outline:2.5px solid var(--red);outline-offset:2px;background:#FDE3E1 !important;color:#A50E13 !important}
  body.escuro .es-c.ec-alvo{background:#3A1214 !important;color:#FF9A9F !important}
  .ec-linha .ec-vz{outline:2px dashed var(--red);outline-offset:1px;background:#FDE3E1 !important} body.escuro .ec-linha .ec-vz{background:#3A1214 !important}
  td.ec-alvo b{color:var(--red)}
  .es-c.ec-alvo{transform:scale(1.06)} .es-c{transition:transform .14s cubic-bezier(.2,.8,.2,1)}
  td.ec-alvo{background:#FDE3E1 !important} body.escuro td.ec-alvo{background:#3A1214 !important}
  .es-c.ec-pisca{animation:ecPisca .7s ease-out}
  @keyframes ecPisca{0%{transform:scale(1.12);box-shadow:0 0 0 4px rgba(227,6,19,.35)}100%{transform:scale(1);box-shadow:0 0 0 0 rgba(227,6,19,0)}}
  .es-tab .es-c,.es-tab td:first-child,.es-tab th{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
  .ec-snack{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translate(-50%,20px);opacity:0;z-index:9999;background:#1C1C1E;color:#fff;border-radius:16px;padding:10px 10px 10px 16px;
    display:flex;align-items:center;gap:12px;font-size:13.5px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.3);transition:transform .22s cubic-bezier(.2,.8,.2,1),opacity .22s;max-width:calc(100vw - 24px)}
  .ec-snack.on{transform:translate(-50%,0);opacity:1}
  .ec-snack button{border:0;background:#FFD400;color:#1C1C1E;font:900 13px inherit;font-family:inherit;border-radius:10px;padding:8px 12px;cursor:pointer}
`; document.head.appendChild(st); })();

const ecKey = segs => JSON.stringify((segs || []).map(x => [x[0], x[1], x[2] || "Loja"]));
const ecIni = segs => escMin(segs[0][0]);
const ecClasse = segs => { const a = ecIni(segs); return a < 600 ? "" : a < 780 ? "tarde" : "outro"; };
/* horários disponíveis da loja: os salvos (modelos) + os que já estão na escala */
function ecModelos(loja){
  const M = new Map(), add = (s, n) => { if (!s || !s.length) return; const k = ecKey(s); const o = M.get(k) || { s: s.map(x => [x[0], x[1], x[2] || "Loja"]), n: 0 }; o.n += n; M.set(k, o); };
  ((ESC.regras.modelos || {})[loja] || []).forEach(s => add(s, 0));
  escPessoasDa(loja).forEach(p => [1, 2, 3, 4, 5, 6].forEach(d => { const w = p.semana[d]; if (w && w.s) add(w.s, 1); }));
  return [...M.values()].sort((a, b) => ecIni(a.s) - ecIni(b.s) || escMin(a.s[a.s.length - 1][1]) - escMin(b.s[b.s.length - 1][1]));
}
async function ecSalvaModelos(loja, lista){
  ESC.regras.modelos = Object.assign({}, ESC.regras.modelos || {}, { [loja]: lista });
  await rpc("esc_salvar_regras", { p_token: SESSION.token, p_mes: ESC.mes, p_regras: ESC.regras });
}
function ecCardHtml(m, i){
  const set = [...new Set(m.s.map(x => x[2]))].filter(x => x !== "Loja");
  return `<button class="ec-card ${ecClasse(m.s)}" data-ec="${i}">${m.s.map(x => `<i>${x[0]}–${x[1]}</i>`).join("")}<small>${escDur(escTotal(m.s))}${set.length ? " · " + set.join("/").toUpperCase() : ""}</small>${m.n ? `<span class="ec-n">${m.n}</span>` : ""}</button>`;
}

/* ---- snackbar com desfazer ---- */
let ecSnackT = null;
function ecSnack(txt, desfazer){
  document.querySelectorAll(".ec-snack").forEach(x => x.remove()); clearTimeout(ecSnackT);
  const s = document.createElement("div"); s.className = "ec-snack"; s.innerHTML = `<span>${txt}</span>${desfazer ? `<button>Desfazer</button>` : ""}`;
  document.body.appendChild(s); requestAnimationFrame(() => s.classList.add("on"));
  const fecha = () => { s.classList.remove("on"); setTimeout(() => s.remove(), 250); };
  if (desfazer) s.querySelector("button").onclick = async () => { fecha(); await desfazer(); };
  ecSnackT = setTimeout(fecha, 5000);
}

/* ---- aplicar um horário numa célula / numa pessoa ---- */
const ecClone = w => JSON.parse(JSON.stringify(w));
async function ecAplica(alvos, valor, rotulo){
  const antes = alvos.map(([p, d]) => [p, d, ecClone(p.semana[d] || { folga: true })]);
  alvos.forEach(([p, d]) => { p.semana[d] = valor ? { s: ecClone(valor), r: "manual" } : { folga: true }; });
  const pessoas = [...new Set(alvos.map(a => a[0]))];
  ecRedesenha(alvos);
  try{ await Promise.all(pessoas.map(escSalvaP)); }
  catch(e){ antes.forEach(([p, d, w]) => p.semana[d] = w); ecRedesenha([]); return toast(msgErro(e)); }
  ecSnack(rotulo, async () => { antes.forEach(([p, d, w]) => p.semana[d] = w); ecRedesenha(alvos); try{ await Promise.all(pessoas.map(escSalvaP)); }catch(e){ toast(msgErro(e)); } });
}
function ecRedesenha(piscar){
  const W = document.querySelector("#esCorpo .es-wrap"), sl = W ? W.scrollLeft : 0, y = window.scrollY;
  desenhaEsc();
  const W2 = document.querySelector("#esCorpo .es-wrap"); if (W2) W2.scrollLeft = sl; window.scrollTo(0, y);
  (piscar || []).forEach(([p, d]) => { const c = document.querySelector(`#esCorpo .es-c[data-p="${CSS.escape(p.chave)}"][data-d="${d}"]`); if (c){ c.classList.add("ec-pisca"); setTimeout(() => c.classList.remove("ec-pisca"), 800); } });
}

/* ---- motor de arrastar (pointer events + requestAnimationFrame: acompanha 60/90/120 Hz) ---- */
const ecDrag = { on: false };
document.addEventListener("touchmove", e => { if (ecDrag.on || ecDrag.armado) { if (ecDrag.on) e.preventDefault(); } }, { passive: false });
document.addEventListener("contextmenu", e => { if (ecDrag.on || ecDrag.armado) e.preventDefault(); });
function ecArrastavel(el, pegar){
  el.addEventListener("pointerdown", ev => {
    if (ev.button !== 0 || ecDrag.on) return;
    if (ev.pointerType === "mouse") ev.preventDefault();
    const toque = ev.pointerType !== "mouse", x0 = ev.clientX, y0 = ev.clientY;
    let timer = null, ultimo = ev;
    const limpa = () => { clearTimeout(timer); ecDrag.armado = false; el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", limpa); el.removeEventListener("pointercancel", limpa); };
    const inicia = () => { limpa(); const dado = pegar(); if (dado) ecComeca(el, dado, ultimo); };
    const mv = e => { ultimo = e; const dx = e.clientX - x0, dy = e.clientY - y0, dist = Math.hypot(dx, dy);
      if (toque){ if (dist > 10) limpa(); } else if (dist > 5) inicia(); };
    ecDrag.armado = true;
    el.addEventListener("pointermove", mv); el.addEventListener("pointerup", limpa); el.addEventListener("pointercancel", limpa);
    if (toque) timer = setTimeout(inicia, 220);
  });
}
function ecComeca(el, dado, ev){
  const r = el.getBoundingClientRect(), g = el.cloneNode(true);
  g.classList.remove("ec-src", "pega", "ec-alvo"); g.classList.add("ec-ghost"); if (!g.classList.contains("ec-card")){ g.classList.add("ec-card"); if (dado.classe) g.classList.add(dado.classe); g.classList.remove("es-c", "aviso"); }
  g.style.width = r.width + "px"; g.style.height = r.height + "px";
  document.body.appendChild(g);
  const D = Object.assign(ecDrag, { on: true, armado: false, el, g, dado, ox: ev.clientX - r.left, oy: ev.clientY - r.top, x: ev.clientX, y: ev.clientY, r0: r, alvo: null, pid: ev.pointerId, s: 1, solto: false });
  el.classList.add(el.classList.contains("ec-card") ? "pega" : "ec-src");
  try{ el.setPointerCapture(ev.pointerId); }catch(e){}
  if (navigator.vibrate) try{ navigator.vibrate(12); }catch(e){}
  document.body.style.cursor = "grabbing";
  const mv = e => { if (e.pointerId !== D.pid) return; const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : []; const u = evs.length ? evs[evs.length - 1] : e; D.x = u.clientX; D.y = u.clientY; };
  const fim = e => { if (e.pointerId !== D.pid) return; el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", fim); el.removeEventListener("pointercancel", fim); ecSolta(e.type === "pointerup"); };
  el.addEventListener("pointermove", mv); el.addEventListener("pointerup", fim); el.addEventListener("pointercancel", fim);
  const quadro = () => {
    if (!D.on) return;
    D.s += (1.04 - D.s) * 0.3;
    D.ox += (D.r0.width / 2 - D.ox) * 0.25; D.oy += (D.r0.height + 18 - D.oy) * 0.25;
    g.style.transform = `translate3d(${D.x - D.ox}px,${D.y - D.oy}px,0) scale(${D.s.toFixed(4)}) rotate(-1.5deg)`;
    if (!D.solto && Math.hypot(D.x - D.r0.left - D.ox, D.y - D.r0.top - D.oy) > 40) D.solto = true;
    if (D.solto){
      const W = document.querySelector("#esCorpo .es-wrap"), vel = (d, z) => Math.ceil(14 * Math.min(1, (z - d) / z));
      if (W){ const b = W.getBoundingClientRect(), col = (W.querySelector("td:first-child") || {}).offsetWidth || 100;
        if (D.y > b.top && D.y < b.bottom){ const dl = D.x - (b.left + col), dr = b.right - D.x;
          if (dl >= 0 && dl < 36 && W.scrollLeft > 0) W.scrollLeft -= vel(dl, 36); else if (dr < 36) W.scrollLeft += vel(Math.max(0, dr), 36); } }
      const H = window.innerHeight, base = H - 120;
      if (D.y < 60) window.scrollBy(0, -vel(Math.max(0, D.y), 60)); else if (D.y > base) window.scrollBy(0, vel(Math.max(0, H - D.y - 60), 60));
    }
    const t = document.elementFromPoint(D.x, D.y), novo = ecAlvoDe(t);
    if (novo !== D.alvo){ ecMarca(D.alvo, false); D.alvo = novo; if (novo){ ecMarca(novo, true); if (navigator.vibrate) try{ navigator.vibrate(5); }catch(e){} } }
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
}
function ecMarca(el, on){ if (!el) return; el.classList.toggle("ec-alvo", on); if (el.dataset.pn) el.parentElement.classList.toggle("ec-linha", on); }
function ecAlvoDe(t){
  if (!t) return null;
  const c = t.closest("#esCorpo .es-c[data-p][data-d]"); if (c) return c;
  const td = t.closest("#esCorpo .es-tab td:first-child"); if (td && td.dataset.pn) return td;
  return null;
}
function ecSolta(ok){
  const D = ecDrag, alvo = ok ? D.alvo : null; D.on = false; document.body.style.cursor = "";
  ecMarca(D.alvo, false);
  D.el.classList.remove("pega", "ec-src");
  ecDrag.engoleClique = true; setTimeout(() => ecDrag.engoleClique = false, 60);
  if (!alvo || alvo === D.el){
    D.g.classList.add("volta"); D.g.style.transform = `translate3d(${D.r0.left}px,${D.r0.top}px,0) scale(1)`; D.g.style.opacity = ".2";
    setTimeout(() => D.g.remove(), 230); return;
  }
  D.g.remove();
  const val = D.dado.valor;
  if (alvo.dataset.pn){
    const p = ESC.pessoas.find(x => x.chave === alvo.dataset.pn); if (!p) return;
    const dias = [1, 2, 3, 4, 5, 6].filter(d => { const w = p.semana[d]; return !w || w.vazio; });
    if (!dias.length) return toast(`${p.apelido} não tem dia vazio. Solte o card em cima de um dia para trocar.`);
    return ecAplica(dias.map(d => [p, d]), val, `${val ? "Horário" : "Folga"} em ${dias.length} ${dias.length === 1 ? "dia" : "dias"} de ${esc(p.apelido)}`);
  }
  const p = ESC.pessoas.find(x => x.chave === alvo.dataset.p), d = +alvo.dataset.d; if (!p) return;
  ecAplica([[p, d]], val, `${val ? "Horário copiado" : "Folga"} · ${esc(p.apelido)} ${ESC_DCURTO[d].toLowerCase()}`);
}
document.addEventListener("click", e => { if (ecDrag.engoleClique){ e.stopPropagation(); e.preventDefault(); } }, true);

/* ---- novo horário (só cria o card) ---- */
function ecNovo(loja){
  escEditarSegs({ titulo: `Novo horário · ${loja}`, segs: [["07:00", "11:00", "Loja"], ["12:00", "16:00", "Loja"]], podeFolga: false,
    salvar: async segs => { const L = ((ESC.regras.modelos || {})[loja] || []).slice(); if (!L.some(s => ecKey(s) === ecKey(segs))) L.push(segs); await ecSalvaModelos(loja, L); ecRedesenha([]); } });
}
function ecGerenciar(loja){
  const M = ecModelos(loja);
  const ov = folha(`<span class="tag y">Horários de ${esc(loja)}</span><p style="font-size:13px;color:var(--muted);margin:10px 2px 0">Tire os cards que não usa mais. Um horário que ainda está na escala continua aparecendo.</p>
    <div id="ecG" style="margin-top:12px;display:grid;gap:8px"></div><button class="bigbtn btn-ghost" id="ecGx" style="font-size:15px;padding:12px;margin-top:14px">Fechar</button>`);
  const pinta = () => { const L = (ESC.regras.modelos || {})[loja] || [];
    ov.querySelector("#ecG").innerHTML = L.length ? L.map((s, i) => `<div style="display:flex;align-items:center;gap:10px;background:var(--bg);border-radius:12px;padding:8px 10px"><b style="flex:1;font-size:13.5px">${s.map(x => x[0] + "–" + x[1]).join(" · ")}</b><button data-r="${i}" style="border:0;background:none;color:var(--red);font:800 13px inherit;font-family:inherit;cursor:pointer">Tirar</button></div>`).join("") : `<div class="mk-vazio2">Nenhum horário salvo à parte.</div>`;
    ov.querySelectorAll("[data-r]").forEach(b => b.onclick = async () => { const N = L.slice(); N.splice(+b.dataset.r, 1); try{ await ecSalvaModelos(loja, N); pinta(); }catch(e){ toast(msgErro(e)); } }); };
  ov.querySelector("#ecGx").onclick = () => { ov.remove(); ecRedesenha([]); };
  pinta(); void M;
}

/* ---- liga na grade "Por pessoa" ---- */
const _escVerPessoaOrig = escVerPessoa;
escVerPessoa = function(C){
  _escVerPessoaOrig(C);
  if (!escEditor()) return;
  const loja = escLoja, M = ecModelos(loja), P = escPessoasDa(loja);
  const vazios = P.reduce((a, p) => a + [1, 2, 3, 4, 5, 6].filter(d => (p.semana[d] || {}).vazio).length, 0);
  const tray = document.createElement("div"); tray.className = "ec-tray";
  tray.innerHTML = `<div class="ec-tit"><span>SEGURE E ARRASTE PARA O DIA</span>${((ESC.regras.modelos || {})[loja] || []).length ? `<button id="ecGer">Organizar</button>` : ""}</div>
    <div class="ec-cards"><button class="ec-card novo" id="ecNovo">+ Novo<br>horário</button><button class="ec-card folga" data-ec="folga">FOLGA</button>${M.map(ecCardHtml).join("")}</div>
`;
  const guia = vazios ? Object.assign(document.createElement("div"), { className: "ec-guia", innerHTML: M.length
    ? `<b>${vazios} ${vazios === 1 ? "dia" : "dias"} sem horário.</b> Dica: solte a <b>FOLGA</b> no dia de cada pessoa e depois solte o horário no <b>nome</b> para completar a semana.`
    : `<b>Primeiro passo:</b> toque em <b>+ Novo horário</b> e crie os horários da loja (abertura, fechamento…). Depois é só arrastar cada card para os dias.` }) : null;
  C.prepend(tray); if (guia) C.prepend(guia);
  tray.querySelector("#ecNovo").onclick = () => ecNovo(loja);
  if (tray.querySelector("#ecGer")) tray.querySelector("#ecGer").onclick = () => ecGerenciar(loja);
  tray.querySelectorAll("[data-ec]").forEach(b => {
    const folga = b.dataset.ec === "folga", m = folga ? null : M[+b.dataset.ec];
    ecArrastavel(b, () => ({ valor: folga ? null : m.s, classe: folga ? "folga" : ecClasse(m.s) }));
    b.onclick = () => toast("Segure o card e arraste até o dia.");
  });
  C.querySelectorAll(".es-tab tbody tr").forEach(tr => { const c = tr.querySelector("[data-p]"); if (c) tr.firstElementChild.dataset.pn = c.dataset.p; });
  C.querySelectorAll(".es-c[data-p][data-d]").forEach(c => {
    const p = ESC.pessoas.find(x => x.chave === c.dataset.p), w = p && p.semana[+c.dataset.d];
    if (!w || w.vazio){ c.classList.add("ec-vz"); return; }
    ecArrastavel(c, () => ({ valor: w.folga ? null : w.s, classe: w.folga ? "folga" : ecClasse(w.s) }));
  });
  const leg = C.querySelector(".es-leg span:last-child"); if (leg) leg.textContent = "Toque para mudar · segure e arraste para copiar";
  const lg = C.querySelector(".es-leg"); if (lg) lg.insertAdjacentHTML("afterend", `<div class="ec-dica">Soltar o card no <b>nome</b> da pessoa preenche todos os dias vazios dela. Um horário da tabela também pode ser arrastado para outro dia.</div>`);
};


/* ===== Escala: acrescentar / editar / tirar pessoa (ex.: motoboys) + setor Entrega ===== */
(() => { const st = document.createElement("style"); st.textContent = `
  .ep-l{display:flex;gap:8px;flex-wrap:wrap} .ep-l button{border:0;border-radius:12px;padding:9px 12px;background:var(--bg);font:800 13px inherit;font-family:inherit;color:var(--ink);cursor:pointer}
  .ep-l button.on{background:var(--ink);color:var(--card)}
  .ep-mes{display:flex;gap:10px;align-items:center;margin:8px 2px 0;font-size:14px} .ep-mes input{width:18px;height:18px;accent-color:var(--red)}
  .es-tab td:first-child.ep-ed{cursor:pointer} .es-tab td:first-child.ep-ed b::after{content:" ›";color:var(--muted);font-weight:700}
`; document.head.appendChild(st); })();
const escSlug = s => escNorm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const escSemanaVazia = () => { const o = { 0: { folga: true } }; [1, 2, 3, 4, 5, 6].forEach(d => o[d] = { folga: true, vazio: true }); return o; };
const escMesesDepois = () => (ESC.meses || []).filter(m => m > ESC.mes).sort();

function escAddPessoa(){
  let loja = escLoja || LOJAS[0];
  const C = ESC.colaboradores || [], prox = escMesesDepois();
  const lojaOk = (a, b) => escNorm(a).split(" ")[0] === escNorm(b).split(" ")[0];
  const ov = folha(`<span class="tag y">Acrescentar pessoa na escala</span>
    <p style="font-size:13px;color:var(--muted);margin:10px 2px 0">Para quem não veio na planilha, como os motoboys. A pessoa entra com os dias vazios para você arrastar os horários.</p>
    <div class="ex-f" style="margin-top:12px"><label>Nome na escala<input id="epNome" maxlength="30" placeholder="Ex.: Ruan" autocomplete="off"></label></div>
    <div class="vf-sec">LOJA</div><div class="ep-l" id="epLj">${LOJAS.map(l => `<button data-l="${esc(l)}">${esc(l)}</button>`).join("")}</div>
    <div class="vf-sec">CADASTRO NO APP</div><div class="ex-f"><select id="epCad"></select></div>
    <p style="font-size:12px;color:var(--muted);margin:6px 2px 0">Ligando ao cadastro, a pessoa vê a própria escala e pode bater o ponto.</p>
    ${prox.length ? `<div class="vf-sec">TAMBÉM COLOCAR EM</div>${prox.map(m => `<label class="ep-mes"><input type="checkbox" data-m="${m}" checked>${escMesNome(m)}</label>`).join("")}` : ""}
    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="epNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="epOk" style="font-size:15px;padding:12px">Acrescentar</button></div>`);
  const q = s => ov.querySelector(s);
  const sugere = () => { const n = escNorm(q("#epNome").value).split(" ")[0]; if (!n || q("#epCad").dataset.mexeu) return;
    const c = C.find(c => lojaOk(c.loja, loja) && (escNorm(c.nome).split(" ")[0] === n || escNorm(c.usuario) === n)); q("#epCad").value = c ? c.id : ""; };
  const pinta = () => {
    q("#epLj").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.l === loja));
    const ja = new Set(ESC.pessoas.map(p => p.colaborador_id).filter(Boolean));
    q("#epCad").innerHTML = `<option value="">— ainda não tem cadastro —</option>` + C.filter(c => lojaOk(c.loja, loja) && !ja.has(c.id)).map(c => `<option value="${c.id}">${esc(c.nome)} (${esc(c.usuario)})</option>`).join("")
      + `<optgroup label="Outras lojas">${C.filter(c => !lojaOk(c.loja, loja) && !ja.has(c.id)).map(c => `<option value="${c.id}">${esc(c.nome)} · ${esc(c.loja)}</option>`).join("")}</optgroup>`;
    delete q("#epCad").dataset.mexeu; sugere();
  };
  q("#epLj").querySelectorAll("button").forEach(b => b.onclick = () => { loja = b.dataset.l; pinta(); });
  q("#epNome").oninput = sugere; q("#epCad").onchange = () => q("#epCad").dataset.mexeu = "1";
  q("#epNo").onclick = () => ov.remove();
  q("#epOk").onclick = async () => {
    const nome = q("#epNome").value.trim().replace(/\s+/g, " "); if (!nome) return toast("Escreva o nome.");
    const chave = `${loja}|${escSlug(nome)}`;
    if (ESC.pessoas.some(p => p.chave === chave || (p.loja === loja && escNorm(p.apelido) === escNorm(nome)))) return toast(`${nome} já está na escala de ${loja}.`);
    const cid = q("#epCad").value ? +q("#epCad").value : null, meses = [ESC.mes, ...[...ov.querySelectorAll("[data-m]:checked")].map(x => x.dataset.m)];
    const ordem = Math.max(-1, ...ESC.pessoas.filter(p => p.loja === loja).map(p => p.ordem || 0)) + 1;
    const o = { chave, loja, apelido: nome, colaborador_id: cid, ordem, semana: escSemanaVazia(), datas: {} };
    const bt = q("#epOk"); bt.disabled = true;
    try{ for (const m of meses) await rpc("esc_salvar_pessoa", { p_token: SESSION.token, p_mes: m, p_pessoa: o });
      ESC.pessoas.push(JSON.parse(JSON.stringify(o))); ov.remove(); escLoja = loja; escAba = "pessoa"; desenhaEsc();
      toast(`${nome} entrou na escala de ${loja}${meses.length > 1 ? ` (${meses.length} meses)` : ""}.`); }
    catch(e){ bt.disabled = false; toast(msgErro(e)); }
  };
  pinta(); setTimeout(() => q("#epNome").focus(), 250);
}

function escEditarPessoa(p){
  const C = ESC.colaboradores || [], prox = escMesesDepois();
  const ov = folha(`<span class="tag y">${esc(p.apelido)} · ${esc(p.loja)}</span>
    <div class="ex-f" style="margin-top:12px"><label>Nome na escala<input id="epNome" maxlength="30" value="${esc(p.apelido)}"></label></div>
    <div class="vf-sec">CADASTRO NO APP</div><div class="ex-f"><select id="epCad"><option value="">— ainda não tem cadastro —</option>${C.map(c => `<option value="${c.id}" ${c.id === p.colaborador_id ? "selected" : ""}>${esc(c.nome)} · ${esc(c.loja)}</option>`).join("")}</select></div>
    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="epNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="epOk" style="font-size:15px;padding:12px">Salvar</button></div>
    <button id="epTira" style="display:block;width:100%;margin-top:12px;border:0;background:none;color:var(--red);font:800 14px inherit;font-family:inherit;cursor:pointer;padding:10px">Tirar da escala de ${escMesNome(ESC.mes)}${prox.length ? " em diante" : ""}</button>`);
  const q = s => ov.querySelector(s);
  q("#epNo").onclick = () => ov.remove();
  q("#epOk").onclick = async () => { const nome = q("#epNome").value.trim().replace(/\s+/g, " "); if (!nome) return toast("Escreva o nome.");
    const antes = [p.apelido, p.colaborador_id]; p.apelido = nome; p.colaborador_id = q("#epCad").value ? +q("#epCad").value : null;
    try{ await escSalvaP(p); ov.remove(); desenhaEsc(); toast("Salvo."); }catch(e){ [p.apelido, p.colaborador_id] = antes; toast(msgErro(e)); } };
  q("#epTira").onclick = async () => {
    const b = q("#epTira"); if (!b.dataset.ok){ b.dataset.ok = "1"; b.textContent = `Toque de novo para confirmar: tirar ${p.apelido}`; return; }
    b.disabled = true;
    try{ for (const m of [ESC.mes, ...prox]) await rpc("esc_excluir_pessoa", { p_token: SESSION.token, p_mes: m, p_chave: p.chave });
      ESC.pessoas = ESC.pessoas.filter(x => x !== p); ov.remove(); desenhaEsc(); toast(`${p.apelido} saiu da escala.`); }
    catch(e){ b.disabled = false; toast(msgErro(e)); }
  };
}

/* botão na barra + toque no nome abre a edição */
const _desenhaEscOrigP = desenhaEsc;
desenhaEsc = function(){
  _desenhaEscOrigP();
  if (!escEditor()) return;
  const bar = document.getElementById("esBar");
  if (bar && !bar.querySelector("#esAddP")){
    bar.insertAdjacentHTML("beforeend", `<button id="esAddP">${svg("mais") || "+"}Acrescentar pessoa</button>`);
    bar.querySelector("#esAddP").onclick = escAddPessoa;
  }
  if (escAba === "pessoa") document.querySelectorAll("#esCorpo .es-tab tbody tr").forEach(tr => {
    const c = tr.querySelector("[data-p]"), td = tr.firstElementChild; if (!c || !td) return;
    td.classList.add("ep-ed"); td.onclick = () => { const p = ESC.pessoas.find(x => x.chave === c.dataset.p); if (p) escEditarPessoa(p); };
  });
};

/* ===== Escala: férias ===== */
let ESC_FER = [];        // férias que encostam no mês aberto na escala
let ESC_FER_MINHA = [];  // férias da própria pessoa (tela inicial)
Object.assign(ERROS, { FERIAS_DATAS: "Confira as datas: a volta não pode ser antes da saída.", FERIAS_LONGA: "Período muito longo (máximo 45 dias). Divida em dois.", FERIAS_CHOQUE: "Já tem férias marcadas nesse período para essa pessoa." });
(() => { const st = document.createElement("style"); st.textContent = `
  .fe-pill{display:inline-flex;align-items:center;gap:3px;margin-top:3px;background:#E0F2FE;color:#075985;border-radius:8px;padding:2px 6px;font-size:10px;font-weight:900;letter-spacing:.02em;white-space:nowrap}
  body.escuro .fe-pill{background:#0C3247;color:#7DD3FC}
  .es-c.ferias{background:repeating-linear-gradient(-45deg,#E0F2FE 0 6px,#D3ECFC 6px 12px) !important;color:#075985 !important;font-weight:900;letter-spacing:.05em}
  body.escuro .es-c.ferias{background:repeating-linear-gradient(-45deg,#0C3247 0 6px,#0A2A3C 6px 12px) !important;color:#7DD3FC !important}
  .fe-l{display:grid;gap:8px} .fe-i{display:flex;align-items:center;gap:10px;background:var(--bg);border-radius:14px;padding:10px 12px}
  .fe-i .t{flex:1;min-width:0} .fe-i b{display:block;font-size:14px} .fe-i small{color:var(--muted);font-size:12px}
  .fe-i button{border:0;background:none;color:var(--red);font:800 13px inherit;font-family:inherit;cursor:pointer;padding:6px}
  .fe-i.agora{box-shadow:0 0 0 1.5px #38BDF8 inset}
`; document.head.appendChild(st); })();

const feDdMm = iso => escDdMm(iso);
const feDias = f => Math.round((new Date(f.fim + "T12:00:00") - new Date(f.inicio + "T12:00:00")) / 864e5) + 1;
const fePeriodo = f => `${feDdMm(f.inicio)} a ${feDdMm(f.fim)}`;
const feDaPessoa = p => ESC_FER.filter(f => f.chave === p.chave);
const feNoDia = (p, iso) => {
  if (p && !p.chave) return ESC_FER_MINHA.find(f => f.inicio <= iso && iso <= f.fim);
  return ESC_FER.find(f => f.chave === p.chave && f.inicio <= iso && iso <= f.fim);
};
async function feCarrega(mes){
  const D = escDiasDoMes(mes);
  try{ ESC_FER = await rpc("esc_ferias_lista", { p_token: SESSION.token, p_de: D[0], p_ate: D[D.length - 1] }) || []; }catch(e){ ESC_FER = []; }
}

/* o dia de férias vira "Férias" em todo lugar que usa escDia (tela inicial, linha do tempo, PDF, ponto) */
const _escDiaOrigF = escDia;
escDia = function(p, iso, regras){
  const f = p && feNoDia(p, iso);
  if (f) return { tipo: "folga", motivo: "Férias", ferias: true, extra: true };
  return _escDiaOrigF(p, iso, regras);
};
const _carregaEscOrigF = carregaEsc;
carregaEsc = async function(mes){ await Promise.all([_carregaEscOrigF(mes), feCarrega(mes)]); };
const _carregaEscHomeOrigF = carregaEscHome;
carregaEscHome = async function(){
  if (SESSION){ const D = escDiasDoMes(escMesHoje()); const fim = new Date(D[D.length - 1] + "T12:00:00"); fim.setDate(fim.getDate() + 40);
    try{ ESC_FER_MINHA = (await rpc("esc_ferias_lista", { p_token: SESSION.token, p_de: D[0], p_ate: escISO(fim) }) || []).filter(f => f.minha); }catch(e){ ESC_FER_MINHA = []; } }
  return _carregaEscHomeOrigF();
};

/* aviso na tela inicial quando as férias estão perto */
const _pintaEscHomeOrigF = pintaEscHome;
pintaEscHome = function(){
  _pintaEscHomeOrigF();
  const hoje = escHojeISO(), f = ESC_FER_MINHA.find(f => f.fim >= hoje);
  const box = document.getElementById("hEsc"); if (!f || !box || box.querySelector(".fe-home")) return;
  const falta = Math.round((new Date(f.inicio + "T12:00:00") - new Date(hoje + "T12:00:00")) / 864e5);
  const txt = f.inicio <= hoje ? `🏖️ Você está de <b>férias</b> até ${feDdMm(f.fim)}. Bom descanso!` : falta <= 30 ? `🏖️ Suas <b>férias</b>: ${fePeriodo(f)}${falta === 1 ? " (começa amanhã)" : ` (faltam ${falta} dias)`}.` : "";
  if (txt) box.insertAdjacentHTML("afterbegin", `<div class="fe-home ec-guia" style="background:#E0F2FE;color:#075985">${txt}</div>`);
};

/* marcar / editar férias */
function feEditar(p, f){
  f = f || null;
  const sug = (() => { const D = escDiasDoMes(ESC.mes), h = escHojeISO(); return D.find(d => d >= h) || D[0]; })();
  const ini0 = f ? f.inicio : sug, fim0 = f ? f.fim : (() => { const x = new Date(ini0 + "T12:00:00"); x.setDate(x.getDate() + 29); return escISO(x); })();
  const ov = folha(`<span class="tag y">${f ? "Férias" : "Marcar férias"} · ${esc(p.apelido)}</span>
    <div class="row" style="margin-top:14px;gap:10px"><div class="ex-f" style="flex:1"><label>Sai de férias em<input type="date" id="feI" value="${ini0}"></label></div>
      <div class="ex-f" style="flex:1"><label>Último dia de férias<input type="date" id="feF" value="${fim0}"></label></div></div>
    <div class="pd-seg" id="feAt" style="margin-top:10px"><button data-d="10">10 dias</button><button data-d="15">15 dias</button><button data-d="20">20 dias</button><button data-d="30">30 dias</button></div>
    <p id="feX" style="font-size:13px;color:var(--muted);margin:10px 2px 0"></p>
    <div class="ex-f" style="margin-top:8px"><label>Observação (opcional)<input id="feO" maxlength="120" value="${esc(f && f.obs || "")}" placeholder="Ex.: 1º período das férias"></label></div>
    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="feNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="feOk" style="font-size:15px;padding:12px">Salvar</button></div>
    ${f ? `<button id="feDel" style="display:block;width:100%;margin-top:12px;border:0;background:none;color:var(--red);font:800 14px inherit;font-family:inherit;cursor:pointer;padding:10px">Cancelar estas férias</button>` : ""}`);
  const q = s => ov.querySelector(s);
  const pinta = () => { const i = q("#feI").value, e = q("#feF").value; if (!i || !e) return q("#feX").textContent = "";
    if (e < i) return q("#feX").innerHTML = `<b style="color:var(--red)">O último dia está antes da saída.</b>`;
    const n = feDias({ inicio: i, fim: e }), v = new Date(e + "T12:00:00"); v.setDate(v.getDate() + 1);
    q("#feX").innerHTML = `<b>${n} ${n === 1 ? "dia" : "dias"}</b> de férias · volta ao trabalho em <b>${ESC_DIAS[v.getDay()].toLowerCase()}, ${feDdMm(escISO(v))}</b>`;
    q("#feAt").querySelectorAll("button").forEach(b => b.classList.toggle("on", +b.dataset.d === n)); };
  q("#feAt").querySelectorAll("button").forEach(b => b.onclick = () => { const i = q("#feI").value; if (!i) return; const x = new Date(i + "T12:00:00"); x.setDate(x.getDate() + +b.dataset.d - 1); q("#feF").value = escISO(x); pinta(); });
  q("#feI").onchange = q("#feF").onchange = pinta;
  q("#feNo").onclick = () => ov.remove();
  q("#feOk").onclick = async () => { const i = q("#feI").value, e = q("#feF").value; if (!i || !e) return toast("Informe as datas."); if (e < i) return toast("O último dia está antes da saída.");
    const bt = q("#feOk"); bt.disabled = true;
    try{ await rpc("esc_ferias_salvar", { p_token: SESSION.token, p_f: { id: f ? f.id : null, chave: p.chave, loja: p.loja, apelido: p.apelido, colaborador_id: p.colaborador_id || null, inicio: i, fim: e, obs: q("#feO").value } });
      await feCarrega(ESC.mes); ov.remove(); desenhaEsc(); toast(`Férias de ${p.apelido} marcadas: ${fePeriodo({ inicio: i, fim: e })}.`); }
    catch(err){ bt.disabled = false; toast(msgErro(err)); } };
  if (f) q("#feDel").onclick = async () => { const b = q("#feDel"); if (!b.dataset.ok){ b.dataset.ok = "1"; b.textContent = "Toque de novo para confirmar"; return; }
    try{ await rpc("esc_ferias_excluir", { p_token: SESSION.token, p_id: f.id }); await feCarrega(ESC.mes); ov.remove(); desenhaEsc(); toast("Férias canceladas."); }catch(err){ toast(msgErro(err)); } };
  pinta();
}

/* lista de férias do mês (botão na barra) */
function feFolha(){
  const hoje = escHojeISO(), L = ESC_FER.filter(f => !escLoja || f.loja === escLoja || !escEditor());
  const ov = folha(`<span class="tag y">Férias · ${escMesNome(ESC.mes)}${escEditor() && escLoja ? " · " + esc(escLoja) : ""}</span>
    <div class="fe-l" style="margin-top:14px">${L.length ? L.map(f => `<div class="fe-i ${f.inicio <= hoje && hoje <= f.fim ? "agora" : ""}"><div class="t"><b>🏖️ ${esc(f.apelido)}</b><small>${fePeriodo(f)} · ${feDias(f)} dias${f.obs ? " · " + esc(f.obs) : ""}${f.inicio <= hoje && hoje <= f.fim ? " · <b style='display:inline;color:#0284C7'>de férias agora</b>" : ""}</small></div>${escEditor() ? `<button data-f="${f.id}">Editar</button>` : ""}</div>`).join("") : `<div class="mk-vazio2">Ninguém de férias neste mês.</div>`}</div>
    ${escEditor() ? `<div class="vf-sec">MARCAR FÉRIAS PARA</div><div class="ex-f"><select id="feP"><option value="">Escolha a pessoa…</option>${escPessoasDa(escLoja).map(p => `<option value="${esc(p.chave)}">${esc(p.apelido)}</option>`).join("")}</select></div>` : ""}
    <button class="bigbtn btn-ghost" id="feX2" style="font-size:15px;padding:12px;margin-top:14px">Fechar</button>`);
  ov.querySelector("#feX2").onclick = () => ov.remove();
  ov.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { const f = ESC_FER.find(x => x.id === +b.dataset.f), p = ESC.pessoas.find(x => x.chave === f.chave) || { chave: f.chave, loja: f.loja, apelido: f.apelido, colaborador_id: f.colaborador_id }; ov.remove(); feEditar(p, f); });
  const s = ov.querySelector("#feP"); if (s) s.onchange = () => { const p = ESC.pessoas.find(x => x.chave === s.value); if (p){ ov.remove(); feEditar(p); } };
}

/* grade: selo de férias embaixo do nome e dias da semana em azul quando a semana inteira cai nas férias */
const _desenhaEscOrigF = desenhaEsc;
desenhaEsc = function(){
  _desenhaEscOrigF();
  const bar = document.getElementById("esBar");
  if (bar && !bar.querySelector("#esFer")){
    const n = ESC_FER.filter(f => !escEditor() || !escLoja || f.loja === escLoja).length;
    bar.insertAdjacentHTML("beforeend", `<button id="esFer">🏖️ Férias${n ? `<span class="ex-badge" style="background:#0284C7">${n}</span>` : ""}</button>`);
    bar.querySelector("#esFer").onclick = feFolha;
  }
  if (escAba !== "pessoa") return;
  document.querySelectorAll("#esCorpo .es-tab tbody tr").forEach(tr => {
    const c = tr.querySelector("[data-p]"); if (!c) return;
    const p = ESC.pessoas.find(x => x.chave === c.dataset.p); if (!p) return;
    const F = feDaPessoa(p); if (!F.length) return;
    tr.firstElementChild.insertAdjacentHTML("beforeend", F.map(f => `<span class="fe-pill">🏖️ ${feDdMm(f.inicio)}–${feDdMm(f.fim)}</span>`).join(""));
  });
};

/* na edição da pessoa (toque no nome): botão de férias */
const _escEditarPessoaOrigF = escEditarPessoa;
escEditarPessoa = function(p){
  _escEditarPessoaOrigF(p);
  const ov = [...document.querySelectorAll(".overlay")].pop(); if (!ov) return;
  const F = feDaPessoa(p), alvo = ov.querySelector("#epTira");
  const html = `<div class="vf-sec">FÉRIAS</div><div class="fe-l">${F.map(f => `<div class="fe-i"><div class="t"><b>🏖️ ${fePeriodo(f)}</b><small>${feDias(f)} dias${f.obs ? " · " + esc(f.obs) : ""}</small></div><button data-fe="${f.id}">Editar</button></div>`).join("")}
    <button class="es-dc add" id="feNova" style="display:block;border:1.5px dashed #9CC9E8;background:none;border-radius:12px;padding:10px;font:800 13px inherit;font-family:inherit;color:#0369A1;cursor:pointer;width:100%">+ Marcar férias</button></div>`;
  if (alvo) alvo.insertAdjacentHTML("beforebegin", html);
  ov.querySelectorAll("[data-fe]").forEach(b => b.onclick = () => { ov.remove(); feEditar(p, F.find(f => f.id === +b.dataset.fe)); });
  const nv = ov.querySelector("#feNova"); if (nv) nv.onclick = () => { ov.remove(); feEditar(p); };
};

/* furos e brechas: lembra de quem está de férias no mês */
const _escFurosOrigF = escFuros;
escFuros = function(loja){
  const F = _escFurosOrigF(loja);
  ESC_FER.filter(f => f.loja === loja).forEach(f => F.push({ g: "media", t: `${f.apelido} de férias (${fePeriodo(f)})`, x: `São ${feDias(f)} dias fora. A grade da semana não mostra isso: confira quem cobre os horários dela nesses dias.`, acao: null }));
  return F;
};

/* ===== Troca de horário entre colaboradores ===== */
Object.assign(ERROS, {
  TROCA_SEM_ESCALA: "Você ainda não está na escala desse mês. Fale com o Pedro.",
  TROCA_COLEGA: "Essa pessoa não está na escala da sua loja nesse dia.",
  TROCA_DIA: "Nesse dia um dos dois está de férias ou sem horário definido. Não dá para trocar.",
  TROCA_IGUAL: "Vocês dois já têm o mesmo horário nesse dia.",
  TROCA_DATA: "Escolha um dia de hoje em diante (e o dia da volta diferente do primeiro).",
  TROCA_REPETIDA: "Você já pediu essa troca. Aguarde a resposta.",
  TROCA_NAO_ACHEI: "Esse pedido já foi respondido ou cancelado.",
  SO_TROCA: "Só o Pedro, o Romeu e o Filipe aprovam trocas."
});
let TR_MINHAS = [], TR_LISTA = null;
(() => { const st = document.createElement("style"); st.textContent = `
  .tr-dias{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:none} .tr-dias::-webkit-scrollbar{display:none}
  .tr-dias button{flex:0 0 auto;border:0;border-radius:14px;background:var(--bg);padding:8px 10px;min-width:66px;font:800 12px/1.3 inherit;font-family:inherit;color:var(--ink);cursor:pointer;text-align:center}
  .tr-dias button small{display:block;font-weight:700;font-size:10.5px;color:var(--muted)} .tr-dias button.on{background:var(--ink);color:var(--card)} .tr-dias button.on small{color:inherit;opacity:.8}
  .tr-col{display:grid;gap:8px} .tr-col button{display:flex;align-items:center;gap:10px;border:0;border-radius:14px;background:var(--bg);padding:10px 12px;text-align:left;font-family:inherit;color:var(--ink);cursor:pointer}
  .tr-col button b{font-size:14.5px;flex:1} .tr-col button span{font-size:12px;font-weight:800;color:var(--muted);text-align:right}
  .tr-col button.on{box-shadow:0 0 0 2px var(--red) inset;background:#FDE3E1} body.escuro .tr-col button.on{background:#3A1214}
  .tr-col button:disabled{opacity:.4;cursor:default}
  .tr-prev{background:var(--bg);border-radius:16px;padding:12px;margin-top:12px;font-size:13.5px}
  .tr-prev .l{display:grid;grid-template-columns:76px 1fr auto 1fr;gap:6px;align-items:center;padding:5px 0}
  .tr-prev .l b{font-size:13.5px} .tr-prev .l s{color:var(--muted)} .tr-prev .l em{font-style:normal;font-weight:900;color:#0C7A3A}
  .tr-prev h4{margin:0 0 4px;font-size:11px;letter-spacing:.06em;color:var(--muted)}
  .tr-card{background:var(--bg);border-radius:18px;padding:12px 14px;margin-top:10px}
  .tr-card .cab{display:flex;justify-content:space-between;gap:8px;align-items:center} .tr-card .cab b{font-size:15px}
  .tr-st{font-size:10.5px;font-weight:900;letter-spacing:.05em;border-radius:8px;padding:3px 7px}
  .tr-st.pendente{background:#FFF0C2;color:#6B4500} .tr-st.aprovada{background:#DCF5E5;color:#0C5A2A} .tr-st.recusada,.tr-st.cancelada{background:#FDE3E1;color:#A50E13}
  .tr-home{display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:16px;background:#FFF0C2;color:#5A4500;padding:12px 14px;margin:0 0 12px;font:800 14px inherit;font-family:inherit;cursor:pointer;text-align:left}
  .tr-home span{flex:1} .tr-home b{background:#E0A100;color:#fff;border-radius:10px;padding:2px 8px}
  .es-home .tr-bt{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:8px;border:0;background:none;color:var(--red);font:800 14px inherit;font-family:inherit;cursor:pointer;padding:6px}
  .es-home .tr-bt svg{width:18px;height:18px;flex:0 0 auto}
  .tr-meu{font-size:12.5px;margin-top:8px;padding:8px 10px;border-radius:12px;background:var(--bg)}
`; document.head.appendChild(st); })();

const trHor = d => !d ? "—" : d.tipo === "trab" ? d.s.map(x => `${x[0]}–${x[1]}`).join(" · ") : d.tipo === "ferias" ? "Férias" : d.tipo === "vazio" ? "Sem horário" : d.tipo === "dom_def" ? "Domingo a definir" : "Folga";
const trCurto = d => !d ? "—" : d.tipo === "trab" ? `${d.s[0][0].replace(":00", "h")}–${d.s[d.s.length - 1][1].replace(":00", "h")}` : trHor(d);
const trDiaTxt = iso => `${ESC_DCURTO[new Date(iso + "T12:00:00").getDay()]} ${escDdMm(iso)}`;
const trStTxt = { pendente: "AGUARDANDO", aprovada: "APROVADA", recusada: "RECUSADA", cancelada: "CANCELADA" };
async function trCarregaMinhas(){ if (!SESSION) return; try{ TR_MINHAS = await rpc("troca_minhas", { p_token: SESSION.token }) || []; }catch(e){ TR_MINHAS = []; } }
async function trCarregaLista(){ if (!SESSION || !(FUN && FUN.troca)) return; try{ TR_LISTA = await rpc("troca_lista", { p_token: SESSION.token }); }catch(e){ TR_LISTA = null; } }

/* ---------- pedir troca (colaborador) ---------- */
function trPedir(){
  const hoje = escHojeISO(), D = []; for (let i = 0; i < 21; i++){ const x = new Date(hoje + "T12:00:00"); x.setDate(x.getDate() + i); D.push(escISO(x)); }
  let d1 = null, d2 = null, col = null, op1 = null, op2 = null, volta = false;
  const ov = folha(`<span class="tag y">🔁 Trocar horário</span>
    <p style="font-size:13px;color:var(--muted);margin:10px 2px 0">Combine primeiro com o colega. Depois peça aqui: o Pedro, o Romeu ou o Filipe aprovam e a escala muda sozinha.</p>
    <div class="vf-sec">1. QUAL DIA?</div><div class="tr-dias" id="trD1">${D.map(iso => { const m = escMeuDia(iso); return `<button data-d="${iso}">${trDiaTxt(iso)}<small>${m ? esc(trCurto(m.tipo === "trab" ? m : { tipo: m.tipo === "dom_def" ? "dom_def" : "folga" })) : "…"}</small></button>`; }).join("")}</div>
    <div id="trC"></div><div id="trV"></div><div id="trP"></div>
    <div class="ex-f" style="margin-top:12px"><label>Motivo (opcional)<input id="trM" maxlength="200" placeholder="Ex.: consulta médica"></label></div>
    <label style="display:flex;gap:10px;align-items:center;margin:12px 2px 0;font-size:14px"><input type="checkbox" id="trOk" style="width:18px;height:18px;accent-color:var(--red)"><span id="trOkT">Já combinei com o colega</span></label>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="trNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="trEnv" style="font-size:15px;padding:12px">${svg("enviar")}Pedir troca</button></div>`);
  const q = s => ov.querySelector(s);
  const prev = () => {
    if (!col || !op1){ q("#trP").innerHTML = ""; return; }
    const c1 = op1.colegas.find(x => x.chave === col), c2 = volta && op2 ? op2.colegas.find(x => x.chave === col) : null;
    const lin = (iso, eu, ele) => `<div class="l"><b>${trDiaTxt(iso)}</b><span><s>${esc(trCurto(eu))}</s></span><span>→</span><em>${esc(trCurto(ele))}</em></div>`;
    const lin2 = (iso, eu, ele) => `<div class="l"><b>${trDiaTxt(iso)}</b><span><s>${esc(trCurto(ele))}</s></span><span>→</span><em>${esc(trCurto(eu))}</em></div>`;
    q("#trP").innerHTML = `<div class="tr-prev"><h4>COMO FICA PARA VOCÊ</h4>${lin(d1, op1.eu.dia, c1.dia)}${c2 ? lin(d2, op2.eu.dia, c2.dia) : ""}
      <h4 style="margin-top:8px">PARA ${esc(c1.apelido.toUpperCase())}</h4>${lin2(d1, op1.eu.dia, c1.dia)}${c2 ? lin2(d2, op2.eu.dia, c2.dia) : ""}</div>`;
    const ruins = [[d1, op1.eu.dia, c1.dia]].concat(c2 ? [[d2, op2.eu.dia, c2.dia]] : []).filter(([, a, b]) => ["ferias", "vazio", "dom_def"].includes(a.tipo) || ["ferias", "vazio", "dom_def"].includes(b.tipo));
    if (ruins.length) q("#trP").insertAdjacentHTML("beforeend", `<div class="es-alerta" style="background:#FDE3E1;color:#A50E13;margin-top:8px">${trDiaTxt(ruins[0][0])}: um dos dois está de férias ou sem horário. Escolha outro dia.</div>`);
    q("#trOkT").textContent = `Já combinei com ${c1.apelido}`;
  };
  const pintaVolta = async () => {
    if (!col){ q("#trV").innerHTML = ""; return; }
    q("#trV").innerHTML = `<label style="display:flex;gap:10px;align-items:center;margin:14px 2px 0;font-size:14px"><input type="checkbox" id="trVc" ${volta ? "checked" : ""} style="width:18px;height:18px;accent-color:var(--red)">Destrocar em outro dia (ex.: troca de folga)</label>
      ${volta ? `<div class="vf-sec">3. DIA DA VOLTA</div><div class="tr-dias" id="trD2">${D.filter(x => x !== d1).map(iso => `<button data-d="${iso}" class="${iso === d2 ? "on" : ""}">${trDiaTxt(iso)}</button>`).join("")}</div>` : ""}`;
    q("#trVc").onchange = () => { volta = q("#trVc").checked; if (!volta){ d2 = null; op2 = null; } pintaVolta(); prev(); };
    if (volta) q("#trD2").querySelectorAll("[data-d]").forEach(b => b.onclick = async () => { d2 = b.dataset.d; q("#trD2").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      try{ op2 = await rpc("troca_opcoes", { p_token: SESSION.token, p_data: d2 }); }catch(e){ op2 = null; toast(msgErro(e)); } prev(); });
  };
  q("#trD1").querySelectorAll("[data-d]").forEach(b => b.onclick = async () => {
    d1 = b.dataset.d; col = null; q("#trD1").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    q("#trC").innerHTML = `<div class="mk-vazio2" style="margin-top:12px">Carregando…</div>`; q("#trV").innerHTML = ""; q("#trP").innerHTML = "";
    try{ op1 = await rpc("troca_opcoes", { p_token: SESSION.token, p_data: d1 }); }catch(e){ q("#trC").innerHTML = ""; return toast(msgErro(e)); }
    const eu = op1.eu.dia, igual = c => c.dia.tipo === eu.tipo && JSON.stringify(c.dia.s || null) === JSON.stringify(eu.s || null);
    const ruim = c => ["ferias", "vazio", "dom_def"].includes(c.dia.tipo) || igual(c);
    q("#trC").innerHTML = `<div class="vf-sec">2. COM QUEM? <span style="font-weight:700;letter-spacing:0">· você: ${esc(trHor(eu))}</span></div>
      <div class="tr-col">${op1.colegas.map(c => `<button data-c="${esc(c.chave)}" ${ruim(c) || ["ferias", "vazio", "dom_def"].includes(eu.tipo) ? "disabled" : ""}><b>${esc(c.apelido)}</b><span>${esc(trHor(c.dia))}${igual(c) ? "<br>mesmo horário" : ""}</span></button>`).join("")}</div>`;
    q("#trC").querySelectorAll("[data-c]").forEach(x => x.onclick = () => { col = x.dataset.c; q("#trC").querySelectorAll("[data-c]").forEach(y => y.classList.toggle("on", y === x)); pintaVolta(); prev(); });
  });
  q("#trNo").onclick = () => ov.remove();
  q("#trEnv").onclick = async () => {
    if (!d1) return toast("Escolha o dia."); if (!col) return toast("Escolha com quem vai trocar.");
    if (volta && !d2) return toast("Escolha o dia da volta, ou desmarque essa opção.");
    if (!q("#trOk").checked) return toast("Combine antes com o colega e marque a caixinha.");
    const bt = q("#trEnv"); bt.disabled = true;
    try{ await rpc("troca_pedir", { p_token: SESSION.token, p_colega: col, p_data1: d1, p_data2: volta ? d2 : null, p_motivo: q("#trM").value });
      ov.remove(); toast("Pedido enviado para o Pedro, o Romeu e o Filipe."); await trCarregaMinhas(); pintaEscHome(); }
    catch(e){ bt.disabled = false; toast(msgErro(e)); }
  };
}

/* ---------- cartão de uma troca ---------- */
function trCard(t, modo){
  const hoje = escHojeISO();
  const dias = (t.dias || []).map(x => `<div class="l"><b>${trDiaTxt(x.data)}</b><span>${esc(t.sol)}: <s>${esc(trCurto(x.sol))}</s> → <em>${esc(trCurto(x.colega))}</em></span></div>
      <div class="l"><b></b><span>${esc(t.colega)}: <s>${esc(trCurto(x.colega))}</s> → <em>${esc(trCurto(x.sol))}</em></span></div>`).join("");
  return `<div class="tr-card"><div class="cab"><b>${esc(t.sol)} ⇄ ${esc(t.colega)}</b><span class="tr-st ${t.status}">${trStTxt[t.status]}</span></div>
    <div style="font-size:12.5px;color:var(--muted);margin-top:2px">${esc(t.loja)} · ${trDiaTxt(t.data1)}${t.data2 ? " e " + trDiaTxt(t.data2) : ""} · pedido ${quandoRel(t.criado_em)}</div>
    ${dias ? `<div class="tr-prev" style="margin-top:8px;background:var(--card)">${dias.replace(/class="l"/g, 'class="l" style="grid-template-columns:76px 1fr"')}</div>` : ""}
    ${t.motivo ? `<div style="font-size:13px;margin-top:6px">💬 ${esc(t.motivo)}</div>` : ""}
    ${t.resposta ? `<div style="font-size:13px;margin-top:6px">↩️ ${esc(t.resposta)}</div>` : ""}
    ${t.status !== "pendente" && t.resolvido_por ? `<div style="font-size:12px;color:var(--muted);margin-top:4px">${t.status === "aprovada" ? "Aprovada" : "Recusada"} por ${esc(primeiroNome(t.resolvido_por))}</div>` : ""}
    ${modo === "aprovar" && t.status === "pendente" ? `<div class="row" style="margin-top:10px"><button class="bigbtn btn-ghost" data-tr-no="${t.id}" style="font-size:14px;padding:10px">Recusar</button><button class="bigbtn btn-red" data-tr-ok="${t.id}" style="font-size:14px;padding:10px">✓ Aprovar</button></div>` : ""}
    ${modo === "meu" && t.status === "pendente" && t.eu_pedi ? `<button data-tr-can="${t.id}" style="border:0;background:none;color:var(--red);font:800 13px inherit;font-family:inherit;cursor:pointer;padding:8px 0 0">Cancelar pedido</button>` : ""}
  </div>`;
}

/* ---------- aprovar (Pedro, Romeu, Filipe) ---------- */
async function trAprovarFolha(){
  await trCarregaLista();
  if (!TR_LISTA) return toast("Não consegui abrir as trocas.");
  let aba = "pend";
  const ov = folha(`<span class="tag y">🔁 Trocas de horário</span><div class="pd-seg" id="trAb" style="margin-top:12px"><button data-a="pend">Para aprovar</button><button data-a="feitas">Respondidas</button></div><div id="trL"></div>
    <button class="bigbtn btn-ghost" id="trX" style="font-size:15px;padding:12px;margin-top:14px">Fechar</button>`);
  const q = s => ov.querySelector(s);
  const pinta = () => {
    q("#trAb").querySelectorAll("button").forEach(b => { b.classList.toggle("on", b.dataset.a === aba); if (b.dataset.a === "pend") b.innerHTML = `Para aprovar${TR_LISTA.pendentes.length ? `<span class="ex-badge">${TR_LISTA.pendentes.length}</span>` : ""}`; });
    const L = aba === "pend" ? TR_LISTA.pendentes : TR_LISTA.feitas;
    q("#trL").innerHTML = L.length ? L.map(t => trCard(t, "aprovar")).join("") : `<div class="mk-vazio2" style="margin-top:12px">${aba === "pend" ? "Nenhuma troca esperando." : "Nenhuma troca respondida ainda."}</div>`;
    q("#trL").querySelectorAll("[data-tr-ok]").forEach(b => b.onclick = () => resp(+b.dataset.trOk, true));
    q("#trL").querySelectorAll("[data-tr-no]").forEach(b => b.onclick = () => resp(+b.dataset.trNo, false));
  };
  const resp = (id, ok) => {
    const t = TR_LISTA.pendentes.find(x => x.id === id);
    const o2 = folha(`<span class="tag y">${ok ? "Aprovar" : "Recusar"} troca</span><p style="font-size:14px;margin:12px 2px 0"><b>${esc(t.sol)} ⇄ ${esc(t.colega)}</b> · ${trDiaTxt(t.data1)}${t.data2 ? " e " + trDiaTxt(t.data2) : ""}</p>
      ${ok ? `<p style="font-size:13px;color:var(--muted);margin:6px 2px 0">A escala dos dois muda sozinha nesses dias.</p>` : ""}
      <div class="ex-f" style="margin-top:12px"><label>Recado para eles (opcional)<input id="trR" maxlength="200" placeholder="${ok ? "Ex.: Ok, combinado" : "Ex.: Nesse dia não dá, a loja fica descoberta"}"></label></div>
      <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="trRn" style="font-size:15px;padding:12px">Voltar</button><button class="bigbtn btn-red" id="trRo" style="font-size:15px;padding:12px">${ok ? "✓ Aprovar" : "Recusar"}</button></div>`);
    o2.querySelector("#trRn").onclick = () => o2.remove();
    o2.querySelector("#trRo").onclick = async () => { const b = o2.querySelector("#trRo"); b.disabled = true;
      try{ await rpc("troca_responder", { p_token: SESSION.token, p_id: id, p_aprovar: ok, p_resposta: o2.querySelector("#trR").value });
        o2.remove(); toast(ok ? "Troca aprovada. A escala já foi mudada." : "Troca recusada."); await trCarregaLista(); pinta(); trPintaHomeAprov();
        if (typeof ESC !== "undefined" && ESC && ESC.mes && document.getElementById("esCorpo")){ await carregaEsc(ESC.mes); desenhaEsc(); } }
      catch(e){ b.disabled = false; toast(msgErro(e)); } };
  };
  q("#trAb").querySelectorAll("button").forEach(b => b.onclick = () => { aba = b.dataset.a; pinta(); });
  q("#trX").onclick = () => ov.remove();
  pinta();
}

/* ---------- tela inicial ---------- */
function trPintaHomeAprov(){
  const home = document.querySelector("#viewHome"); if (!home) return;
  let el = document.getElementById("trAprovHome");
  const n = TR_LISTA && TR_LISTA.pendentes ? TR_LISTA.pendentes.length : 0;
  if (!n){ if (el) el.remove(); return; }
  if (!el){ el = document.createElement("button"); el.id = "trAprovHome"; el.className = "tr-home"; const ola = home.querySelector(".h-ola"); if (!ola) return; ola.after(el); el.onclick = trAprovarFolha; }
  el.innerHTML = `🔁 <span>Trocas de horário esperando aprovação</span><b>${n}</b>`;
}
const _pintaEscHomeOrigT = pintaEscHome;
pintaEscHome = function(){
  _pintaEscHomeOrigT();
  const box = document.querySelector("#hEsc .es-home"); if (!box) return;
  const hoje = escHojeISO(), ver = box.querySelector("#esMinha");
  const meus = (TR_MINHAS || []).filter(t => t.status === "pendente" || (t.status !== "cancelada" && (t.data2 || t.data1) >= hoje && new Date(t.resolvido_em || t.criado_em) > Date.now() - 3 * 864e5));
  const linhas = meus.slice(0, 3).map(t => `<div class="tr-meu"><span class="tr-st ${t.status}">${trStTxt[t.status]}</span> Troca com <b>${esc(t.eu_pedi ? t.colega : t.sol)}</b> · ${trDiaTxt(t.data1)}${t.data2 ? " e " + trDiaTxt(t.data2) : ""}</div>`).join("");
  if (ver && !box.querySelector(".tr-bt")){ ver.insertAdjacentHTML("afterend", `<button class="tr-bt" id="trBt">${svg("troca") || "🔁"}Trocar horário com um colega</button>${linhas}`); box.querySelector("#trBt").onclick = trPedir; }
};
const _carregaEscHomeOrigT = carregaEscHome;
carregaEscHome = async function(){ await Promise.all([trCarregaMinhas(), trCarregaLista()]); const r = await _carregaEscHomeOrigT(); trPintaHomeAprov(); return r; };

/* ---------- Minha escala: lista das trocas ---------- */
const _escMinhaFolhaOrigT = escMinhaFolha;
escMinhaFolha = async function(){
  const r = await _escMinhaFolhaOrigT();
  const ov = [...document.querySelectorAll(".overlay")].pop(); if (!ov || !TR_MINHAS.length) return r;
  const alvo = ov.querySelector(".es-mm"); if (!alvo) return r;
  alvo.insertAdjacentHTML("beforebegin", `<div class="vf-sec">MINHAS TROCAS</div>${TR_MINHAS.slice(0, 5).map(t => trCard(Object.assign({}, t, { dias: null }), "meu")).join("")}<div class="vf-sec">DIA A DIA</div>`);
  ov.querySelectorAll("[data-tr-can]").forEach(b => b.onclick = async () => { try{ await rpc("troca_cancelar", { p_token: SESSION.token, p_id: +b.dataset.trCan }); toast("Pedido cancelado."); ov.remove(); await trCarregaMinhas(); pintaEscHome(); }catch(e){ toast(msgErro(e)); } });
  return r;
};

/* ---------- menu de quem aprova ---------- */
const itensMenuTr = itensMenu;
itensMenu = function(){ const I = itensMenuTr(); if (FUN && FUN.troca){ const i = I.findIndex(x => x[0] === "escala"); I.splice(i < 0 ? I.length : i + 1, 0, ["trocas", "troca", "Trocas de horário"]); } return I; };
const gruposDeskTr = gruposDesk;
gruposDesk = function(){ const G = gruposDeskTr(); if (FUN && FUN.troca){ const a = G.find(g => g.k === "menu"); if (a){ const i = a.it.findIndex(x => x[0] === "escala"); a.it.splice(i < 0 ? a.it.length : i + 1, 0, ["trocas", "troca", "Trocas de horário"]); } } return G; };
const irParaTr = irPara;
irPara = function(dest){ if (dest === "trocas"){ fechaGaveta(); setTimeout(trAprovarFolha, 180); return; } return irParaTr(dest); };
setInterval(async () => { if (SESSION && FUN && FUN.troca && document.visibilityState === "visible"){ await trCarregaLista(); trPintaHomeAprov(); } }, 90000);

/* ===== Escala: feriados (horário especial que passa por cima da escala do dia) + aba Mês ===== */
(() => { const st = document.createElement("style"); st.textContent = `
  .fr-l{display:grid;gap:10px}
  .fr-i{background:var(--card);border-radius:20px;padding:14px;cursor:pointer}
  .fr-i .cab{display:flex;align-items:center;gap:10px} .fr-i .cab b{font-size:16px;flex:1} .fr-i .dt{font-size:12px;font-weight:900;letter-spacing:.05em;color:#7C3AED}
  .fr-i .gr{font-size:13px;margin-top:6px;color:var(--ink)} .fr-i .gr span{color:var(--muted)}
  .fr-add{display:block;width:100%;border:1.5px dashed #C4B5FD;background:none;border-radius:18px;padding:14px;font:800 14px inherit;font-family:inherit;color:#6D28D9;cursor:pointer}
  .fr-g{background:var(--bg);border-radius:18px;padding:12px;margin-top:10px}
  .fr-g .top{display:flex;align-items:center;gap:8px} .fr-g .top b{flex:1;font-size:13px;letter-spacing:.04em}
  .fr-h{display:flex;align-items:center;gap:8px;width:100%;border:0;border-radius:12px;background:var(--card);padding:10px 12px;font:800 14px inherit;font-family:inherit;color:var(--ink);cursor:pointer;margin-top:8px;text-align:left}
  .fr-h span{flex:1}
  .fr-pp{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .fr-pp button{border:0;border-radius:10px;padding:7px 10px;background:var(--card);font:800 12.5px inherit;font-family:inherit;color:var(--ink);cursor:pointer}
  .fr-pp button.on{background:#7C3AED;color:#fff} .fr-pp button:disabled{opacity:.35;cursor:default}
  .fr-x{border:0;background:none;color:var(--red);font:800 12px inherit;font-family:inherit;cursor:pointer}
  .es-c.feriado{background:#EDE7FF !important;color:#4C1D95 !important} body.escuro .es-c.feriado{background:#251A4A !important;color:#CDBFFF !important}
  /* calendário do mês */
  .ms-cab{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:4px} .ms-cab span{text-align:center;font-size:10.5px;font-weight:900;letter-spacing:.06em;color:var(--muted)}
  .ms-g{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
  .ms-d{position:relative;border:0;border-radius:12px;background:var(--card);min-height:70px;padding:5px 4px 4px;font-family:inherit;color:var(--ink);cursor:pointer;text-align:left;display:flex;flex-direction:column;gap:2px;overflow:hidden}
  .ms-d.vz{background:none;cursor:default} .ms-d .n{font-size:13px;font-weight:900} .ms-d .q{font-size:10.5px;font-weight:800;color:var(--muted)}
  .ms-d .q b{color:var(--ink);font-size:12.5px}
  .ms-d .tg{font-size:9.5px;font-weight:900;border-radius:6px;padding:1px 4px;align-self:flex-start;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ms-d .tg.fe{background:#EDE7FF;color:#5B21B6} .ms-d .tg.fr{background:#E0F2FE;color:#075985} .ms-d .tg.tr{background:#FFF0C2;color:#6B4500}
  .ms-d.dom{background:#FFF9E0} body.escuro .ms-d.dom{background:#2A2500}
  .ms-d.hoje{box-shadow:0 0 0 2px var(--red) inset} .ms-d.feriado{background:#F3EEFF} body.escuro .ms-d.feriado{background:#1E1638}
  .ms-d.pouco .q b{color:var(--red)}
  .ms-bar{height:4px;border-radius:2px;background:var(--bg);margin-top:auto;overflow:hidden} .ms-bar i{display:block;height:100%;background:#16A34A;border-radius:2px}
  .ms-leg{display:flex;flex-wrap:wrap;gap:10px;font-size:11.5px;color:var(--muted);margin:10px 2px 0} .ms-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}
  .ms-p{display:grid;gap:6px} .ms-p .l{display:flex;align-items:center;gap:10px;background:var(--bg);border-radius:12px;padding:9px 12px}
  .ms-p .l b{flex:1;font-size:14px} .ms-p .l span{font-size:12.5px;font-weight:800;text-align:right} .ms-p .l.fo span{color:var(--muted)} .ms-p .l.ed{cursor:pointer}
`; document.head.appendChild(st); })();

const FR_NACIONAIS = { "01-01": "Confraternização Universal", "04-21": "Tiradentes", "05-01": "Dia do Trabalho", "09-07": "Independência", "10-12": "Nossa Senhora Aparecida", "11-02": "Finados", "11-15": "Proclamação da República", "11-20": "Consciência Negra", "12-25": "Natal" };
const frDefs = loja => ((ESC.regras.feriados || {})[loja || escLoja]) || {};
function escFerQtd(){ try{ return Object.keys(frDefs(escLoja)).filter(k => k.startsWith(ESC.mes)).length; }catch(e){ return 0; } }
const frHor = s => s ? s.map(x => `${x[0]}–${x[1]}`).join(" · ") : "Folga";

/* ---------- aba Feriados ---------- */
function escVerFeriados(C){
  const F = Object.entries(frDefs(escLoja)).filter(([iso]) => iso.startsWith(ESC.mes)).sort();
  const P = escPessoasDa(escLoja), nome = k => (P.find(p => p.chave === k) || { apelido: "?" }).apelido;
  C.innerHTML = `<div class="fr-l">${F.map(([iso, f]) => `<div class="fr-i" data-fr="${iso}"><div class="cab"><b>⭐ ${esc(f.nome)}</b><span class="dt">${ESC_DCURTO[new Date(iso + "T12:00:00").getDay()].toUpperCase()} ${escDdMm(iso)}</span></div>
      ${f.grupos.map(g => `<div class="gr">${esc(frHor(g.s))} <span>· ${g.chaves.length === P.length ? "todos" : g.chaves.map(nome).map(esc).join(", ")}</span></div>`).join("")}
      <div class="gr"><span>Quem não foi escolhido: ${f.resto === "normal" ? "escala normal" : "folga"}</span></div></div>`).join("")}
    <button class="fr-add" id="frNovo">+ Horário de feriado</button></div>
    <p style="font-size:12.5px;color:var(--muted);margin:10px 4px 0">O horário do feriado passa por cima da escala só naquele dia, para ${esc(escLoja)}. Aparece para o colaborador na tela inicial, em Minha escala e no ponto.</p>`;
  C.querySelector("#frNovo").onclick = () => frEditar(null);
  C.querySelectorAll("[data-fr]").forEach(el => el.onclick = () => frEditar(el.dataset.fr));
}

function frEditar(isoEd){
  const loja = escLoja, P = escPessoasDa(loja), D = escDiasDoMes(ESC.mes), defs = frDefs(loja);
  const sug = () => { const h = escHojeISO(); return D.find(d => d >= h && FR_NACIONAIS[d.slice(5)] && !defs[d]) || D.find(d => d >= h) || D[0]; };
  let iso = isoEd || sug(), ant = isoEd ? JSON.parse(JSON.stringify(defs[isoEd])) : null;
  let nm = ant ? ant.nome : (FR_NACIONAIS[iso.slice(5)] || ""), resto = ant ? ant.resto : "folga";
  let G = ant ? ant.grupos : [{ s: (ESC.regras.domingo || {})[loja] || [["07:00", "12:00", "Loja"]], chaves: P.map(p => p.chave), modo: "todos" }];
  G.forEach(g => { if (!g.modo) g.modo = g.chaves.length === P.length ? "todos" : g.chaves.length === 1 ? "um" : "alguns"; });
  const ov = folha(`<span class="tag y">⭐ ${isoEd ? "Feriado" : "Horário de feriado"} · ${esc(loja)}</span>
    <div class="row" style="margin-top:14px;gap:10px"><div class="ex-f" style="flex:0 0 46%"><label>Dia<input type="date" id="frD" value="${iso}" min="${D[0]}" ${isoEd ? "disabled" : ""}></label></div>
      <div class="ex-f" style="flex:1"><label>Nome<input id="frN" maxlength="40" value="${esc(nm)}" placeholder="Ex.: Natal"></label></div></div>
    <div id="frGs"></div>
    <button class="fr-add" id="frMais" style="margin-top:10px;padding:10px;font-size:13px">+ Outro horário (outro grupo de pessoas)</button>
    <div class="vf-sec">QUEM NÃO FOI ESCOLHIDO</div><div class="pd-seg" id="frR"><button data-r="folga">Folga</button><button data-r="normal">Escala normal</button></div>
    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="frNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="frOk" style="font-size:15px;padding:12px">Salvar feriado</button></div>
    ${isoEd ? `<button id="frDel" style="display:block;width:100%;margin-top:12px;border:0;background:none;color:var(--red);font:800 14px inherit;font-family:inherit;cursor:pointer;padding:10px">Tirar este feriado (volta a escala normal)</button>` : ""}`);
  const q = s => ov.querySelector(s);
  const usados = gi => new Set(G.flatMap((g, i) => i === gi ? [] : g.chaves));
  const pinta = () => {
    q("#frR").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.r === resto));
    q("#frGs").innerHTML = G.map((g, i) => { const U = usados(i);
      return `<div class="fr-g"><div class="top"><b>${G.length > 1 ? `GRUPO ${i + 1}` : "QUEM TRABALHA"}</b>${G.length > 1 ? `<button class="fr-x" data-gx="${i}">Tirar grupo</button>` : ""}</div>
        <div class="pd-seg" style="margin-top:8px" data-gm="${i}"><button data-m="todos">Todos</button><button data-m="alguns">Alguns</button><button data-m="um">Só um</button></div>
        ${g.modo === "todos" ? `<div style="font-size:12.5px;color:var(--muted);margin:8px 2px 0">${P.filter(p => !U.has(p.chave)).length} pessoas de ${esc(loja)}</div>`
          : `<div class="fr-pp" data-gp="${i}">${P.map(p => `<button data-k="${esc(p.chave)}" class="${g.chaves.includes(p.chave) ? "on" : ""}" ${U.has(p.chave) ? "disabled" : ""}>${esc(p.apelido)}</button>`).join("")}</div>`}
        <button class="fr-h" data-gh="${i}">🕘 <span>${esc(frHor(g.s))}${g.s ? ` <small style="color:var(--muted)">(${escDur(escTotal(g.s))})</small>` : ""}</span>Mudar ›</button></div>`; }).join("");
    G.forEach((g, i) => q(`[data-gm="${i}"]`).querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.m === g.modo)));
    q("#frGs").querySelectorAll("[data-gm]").forEach(el => el.querySelectorAll("button").forEach(b => b.onclick = () => { const g = G[+el.dataset.gm], U = usados(+el.dataset.gm), era = g.modo; g.modo = b.dataset.m;
      g.chaves = g.modo === "todos" ? P.filter(p => !U.has(p.chave)).map(p => p.chave) : era === "todos" ? [] : g.modo === "um" ? g.chaves.slice(0, 1) : g.chaves; pinta(); }));
    q("#frGs").querySelectorAll("[data-gp]").forEach(el => el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const g = G[+el.dataset.gp], k = b.dataset.k;
      if (g.modo === "um") g.chaves = [k]; else g.chaves = g.chaves.includes(k) ? g.chaves.filter(x => x !== k) : g.chaves.concat(k); pinta(); }));
    q("#frGs").querySelectorAll("[data-gh]").forEach(b => b.onclick = () => { const g = G[+b.dataset.gh];
      escEditarSegs({ titulo: `Horário no feriado${G.length > 1 ? " · grupo " + (+b.dataset.gh + 1) : ""}`, segs: g.s || [["07:00", "12:00", "Loja"]], folga: !g.s, podeFolga: true, salvar: async segs => { g.s = segs; pinta(); } }); });
    q("#frGs").querySelectorAll("[data-gx]").forEach(b => b.onclick = () => { G.splice(+b.dataset.gx, 1); pinta(); });
  };
  q("#frD").onchange = () => { iso = q("#frD").value; if (!q("#frN").value.trim() && FR_NACIONAIS[iso.slice(5)]) q("#frN").value = FR_NACIONAIS[iso.slice(5)]; };
  q("#frMais").onclick = () => { const U = usados(-1); G.forEach(g => { if (g.modo === "todos") g.modo = "alguns"; }); G.push({ s: [["13:00", "18:00", "Loja"]], chaves: [], modo: "alguns" }); void U; pinta(); };
  q("#frR").querySelectorAll("button").forEach(b => b.onclick = () => { resto = b.dataset.r; pinta(); });
  q("#frNo").onclick = () => ov.remove();
  q("#frOk").onclick = async () => {
    iso = q("#frD").value; nm = q("#frN").value.trim();
    if (!iso) return toast("Escolha o dia."); if (!iso.startsWith(ESC.mes)){ const m2 = iso.slice(0, 7); if (!(ESC.meses || []).includes(m2)) return toast(`A escala de ${escMesNome(m2)} ainda não existe. Use "Replicar para outro mês" primeiro.`); await carregaEsc(m2); if (frDefs(loja)[iso]){ ov.remove(); escAba = "fer"; desenhaEsc(); return toast("Esse dia já tem feriado. Toque nele na lista para mudar."); } }
    if (!nm) return toast("Escreva o nome do feriado.");
    if (!isoEd && defs[iso]) return toast("Esse dia já tem feriado. Toque nele na lista para mudar.");
    const grupos = G.map(g => ({ s: g.s, chaves: g.chaves.slice() })).filter(g => g.chaves.length);
    if (!grupos.length) return toast("Escolha quem trabalha no feriado.");
    const bt = q("#frOk"); bt.disabled = true;
    try{ await frAplica(loja, iso, { nome: nm, resto, grupos }); ov.remove(); toast(`Feriado salvo: ${nm} (${escDdMm(iso)}).`); escAba = "fer"; desenhaEsc(); }
    catch(e){ bt.disabled = false; toast(msgErro(e)); }
  };
  if (isoEd) q("#frDel").onclick = async () => { const b = q("#frDel"); if (!b.dataset.ok){ b.dataset.ok = "1"; b.textContent = "Toque de novo para confirmar"; return; }
    try{ await frAplica(loja, isoEd, null); ov.remove(); toast("Feriado tirado. Vale a escala normal."); desenhaEsc(); }catch(e){ toast(msgErro(e)); } };
  pinta();
}

/* grava o feriado nas datas de cada pessoa da loja (def = null tira) */
async function frAplica(loja, iso, def){
  const P = escPessoasDa(loja), wd = new Date(iso + "T12:00:00").getDay(), mud = [];
  P.forEach(p => {
    const antes = JSON.stringify(p.datas[iso] || null), x = p.datas[iso];
    const g = def && def.grupos.find(g => g.chaves.includes(p.chave));
    if (g) p.datas[iso] = g.s ? { trab: true, s: g.s, dom: wd === 0, feriado: def.nome, motivo: def.nome } : { folga: true, feriado: def.nome, motivo: `Feriado · ${def.nome}` };
    else if (def && def.resto === "folga") p.datas[iso] = { folga: true, feriado: def.nome, motivo: `Feriado · ${def.nome}` };
    else if (x && x.feriado) delete p.datas[iso];
    if (JSON.stringify(p.datas[iso] || null) !== antes) mud.push(p);
  });
  for (let i = 0; i < mud.length; i += 6) await Promise.all(mud.slice(i, i + 6).map(escSalvaP));
  const F = Object.assign({}, ESC.regras.feriados || {}), L = Object.assign({}, F[loja] || {});
  if (def) L[iso] = def; else delete L[iso];
  F[loja] = L; ESC.regras.feriados = F;
  await rpc("esc_salvar_regras", { p_token: SESSION.token, p_mes: ESC.mes, p_regras: ESC.regras });
}

/* ---------- aba Mês (calendário com o mês inteiro) ---------- */
function escVerMes(C){
  const P = escPessoasDa(escLoja), D = escDiasDoMes(ESC.mes), hoje = escHojeISO(), FD = frDefs(escLoja);
  const off = (new Date(D[0] + "T12:00:00").getDay() + 6) % 7; // semana começa na segunda
  const info = iso => { let t = 0, fe = 0, tr = 0; P.forEach(p => { const d = escDia(p, iso, ESC.regras); if (d.tipo === "trab" || d.tipo === "dom_def") t++; if (d.ferias) fe++; const x = p.datas[iso]; if (x && x.troca) tr++; }); return { t, fe, tr: tr / 2 }; };
  const I = D.map(info), mx = Math.max(1, ...I.map(x => x.t)), media = I.filter((x, i) => new Date(D[i] + "T12:00:00").getDay() !== 0).reduce((a, x) => a + x.t, 0) / Math.max(1, I.filter((x, i) => new Date(D[i] + "T12:00:00").getDay() !== 0).length);
  C.innerHTML = `<div style="background:var(--card);border-radius:20px;padding:10px">
    <div class="ms-cab">${["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"].map(x => `<span>${x}</span>`).join("")}</div>
    <div class="ms-g">${Array.from({ length: off }, () => `<div class="ms-d vz"></div>`).join("")}${D.map((iso, i) => { const wd = new Date(iso + "T12:00:00").getDay(), x = I[i], f = FD[iso];
      return `<button class="ms-d ${wd === 0 ? "dom" : ""} ${iso === hoje ? "hoje" : ""} ${f ? "feriado" : ""} ${wd !== 0 && x.t < media * 0.7 ? "pouco" : ""}" data-iso="${iso}">
        <span class="n">${+iso.slice(8)}</span><span class="q"><b>${x.t}</b> trab.</span>
        ${f ? `<span class="tg fe">⭐ ${esc(f.nome)}</span>` : ""}${x.fe ? `<span class="tg fr">🏖️ ${x.fe}</span>` : ""}${x.tr ? `<span class="tg tr">🔁 ${x.tr}</span>` : ""}
        <span class="ms-bar"><i style="width:${Math.round(x.t / mx * 100)}%"></i></span></button>`; }).join("")}</div></div>
    <div class="ms-leg"><span><b style="color:var(--ink)">nº</b> = pessoas trabalhando</span><span><i style="background:#EDE7FF"></i>Feriado</span><span><i style="background:#E0F2FE"></i>Férias</span><span><i style="background:#FFF0C2"></i>Troca</span><span><i style="background:#FFF9E0"></i>Domingo</span><span style="color:var(--red)">vermelho = pouca gente</span></div>
    <p style="font-size:12.5px;color:var(--muted);margin:8px 4px 0">Toque num dia para ver quem trabalha e em que horário${escEditor() ? ", e mudar só aquele dia" : ""}.</p>`;
  C.querySelectorAll("[data-iso]").forEach(b => b.onclick = () => escMesDia(b.dataset.iso));
}
function escMesDia(iso){
  const P = escPessoasDa(escLoja), wd = new Date(iso + "T12:00:00").getDay(), f = frDefs(escLoja)[iso];
  const L = P.map(p => ({ p, d: escDia(p, iso, ESC.regras) })).sort((a, b) => ((a.d.tipo === "trab" ? 0 : 1) - (b.d.tipo === "trab" ? 0 : 1)) || (a.d.s && b.d.s ? escMin(a.d.s[0][0]) - escMin(b.d.s[0][0]) : 0) || a.p.ordem - b.p.ordem);
  const tx = d => d.tipo === "trab" ? frHor(d.s) : d.tipo === "dom_def" ? "Domingo · a definir" : d.motivo === "Folga da semana" ? "Folga" : d.motivo === "Sem horário na escala" ? "Sem horário" : (d.motivo || "Folga");
  const ov = folha(`<span class="tag y">${ESC_DIAS[wd]} ${escDdMm(iso)} · ${esc(escLoja)}</span>${f ? `<div class="ec-guia" style="margin:12px 0 0;background:#EDE7FF;color:#4C1D95">⭐ <b>${esc(f.nome)}</b>: horário de feriado neste dia.</div>` : ""}
    <div class="vf-sec">${L.filter(x => x.d.tipo === "trab").length} TRABALHANDO</div>
    <div class="ms-p">${L.map(({ p, d }) => `<div class="l ${d.tipo === "trab" ? "" : "fo"} ${escEditor() ? "ed" : ""}" data-k="${esc(p.chave)}"><b>${esc(p.apelido)}</b><span>${esc(tx(d))}${(p.datas[iso] || {}).troca ? " 🔁" : ""}${d.ferias ? " 🏖️" : ""}</span></div>`).join("")}</div>
    <button class="bigbtn btn-ghost" id="msX" style="font-size:15px;padding:12px;margin-top:14px">Fechar</button>`);
  ov.querySelector("#msX").onclick = () => ov.remove();
  if (escEditor()) ov.querySelectorAll("[data-k]").forEach(el => el.onclick = () => { const p = ESC.pessoas.find(x => x.chave === el.dataset.k), d = escDia(p, iso, ESC.regras);
    if (d.ferias) return toast(`${p.apelido} está de férias nesse dia.`);
    escEditarSegs({ titulo: `${p.apelido} · só ${ESC_DCURTO[wd]} ${escDdMm(iso)}`, segs: d.s || [], folga: d.tipo !== "trab", podeFolga: true,
      salvar: async segs => { const x = p.datas[iso] || {}; p.datas[iso] = segs ? Object.assign({ trab: true, s: segs, dom: wd === 0 }, x.feriado ? { feriado: x.feriado, motivo: x.feriado } : {}) : Object.assign({ folga: true, motivo: x.feriado ? `Feriado · ${x.feriado}` : "Folga" }, x.feriado ? { feriado: x.feriado } : {});
        await escSalvaP(p); ov.remove(); desenhaEsc(); escMesDia(iso); } }); });
}

/* ---------- célula roxa na grade quando o dia da semana tem feriado no mês: só o selo no cabeçalho ---------- */

/* ===== PONTO: registro interno de presença (raio da loja + digital/Face ID ou senha + selfie opcional) ===== */
ICO.digital = '<path d="M12 11v3a6 6 0 0 1-1.2 3.6"/><path d="M8.5 7.7A5 5 0 0 1 17 11v1.5M7 11a5 5 0 0 1 .3-1.7"/><path d="M14.5 14.5c0 2-.6 3.9-1.6 5.5M5 18a10 10 0 0 0 2-6 5 5 0 0 1 .2-1.5M4 7.5A9 9 0 0 1 20 11v1"/>';
ICO.pino = '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>';
const PT_TIPOS = { entrada: "Entrada", intervalo: "Intervalo", volta: "Volta", saida: "Saída" };
const PT_ORDEM = ["entrada", "intervalo", "volta", "saida"];
const ptTipoDe = k => ({ Entrada: "entrada", Intervalo: "intervalo", Volta: "volta", "Saída": "saida" })[k] || String(k).toLowerCase();
Object.assign(ERROS, { PONTO_DISPENSADO: "Você não precisa bater ponto (cargo de confiança).", PONTO_SENHA: "Senha errada.", PONTO_VERIFICAR: "Confirme com a digital, o Face ID ou a senha.", PONTO_GPS: "Não consegui pegar sua localização.",
  PONTO_SEM_LOJA: "A localização da loja ainda não foi cadastrada. Avise o Pedro.", PONTO_FOTO: "Esta loja pede uma selfie para bater o ponto.",
  PONTO_REPETIDO: "Você acabou de bater esse ponto.", PONTO_DATA: "Data inválida (até 7 dias atrás).", PONTO_MOTIVO: "Escreva o motivo.", PONTO_TIPO: "Escolha o tipo da batida." });
let PONTO = null, PTG = { aba: "hoje", loja: null, rel: null, pessoa: null, pend: [] };
const ptLocal = q => { const d = new Date(q), s = d.toLocaleString("sv-SE", { timeZone: "America/Fortaleza", hour12: false }); return { iso: s.slice(0, 10), hm: s.slice(11, 16), min: +s.slice(11, 13) * 60 + +s.slice(14, 16) }; };
const ptDist = m => m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1).replace(".", ",")} km`;
function ptHaversine(a, b, c, d){ const r = x => x * Math.PI / 180, R = 6371000, h = Math.sin(r(c - a) / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(r(d - b) / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
document.head.insertAdjacentHTML("beforeend", `<style>
  .es-home .tl em{display:block;font-style:normal;font-size:10.5px;font-weight:800;color:#118A3E;margin-top:1px} .es-home .tl em.f{color:var(--red)}
  .es-home .tl > div.falta i{background:var(--card);box-shadow:0 0 0 3px var(--red) inset}
  .pt-box{margin-top:12px;display:grid;gap:8px}
  .pt-bater{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;border:0;border-radius:18px;padding:15px;font:900 16.5px inherit;font-family:inherit;cursor:pointer;background:var(--red);color:#fff;box-shadow:0 8px 20px rgba(215,20,26,.28)}
  .pt-bater svg{width:22px;height:22px} .bigbtn:disabled{opacity:.45;filter:grayscale(.4);cursor:not-allowed} .pt-bater small{font-weight:700;opacity:.85;font-size:12.5px}
  .pt-esq{border:0;background:none;color:var(--muted);font:700 13px inherit;font-family:inherit;cursor:pointer;text-decoration:underline;padding:2px}
  .pt-falta{background:#FDE3E1;color:#A50E13;border-radius:14px;padding:10px 12px;font-size:13px;font-weight:700;display:flex;gap:10px;align-items:center}
  .pt-falta button{margin-left:auto;flex:none;border:0;border-radius:10px;padding:8px 10px;background:#A50E13;color:#fff;font:800 12.5px inherit;font-family:inherit;cursor:pointer}
  body.escuro .pt-falta{background:#3A1214;color:#FF8A8E}
  .pt-loc{display:flex;gap:12px;align-items:center;border-radius:16px;padding:12px 14px;background:var(--bg);margin-top:12px}
  .pt-loc i{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#E3F4E8;color:#118A3E}
  .pt-loc i svg{width:22px;height:22px} .pt-loc.ruim i{background:#FDE3E1;color:#A50E13} .pt-loc.esp i{background:#FFF0C2;color:#8A5A00}
  .pt-loc b{display:block;font-size:14.5px} .pt-loc small{color:var(--muted);font-size:12px}
  .pt-tipos{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
  .pt-tipos button{border:2px solid #E3DFD8;background:var(--card);border-radius:12px;padding:10px 2px;font:800 12.5px inherit;font-family:inherit;color:var(--ink);cursor:pointer}
  .pt-tipos button.on{border-color:var(--red);background:#FFF5F5} .pt-tipos button.ja{opacity:.45;text-decoration:line-through}
  body.escuro .pt-tipos button{border-color:#34343A} body.escuro .pt-tipos button.on{background:#3A1214;border-color:#FF6B70}
  .pt-ok{text-align:center;padding:18px 6px 6px} .pt-ok .c{width:76px;height:76px;border-radius:50%;background:#118A3E;color:#fff;display:grid;place-items:center;margin:0 auto 12px;animation:ptPop .4s cubic-bezier(.2,1.4,.4,1)}
  .pt-ok .c svg{width:40px;height:40px} .pt-ok b{display:block;font-size:20px} .pt-ok p{margin:6px 0 0;color:var(--muted);font-size:13.5px}
  @keyframes ptPop{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}
  .pt-mini{display:block;font-size:11.5px;font-weight:800;color:#118A3E;margin-top:2px} .pt-mini.f{color:var(--red)} .pt-mini.p{color:#8A5A00}
  #viewPonto{max-width:620px;margin:0 auto;padding:0 16px calc(28px + var(--safe-bot,0px));width:100%;box-sizing:border-box;min-width:0}
  body.desk.sb-on #viewPonto{max-width:1240px!important;padding-top:8px}
  .pt-sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 12px}
  .pt-sum div{background:var(--card);border-radius:16px;padding:10px 8px;text-align:center} .pt-sum b{display:block;font-size:22px;line-height:1.1} .pt-sum small{font-size:11px;color:var(--muted);font-weight:700}
  .pt-sum .v b{color:#118A3E} .pt-sum .a b{color:#B34700} .pt-sum .r b{color:var(--red)}
  .pt-hoje{display:grid;gap:8px} body.desk.sb-on .pt-hoje{grid-template-columns:repeat(2,minmax(0,1fr))}
  .pt-ln{background:var(--card);border-radius:18px;padding:12px 14px}
  .pt-ln .t{display:flex;justify-content:space-between;gap:8px;align-items:baseline} .pt-ln .t b{font-size:15px} .pt-ln .t small{color:var(--muted);font-size:12px}
  .pt-mk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:8px}
  .pt-mk span{border-radius:10px;padding:6px 4px;text-align:center;font-size:12px;font-weight:800;background:var(--bg);color:var(--muted);line-height:1.25}
  .pt-mk span small{display:block;font-size:10px;font-weight:700;letter-spacing:.03em}
  .pt-mk .ok{background:#E3F4E8;color:#0C5A2A} .pt-mk .at{background:#FFF0C2;color:#6B4500} .pt-mk .f{background:#FDE3E1;color:#A50E13} .pt-mk .pd{background:#EDE7FF;color:#4B2CA0}
  body.escuro .pt-mk .ok{background:#0F2A18;color:#7EE2A2} body.escuro .pt-mk .at{background:#3A3000;color:#FFE27A} body.escuro .pt-mk .f{background:#3A1214;color:#FF8A8E} body.escuro .pt-mk .pd{background:#241A45;color:#C7B6FF}
  .pt-tab td{font-size:12.5px} .pt-tab td.s{font-weight:900} .pt-tab .pos{color:#118A3E} .pt-tab .neg{color:var(--red)}
  .pt-b{display:inline-block;border:0;border-radius:8px;padding:3px 6px;margin:1px;font:800 11.5px inherit;font-family:inherit;background:var(--bg);color:var(--ink);cursor:pointer}
  .pt-b.aj{box-shadow:0 0 0 1.5px #7C5CFF inset} .pt-b.pd{background:#EDE7FF;color:#4B2CA0} .pt-b.at{background:#FFF0C2;color:#6B4500}
  .pt-b:disabled{cursor:default}
  .pt-add{border:1.5px dashed #D8D2C9;background:none;border-radius:8px;padding:2px 7px;font:800 11.5px inherit;font-family:inherit;color:var(--muted);cursor:pointer}
  .pt-lj{background:var(--card);border-radius:20px;padding:14px;display:grid;gap:8px}
  .pt-lj .t{display:flex;align-items:center;gap:10px} .pt-lj .t b{flex:1;font-size:15.5px}
  .pt-hist{font-size:12px;color:var(--muted);background:var(--bg);border-radius:10px;padding:8px 10px;margin-top:8px;line-height:1.4}
</style>`);
/* ----- dados do funcionário ----- */
async function carregaPontoMeu(forca){
  if (!SESSION) return null;
  if (PONTO && !forca && Date.now() - PONTO._t < 45000) return PONTO;
  const h = escHojeISO(), d0 = new Date(h + "T12:00:00"); d0.setDate(d0.getDate() - 35);
  try{ PONTO = await rpc("ponto_meu", { p_token: SESSION.token, p_de: escISO(d0), p_ate: h }); PONTO._t = Date.now(); }catch(e){ PONTO = PONTO || { batidas: [], lojas: [] }; }
  return PONTO;
}
function ptBatidasDia(iso, lista){
  const o = {};
  (lista || (PONTO && PONTO.batidas) || []).forEach(b => { if (b.status !== "valida" && b.status !== "pendente") return; const l = ptLocal(b.quando); if (l.iso !== iso) return;
    if (!o[b.tipo] || (o[b.tipo].pend && b.status === "valida")) o[b.tipo] = { hm: l.hm, min: l.min, pend: b.status === "pendente", b }; });
  return o;
}
function ptProximo(M){
  const B = ptBatidasDia(escHojeISO()), seq = M && M.length ? M.map(x => ptTipoDe(x.k)) : PT_ORDEM;
  return seq.find(t => !B[t]) || null;
}
/* o que falta de ontem (e dos últimos dias) */
function ptFaltando(){
  const p = typeof escMinhaLinha === "function" && escMinhaLinha(); if (!p || !PONTO) return null;
  const h = escHojeISO();
  for (let i = 1; i <= 3; i++){ const x = new Date(h + "T12:00:00"); x.setDate(x.getDate() - i); const iso = escISO(x); if (iso.slice(0, 7) !== ESCMINHA.mes) break;
    const d = escDia(p, iso, ESCMINHA.regras || {}); if (d.tipo !== "trab") continue;
    const B = ptBatidasDia(iso), F = escMarcos(d.s).filter(m => !B[ptTipoDe(m.k)]);
    if (F.length) return { iso, faltam: F.map(m => ({ tipo: ptTipoDe(m.k), k: m.k, h: m.h })) }; }
  return null;
}
const ptDisp = () => !!(PONTO && PONTO.dispensado); function ptHomeHtml(M, agora){ if (PONTO && PONTO.dispensado) return "";
  if (!PONTO) return "";
  const prox = M ? ptProximo(M) : null, F = ptFaltando();
  const fal = F ? `<div class="pt-falta">⚠️ ${F.iso === escISO(new Date(new Date(escHojeISO() + "T12:00:00").getTime() - 864e5)) ? "Ontem" : ESC_DCURTO[new Date(F.iso + "T12:00:00").getDay()] + " " + escDdMm(F.iso)} ficou faltando: ${F.faltam.map(f => f.k.toLowerCase()).join(", ")}<button data-ptesq="${F.iso}|${F.faltam[0].tipo}">Informar</button></div>` : "";
  const bt = prox ? `<button class="pt-bater" data-ptbat="${prox}">${svg("digital")}<span>Bater ponto · ${PT_TIPOS[prox]}</span></button>` : (M ? `<div class="pt-falta" style="background:#E3F4E8;color:#0C5A2A">✅ Todas as batidas de hoje feitas.</div>` : "");
  return `<div class="pt-box">${fal}${bt}${M ? `<div style="text-align:center"><button class="pt-esq" data-ptesq="${escHojeISO()}|${prox || "saida"}">Esqueci de bater / estou fora da loja</button></div>` : ""}</div>`;
}
function ptLigaHome(el){
  el.querySelectorAll("[data-ptbat]").forEach(b => b.onclick = () => ptBater(b.dataset.ptbat));
  el.querySelectorAll("[data-ptesq]").forEach(b => b.onclick = () => { const [iso, t] = b.dataset.ptesq.split("|"); ptEsqueci(iso, t); });
}
function ptMiniDia(iso){
  if (!PONTO) return "";
  const B = ptBatidasDia(iso), T = PT_ORDEM.filter(t => B[t]);
  if (!T.length) return iso < escHojeISO() && typeof escMinhaLinha === "function" && escMinhaLinha() && escDia(escMinhaLinha(), iso, ESCMINHA.regras || {}).tipo === "trab" ? `<i class="pt-mini f" style="font-style:normal">sem batidas</i>` : "";
  return `<i class="pt-mini ${T.some(t => B[t].pend) ? "p" : ""}" style="font-style:normal">✓ ${T.map(t => B[t].hm + (B[t].pend ? "⏳" : "")).join(" · ")}</i>`;
}
/* ----- confirmar identidade: digital/Face ID (app ou navegador) ou senha ----- */
const LS_BIO = "fmp_bio";
const ptB64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const ptDeB64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
async function ptBioDisponivel(){
  const NB = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.NativeBiometric;
  if (NB){ try{ const r = await NB.isAvailable(); if (r && r.isAvailable) return "nativo"; }catch(e){} }
  try{ if (window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()) return "web"; }catch(e){}
  return null;
}
async function ptBioVerificar(modo){
  if (modo === "nativo"){ await window.Capacitor.Plugins.NativeBiometric.verifyIdentity({ reason: "Confirmar o ponto", title: "Bater ponto", subtitle: SESSION.nome, description: "Use a digital ou o rosto" }); return true; }
  const reg = lsGet(LS_BIO) || {}, ch = crypto.getRandomValues(new Uint8Array(32));
  let id = reg[SESSION.usuario];
  if (!id){
    const c = await navigator.credentials.create({ publicKey: { challenge: ch, rp: { name: "Farmácia Mais Popular" }, user: { id: new TextEncoder().encode(SESSION.usuario), name: SESSION.usuario, displayName: SESSION.nome },
      pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }], authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required", residentKey: "discouraged" }, timeout: 60000 } });
    reg[SESSION.usuario] = id = ptB64(c.rawId); lsSet(LS_BIO, reg); return true;
  }
  await navigator.credentials.get({ publicKey: { challenge: ch, allowCredentials: [{ type: "public-key", id: ptDeB64(id) }], userVerification: "required", timeout: 60000 } });
  return true;
}
function ptGps(){
  return new Promise((ok, err) => { if (!navigator.geolocation) return err(new Error("PONTO_GPS"));
    navigator.geolocation.getCurrentPosition(p => ok(p.coords), e => err(e), { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }); });
}
/* ----- bater o ponto ----- */
async function ptBater(tipoIni){
  await carregaPontoMeu();
  let tipo = tipoIni || ptProximo() || "entrada", pos = null, foto = null, perto = null, bio = await ptBioDisponivel();
  const B = ptBatidasDia(escHojeISO());
  const ov = folha(`<span class="tag y">Bater ponto</span>
    <div class="pt-loc esp" id="ptLoc"><i>${svg("pino")}</i><div><b>Verificando sua localização…</b><small>Deixe o GPS ligado</small></div></div>
    <div class="vf-sec">QUAL BATIDA</div><div class="pt-tipos" id="ptT">${PT_ORDEM.map(t => `<button data-t="${t}" class="${B[t] ? "ja" : ""}">${PT_TIPOS[t]}</button>`).join("")}</div>
    <label class="pd-fotobox" id="ptFb" style="margin-top:12px">${svg("camera")}<span>Selfie (opcional)</span><input type="file" accept="image/*" capture="user" hidden id="ptArq"></label>
    <div id="ptSenha" class="ex-f" style="margin-top:12px;display:${bio ? "none" : ""}"><label>Confirme com a senha do app<input type="password" id="ptPw" autocomplete="current-password" inputmode="text"></label></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="ptNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="ptOk" style="font-size:15px;padding:12px" disabled>${svg(bio ? "digital" : "ok")}${bio ? "Confirmar com digital" : "Bater ponto"}</button></div>
    <div style="text-align:center;margin-top:10px"><button class="pt-esq" id="ptEsq">Esqueci de bater / estou fora da loja</button>${bio ? ` · <button class="pt-esq" id="ptUsaSenha">Usar senha</button>` : ""}</div>`);
  const q = s => ov.querySelector(s);
  const pintaT = () => q("#ptT").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.t === tipo));
  q("#ptT").querySelectorAll("button").forEach(b => b.onclick = () => { tipo = b.dataset.t; pintaT(); }); pintaT();
  q("#ptNo").onclick = () => ov.remove();
  q("#ptEsq").onclick = () => { ov.remove(); ptEsqueci(escHojeISO(), tipo); };
  if (q("#ptUsaSenha")) q("#ptUsaSenha").onclick = () => { bio = null; q("#ptSenha").style.display = ""; q("#ptOk").innerHTML = `${svg("ok")}Bater ponto`; q("#ptPw").focus(); };
  q("#ptArq").onchange = async e => { const f = e.target.files[0]; if (!f) return; try{ foto = await ptComprime(f); q("#ptFb span").textContent = "Selfie pronta"; let im = q("#ptFb img"); if (!im){ im = document.createElement("img"); q("#ptFb").appendChild(im); } im.src = foto; }catch(er){ toast("Não consegui ler a foto."); } };
  const loc = async () => {
    const L = q("#ptLoc"); if (!L) return; L.className = "pt-loc esp"; L.innerHTML = `<i>${svg("pino")}</i><div><b>Verificando sua localização…</b><small>Deixe o GPS ligado</small></div>`;
    try{ pos = await ptGps(); }catch(e){ L.className = "pt-loc ruim"; L.innerHTML = `<i>${svg("pino")}</i><div><b>Sem localização</b><small>Ligue o GPS e permita a localização para o app. <a href="#" id="ptDe">Tentar de novo</a></small></div>`; q("#ptDe").onclick = ev => { ev.preventDefault(); loc(); }; return; }
    const lojas = (PONTO && PONTO.lojas) || [];
    if (!lojas.length){ L.className = "pt-loc ruim"; L.innerHTML = `<i>${svg("pino")}</i><div><b>Loja sem localização cadastrada</b><small>Avise o Pedro para cadastrar.</small></div>`; return; }
    perto = lojas.map(l => Object.assign({ d: ptHaversine(pos.latitude, pos.longitude, l.lat, l.lng) }, l)).sort((a, b) => a.d - b.d)[0];
    const dentro = perto.d <= perto.raio + Math.min(pos.accuracy || 0, 30);
    L.className = "pt-loc " + (dentro ? "" : "ruim");
    L.innerHTML = `<i>${svg("pino")}</i><div><b>${dentro ? `Você está na loja ${esc(perto.loja)} ✓` : `Você está a ${ptDist(perto.d)} da loja ${esc(perto.loja)}`}</b><small>${dentro ? `${ptDist(perto.d)} da loja · precisão de ${Math.round(pos.accuracy)} m` : `Precisa estar a até ${perto.raio} m. <a href="#" id="ptDe">Tentar de novo</a>`}</small></div>`;
    const de = q("#ptDe"); if (de) de.onclick = ev => { ev.preventDefault(); loc(); };
    q("#ptOk").disabled = !dentro;
    if (perto.exige_foto) q("#ptFb span").textContent = foto ? "Selfie pronta" : "Selfie (obrigatória nesta loja)";
  };
  loc();
  q("#ptOk").onclick = async () => {
    if (perto && perto.exige_foto && !foto) return toast("Esta loja pede uma selfie.");
    const b = q("#ptOk"); b.disabled = true;
    let verif = "senha", senha = null;
    try{
      if (bio){ await ptBioVerificar(bio); verif = "biometria"; }
      else { senha = q("#ptPw").value; if (!senha){ b.disabled = false; return toast("Digite a senha do app."); } }
      const r = await rpc("ponto_bater", { p_token: SESSION.token, p_tipo: tipo, p_lat: pos.latitude, p_lng: pos.longitude, p_prec: Math.round(pos.accuracy || 0), p_foto: foto, p_verif: verif, p_senha: senha });
      const l = new Date(r.quando).toLocaleTimeString("pt-BR", { timeZone: "America/Fortaleza" });
      ov.querySelector(".sheet").innerHTML = `<div class="pt-ok"><div class="c">${svg("ok")}</div><b>${PT_TIPOS[r.tipo]} registrada</b><p>${l} · ${esc(r.loja)} · ${ptDist(r.dist)} da loja</p><p style="font-size:12px">Hora do servidor. Registro interno de presença.</p></div><button class="bigbtn btn-red" style="margin-top:14px;font-size:15px;padding:12px" id="ptFim">Pronto</button>`;
      ov.querySelector("#ptFim").onclick = () => ov.remove();
      await carregaPontoMeu(true); pintaEscHome();
    }catch(e){
      b.disabled = false;
      const m = String(e && e.message || e);
      if (/NotAllowed|AbortError|cancel/i.test(m) || (e && e.name === "NotAllowedError")) return toast("Digital cancelada. Tente de novo ou use a senha.");
      const lg = m.match(/PONTO_LONGE:(\d+)/); if (lg) return toast(`Você está a ${ptDist(+lg[1])} da loja.`);
      toast(msgErro(e));
    }
  };
}
function ptComprime(file){
  return new Promise((res, rej) => { const u = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const s = Math.min(1, 640 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL("image/jpeg", 0.6)); };
    im.onerror = rej; im.src = u; });
}
/* ----- esqueci de bater: vira pedido para aprovação ----- */
function ptEsqueci(iso, tipoIni){
  let tipo = tipoIni || "saida";
  const p = typeof escMinhaLinha === "function" && escMinhaLinha();
  const sug = () => { if (!p) return ""; const d = escDia(p, iso || escHojeISO(), (ESCMINHA && ESCMINHA.regras) || {}); if (d.tipo !== "trab") return ""; const m = escMarcos(d.s).find(x => ptTipoDe(x.k) === tipo); return m ? m.h : ""; };
  const d7 = new Date(escHojeISO() + "T12:00:00"); d7.setDate(d7.getDate() - 7);
  const ov = folha(`<span class="tag y">Esqueci de bater</span>
    <p style="font-size:13px;color:var(--muted);margin:10px 2px 0">Informe o horário certo. Vai para o Pedro ou para o gerente aprovar e fica marcado no relatório.</p>
    <div class="vf-sec">QUAL BATIDA</div><div class="pt-tipos" id="ptT">${PT_ORDEM.map(t => `<button data-t="${t}">${PT_TIPOS[t]}</button>`).join("")}</div>
    <div class="ex-f" style="margin-top:12px"><div class="row" style="gap:8px;margin:0"><label style="flex:1">Dia<input type="date" id="ptD" value="${iso || escHojeISO()}" min="${escISO(d7)}" max="${escHojeISO()}"></label>
      <label style="flex:1">Horário<input type="time" id="ptH" value="${sug()}"></label></div>
    <label>Motivo *<textarea id="ptM" maxlength="300" placeholder="Ex.: Esqueci de bater na saída, saí às 17:10"></textarea></label></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="ptNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="ptOk" style="font-size:15px;padding:12px">${svg("enviar")}Enviar</button></div>`);
  const q = s => ov.querySelector(s);
  const pintaT = () => q("#ptT").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.t === tipo));
  q("#ptT").querySelectorAll("button").forEach(b => b.onclick = () => { tipo = b.dataset.t; pintaT(); const s = sug(); if (s) q("#ptH").value = s; }); pintaT();
  q("#ptD").onchange = () => { iso = q("#ptD").value; const s = sug(); if (s) q("#ptH").value = s; };
  q("#ptNo").onclick = () => ov.remove();
  q("#ptOk").onclick = async () => { const d = q("#ptD").value, h = q("#ptH").value, m = q("#ptM").value.trim();
    if (!d || !h) return toast("Informe o dia e o horário."); if (m.length < 4) return toast("Escreva o motivo.");
    try{ await rpc("ponto_esqueci", { p_token: SESSION.token, p_tipo: tipo, p_quando: `${d}T${h}:00-03:00`, p_motivo: m }); ov.remove(); toast("Pedido enviado. Fica ⏳ até ser aprovado."); await carregaPontoMeu(true); pintaEscHome(); }
    catch(e){ toast(msgErro(e)); } };
}

/* ----- PONTO: tela de gestão (Pedro, Romeu e gerentes) ----- */
NOVAS.push("viewPonto");
document.querySelector(".app").insertAdjacentHTML("beforeend", `<main id="viewPonto" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button></div>
  <div class="r-tit"><small>REGISTRO INTERNO DE PRESENÇA</small><h1>Ponto</h1><p id="ptSub"></p></div>
  <div class="es-lj" id="ptLojas"></div>
  <div class="ex-seg" id="ptSeg"></div>
  <div id="ptCorpo"></div>
</main>`);
const ptEditor = () => !!(FUN && FUN.escala);
async function abrePonto(aba){
  await carregaFun();
  if (!FUN.escala && !FUN.gerente){ return escMinhaFolha(); }
  show("viewPonto"); if (aba) PTG.aba = aba;
  document.getElementById("ptSub").textContent = "Carregando…";
  await ptCarregaGestao();
  desenhaPonto();
}
async function ptCarregaGestao(mes){
  mes = mes || (PTG.esc && PTG.esc.mes) || escMesHoje();
  const [a, m] = mes.split("-").map(Number), de = `${mes}-01`, ate = escISO(new Date(a, m, 0));
  try{
    if (ptEditor()){ const e = await rpc("esc_editor", { p_token: SESSION.token, p_mes: mes }); PTG.esc = { mes, pessoas: e.pessoas || [], regras: e.regras || {}, colaboradores: e.colaboradores || [] }; }
    else { const e = await rpc("esc_loja", { p_token: SESSION.token, p_mes: mes }); PTG.esc = { mes, pessoas: e.pessoas || [], regras: e.regras || {}, colaboradores: [] }; PTG.loja = e.loja; }
    const r = await rpc("ponto_relatorio", { p_token: SESSION.token, p_de: de, p_ate: ate, p_loja: null, p_colab: null });
    PTG.bat = r.batidas || []; PTG.lojasGps = r.lojas || []; PTG.disp = r.dispensados || []; if (PTG.disp.length) PTG.esc.pessoas = PTG.esc.pessoas.filter(p => !PTG.disp.includes(p.colaborador_id));
    PTG.pend = await rpc("ponto_pendentes", { p_token: SESSION.token }) || [];
  }catch(e){ toast(msgErro(e)); PTG.esc = PTG.esc || { mes, pessoas: [], regras: {} }; PTG.bat = PTG.bat || []; }
}
const ptLojasG = () => { const L = [...new Set((PTG.esc.pessoas || []).map(p => p.loja))]; return LOJAS.filter(l => L.includes(l)); };
const ptPessoas = loja => (PTG.esc.pessoas || []).filter(p => p.loja === loja && p.colaborador_id).sort((a, b) => a.ordem - b.ordem);
const ptBatDe = (cid, lista) => (lista || PTG.bat || []).filter(b => b.colaborador_id === cid);
/* cálculo do dia: escala x batidas (tolerância de 5 min por marcação e 10 no dia) */
function ptCalcDia(p, iso, B){
  const d = escDia(p, iso, PTG.esc.regras), M = d.tipo === "trab" ? escMarcos(d.s) : [];
  const V = {}, P = [];
  B.forEach(b => { const l = ptLocal(b.quando); if (l.iso !== iso) return; if (b.status === "pendente"){ P.push(Object.assign({ l }, b)); return; } if (b.status !== "valida") return; if (!V[b.tipo]) V[b.tipo] = Object.assign({ l }, b); });
  const m = t => V[t] && V[t].l.min;
  let trab = null;
  if (m("entrada") != null){
    if (m("intervalo") != null && m("volta") != null && m("saida") != null) trab = (m("intervalo") - m("entrada")) + (m("saida") - m("volta"));
    else if (m("saida") != null && m("intervalo") == null && m("volta") == null) trab = m("saida") - m("entrada");
  }
  const esp = d.tipo === "trab" ? escTotal(d.s) : 0;
  const marcos = M.map(x => { const t = ptTipoDe(x.k), v = V[t], dif = v ? v.l.min - escMin(x.h) : null; return { t, k: x.k, h: x.h, v, dif,
    atraso: v && (t === "entrada" || t === "volta") && dif > 5 ? dif : 0, cedo: v && (t === "saida" || t === "intervalo") && dif < -5 ? -dif : 0 }; });
  const faltam = marcos.filter(x => !x.v && (iso < escHojeISO() || escMin(x.h) + 10 < escAgoraMin())).map(x => x.t);
  let saldo = trab != null ? trab - esp : null; if (saldo != null && Math.abs(saldo) <= 10) saldo = 0;
  return { d, marcos, V, P, trab, esp, saldo, faltam, extra: d.tipo !== "trab" && Object.keys(V).length > 0 };
}
function ptResumoPessoa(p, dias){
  const B = ptBatDe(p.colaborador_id), r = { dias: 0, atrasos: 0, minAtraso: 0, saidasCedo: 0, faltando: 0, saldo: 0, pend: 0, ajustes: 0, folgaTrab: 0, semBatida: 0 };
  dias.forEach(iso => { const c = ptCalcDia(p, iso, B); if (c.d.tipo === "trab" && iso <= escHojeISO()){ r.dias++; if (!Object.keys(c.V).length && iso < escHojeISO()) r.semBatida++; }
    c.marcos.forEach(x => { if (x.atraso){ r.atrasos++; r.minAtraso += x.atraso; } if (x.cedo) r.saidasCedo++; });
    r.faltando += c.faltam.length; if (c.saldo) r.saldo += c.saldo; r.pend += c.P.length; if (c.extra) r.folgaTrab++;
    Object.values(c.V).forEach(v => { if (v.ajustada) r.ajustes++; }); });
  return r;
}
function desenhaPonto(){
  const L = ptLojasG(); if (!PTG.loja || !L.includes(PTG.loja)) PTG.loja = L[0] || null;
  const pend = PTG.pend.length;
  document.getElementById("ptSub").textContent = `${escMesNome(PTG.esc.mes)} · registro interno, não substitui ponto oficial`;
  const lj = document.getElementById("ptLojas");
  lj.style.display = ptEditor() && L.length > 1 && PTG.aba !== "lojas" && PTG.aba !== "ped" ? "" : "none";
  lj.innerHTML = L.map(l => `<button class="${l === PTG.loja ? "on" : ""}" data-l="${esc(l)}">${esc(l)}</button>`).join("");
  lj.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { PTG.loja = b.dataset.l; PTG.pessoa = null; desenhaPonto(); });
  const abas = [["hoje", "Hoje"], ["ped", "Pedidos", pend], ["rel", "Relatório"]].concat(ptEditor() ? [["lojas", "Lojas"]] : []);
  const seg = document.getElementById("ptSeg");
  seg.innerHTML = abas.map(([k, t, n]) => `<button class="${PTG.aba === k ? "on" : ""}" data-a="${k}">${t}${n ? `<span class="ex-badge">${n}</span>` : ""}</button>`).join("");
  seg.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { PTG.aba = b.dataset.a; PTG.pessoa = null; desenhaPonto(); });
  const C = document.getElementById("ptCorpo");
  ({ hoje: ptVerHoje, ped: ptVerPed, rel: ptVerRel, lojas: ptVerLojas })[PTG.aba](C);
}
/* --- hoje --- */
function ptVerHoje(C){
  const hoje = escHojeISO(), P = ptPessoas(PTG.loja), agora = escAgoraMin();
  const R = P.map(p => ({ p, c: ptCalcDia(p, hoje, ptBatDe(p.colaborador_id)) })).filter(r => r.c.d.tipo === "trab" || r.c.extra);
  const ent = R.filter(r => r.c.V.entrada).length, atr = R.filter(r => r.c.marcos.some(x => x.atraso)).length, sem = R.filter(r => r.c.faltam.length).length;
  const fol = P.filter(p => escDia(p, hoje, PTG.esc.regras).tipo !== "trab").map(p => p.apelido);
  C.innerHTML = `<div class="pt-sum"><div><b>${R.length}</b><small>escalados</small></div><div class="v"><b>${ent}</b><small>entraram</small></div><div class="a"><b>${atr}</b><small>atrasados</small></div><div class="r"><b>${sem}</b><small>sem bater</small></div></div>
    <div class="pt-hoje">${R.length ? R.map(({ p, c }) => `<div class="pt-ln"><div class="t"><b>${esc(p.apelido)}</b><small>${c.d.tipo === "trab" ? escTurnoTxt(c.d.s) : "trabalhou na folga"}</small></div>
      <div class="pt-mk">${(c.marcos.length ? c.marcos : PT_ORDEM.filter(t => c.V[t]).map(t => ({ t, k: PT_TIPOS[t], h: "", v: c.V[t] }))).map(x => { const pd = c.P.find(b => b.tipo === x.t);
        const cls = x.v ? (x.atraso || x.cedo ? "at" : "ok") : pd ? "pd" : c.faltam.includes(x.t) ? "f" : "";
        return `<span class="${cls}"><small>${x.k.toUpperCase()}</small>${x.v ? x.v.l.hm + (x.atraso ? ` +${x.atraso}` : x.cedo ? ` −${x.cedo}` : "") : pd ? "⏳ " + pd.l.hm : c.faltam.includes(x.t) ? "não bateu" : x.h}</span>`; }).join("")}</div></div>`).join("")
      : `<div class="ex-vazio">${svg("relogio")}Ninguém escalado hoje nesta loja.</div>`}</div>
    ${fol.length ? `<p style="font-size:12.5px;color:var(--muted);margin:10px 2px">De folga hoje: ${fol.map(esc).join(", ")}</p>` : ""}
    <div class="es-leg"><span><i style="background:#E3F4E8"></i>no horário</span><span><i style="background:#FFF0C2"></i>atraso ou saída antes (min)</span><span><i style="background:#FDE3E1"></i>não bateu</span><span><i style="background:#EDE7FF"></i>pedido esperando</span></div>`;
}
/* --- pedidos de "esqueci de bater" --- */
function ptVerPed(C){
  const I = PTG.pend || [];
  C.innerHTML = I.length ? `<div class="ex-lista">${I.map(b => { const l = ptLocal(b.quando); return `<div class="es-ped"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>${esc(primeiroNome(b.nome || ""))} · ${PT_TIPOS[b.tipo]}</b><span class="es-st">pendente</span></div>
      <p><b style="display:inline;font-size:14px">${ESC_DCURTO[new Date(l.iso + "T12:00:00").getDay()]} ${escDdMm(l.iso)} às ${l.hm}</b> — ${esc(b.motivo || "")}</p><small>${esc(b.loja || "")} · pedido ${quandoRel(b.criado_em)}</small>
      <div class="pd-acoes"><button class="no" data-rec="${b.id}" style="background:var(--bg);color:var(--ink)">Recusar</button><button class="pd-res" data-apr="${b.id}">${svg("ok")}Aprovar</button></div></div>`; }).join("")}</div>`
    : `<div class="ex-vazio">${svg("relogio")}Nenhum pedido de “esqueci de bater”.</div>`;
  const resp = async (id, ok) => { try{ await rpc("ponto_responder", { p_token: SESSION.token, p_id: id, p_aprovar: ok, p_resposta: null }); toast(ok ? "Batida aprovada." : "Pedido recusado."); await ptCarregaGestao(); desenhaPonto(); }catch(e){ toast(msgErro(e)); } };
  C.querySelectorAll("[data-apr]").forEach(b => b.onclick = () => resp(+b.dataset.apr, true));
  C.querySelectorAll("[data-rec]").forEach(b => b.onclick = () => confirmBox("Recusar este pedido? A batida não vai contar.", () => resp(+b.dataset.rec, false), { yes: "Recusar" }));
}
/* --- relatório --- */
const ptSaldoTxt = m => m == null ? "—" : m === 0 ? "0" : (m > 0 ? "+" : "−") + escDur(Math.abs(m)).replace("h00", "h");
function ptVerRel(C){
  const dias = escDiasDoMes(PTG.esc.mes).filter(d => d <= escHojeISO()), P = ptPessoas(PTG.loja);
  const M = [...new Set([escMesHoje(), PTG.esc.mes])].sort().reverse();
  const topo = `<div class="es-mes"><select id="ptMes">${M.map(m => `<option value="${m}" ${m === PTG.esc.mes ? "selected" : ""}>${escMesNome(m)}</option>`).join("")}</select>
    <button class="pd-foto" id="ptPdf" style="border:0;border-radius:14px;padding:11px 14px;font:800 13.5px inherit;font-family:inherit;cursor:pointer;display:flex;gap:6px;align-items:center;white-space:nowrap">${svg("pdf")}PDF</button></div>`;
  if (!PTG.pessoa){
    C.innerHTML = topo + `<div class="es-wrap"><table class="es-tab pt-tab"><thead><tr><th>PESSOA</th><th>DIAS</th><th>ATRASOS</th><th>SAÍDA ANTES</th><th>SEM BATER</th><th>AJUSTES</th><th>SALDO</th></tr></thead><tbody>
      ${P.map(p => { const r = ptResumoPessoa(p, dias); return `<tr data-p="${esc(p.chave)}" style="cursor:pointer"><td><b>${esc(p.apelido)}</b><small>ver dia a dia ›</small></td><td>${r.dias}</td>
        <td>${r.atrasos ? `<b style="color:#B34700">${r.atrasos}</b><small style="display:block;color:var(--muted)">${r.minAtraso} min</small>` : "0"}</td><td>${r.saidasCedo || 0}</td>
        <td>${r.faltando ? `<b style="color:var(--red)">${r.faltando}</b>` : "0"}</td><td>${r.ajustes || 0}${r.pend ? ` <small style="color:#4B2CA0">⏳${r.pend}</small>` : ""}</td><td class="s ${r.saldo > 0 ? "pos" : r.saldo < 0 ? "neg" : ""}">${ptSaldoTxt(r.saldo)}</td></tr>`; }).join("")}
      </tbody></table></div><div class="es-leg"><span>Saldo = horas batidas − horas da escala (diferenças de até 10 min no dia não contam). Toque numa pessoa para ver o dia a dia${ptEditor() ? " e corrigir batidas" : ""}.</span></div>`;
    C.querySelectorAll("[data-p]").forEach(t => t.onclick = () => { PTG.pessoa = t.dataset.p; ptVerRel(C); });
  } else {
    const p = PTG.esc.pessoas.find(x => x.chave === PTG.pessoa), B = ptBatDe(p.colaborador_id), r = ptResumoPessoa(p, dias);
    C.innerHTML = topo + `<button class="pt-esq" id="ptVolta" style="margin:0 0 8px">‹ Todos de ${esc(PTG.loja)}</button>
      <div class="pt-sum"><div><b>${r.dias}</b><small>dias</small></div><div class="a"><b>${r.atrasos}</b><small>atrasos</small></div><div class="r"><b>${r.faltando}</b><small>sem bater</small></div><div class="${r.saldo < 0 ? "r" : "v"}"><b style="font-size:18px">${ptSaldoTxt(r.saldo)}</b><small>saldo</small></div></div>
      <div class="es-wrap"><table class="es-tab pt-tab"><thead><tr><th>${esc(p.apelido).toUpperCase()}</th><th>ESCALA</th><th>BATIDAS</th><th>SALDO</th></tr></thead><tbody>
      ${dias.slice().reverse().map(iso => { const c = ptCalcDia(p, iso, B), wd = new Date(iso + "T12:00:00").getDay();
        const bts = PT_ORDEM.filter(t => c.V[t]).map(t => { const v = c.V[t], mk = c.marcos.find(x => x.t === t);
          return `<button class="pt-b ${v.ajustada ? "aj" : ""} ${mk && (mk.atraso || mk.cedo) ? "at" : ""}" data-bid="${v.id}" ${ptEditor() ? "" : "disabled"} title="${PT_TIPOS[t]}">${PT_TIPOS[t].slice(0, 3)} ${v.l.hm}${v.ajustada ? " ✎" : ""}</button>`; }).join("")
          + c.P.map(b => `<button class="pt-b pd" data-bid="${b.id}" ${ptEditor() ? "" : "disabled"}>⏳ ${PT_TIPOS[b.tipo].slice(0, 3)} ${b.l.hm}</button>`).join("")
          + (c.faltam.length ? `<small style="display:block;color:var(--red);font-weight:800">falta: ${c.faltam.map(t => PT_TIPOS[t].toLowerCase()).join(", ")}</small>` : "")
          + (ptEditor() ? ` <button class="pt-add" data-add="${iso}">+</button>` : "");
        return `<tr><td><b>${ESC_DCURTO[wd]} ${escDdMm(iso)}</b></td><td style="white-space:nowrap">${c.d.tipo === "trab" ? c.d.s.map(x => `${x[0]}–${x[1]}`).join("<br>") : c.d.tipo === "dom_def" ? "domingo" : "<span style='color:var(--muted)'>folga</span>"}</td>
          <td style="text-align:left">${bts || (c.d.tipo === "trab" ? "" : "")}</td><td class="s ${c.saldo > 0 ? "pos" : c.saldo < 0 ? "neg" : ""}">${c.extra ? "folga trab." : ptSaldoTxt(c.saldo)}</td></tr>`; }).join("")}
      </tbody></table></div><div class="es-leg"><span><i style="box-shadow:0 0 0 1.5px #7C5CFF inset"></i>✎ ajustada por admin</span><span><i style="background:#FFF0C2"></i>atraso/saída antes</span><span><i style="background:#EDE7FF"></i>⏳ pedido</span></div>`;
    C.querySelector("#ptVolta").onclick = () => { PTG.pessoa = null; ptVerRel(C); };
    C.querySelectorAll("[data-bid]").forEach(b => b.onclick = () => ptEditarBatida(PTG.bat.find(x => x.id === +b.dataset.bid), p));
    C.querySelectorAll("[data-add]").forEach(b => b.onclick = () => ptEditarBatida(null, p, b.dataset.add));
  }
  C.querySelector("#ptMes").onchange = async e => { document.getElementById("ptSub").textContent = "Carregando…"; await ptCarregaGestao(e.target.value); desenhaPonto(); };
  C.querySelector("#ptPdf").onclick = () => ptPdfFolha();
}
/* --- incluir / corrigir / excluir batida (admin), sempre com motivo; o original fica no histórico --- */
function ptEditarBatida(b, p, isoNovo){
  if (!ptEditor()) return;
  const l = b ? ptLocal(b.quando) : { iso: isoNovo, hm: "" };
  let tipo = b ? b.tipo : "entrada";
  const hist = b && (b.historico || []).length ? `<div class="pt-hist">${b.historico.map(h => `${new Date(h.em).toLocaleString("pt-BR", { timeZone: "America/Fortaleza", dateStyle: "short", timeStyle: "short" })} · ${esc(primeiroNome(h.por || ""))} ${h.acao === "excluir" ? "excluiu" : "alterou"} (antes: ${PT_TIPOS[h.antes.tipo]} ${ptLocal(h.antes.quando).hm}) — ${esc(h.motivo)}`).join("<br>")}</div>` : "";
  const orig = b ? `<div class="pt-hist">${b.origem === "app" ? `Batida pelo app · ${b.dist != null ? ptDist(b.dist) + " da loja" : ""} · ${b.verificacao === "biometria" ? "digital/Face ID" : "senha"}${b.tem_foto ? ` · <a href="#" id="ptVf">ver selfie</a>` : ""}` : b.origem === "pedido" ? `Pedido “esqueci de bater”: ${esc(b.motivo || "")}${b.resolvido_por ? " · aprovado por " + esc(primeiroNome(b.resolvido_por)) : ""}` : `Incluída por admin: ${esc(b.motivo || "")}`}</div>` : "";
  const ov = folha(`<span class="tag y">${b ? "Corrigir batida" : "Incluir batida"} · ${esc(p.apelido)}</span>${orig}${hist}
    <div class="vf-sec">TIPO</div><div class="pt-tipos" id="ptT">${PT_ORDEM.map(t => `<button data-t="${t}">${PT_TIPOS[t]}</button>`).join("")}</div>
    <div class="ex-f" style="margin-top:12px"><div class="row" style="gap:8px;margin:0"><label style="flex:1">Dia<input type="date" id="ptD" value="${l.iso}"></label><label style="flex:1">Horário<input type="time" id="ptH" value="${l.hm}"></label></div>
    <label>Motivo da ${b ? "correção" : "inclusão"} *<textarea id="ptM" maxlength="300" placeholder="Ex.: Celular descarregou, confirmado com a gerente"></textarea></label></div>
    <p style="font-size:12px;color:var(--muted);margin:6px 2px 0">O horário original fica guardado e o funcionário vê que a batida foi ajustada.</p>
    <div class="row" style="margin-top:14px">${b ? `<button class="bigbtn btn-ghost" id="ptDel" style="font-size:15px;padding:12px;color:var(--red)">Excluir</button>` : `<button class="bigbtn btn-ghost" id="ptNo" style="font-size:15px;padding:12px">Cancelar</button>`}<button class="bigbtn btn-red" id="ptOk" style="font-size:15px;padding:12px">Salvar</button></div>`);
  const q = s => ov.querySelector(s);
  const pintaT = () => q("#ptT").querySelectorAll("button").forEach(x => x.classList.toggle("on", x.dataset.t === tipo));
  q("#ptT").querySelectorAll("button").forEach(x => x.onclick = () => { tipo = x.dataset.t; pintaT(); }); pintaT();
  if (q("#ptVf")) q("#ptVf").onclick = async e => { e.preventDefault(); try{ const f = await rpc("ponto_foto", { p_token: SESSION.token, p_id: b.id }); if (f){ const o = document.createElement("div"); o.className = "overlay"; o.innerHTML = `<div class="sheet" style="text-align:center"><img src="${f}" style="max-width:100%;max-height:70vh;border-radius:12px"></div>`; o.onclick = () => o.remove(); document.body.appendChild(o); } }catch(er){ toast(msgErro(er)); } };
  if (q("#ptNo")) q("#ptNo").onclick = () => ov.remove();
  const salvar = async acao => { const m = q("#ptM").value.trim(); if (m.length < 4) return toast("Escreva o motivo.");
    const d = q("#ptD").value, h = q("#ptH").value; if (acao !== "excluir" && (!d || !h)) return toast("Informe o dia e o horário.");
    try{ await rpc("ponto_admin", { p_token: SESSION.token, p_acao: acao, p_id: b ? b.id : null, p_colab: p.colaborador_id, p_tipo: tipo, p_quando: acao === "excluir" ? null : `${d}T${h}:00-03:00`, p_motivo: m });
      ov.remove(); toast(acao === "excluir" ? "Batida excluída (fica no histórico)." : "Batida salva."); await ptCarregaGestao(); desenhaPonto(); }catch(e){ toast(msgErro(e)); } };
  q("#ptOk").onclick = () => salvar(b ? "editar" : "incluir");
  if (q("#ptDel")) q("#ptDel").onclick = () => salvar("excluir");
}
/* --- lojas: localização e raio --- */
function ptVerLojas(C){
  const G = PTG.lojasGps || [];
  C.innerHTML = `<p style="font-size:13px;color:var(--muted);margin:0 2px 10px">Para cadastrar, vá até a loja, fique dentro dela e toque em “Usar minha localização aqui”.</p>
    <div class="ex-lista">${LOJAS.map(l => { const g = G.find(x => x.loja === l); return `<div class="pt-lj"><div class="t"><span style="font-size:20px">${g ? "📍" : "⚪"}</span><b>${esc(l)}</b><small style="color:${g ? "#118A3E" : "var(--muted)"};font-weight:800">${g ? `raio ${g.raio} m${g.exige_foto ? " · selfie" : ""}` : "não cadastrada"}</small></div>
      ${g ? `<small style="color:var(--muted)">${g.lat.toFixed(5)}, ${g.lng.toFixed(5)} · <a href="https://maps.google.com/?q=${g.lat},${g.lng}" target="_blank" rel="noopener">ver no mapa</a></small>` : ""}
      <div class="row" style="gap:8px;margin:0"><button class="bigbtn btn-ghost" data-gps="${esc(l)}" style="font-size:13.5px;padding:10px">${svg("pino")}Usar minha localização aqui</button>${g ? `<button class="bigbtn btn-ghost" data-cfg="${esc(l)}" style="font-size:13.5px;padding:10px;flex:.55">Raio e selfie</button>` : ""}</div></div>`; }).join("")}</div>`;
  const salvar = async (loja, lat, lng, raio, foto) => { try{ await rpc("ponto_loja_definir", { p_token: SESSION.token, p_loja: loja, p_lat: lat, p_lng: lng, p_raio: raio, p_exige_foto: foto }); toast("Loja salva."); await ptCarregaGestao(); desenhaPonto(); }catch(e){ toast(msgErro(e)); } };
  C.querySelectorAll("[data-gps]").forEach(b => b.onclick = async () => { const l = b.dataset.gps, g = G.find(x => x.loja === l); b.disabled = true; b.lastChild.textContent = "Pegando localização…";
    try{ const c = await ptGps(); b.disabled = false; b.lastChild.textContent = "Usar minha localização aqui";
      if (c.accuracy > 40) return toast(`Precisão ruim (${Math.round(c.accuracy)} m). Vá para perto da porta ou da vitrine e tente de novo.`);
      confirmBox(`Salvar a localização da loja ${l} aqui onde você está? (precisão de ${Math.round(c.accuracy)} m)`, () => salvar(l, c.latitude, c.longitude, g ? g.raio : 75, g ? g.exige_foto : false), { yes: "Salvar" });
    }catch(e){ b.disabled = false; b.lastChild.textContent = "Usar minha localização aqui"; toast("Não consegui a localização. Ligue o GPS."); } });
  C.querySelectorAll("[data-cfg]").forEach(b => b.onclick = () => { const g = G.find(x => x.loja === b.dataset.cfg); let foto = g.exige_foto;
    const ov = folha(`<span class="tag y">${esc(g.loja)}</span><div class="ex-f" style="margin-top:12px"><label>Raio (metros)<input type="number" id="ptR" min="20" max="500" value="${g.raio}"></label></div>
      <div class="vf-sec">SELFIE NA BATIDA</div><div class="pd-seg" id="ptF"><button data-f="0">Opcional</button><button data-f="1">Obrigatória</button></div>
      <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="ptNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="ptOk" style="font-size:15px;padding:12px">Salvar</button></div>`);
    const pf = () => ov.querySelectorAll("#ptF button").forEach(x => x.classList.toggle("on", (x.dataset.f === "1") === foto));
    ov.querySelectorAll("#ptF button").forEach(x => x.onclick = () => { foto = x.dataset.f === "1"; pf(); }); pf();
    ov.querySelector("#ptNo").onclick = () => ov.remove();
    ov.querySelector("#ptOk").onclick = () => { ov.remove(); salvar(g.loja, g.lat, g.lng, Math.max(20, Math.min(500, +ov.querySelector("#ptR").value || 75)), foto); }; });
}
/* --- PDF: folha de ponto do mês --- */
function ptPdfFolha(){
  const P = ptPessoas(PTG.loja); let quem = PTG.pessoa || "";
  const ov = folha(`<span class="tag y">Folha de ponto (PDF A4)</span><div class="ex-f" style="margin-top:12px"><label>Funcionário<select id="pfP"><option value="">Todos de ${esc(PTG.loja)} (uma página cada)</option>${P.map(p => `<option value="${esc(p.chave)}" ${quem === p.chave ? "selected" : ""}>${esc(p.apelido)}</option>`).join("")}</select></label></div>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="pfNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="pfOk" style="font-size:15px;padding:12px">${svg("pdf")}Gerar PDF</button></div>`);
  ov.querySelector("#pfNo").onclick = () => ov.remove();
  ov.querySelector("#pfOk").onclick = async () => { const b = ov.querySelector("#pfOk"); b.disabled = true; quem = ov.querySelector("#pfP").value;
    try{ const { blob, nome } = await ptGerarPdf(quem ? P.filter(p => p.chave === quem) : P); ov.remove(); await escEntregaPdf(blob, nome); }catch(e){ b.disabled = false; toast("Não consegui gerar o PDF. " + (e && e.message || "")); } };
}
async function ptGerarPdf(P){
  if (!window.jspdf) await loadScript(ESC_JSPDF);
  const { jsPDF } = window.jspdf, doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" }), W = 210, H = 297, logo = escLogoPng();
  const T = (s, x, y, o) => doc.text(escPdfTxt(s), x, y, o), cor = (k, t) => { const c = PDFC[k] || k; t === "f" ? doc.setFillColor(...c) : t === "d" ? doc.setDrawColor(...c) : doc.setTextColor(...c); }, fonte = (z, w) => { doc.setFont("helvetica", w || "normal"); doc.setFontSize(z); };
  const dias = escDiasDoMes(PTG.esc.mes); let primeira = true;
  for (const p of P){
    if (!primeira) doc.addPage(); primeira = false;
    const B = ptBatDe(p.colaborador_id), r = ptResumoPessoa(p, dias.filter(d => d <= escHojeISO()));
    const nome = ((PTG.esc.colaboradores || []).find(c => c.id === p.colaborador_id) || {}).nome || p.nome || p.apelido;
    cor("red", "f"); doc.rect(0, 0, W, 24, "F"); cor("yel", "f"); doc.rect(0, 24, W, 1.4, "F");
    if (logo) doc.addImage(logo.src, "PNG", 10, 5, 14 * logo.r, 14);
    cor([255, 255, 255]); fonte(15, "bold"); T("FOLHA DE PONTO", W - 10, 12, { align: "right" }); fonte(9.5); T(`Filial ${p.loja} · ${escMesNome(PTG.esc.mes)}`, W - 10, 18.5, { align: "right" });
    cor("ink"); fonte(15, "bold"); T(titCase(nome), 12, 36); cor("mut"); fonte(9); T(`${p.apelido} · registro interno de presença (não substitui o REP oficial)`, 12, 41.5);
    const resumo = [["Dias", r.dias], ["Atrasos", `${r.atrasos} (${r.minAtraso} min)`], ["Saídas antes", r.saidasCedo], ["Sem bater", r.faltando], ["Ajustes", r.ajustes], ["Saldo", ptSaldoTxt(r.saldo)]];
    const cw0 = (W - 24) / resumo.length; resumo.forEach(([k, v], i) => { const x = 12 + i * cw0; cor("soft", "f"); doc.roundedRect(x + .6, 45, cw0 - 1.2, 13, 2, 2, "F"); cor("mut"); fonte(7, "bold"); T(k.toUpperCase(), x + cw0 / 2, 49.5, { align: "center" }); cor("ink"); fonte(10.5, "bold"); T(String(v), x + cw0 / 2, 55.5, { align: "center" }); });
    let y = 63; const cw = [18, 30, 17, 17, 17, 17, 15, 14, 41], hd = ["Dia", "Escala", "Entrada", "Interv.", "Volta", "Saída", "Total", "Saldo", "Observação"];
    cor("ink", "f"); doc.rect(12, y, W - 24, 6.5, "F"); cor([255, 255, 255]); fonte(7.3, "bold"); let cx = 12; hd.forEach((t, i) => { T(t.toUpperCase(), cx + (i === 8 ? 2 : cw[i] / 2), y + 4.4, i === 8 ? {} : { align: "center" }); cx += cw[i]; }); y += 6.5;
    const rh = Math.min(6.4, (H - y - 34) / dias.length);
    dias.forEach((iso, k) => { const c = ptCalcDia(p, iso, B), wd = new Date(iso + "T12:00:00").getDay(), fut = iso > escHojeISO();
      if (c.d.tipo !== "trab"){ cor("folga", "f"); doc.rect(12, y, W - 24, rh, "F"); } else if (k % 2){ cor("soft", "f"); doc.rect(12, y, W - 24, rh, "F"); }
      const yy = y + rh / 2 + 1.1; let cx = 12; fonte(7.6, "bold"); cor("ink"); T(`${ESC_DCURTO[wd]} ${escDdMm(iso)}`, cx + 2, yy); cx += cw[0];
      fonte(6.6); T(c.d.tipo === "trab" ? c.d.s.map(x => `${x[0]}-${x[1]}`).join(" ") : c.d.tipo === "dom_def" ? "domingo" : "folga", cx + cw[1] / 2, yy, { align: "center" }); cx += cw[1];
      PT_ORDEM.forEach((t, j) => { const v = c.V[t], mk = c.marcos.find(x => x.t === t), pd = c.P.find(b => b.tipo === t); fonte(7.6, v ? "bold" : "normal");
        if (v){ cor(mk && (mk.atraso || mk.cedo) ? [179, 71, 0] : "ink"); T(v.l.hm + (v.ajustada ? "*" : ""), cx + cw[2 + j] / 2, yy, { align: "center" }); }
        else if (pd){ cor([75, 44, 160]); T(pd.l.hm + "?", cx + cw[2 + j] / 2, yy, { align: "center" }); }
        else if (mk && !fut && c.faltam.includes(t)){ cor("red"); fonte(7, "bold"); T("--", cx + cw[2 + j] / 2, yy, { align: "center" }); }
        cx += cw[2 + j]; });
      cor("ink"); fonte(7.6); T(c.trab != null ? escDur(c.trab) : "", cx + cw[6] / 2, yy, { align: "center" }); cx += cw[6];
      fonte(7.6, "bold"); cor(c.saldo > 0 ? "green" : c.saldo < 0 ? "red" : "ink"); T(c.extra ? "folga" : c.saldo != null ? ptSaldoTxt(c.saldo) : "", cx + cw[7] / 2, yy, { align: "center" }); cx += cw[7];
      const obs = [c.marcos.filter(x => x.atraso).map(x => `atraso ${x.atraso}min`).join(", "), c.marcos.filter(x => x.cedo).map(x => `${x.k.toLowerCase()} ${x.cedo}min antes`).join(", "),
        Object.values(c.V).some(v => v.ajustada) ? "ajuste admin" : "", c.P.length ? "pedido pendente" : "", !fut && c.faltam.length ? "sem bater: " + c.faltam.map(t => PT_TIPOS[t].toLowerCase()).join(", ") : ""].filter(Boolean).join("; ");
      cor("mut"); fonte(6.4); T(doc.splitTextToSize(escPdfTxt(obs), cw[8] - 3)[0] || "", cx + 2, yy);
      cor("line", "d"); doc.setLineWidth(.15); doc.line(12, y + rh, W - 12, y + rh); y += rh; });
    cor("mut"); fonte(6.8); T("* ajustada por administrador (o horário original fica guardado no app)   ? pedido aguardando aprovação   -- batida faltando. Tolerância: 5 min por marcação, 10 min no dia.", 12, y + 5);
    const yA = H - 16; cor("ink", "d"); doc.setLineWidth(.3); doc.line(14, yA, 90, yA); doc.line(W - 90, yA, W - 14, yA);
    cor("mut"); fonte(8); T("Assinatura do funcionário", 52, yA + 4, { align: "center" }); T("Responsável", W - 52, yA + 4, { align: "center" });
    fonte(6.5); T(`Gerado em ${new Date().toLocaleDateString("pt-BR")} pelo app da Farmácia Mais Popular`, W / 2, H - 5, { align: "center" });
  }
  if (primeira) throw new Error("Ninguém para imprimir.");
  return { blob: doc.output("blob"), nome: `Folha de ponto ${P.length === 1 ? P[0].apelido : P[0].loja} ${PTG.esc.mes}.pdf` };
}
/* ----- menu e navegação ----- */
const itensMenuPt = itensMenu;
itensMenu = function(){ const I = itensMenuPt(); if (FUN && (FUN.escala || FUN.gerente)){ const i = I.findIndex(x => x[0] === "escala"); I.splice(i < 0 ? I.length : i + 1, 0, ["ponto", "digital", "Ponto"]); } return I; };
const gruposDeskPt = gruposDesk;
gruposDesk = function(){ const G = gruposDeskPt(); if (FUN && (FUN.escala || FUN.gerente)){ const a = G.find(g => g.k === "menu"); if (a){ const i = a.it.findIndex(x => x[0] === "escala"); a.it.splice(i < 0 ? a.it.length : i + 1, 0, ["ponto", "digital", "Ponto"]); } } return G; };
const marcadoDeskPt = marcadoDesk;
marcadoDesk = function(){ return atual === "viewPonto" ? "ponto" : marcadoDeskPt(); };
const irParaPt = irPara;
irPara = function(dest){ if (dest === "ponto"){ fechaGaveta(); setTimeout(() => abrePonto(), 180); return; } return irParaPt(dest); };

(()=>{const fmt=v=>{let d=v.replace(/\D/g,"").slice(0,4);if(d.length&&+d[0]>2)d=("0"+d).slice(0,4);return d.length>2?d.slice(0,2)+":"+d.slice(2):d;};const norm=v=>{let d=v.replace(/\D/g,"");if(!d)return "";if(+d[0]>2&&d.length<4)d="0"+d;if(d.length<=2)d=d.padStart(2,"0")+"00";else if(d.length===3)d=d+"0";const h=Math.min(23,+d.slice(0,2)),m=Math.min(59,+d.slice(2,4));return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0");};const conv=el=>{if(el.dataset.hm)return;el.dataset.hm="1";el.type="text";el.inputMode="numeric";el.autocomplete="off";el.maxLength=5;el.placeholder="00:00";el.style.textAlign="center";let sel=false;el.addEventListener("focus",()=>{el.select();sel=true;});el.addEventListener("mouseup",e=>{if(sel){e.preventDefault();sel=false;}});el.addEventListener("blur",()=>{sel=false;});el.addEventListener("input",()=>{const f=fmt(el.value);if(f!==el.value)el.value=f;});};document.addEventListener("change",e=>{const t=e.target;if(t&&t.dataset&&t.dataset.hm){const n=norm(t.value);if(n)t.value=n;}},true);const scan=r=>r.querySelectorAll&&r.querySelectorAll('input[type="time"]').forEach(conv);scan(document);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches&&n.matches('input[type="time"]'))conv(n);scan(n);}}))).observe(document.body,{childList:true,subtree:true});})(); (()=>{const meuV=((document.querySelector('script[src*="inicio.js?v="]')||{}).src||"").replace(/.*v=(\d+).*/,"$1");let ult=0,rodando=false;const vis=id=>{const e=document.getElementById(id);return !!e&&!e.classList.contains("hidden");};const temFolha=()=>!!document.querySelector(".overlay");async function novaVersao(){try{const t=await(await fetch("index.html?x="+Date.now(),{cache:"no-store"})).text();const v=(t.match(/inicio\.js\?v=(\d+)/)||[])[1];return !!(v&&meuV&&v!==meuV);}catch(e){return false;}}async function escRecarrega(){const W=document.querySelector("#esCorpo .es-wrap"),sl=W?W.scrollLeft:0,y=scrollY;await carregaEsc(ESC.mes);desenhaEsc();const W2=document.querySelector("#esCorpo .es-wrap");if(W2)W2.scrollLeft=sl;scrollTo(0,y);}async function atualiza(forca){if(!SESSION||rodando)return;if(!forca&&Date.now()-ult<45000)return;rodando=true;ult=Date.now();try{if(await novaVersao()&&vis("viewHome")&&!temFolha()){location.reload();return;}await carregaEscHome();if(vis("viewEscala")&&!temFolha()&&ESC&&ESC.mes&&(forca||!document.querySelector(".ec-ghost")))await escRecarrega();}catch(e){}finally{rodando=false;}}document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")atualiza(false);});addEventListener("focus",()=>atualiza(false));setInterval(()=>{if(document.visibilityState==="visible")atualiza(false);},120000);const _dEA=desenhaEsc;desenhaEsc=function(){_dEA();const bar=document.getElementById("esBar");if(bar&&!bar.querySelector("#esAtu")){bar.insertAdjacentHTML("afterbegin",'<button id="esAtu">🔄 Atualizar</button>');bar.querySelector("#esAtu").onclick=async()=>{const b=document.getElementById("esAtu");if(b){b.disabled=true;b.textContent="⏳ Atualizando…";}try{await escRecarrega();await carregaEscHome();toast("Escala atualizada.");}catch(e){toast(msgErro(e));}const b2=document.getElementById("esAtu");if(b2){b2.disabled=false;b2.textContent="🔄 Atualizar";}};}};})(); (()=>{let cur=null,D=0,O=0,ign=0,semPush=false;const vivos=()=>[...document.querySelectorAll(".overlay,.nv-ov,.dialog")].filter(o=>!o.classList.contains("hidden"));const st=()=>({v:cur,d:D,o:O});const m0=[...document.querySelectorAll("main[id]")].find(x=>!x.classList.contains("hidden"));cur=m0?m0.id:"viewHome";try{history.replaceState({v:cur,d:0,o:0},"");}catch(e){}const showH=window.show;window.show=show=function(v){const r=showH.apply(this,arguments);if(semPush||v===cur)return r;if(v==="viewHome"&&D>0){const k=D+O;D=0;O=0;cur=v;ign++;history.go(-k);return r;}D++;O=0;cur=v;history.pushState(st(),"");return r;};let t=null;const rec=()=>{clearTimeout(t);t=setTimeout(()=>{const n=vivos().length;if(n>O){while(O<n){O++;history.pushState(st(),"");}}else if(n<O){const k=O-n;O=n;ign++;history.go(-k);}},60);};new MutationObserver(rec).observe(document.body,{childList:true});document.querySelectorAll("#overlay,.dialog").forEach(x=>new MutationObserver(rec).observe(x,{attributes:true,attributeFilter:["class"]}));addEventListener("popstate",e=>{if(ign>0){ign--;return;}const s=e.state||{v:"viewHome",d:0,o:0};try{fechaGaveta();}catch(_){}const V=vivos();while(V.length>s.o){const o=V.pop();o.querySelectorAll("video").forEach(x=>{try{x.srcObject&&x.srcObject.getTracks().forEach(k=>k.stop());}catch(_){}});if(o.id==="overlay"||o.classList.contains("dialog"))o.classList.add("hidden");else o.remove();}O=s.o;D=s.d;if(s.v&&s.v!==cur){cur=s.v;semPush=true;try{window.show(s.v);}finally{semPush=false;}}});})();ICO.recibo='<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>';Object.assign(ERROS,{DESP_DESCRICAO:"Escreva para que foi o pagamento.",DESP_VALOR:"Informe o valor.",DESP_FORMA:"Escolha Pix, Boleto ou Agendar.",DESP_DATA:"Informe a data.",DESP_COMP:"Comprovante muito grande. Tente uma foto.",DESP_JA_LANCADA:"Essa despesa já foi lançada no sistema."});const DS_FORMA={pix:["⚡","Pix"],boleto:["🧾","Boleto"],agendado:["📅","Agendado"]};let DESP=null,DSMES=null;const dsPode=()=>!!(FUN&&(FUN.funcoes||[]).some(f=>f==="despesa"||f==="despesa_ok"));const dsConfere=()=>!!(FUN&&(FUN.funcoes||[]).includes("despesa_ok"));const dsLanca=()=>!!(FUN&&(FUN.funcoes||[]).includes("despesa"));const dsNome=n=>/romeu/i.test(n||"")?"Romeu":primeiroNome(n||"");const dsMesHoje=()=>{const d=new Date;d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,7)};const dsHoje=()=>{const d=new Date;d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};const dsMesNome=m=>{const[a,n]=m.split("-");return MESES[+n-1].replace(/^./,c=>c.toUpperCase())+" "+a};const dsDdMm=iso=>iso?iso.slice(8,10)+"/"+iso.slice(5,7):"";const dsMesMais=(m,k)=>{const d=new Date(m+"-01T12:00:00");d.setMonth(d.getMonth()+k);return d.toISOString().slice(0,7)};document.head.insertAdjacentHTML("beforeend",`<style>\n  .ds-home{background:var(--card);border-radius:22px;padding:16px;margin:0 0 14px;box-shadow:0 4px 18px rgba(0,0,0,.05)}\n  .ds-home .t{display:flex;align-items:center;gap:10px;font-weight:800;font-size:15px} .ds-home .t i{width:38px;height:38px;border-radius:12px;background:#FFF0F0;color:var(--red);display:grid;place-items:center;font-style:normal}\n  body.escuro .ds-home .t i{background:#3A1214;color:#FF8A8E} .ds-home .t i svg{width:20px;height:20px} .ds-home .t small{display:block;font-weight:600;color:var(--muted);font-size:12.5px}\n  .ds-home .tot{font-size:28px;font-weight:800;letter-spacing:-.5px;margin:12px 2px 2px} .ds-home .sub{font-size:13px;color:var(--muted);margin:0 2px}\n  .ds-home .sub b{color:#B26A00} body.escuro .ds-home .sub b{color:#FFC266}\n  .ds-home .bt{display:flex;gap:8px;margin-top:12px} .ds-home .bt button{flex:1;border:0;border-radius:14px;padding:12px 8px;font:800 14px inherit;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}\n  .ds-home .bt svg{width:18px;height:18px} .ds-b1{background:var(--red);color:#fff} .ds-b2{background:var(--bg);color:var(--ink)}\n  .ds-home.alerta{box-shadow:0 0 0 2px #F5A623,0 4px 18px rgba(0,0,0,.05)}\n  .ds-nav{display:flex;align-items:center;justify-content:space-between;margin:12px 0 10px} .ds-nav b{font-size:16px}\n  .ds-nav button{width:38px;height:38px;border-radius:12px;border:0;background:var(--bg);color:var(--ink);font-size:20px;cursor:pointer;font-family:inherit}\n  .ds-res{display:grid;grid-template-columns:1fr 1fr;gap:8px} .ds-res div:first-child{grid-column:1/-1} .ds-res div:first-child b{font-size:24px} .ds-res div{background:var(--bg);border-radius:16px;padding:10px 8px;text-align:center;min-width:0}\n  .ds-res small{display:block;font-size:11px;font-weight:700;color:var(--muted)} .ds-res b{display:block;font-size:15px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .ds-res .ok b{color:#118A3E} .ds-res .ag b{color:#B26A00} body.escuro .ds-res .ag b{color:#FFC266} body.escuro .ds-res .ok b{color:#7EE2A2}\n  .ds-card{background:var(--bg);border-radius:16px;padding:12px 13px} .ds-card.pen{box-shadow:inset 4px 0 0 #F5A623} .ds-card.ok{box-shadow:inset 4px 0 0 #118A3E}\n  .ds-card .l1{display:flex;gap:10px;align-items:flex-start} .ds-card .l1 i{font-style:normal;font-size:20px;line-height:1.2}\n  .ds-card .l1 div{flex:1;min-width:0} .ds-card .l1 b{display:block;font-size:14.5px;line-height:1.3} .ds-card .l1 em{font-style:normal;font-weight:800;font-size:15px;white-space:nowrap}\n  .ds-card small{display:block;color:var(--muted);font-size:12px;margin-top:3px} .ds-card p{margin:6px 0 0;font-size:13px;white-space:pre-wrap}\n  .ds-st{display:inline-block;margin-top:8px;font-size:12px;font-weight:800;border-radius:8px;padding:4px 8px}\n  .ds-st.pen{background:#FFF3DC;color:#8A5300} .ds-st.ok{background:#E3F4E8;color:#0C5A2A} body.escuro .ds-st.pen{background:#3A2A0C;color:#FFC266} body.escuro .ds-st.ok{background:#0F2A18;color:#7EE2A2}\n  .ds-ac{display:flex;gap:8px;margin-top:10px} .ds-ac button{flex:1;border:0;border-radius:12px;padding:10px 6px;font:800 13px inherit;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;background:var(--card);color:var(--ink)}\n  .ds-ac svg{width:16px;height:16px} .ds-ac .sim{background:#118A3E;color:#fff} .ds-ac .ex{color:var(--red)}\n  .ds-lst{display:grid;gap:8px} .ds-sec{font-size:11.5px;font-weight:800;letter-spacing:.08em;color:var(--muted);margin:16px 2px 8px}\n  .ds-anexo{display:flex;align-items:center;gap:12px;border:2px dashed #D8D2C9;border-radius:16px;padding:14px;cursor:pointer}\n  body.escuro .ds-anexo{border-color:#3A3A40} .ds-anexo.tem{border-style:solid;border-color:#118A3E}\n  .ds-anexo>svg{width:26px;height:26px;color:var(--red);flex:none} .ds-anexo b{display:block;font-size:15px} .ds-anexo span{font-size:12.5px;color:var(--muted)}\n  .ds-anexo img{width:52px;height:52px;object-fit:cover;border-radius:10px;margin-left:auto;flex:none}\n  .ds-forma{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\n  .ds-forma button{border:2px solid #E3DFD8;background:var(--card);border-radius:14px;padding:10px 4px;font:800 13.5px inherit;font-family:inherit;color:var(--ink);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}\n  .ds-forma button span{font-size:20px} body.escuro .ds-forma button{border-color:#34343A}\n  .ds-forma button.on{border-color:var(--red);background:#FFF5F5} body.escuro .ds-forma button.on{background:#3A1214;border-color:#FF6B70}\n  .ds-valor{font-size:26px!important;font-weight:800!important;letter-spacing:-.3px}\n  .ds-lido{margin-top:8px;font-size:12.5px;border-radius:10px;padding:7px 10px;background:#E3F4E8;color:#0C5A2A} .ds-lido.av{background:#FFF3DC;color:#8A5300}\n  body.escuro .ds-lido{background:#0F2A18;color:#7EE2A2} body.escuro .ds-lido.av{background:#3A2A0C;color:#FFC266}\n  .ex-f.ds-2c{grid-template-columns:minmax(0,1fr) minmax(0,1fr)} .ds-2c input{width:100%;box-sizing:border-box} .ds-2c input[type=date]{font-size:15px;padding:12px 8px;min-height:47px}\n</style>`);async function carregaDesp(mes){if(!SESSION||!dsPode()){DESP=null;pintaDespHome();return null}try{const r=await rpc("desp_lista",{p_token:SESSION.token,p_mes:mes||dsMesHoje()});r.mes=mes||dsMesHoje();if(!mes||mes===dsMesHoje())DESP=r;(r.avisos||[]).forEach((d,i)=>setTimeout(()=>toast(`✅ ${dsNome(d.lancado_por)} lançou no sistema: “${d.descricao}” (${brl(d.valor)}).`),500+i*4500));pintaDespHome();return r}catch(e){return null}}function pintaDespHome(){let el=document.getElementById("hDesp");if(!el){el=document.createElement("div");el.id="hDesp";const ola=document.querySelector("#viewHome .h-ola");if(!ola)return;(document.getElementById("hEsc")||ola).after(el)}if(!SESSION||!DESP){el.innerHTML="";return}const P=DESP.pendentes||[],somaP=P.reduce((s,d)=>s+ +d.valor,0),nL=(DESP.itens||[]).filter(d=>d.status==="lancada").length;if(DESP.confere&&!DESP.lanca){el.innerHTML=`<div class="ds-home ${P.length?"alerta":""}"><div class="t"><i>${svg("recibo")}</i><div>Despesas da empresa<small>${dsMesNome(DESP.mes)} · total ${brl(DESP.total)}</small></div></div>\n      <p class="sub" style="margin-top:10px">${P.length?`<b>${P.length} ${P.length===1?"despesa":"despesas"} para lançar no sistema</b> · ${brl(somaP)}`:"Tudo lançado no sistema ✅"}</p>\n      <div class="bt"><button class="ds-b1" data-ds="ver">${svg("ok")}${P.length?"Conferir e lançar":"Ver despesas"}</button></div></div>`}else{el.innerHTML=`<div class="ds-home"><div class="t"><i>${svg("recibo")}</i><div>Minhas despesas da empresa<small>${dsMesNome(DESP.mes)}</small></div></div>\n      <div class="tot">${brl(DESP.total)}</div><p class="sub">${P.length?`<b>${P.length} aguardando o Romeu lançar</b> · `:""}${nL} ${nL===1?"lançada":"lançadas"} no sistema</p>\n      <div class="bt"><button class="ds-b1" data-ds="nova">${svg("mais")}Lançar despesa</button><button class="ds-b2" data-ds="ver">Ver todas</button></div></div>`}el.querySelectorAll("[data-ds]").forEach(b=>b.onclick=()=>b.dataset.ds==="nova"?dsNova():dsLista())}function dsCard(d,conf){const[ic,nm]=DS_FORMA[d.forma]||DS_FORMA.pix,ok=d.status==="lancada";return`<div class="ds-card ${ok?"ok":"pen"}"><div class="l1"><i>${ic}</i><div><b>${esc(d.descricao)}</b>\n    <small>${nm}${d.forma==="agendado"?" para":""} ${dsDdMm(d.data)}${conf&&!d.meu?" · "+esc(primeiroNome(d.autor)):""} · lançado ${quandoRel(d.criado_em)}</small></div><em>${brl(d.valor)}</em></div>\n    ${d.obs?`<p>${esc(d.obs)}</p>`:""}\n    <span class="ds-st ${ok?"ok":"pen"}">${ok?`✅ Lançada no sistema por ${esc(dsNome(d.lancado_por))} ${quandoRel(d.lancado_em)}`:conf?"Aguardando você lançar":"Aguardando o Romeu lançar"}</span>\n    ${ok&&d.nota?`<p style="color:var(--muted)">📝 ${esc(d.nota)}</p>`:""}\n    <div class="ds-ac">${d.tem_comp?`<button data-dsc="${d.id}">${svg("camera")}Comprovante</button>`:""}\n      ${conf&&!ok?`<button class="sim" data-dsl="${d.id}">${svg("ok")}Lancei no sistema</button>`:""}\n      ${conf&&ok?`<button data-dsd="${d.id}">Desfazer</button>`:""}\n      ${!conf&&!ok&&d.meu?`<button class="ex" data-dsx="${d.id}">Excluir</button>`:""}</div></div>`}async function dsVerComp(id){try{const f=await rpc("desp_comp",{p_token:SESSION.token,p_id:id});if(!f)return toast("Comprovante não encontrado.");folha(`<div style="text-align:center"><img src="${f}" style="max-width:100%;max-height:72vh;border-radius:12px"></div><button class="bigbtn btn-ghost" style="margin-top:12px;font-size:15px;padding:12px" data-fecha>Fechar</button>`,ov=>ov.querySelector("[data-fecha]").onclick=()=>ov.remove())}catch(e){toast(msgErro(e))}}function dsLista(mesIni){let mes=mesIni||dsMesHoje(),R=null;const ov=folha(`<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><span class="tag y">Despesas da empresa</span>\n      ${dsLanca()?`<button class="ds-b1" id="dsNova" style="border:0;border-radius:12px;padding:8px 12px;font:800 13px inherit;font-family:inherit;cursor:pointer;display:flex;gap:6px;align-items:center">${svg("mais")}Lançar</button>`:""}</div>\n    <div class="ds-nav"><button id="dsAnt">‹</button><b id="dsMes"></b><button id="dsProx">›</button></div><div id="dsCorpo"><div class="mk-vazio2">Carregando…</div></div>`);const nova=ov.querySelector("#dsNova");if(nova)nova.onclick=()=>{ov.remove();dsNova()};const pinta=()=>{const c=ov.querySelector("#dsCorpo");if(!c||!R)return;const conf=!!R.confere;const I=R.itens||[],P=R.pendentes||[],Pm=I.filter(d=>d.status==="pendente"),L=I.filter(d=>d.status==="lancada");const outrosP=P.filter(d=>!d.data.startsWith(mes));c.innerHTML=`<div class="ds-res"><div><small>TOTAL DO MÊS</small><b>${brl(R.total)}</b></div><div class="ok"><small>LANÇADO</small><b>${brl(R.total_lancado)}</b></div>\n        <div class="ag"><small>AGUARDANDO</small><b>${brl(R.total-R.total_lancado)}</b></div></div>\n      ${!I.length&&!outrosP.length?`<div class="mk-vazio2" style="margin-top:14px">Nenhuma despesa em ${dsMesNome(mes).toLowerCase()}.</div>`:""}\n      ${Pm.length?`<div class="ds-sec">${conf?"PARA LANÇAR NO SISTEMA":"AGUARDANDO O ROMEU"} · ${Pm.length}</div><div class="ds-lst">${Pm.map(d=>dsCard(d,conf)).join("")}</div>`:""}\n      ${outrosP.length?`<div class="ds-sec">AGUARDANDO DE OUTROS MESES · ${outrosP.length}</div><div class="ds-lst">${outrosP.map(d=>dsCard(d,conf)).join("")}</div>`:""}\n      ${L.length?`<div class="ds-sec">LANÇADAS NO SISTEMA · ${L.length}</div><div class="ds-lst">${L.map(d=>dsCard(d,conf)).join("")}</div>`:""}`;c.querySelectorAll("[data-dsc]").forEach(b=>b.onclick=()=>dsVerComp(+b.dataset.dsc));c.querySelectorAll("[data-dsl]").forEach(b=>b.onclick=()=>dsConfirmar(+b.dataset.dsl,carrega));c.querySelectorAll("[data-dsd]").forEach(b=>b.onclick=async()=>{try{await rpc("desp_marcar",{p_token:SESSION.token,p_id:+b.dataset.dsd,p_lancada:false,p_nota:null});carrega()}catch(e){toast(msgErro(e))}});c.querySelectorAll("[data-dsx]").forEach(b=>b.onclick=async()=>{if(!confirmaDs(b))return;try{await rpc("desp_excluir",{p_token:SESSION.token,p_id:+b.dataset.dsx});toast("Despesa excluída.");carrega()}catch(e){toast(msgErro(e))}})};const carrega=async()=>{ov.querySelector("#dsMes").textContent=dsMesNome(mes);R=await carregaDesp(mes);if(R&&mes===dsMesHoje())DESP=R;pinta()};ov.querySelector("#dsAnt").onclick=()=>{mes=dsMesMais(mes,-1);carrega()};ov.querySelector("#dsProx").onclick=()=>{mes=dsMesMais(mes,1);carrega()};carrega()}function confirmaDs(b){if(b.dataset.cf)return true;b.dataset.cf="1";b.textContent="Toque de novo p/ excluir";setTimeout(()=>{delete b.dataset.cf;b.textContent="Excluir"},3e3);return false}function dsConfirmar(id,depois){const ov=folha(`<span class="tag y">Lançada no sistema</span><p style="margin:10px 2px 0;font-size:14px">O Genivaldo vai ver que você lançou essa despesa no sistema.</p>\n    <div class="ex-f" style="margin-top:12px"><label>Observação (opcional)<textarea id="dsNota" maxlength="300" placeholder="Ex.: Lançado no contas a pagar da Loja 1"></textarea></label></div>\n    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="dsNo" style="font-size:15px;padding:12px">Voltar</button><button class="bigbtn btn-red" id="dsSim" style="font-size:15px;padding:12px;background:#118A3E;background-image:none;box-shadow:none">${svg("ok")}Lancei</button></div>`);ov.querySelector("#dsNo").onclick=()=>ov.remove();ov.querySelector("#dsSim").onclick=async()=>{try{await rpc("desp_marcar",{p_token:SESSION.token,p_id:id,p_lancada:true,p_nota:ov.querySelector("#dsNota").value});ov.remove();toast("Marcada como lançada ✅");depois&&depois()}catch(e){toast(msgErro(e))}}}const DS_PDF="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js",DS_PDFW="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";const DS_TESS="https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";let dsPdfP=null,dsTessP=null;const dsPdf=()=>dsPdfP=dsPdfP||(window.pdfjsLib?Promise.resolve(pdfjsLib):loadScript(DS_PDF).then(()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=DS_PDFW;return pdfjsLib}));const dsTess=()=>dsTessP=dsTessP||loadScript(DS_TESS).then(()=>Tesseract.createWorker("por"));function dsCanvas(img,max){const s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext("2d").drawImage(img,0,0,c.width,c.height);return c}function dsLerTexto(t){const o=window.CP&&CP.lerComprovante?Object.assign({},CP.lerComprovante(t)):{};const T=String(t),num=s=>+s.replace(/[^\d,]/g,"").replace(",",".");const m=T.match(/(?:valor\s*(?:do\s*documento|cobrado|pago|total|a\s*pagar)|total\s*(?:pago|a\s*pagar))[^\d]{0,25}(\d{1,3}(?:\.\d{3})*,\d{2})/i);if(m&&(o.valor==null||/cobrado|pago/i.test(m[0])))o.valor=num(m[1]);if(o.valor==null){const v=[...T.matchAll(/R\$\s*(\d{1,3}(?:\.\d{3})*,\d{2})/g)].map(x=>num(x[1]));if(v.length)o.valor=Math.max(...v)}const ag=T.match(/(?:agendad[oa]\s*para|data\s*(?:do\s*)?agendamento|data\s*(?:de\s*)?d[eé]bito)[^\d]{0,20}(\d{2})\/(\d{2})\/(\d{4})/i);if(ag){o.agendado=true;o.data=`${ag[3]}-${ag[2]}-${ag[1]}`}else if(/agendad/i.test(T))o.agendado=true;o.boleto=/boleto|linha\s*digit|c[oó]digo\s*de\s*barras|benefici[aá]rio/i.test(T);o.pix=/\bpix\b/i.test(T);return o}async function dsLerArquivo(file){let canvas,texto="";if(file.type==="application/pdf"||/\.pdf$/i.test(file.name)){const lib=await dsPdf(),pdf=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;for(let p=1;p<=Math.min(pdf.numPages,2);p++){const tc=await(await pdf.getPage(p)).getTextContent();texto+=tc.items.map(i=>i.str+(i.hasEOL?"\n":" ")).join("")+"\n"}const pg=await pdf.getPage(1),vp=pg.getViewport({scale:2});canvas=document.createElement("canvas");canvas.width=vp.width;canvas.height=vp.height;await pg.render({canvasContext:canvas.getContext("2d"),viewport:vp}).promise}else canvas=await new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image;i.onload=()=>{URL.revokeObjectURL(u);res(dsCanvas(i,1600))};i.onerror=rej;i.src=u});const foto=dsCanvas(canvas,1100).toDataURL("image/jpeg",.62);return{foto:foto,canvas:canvas,texto:texto}}async function dsOcr(canvas){const w=await dsTess();const r=await w.recognize(dsCanvas(canvas,1400));return r.data.text}function dsNova(){let forma=null,comp=null,lendo=0;const ov=folha(`<span class="tag y">Nova despesa da empresa</span>\n    <div class="vf-sec">COMPROVANTE</div>\n    <label class="ds-anexo" id="dsAnx">${svg("camera")}<div><b>Anexar comprovante</b><span>Foto, print ou PDF · o valor é lido sozinho</span></div><input type="file" accept="image/*,application/pdf" hidden id="dsArq"></label>\n    <div id="dsLido"></div>\n    <div class="ex-f" style="margin-top:12px"><label>Para que foi o pagamento? *<input id="dsDesc" maxlength="160" placeholder="Ex.: Conserto do ar-condicionado da Loja 1"></label></div>\n    <div class="vf-sec">FORMA DE PAGAMENTO</div>\n    <div class="ds-forma" id="dsF">${Object.entries({pix:["⚡","Pix"],boleto:["🧾","Boleto"],agendado:["📅","Agendar"]}).map(([k,[i,n]])=>`<button data-f="${k}"><span>${i}</span>${n}</button>`).join("")}</div>\n    <div class="ex-f ds-2c" style="margin-top:12px"><label>Valor (R$) *<input id="dsVal" class="ds-valor" inputmode="numeric" placeholder="0,00" autocomplete="off"></label>\n      <label><span id="dsDataL">Data do pagamento</span><input id="dsData" type="date" value="${dsHoje()}"></label></div>\n    <div class="ex-f"><label>Observação<textarea id="dsObs" maxlength="600" placeholder="Opcional"></textarea></label></div>\n    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="dsNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="dsOk" style="font-size:15px;padding:12px">${svg("enviar")}Lançar</button></div>`);const q=s=>ov.querySelector(s),val=q("#dsVal");const setForma=f=>{forma=f;q("#dsF").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.f===f));q("#dsDataL").textContent=f==="agendado"?"Data agendada":"Data do pagamento";if(f==="agendado"&&q("#dsData").value<=dsHoje()){const d=new Date(dsHoje()+"T12:00:00");d.setDate(d.getDate()+1);q("#dsData").value=d.toISOString().slice(0,10)}};q("#dsF").querySelectorAll("button").forEach(b=>b.onclick=()=>setForma(b.dataset.f));const pVal=()=>{const n=val.value.replace(/\D/g,"");return n?+n/100:0};const fVal=v=>v?v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}):"";val.oninput=()=>{val.value=fVal(pVal())};q("#dsArq").onchange=async e=>{const f=e.target.files[0];if(!f)return;const eu=++lendo,box=q("#dsAnx"),lido=q("#dsLido");box.querySelector("b").textContent="Lendo comprovante…";box.querySelector("span").textContent=f.name;try{const L=await dsLerArquivo(f);if(eu!==lendo)return;comp=L.foto;box.classList.add("tem");box.querySelector("b").textContent="Comprovante anexado";box.querySelector("span").textContent="Toque para trocar";let im=box.querySelector("img");if(!im){im=document.createElement("img");box.appendChild(im)}im.src=comp;let texto=L.texto;if(texto.replace(/\s/g,"").length<30){lido.innerHTML=`<div class="ds-lido av">Lendo o valor da imagem…</div>`;try{texto=await dsOcr(L.canvas)}catch(er){texto=""}if(eu!==lendo)return}const o=dsLerTexto(texto),achou=[];if(o.valor>0&&!pVal()){val.value=fVal(o.valor);achou.push("valor "+brl(o.valor))}if(!forma){const f2=o.agendado?"agendado":o.boleto?"boleto":o.pix?"pix":null;if(f2){setForma(f2);achou.push(DS_FORMA[f2][1].toLowerCase())}}if(o.data&&/^\d{4}-\d{2}-\d{2}$/.test(o.data)){q("#dsData").value=o.data;achou.push("data "+dsDdMm(o.data))}lido.innerHTML=achou.length?`<div class="ds-lido">✨ Li no comprovante: ${achou.join(", ")}. Confira antes de lançar.</div>`:`<div class="ds-lido av">Não consegui ler o valor. Digite olhando o comprovante.</div>`}catch(er){console.error(er);if(eu!==lendo)return;box.querySelector("b").textContent="Não consegui abrir o arquivo";box.querySelector("span").textContent="Tente uma foto ou print"}};q("#dsNo").onclick=()=>ov.remove();q("#dsOk").onclick=async()=>{const desc=q("#dsDesc").value.trim(),v=pVal(),data=q("#dsData").value;if(desc.length<3)return toast("Escreva para que foi o pagamento."),q("#dsDesc").focus();if(!forma)return toast("Escolha Pix, Boleto ou Agendar.");if(!(v>0))return toast("Informe o valor."),val.focus();if(!data)return toast("Informe a data.");if(!comp&&!q("#dsOk").dataset.sem){q("#dsOk").dataset.sem="1";return toast("Sem comprovante? Toque em Lançar de novo para lançar assim mesmo.")}const b=q("#dsOk");b.disabled=true;try{await rpc("desp_criar",{p_token:SESSION.token,p_descricao:desc,p_obs:q("#dsObs").value,p_forma:forma,p_valor:v,p_data:data,p_comp:comp});ov.remove();toast(`Despesa de ${brl(v)} lançada. O Romeu vai lançar no sistema.`);carregaDesp()}catch(e){b.disabled=false;toast(msgErro(e))}}}const itensMenuDs=itensMenu;itensMenu=function(){const I=itensMenuDs();if(dsPode())I.splice(Math.min(1,I.length),0,["desp","recibo","Despesas"]);return I};const gruposDeskDs=gruposDesk;gruposDesk=function(){const G=gruposDeskDs();if(dsPode()){const a=G.find(g=>g.k==="menu")||G[0];if(a)a.it.splice(Math.min(1,a.it.length),0,["desp","recibo","Despesas"])}return G};const irParaDs=irPara;irPara=function(dest){if(dest==="desp"){fechaGaveta();setTimeout(()=>dsLista(),180);return}return irParaDs(dest)};const carregaEscHomeDs=carregaEscHome;carregaEscHome=async function(){const r=await carregaEscHomeDs.apply(this,arguments);if(typeof FUN!=="undefined"&&!FUN.funcoes)await carregaFun();await carregaDesp();return r};const pintaEscHomeDs=pintaEscHome;pintaEscHome=function(){const r=pintaEscHomeDs.apply(this,arguments);const h=document.getElementById("hDesp"),e=document.getElementById("hEsc");if(h&&e&&e.nextSibling!==h)e.after(h);return r};const dsSo=()=>dsLanca()&&!dsConfere();const DS_SO_MENU=["home","desp","tema","senha","sair"];document.head.insertAdjacentHTML("beforeend",`<style>\n  body.so-desp :is(#hEsc,#hCard,#hLado,#hTiles,#cestaBar,.lg-dock,#pdBolha,.nv-ov){display:none!important}\n  body.so-desp #viewHome{padding-bottom:40px}\n</style>`);function dsAplicaSo(){document.body.classList.toggle("so-desp",!!SESSION&&dsSo())}const itensMenuSo=itensMenu;itensMenu=function(){const I=itensMenuSo();return dsSo()?I.filter(x=>DS_SO_MENU.includes(x[0])||x[0]==="#"&&x[2]==="CONTA"):I};const gruposDeskSo=gruposDesk;gruposDesk=function(){const G=gruposDeskSo();if(!dsSo())return G;G.forEach(g=>g.it=g.it.filter(x=>DS_SO_MENU.includes(x[0])));return G.filter(g=>g.it.length)};const irParaSo=irPara;irPara=function(dest){if(dsSo()&&!DS_SO_MENU.includes(dest))return;return irParaSo(dest)};const carregaFunSo=carregaFun;carregaFun=async function(){const r=await carregaFunSo.apply(this,arguments);dsAplicaSo();return r};const pintaDespHomeSo=pintaDespHome;pintaDespHome=function(){dsAplicaSo();return pintaDespHomeSo.apply(this,arguments)};const emEh=()=>!!(FUN&&(FUN.funcoes||[]).includes("empresario"));let EMP=null,emPer=null,emPopupFeito=false;DS_SO_MENU.push("emp");NOVAS.push("viewEmp");document.head.insertAdjacentHTML("beforeend",`<style>\n  .em-bar{display:block;height:6px;border-radius:3px;background:var(--bg);margin-top:7px;overflow:hidden} .em-bar i{display:block;height:100%;border-radius:3px;background:var(--red)}\n  .em-home .tot{font-size:28px} .em-pop{text-align:center} .em-pop .ic{font-size:44px;line-height:1}\n  .em-pop h3{margin:8px 0 4px;font-size:19px} .em-pop p{margin:0 0 6px;font-size:14px;color:var(--muted)}\n  .em-hor{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 4px} .em-hor div{background:var(--bg);border-radius:16px;padding:12px 8px}\n  .em-hor small{display:block;font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.04em} .em-hor b{display:block;font-size:16px;margin-top:4px}\n  .em-hor .prox b{color:var(--red)}\n</style>`);document.querySelector(".app").insertAdjacentHTML("beforeend",`<main id="viewEmp" class="hidden">\n  <div class="h-top rtop"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button></div>\n  <div class="r-tit"><small>EMPRESÁRIO · GRUPO GERAL</small><h1>Ranking das lojas</h1><p id="emSub"></p></div>\n  <div class="mchips" id="emMeses"></div>\n  <div class="cardv" id="emResumo"></div>\n  <div style="display:flex;justify-content:space-between;align-items:center;padding:20px 8px 0"><b style="font-size:17px">Lojas</b><span style="font-size:13px;color:var(--muted)">maior → menor venda</span></div>\n  <div class="lista" id="emLista"></div>\n</main>`);async function emCarrega(per){try{const r=await rpc("vendas_empresario",{p_token:SESSION.token,p_periodo:per||null});if(!per||per===perAtual())EMP=r;return r}catch(e){return null}}async function abreEmp(per){emPer=per||emPer||perAtual();show("viewEmp");document.getElementById("emLista").innerHTML=`<div class="vrow" style="color:var(--muted)">Carregando…</div>`;const r=await emCarrega(emPer);if(!r){document.getElementById("emLista").innerHTML=`<div class="vrow">Não consegui carregar. Tente de novo.</div>`;return}chipsMes(document.getElementById("emMeses"),r.meses,r.periodo,m=>abreEmp(m));document.getElementById("emSub").textContent=`${mesNome(r.periodo).replace(/^./,c=>c.toUpperCase())}${r.atualizado_em?" · atualizado "+quando(r.atualizado_em):""}`;const L=r.lojas||[],tot=Number(r.total||0);document.getElementById("emResumo").innerHTML=L.length?`<div class="cab"><span>Vendido pela rede</span></div><div class="big" style="font-size:30px">${brl(tot)}</div>\n    <p style="margin:8px 0 0;font-size:13px;color:var(--muted)">Soma de ${L.length} lojas: ${L.map(x=>x.loja).join(", ")}</p>`:`<div class="cab"><span>Vendido pela rede</span></div><div class="big" style="font-size:30px">${brl(0)}</div><div class="atz esp" style="margin-top:12px"><i></i>Aguardando o 1º relatório do mês</div>`;const max=Math.max(1,...L.map(x=>+x.vendido));document.getElementById("emLista").innerHTML=L.map((x,i)=>`<div class="vrow"><span class="pos ${i<3?"p"+(i+1):""}">${i+1}</span>\n    <span class="nm"><span class="l1"><b>${esc(x.loja)}</b><b>${brl(x.vendido)}</b></span><span class="l2" style="display:block">${tot?pct(x.vendido/tot):"—"} da rede</span>\n    <span class="em-bar"><i style="width:${(100*x.vendido/max).toFixed(1)}%"></i></span></span></div>`).join("")||`<div class="vrow" style="color:var(--muted)">Sem números neste mês.</div>`;contaValores(document.getElementById("emResumo"));contaValores(document.getElementById("emLista"))}const EM_HORAS=[7,17];function emProxima(){const d=new Date;for(let k=0;k<8;k++){const x=new Date(d);x.setDate(d.getDate()+k);if(x.getDay()===0)continue;for(const h of EM_HORAS){const t=new Date(x);t.setHours(h,0,0,0);if(t>d){const dia=k===0?"hoje":k===1?"amanhã":["domingo","segunda","terça","quarta","quinta","sexta","sábado"][t.getDay()];return`${dia} às ${h}h`}}}return""}function emQuandoCurto(iso){if(!iso)return"—";const d=new Date(iso),h=new Date,on=new Date(h);on.setDate(h.getDate()-1);const hm=d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});return d.toDateString()===h.toDateString()?"hoje às "+hm:d.toDateString()===on.toDateString()?"ontem às "+hm:quando(iso)}function emPopup(){if(emPopupFeito||!EMP)return;emPopupFeito=true;const ov=folha(`<div class="em-pop"><div class="ic">🕖</div><h3>Atualização das vendas</h3>\n    <p>Os números das lojas são atualizados <b>2 vezes por dia</b>, às <b>7h</b> e às <b>17h</b> (segunda a sábado).</p>\n    <div class="em-hor"><div><small>ÚLTIMA ATUALIZAÇÃO</small><b>${emQuandoCurto(EMP.atualizado_em)}</b></div><div class="prox"><small>PRÓXIMA</small><b>${emProxima()}</b></div></div></div>\n    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="emOk" style="font-size:15px;padding:12px">Entendi</button><button class="bigbtn btn-red" id="emVer" style="font-size:15px;padding:12px">${svg("ranking")}Ver lojas</button></div>`);ov.querySelector("#emOk").onclick=()=>ov.remove();ov.querySelector("#emVer").onclick=()=>{ov.remove();abreEmp()}}function pintaEmpHome(){let el=document.getElementById("hEmp");if(!emEh()||!EMP){if(el)el.innerHTML="";return}if(!el){el=document.createElement("div");el.id="hEmp";const d=document.getElementById("hDesp"),ola=document.querySelector("#viewHome .h-ola");if(d)d.before(el);else if(ola)ola.after(el);else return}const L=EMP.lojas||[];el.innerHTML=`<div class="ds-home em-home"><div class="t"><i>${svg("ranking")}</i><div>Vendido pela rede<small>${mesNome(EMP.periodo).replace(/^./,c=>c.toUpperCase())} · ${L.length} lojas · atualizado ${emQuandoCurto(EMP.atualizado_em)}</small></div></div>\n    <div class="tot">${brl(EMP.total)}</div><p class="sub">Próxima atualização: <b style="color:var(--red)">${emProxima()}</b></p>\n    <div class="bt"><button class="ds-b1" id="emAbre">${svg("ranking")}Ver ranking das lojas</button></div></div>`;el.querySelector("#emAbre").onclick=()=>abreEmp();contaValores(el)}function emRotulos(){if(!emEh())return;const p=document.getElementById("hPapel");if(p&&!p.dataset.em){p.innerHTML="<b>Empresário</b> · Grupo geral";p.dataset.em="1"}const n=document.getElementById("hNome");if(n&&/^[A-ZÀ-Ú]{3,}$/.test(n.textContent))n.textContent=n.textContent.charAt(0)+n.textContent.slice(1).toLowerCase();document.querySelectorAll(".quem b, .sb-quem b").forEach(b=>{if(/^[A-ZÀ-Ú]{3,}$/.test(b.textContent))b.textContent=b.textContent.charAt(0)+b.textContent.slice(1).toLowerCase()});document.querySelectorAll(".quem span, .sb-quem span").forEach(s=>{if(s.textContent!=="EMPRESÁRIO · GRUPO GERAL")s.textContent="EMPRESÁRIO · GRUPO GERAL"})}let emRt=null;new MutationObserver(()=>{if(!emEh())return;clearTimeout(emRt);emRt=setTimeout(()=>{const p=document.getElementById("hPapel");if(p&&!/Empresário/.test(p.textContent))delete p.dataset.em;emRotulos()},30)}).observe(document.body,{childList:true,subtree:true});const itensMenuEm=itensMenu;itensMenu=function(){const I=itensMenuEm();if(emEh())I.splice(Math.min(1,I.length),0,["emp","ranking","Ranking das lojas"]);return I};const gruposDeskEm=gruposDesk;gruposDesk=function(){const G=gruposDeskEm();if(emEh()&&G[0])G[0].it.splice(Math.min(1,G[0].it.length),0,["emp","ranking","Ranking das lojas"]);return G};const irParaEm=irPara;irPara=function(dest){if(dest==="emp"){fechaGaveta();abreEmp();return}return irParaEm(dest)};const carregaDespEm=carregaDesp;carregaDesp=async function(){const r=await carregaDespEm.apply(this,arguments);if(emEh()&&!arguments[0]){await emCarrega();pintaEmpHome();emRotulos();emPopup()}return r};const pintaDespHomeEm=pintaDespHome;pintaDespHome=function(){const r=pintaDespHomeEm.apply(this,arguments);const t=document.querySelector("#hDesp .tot");if(t)contaValores(t.parentNode);return r};(()=>{document.head.insertAdjacentHTML("beforeend",`<style>\n    .overlay,.sheet,.nv-ov,.nv-ov *,.dialog,.dialog .box,#gaveta,#gaveta *{overscroll-behavior:contain}\n    html.trava{overflow:hidden!important;overscroll-behavior:none}\n  </style>`);const aberto=()=>!!document.querySelector(".overlay:not(.hidden),.nv-ov:not(.hidden),.dialog:not(.hidden),#gaveta.aberta");let pend=false;const confere=()=>{pend=false;document.documentElement.classList.toggle("trava",aberto())};new MutationObserver(()=>{if(!pend){pend=true;requestAnimationFrame(confere)}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});confere()})();document.head.insertAdjacentHTML("beforeend",`<style>\n  .wk-busca{display:flex;align-items:center;gap:8px;background:var(--card);border-radius:16px;padding:6px 12px;margin:0 0 10px}\n  .wk-busca svg{width:18px;height:18px;color:var(--muted);flex:none} .wk-busca input{flex:1;border:0;background:none;font:600 15px inherit;font-family:inherit;color:var(--ink);padding:8px 0;outline:none;min-width:0}\n  .wk-busca button{border:0;background:var(--bg);border-radius:10px;padding:5px 9px;font:800 12px inherit;font-family:inherit;color:var(--muted);cursor:pointer}\n  .wk-l{display:grid;gap:10px}\n  .wk{background:var(--card);border-radius:20px;overflow:hidden}\n  .wk-cab{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;padding:14px 14px;font-family:inherit;color:var(--ink);cursor:pointer;text-align:left}\n  .wk-cab .n{width:40px;height:40px;border-radius:12px;background:var(--bg);display:grid;place-items:center;font-weight:900;font-size:15px;flex:none}\n  .wk.hoje .wk-cab .n{background:var(--red);color:#fff}\n  .wk-cab .t{flex:1;min-width:0} .wk-cab .t b{display:block;font-size:15.5px} .wk-cab .t small{display:block;font-size:12.5px;color:var(--muted);font-weight:600;margin-top:1px}\n  .wk-cab .tg{display:inline-block;font-size:10.5px;font-weight:900;border-radius:6px;padding:2px 6px;margin:4px 4px 0 0}\n  .wk-cab .tg.fe{background:#EDE7FF;color:#5B21B6} .wk-cab .tg.vz{background:#FFF3DC;color:#8A5300} .wk-cab .tg.fr{background:#E0F2FE;color:#075985}\n  .wk-cab .sv{width:34px;height:34px;border-radius:50%;background:var(--bg);display:grid;place-items:center;flex:none;transition:transform .25s cubic-bezier(.2,.8,.2,1)}\n  .wk-cab .sv svg{width:18px;height:18px} .wk.on .wk-cab .sv{transform:rotate(180deg)}\n  .wk-corpo{display:grid;grid-template-rows:0fr;transition:grid-template-rows .28s cubic-bezier(.2,.8,.2,1)} .wk.on .wk-corpo{grid-template-rows:1fr}\n  .wk-corpo>div{overflow:hidden;min-height:0} .wk-in{padding:0 10px 12px}\n  .wk .wk-busca{background:var(--bg);margin:0 0 8px}\n  .wk .es-tab th.fe{color:#6D28D9} .wk .es-tab th small{display:block;font-size:13px;color:var(--ink);font-weight:900;letter-spacing:0}\n  .wk .es-tab th.hj small{color:var(--red)} .wk .es-c.fora{opacity:.35;background:none;border:1.5px dashed #D8D2C9;color:var(--muted);cursor:default}\n  .wk tr.wk-hl td:first-child b{color:var(--red)} .wk tr.wk-hl .es-c{outline:2.5px solid var(--red);outline-offset:-1px;background:#FDE3E1!important;color:#A50E13!important}\n  body.escuro .wk tr.wk-hl .es-c{background:#3A1214!important;color:#FF9A9F!important}\n  .wk.busca tr:not(.wk-hl){opacity:.32} .wk-nada{font-size:12.5px;color:var(--muted);margin:-2px 4px 8px}\n  .wk-sug{background:#F3EEFF;color:#3B1C7A;border-radius:16px;padding:10px 12px;margin:0 0 10px;font-size:13px}\n  body.escuro .wk-sug{background:#1E1638;color:#DCD2FF}\n  .wk-sug b.tt{display:block;font-size:13.5px;margin-bottom:6px} .wk-sug .l{display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid rgba(91,33,182,.12)}\n  .wk-sug .l span{flex:1} .wk-sug .l button{border:0;border-radius:10px;padding:7px 10px;background:#7C3AED;color:#fff;font:800 12px inherit;font-family:inherit;cursor:pointer}\n  .wk-sug .l em{font-style:normal;font-weight:800;color:#118A3E} .wk-sug .tudo{display:block;width:100%;margin-top:8px;border:0;border-radius:12px;padding:9px;background:#5B21B6;color:#fff;font:800 13px inherit;font-family:inherit;cursor:pointer}\n  #esBar #wkDesf:disabled{opacity:.4} #esBar #wkApaga{color:var(--red)}\n  .wk-esc{display:grid;gap:8px;margin-top:12px} .wk-esc button{border:2px solid #E3DFD8;background:var(--card);border-radius:14px;padding:12px;font:800 14.5px inherit;font-family:inherit;color:var(--ink);cursor:pointer;text-align:left}\n  .wk-esc button small{display:block;font-weight:600;font-size:12.5px;color:var(--muted);margin-top:2px} body.escuro .wk-esc button{border-color:#34343A}\n</style>`);const WK_SETA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';const WK_LUPA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';let wkAbertas={},wkBuscaG="",wkBuscaS={};function wkSemanas(mes){const D=escDiasDoMes(mes),ini=new Date(D[0]+"T12:00:00");ini.setDate(ini.getDate()-ini.getDay());const fim=D[D.length-1],S=[];for(let d=new Date(ini);escISO(d)<=fim;){const w=[];for(let i=0;i<7;i++){w.push(escISO(d));d.setDate(d.getDate()+1)}S.push(w)}return S}function wkCelula(p,iso,dentro){const wd=new Date(iso+"T12:00:00").getDay();if(!dentro)return`<button class="es-c fora" disabled>${escDdMm(iso)}</button>`;const d=escDia(p,iso,ESC.regras),x=p.datas[iso]||{},ed=escEditor()?"":"disabled";const at=`data-p="${esc(p.chave)}" data-d="${wd}" data-iso="${iso}" ${ed}`;if(d.tipo==="trab"){const t=escTotal(d.s),set=[...new Set(d.s.map(s=>s[2]))].filter(s=>s!=="Loja");return`<button class="es-c ${x.feriado?"feriado":wd===0?"dom":""} ${t!==ESC_JORNADA&&!x.feriado?"aviso":""}" ${at}>${d.s.map(s=>`<i>${s[0]}–${s[1]}</i>`).join("")}${set.length?`<em style="color:${ESC_SETOR_COR[set[0]]}">${set.join("/").toUpperCase()}</em>`:""}${x.feriado?`<em>⭐ FERIADO</em>`:""}</button>`}if(d.tipo==="dom_def")return`<button class="es-c dom" ${at}>DOMINGO<em>A DEFINIR</em></button>`;if(d.ferias)return`<button class="es-c ferias" ${at}>FÉRIAS</button>`;if(x.comp)return`<button class="es-c folga" ${at}>FOLGA<em>FERIADO</em></button>`;if(x.feriado)return`<button class="es-c feriado" ${at}>FERIADO</button>`;const w=p.semana[wd];return`<button class="es-c folga" ${at}>${wd!==0&&w&&w.vazio&&!p.datas[iso]?"—":"FOLGA"}</button>`}function wkSugestoes(loja){const P=escPessoasDa(loja),FD=frDefs(loja),D=escDiasDoMes(ESC.mes),R=[];const qtd={};D.forEach(iso=>qtd[iso]=P.filter(p=>escDia(p,iso,ESC.regras).tipo==="trab").length);Object.keys(FD).filter(iso=>iso.startsWith(ESC.mes)).sort().forEach(fi=>{P.forEach(p=>{const d=escDia(p,fi,ESC.regras);if(d.tipo!=="trab")return;const ja=Object.keys(p.datas).find(k=>(p.datas[k]||{}).comp===fi);if(ja){R.push({p:p,fi:fi,nome:FD[fi].nome,feito:ja});return}const cand=D.filter(iso=>iso>fi&&new Date(iso+"T12:00:00")-new Date(fi+"T12:00:00")<=7*864e5&&new Date(iso+"T12:00:00").getDay()!==0&&!FD[iso]&&escDia(p,iso,ESC.regras).tipo==="trab");if(!cand.length){R.push({p:p,fi:fi,nome:FD[fi].nome,sem:true});return}const melhor=cand.slice().sort((a,b)=>qtd[b]-qtd[a]||(a<b?-1:1))[0];qtd[melhor]--;R.push({p:p,fi:fi,nome:FD[fi].nome,dia:melhor})})});return R}async function wkFolgaFeriado(lista){wkLote(true);try{for(const s of lista){s.p.datas[s.dia]={folga:true,motivo:`Folga do feriado · ${s.nome}`,comp:s.fi};await escSalvaP(s.p)}}catch(e){toast(msgErro(e))}finally{wkLote(false)}ecRedesenha([]);toast(lista.length===1?`Folga marcada: ${lista[0].p.apelido} em ${escDdMm(lista[0].dia)}.`:`${lista.length} folgas marcadas.`)}function wkAplicaBusca(card,q){const n=escNorm(q||"");let k=0;card.querySelectorAll("tbody tr").forEach(tr=>{const on=!!n&&escNorm(tr.dataset.nm||"").includes(n);tr.classList.toggle("wk-hl",on);if(on)k++});card.classList.toggle("busca",!!n&&k>0);const nd=card.querySelector(".wk-nada");if(nd)nd.textContent=n&&!k?"Ninguém com esse nome nesta loja.":""}const _escVerPessoaWk=escVerPessoa;escVerPessoa=function(C){_escVerPessoaWk(C);C.querySelectorAll(".es-wrap, .es-leg, .ec-dica").forEach(x=>x.remove());const loja=escLoja,P=escPessoasDa(loja),S=wkSemanas(ESC.mes),hoje=escHojeISO(),FD=frDefs(loja),sug=escEditor()?wkSugestoes(loja):[];const chaveL=ESC.mes+"|"+loja;if(!(chaveL in wkAbertas)){const i=S.findIndex(w=>w.includes(hoje));wkAbertas[chaveL]=[i>=0?i:0]}const ab=wkAbertas[chaveL];const html=`<label class="wk-busca">${WK_LUPA}<input id="wkBG" placeholder="Destacar uma pessoa em todas as semanas" value="${esc(wkBuscaG)}" autocomplete="off">${wkBuscaG?`<button id="wkBGx">Limpar</button>`:""}</label>\n    <div class="wk-l">${S.map((w,i)=>{const dentro=iso=>iso.startsWith(ESC.mes),fe=w.filter(iso=>FD[iso]&&dentro(iso)),vz=P.reduce((a,p)=>a+w.filter(iso=>dentro(iso)&&new Date(iso+"T12:00:00").getDay()!==0&&escDia(p,iso,ESC.regras).motivo==="Sem horário na escala").length,0);const nf=P.filter(p=>w.some(iso=>dentro(iso)&&feNoDia(p,iso))).length;const sw=sug.filter(s=>w.includes(s.fi));return`<div class="wk ${ab.includes(i)?"on":""} ${w.includes(hoje)?"hoje":""}" data-w="${i}">\n        <button class="wk-cab"><span class="n">${i+1}</span><span class="t"><b>Semana ${i+1}</b><small>Domingo a sábado · ${escDdMm(w[0])} a ${escDdMm(w[6])}</small>\n          ${fe.map(iso=>`<span class="tg fe">⭐ ${esc(FD[iso].nome)} ${escDdMm(iso)}</span>`).join("")}${vz&&escEditor()?`<span class="tg vz">${vz} sem horário</span>`:""}${nf?`<span class="tg fr">🏖️ ${nf} de férias</span>`:""}</span><span class="sv">${WK_SETA}</span></button>\n        <div class="wk-corpo"><div><div class="wk-in">\n          <label class="wk-busca">${WK_LUPA}<input class="wkB" placeholder="Buscar nome nesta semana" value="${esc(wkBuscaS[chaveL+i]??wkBuscaG)}" autocomplete="off"></label><div class="wk-nada"></div>\n          ${sw.length?`<div class="wk-sug"><b class="tt">⭐ Trabalham no feriado · sugestão de folga</b>${sw.map((s,k)=>`<div class="l"><span><b>${esc(s.p.apelido)}</b> · ${esc(s.nome)} ${escDdMm(s.fi)}${s.feito?"":s.sem?" · sem dia livre perto":` → folga ${ESC_DCURTO[new Date(s.dia+"T12:00:00").getDay()].toLowerCase()} ${escDdMm(s.dia)}`}</span>${s.feito?`<em>✓ folga ${escDdMm(s.feito)}</em>`:s.sem?"":`<button data-sg="${k}">Dar folga</button>`}</div>`).join("")}\n            ${sw.filter(s=>s.dia).length>1?`<button class="tudo" data-sgall>Dar todas as folgas sugeridas</button>`:""}</div>`:""}\n          <div class="es-wrap"><table class="es-tab"><thead><tr><th>PESSOA</th>${w.map(iso=>`<th class="${FD[iso]?"fe":""} ${iso===hoje?"hj":""}">${ESC_DCURTO[new Date(iso+"T12:00:00").getDay()].toUpperCase()}${FD[iso]?" ⭐":""}<small>${iso.slice(8)}</small></th>`).join("")}</tr></thead><tbody>\n            ${P.map(p=>`<tr data-nm="${esc(p.apelido)}"><td data-pn="${esc(p.chave)}"><b>${esc(p.apelido)}</b><small>${p.colaborador_id?"":"⚠️ sem cadastro"}</small></td>${w.map(iso=>`<td>${wkCelula(p,iso,dentro(iso))}</td>`).join("")}</tr>`).join("")}\n          </tbody></table></div></div></div></div></div>`}).join("")}</div>\n    <div class="es-leg"><span><i style="background:#FFF6CC"></i>Domingo</span><span><i style="background:#EDE7FF"></i>Feriado</span><span><i style="background:#E0F2FE"></i>Férias</span><span><i style="box-shadow:0 0 0 1.5px #E0A100 inset"></i>Jornada diferente de 8h</span>${escEditor()?"<span>Toque para mudar · segure e arraste para copiar</span>":""}</div>`;const box=document.createElement("div");box.innerHTML=html;while(box.firstChild)C.appendChild(box.firstChild);C.querySelectorAll(".wk").forEach(card=>{const i=+card.dataset.w,w=S[i],sw=sug.filter(s=>w.includes(s.fi));card.querySelector(".wk-cab").onclick=()=>{const on=!card.classList.contains("on");card.classList.toggle("on",on);const L=wkAbertas[chaveL];const j=L.indexOf(i);if(on&&j<0)L.push(i);if(!on&&j>=0)L.splice(j,1)};const inp=card.querySelector(".wkB");inp.oninput=()=>{wkBuscaS[chaveL+i]=inp.value;wkAplicaBusca(card,inp.value)};wkAplicaBusca(card,inp.value);card.querySelectorAll("[data-sg]").forEach(b=>b.onclick=()=>wkFolgaFeriado([sw[+b.dataset.sg]]));const all=card.querySelector("[data-sgall]");if(all)all.onclick=()=>wkFolgaFeriado(sw.filter(s=>s.dia))});const g=C.querySelector("#wkBG");g.oninput=()=>{wkBuscaG=g.value;wkBuscaS={};C.querySelectorAll(".wk").forEach(card=>{const inp=card.querySelector(".wkB");inp.value=g.value;wkAplicaBusca(card,g.value);if(g.value&&card.classList.contains("busca")&&!card.classList.contains("on"))card.querySelector(".wk-cab").click()})};const gx=C.querySelector("#wkBGx");if(gx)gx.onclick=()=>{g.value="";g.oninput();gx.remove()};if(!escEditor())return;C.querySelectorAll(".wk td[data-pn]").forEach(td=>td.onclick=()=>escEditarPessoa(ESC.pessoas.find(p=>p.chave===td.dataset.pn)));C.querySelectorAll(".wk .es-c[data-iso]").forEach(c=>{const p=ESC.pessoas.find(x=>x.chave===c.dataset.p),iso=c.dataset.iso,wd=+c.dataset.d;c.onclick=()=>{const d=escDia(p,iso,ESC.regras);if(d.ferias)return toast(`${p.apelido} está de férias nesse dia.`);wkEscolheEscopo=true;escEditar(p,wd,iso)};const d=escDia(p,iso,ESC.regras);if(d.tipo==="trab"||d.tipo==="folga"&&!d.ferias&&c.textContent!=="—")ecArrastavel(c,()=>({valor:d.tipo==="trab"?d.s:null,classe:d.tipo==="trab"?ecClasse(d.s):"folga"}));else c.classList.add("ec-vz")})};let wkEscolheEscopo=false;const _escEditarSegsWk=escEditarSegs;escEditarSegs=function(o){const r=_escEditarSegsWk.apply(this,arguments);if(!wkEscolheEscopo||!o.escopo){wkEscolheEscopo=false;return r}wkEscolheEscopo=false;const ov=[...document.querySelectorAll(".overlay")].pop(),seg=ov&&ov.querySelector("#esEsc");if(!seg)return r;const bs=seg.querySelectorAll("button");bs.forEach(b=>b.classList.remove("on"));bs[0].textContent=`Todas as ${ESC_DIAS[o.escopo.wd].toLowerCase()}s do mês`;bs[1].textContent=`Só ${ESC_DCURTO[o.escopo.wd].toLowerCase()} ${escDdMm(o.escopo.iso)}`;let escolheu=false;bs.forEach(b=>b.addEventListener("click",()=>{escolheu=true;seg.style.boxShadow=""}));const sec=seg.previousElementSibling;if(sec)sec.textContent="MUDAR SÓ ESTE DIA OU O MÊS TODO?";ov.querySelector("#esOk").addEventListener("click",e=>{if(!escolheu){e.stopImmediatePropagation();e.preventDefault();seg.style.boxShadow="0 0 0 2px var(--red)";seg.scrollIntoView({block:"center",behavior:"smooth"});toast("Escolha: só este dia ou o mês todo.")}},true);return r};let wkSoltaIso=null;document.addEventListener("pointerup",e=>{const el=document.elementFromPoint(e.clientX,e.clientY);const c=el&&el.closest&&el.closest("#esCorpo .wk .es-c[data-iso]");wkSoltaIso=c?c.dataset.iso:null},true);const _ecAplicaWk=ecAplica;ecAplica=async function(alvos,valor,rotulo){const iso=wkSoltaIso;wkSoltaIso=null;if(!iso||alvos.length!==1)return _ecAplicaWk.apply(this,arguments);const[p,d]=alvos[0],txt=valor?valor.map(s=>s[0]+"–"+s[1]).join(" · "):"Folga";const ov=folha(`<span class="tag y">${esc(p.apelido)} · ${txt}</span><p style="margin:10px 2px 0;font-size:14px">Mudar só este dia ou o mês todo?</p>\n    <div class="wk-esc"><button data-e="1">Só ${ESC_DCURTO[d].toLowerCase()} ${escDdMm(iso)}<small>As outras ${ESC_DIAS[d].toLowerCase()}s ficam como estão</small></button>\n      <button data-e="0">Todas as ${ESC_DIAS[d].toLowerCase()}s do mês<small>Muda o horário padrão desse dia da semana</small></button></div>\n    <button class="bigbtn btn-ghost" data-e="x" style="font-size:15px;padding:12px;margin-top:12px">Cancelar</button>`);ov.querySelectorAll("[data-e]").forEach(b=>b.onclick=async()=>{ov.remove();if(b.dataset.e==="0")return _ecAplicaWk([[p,d]],valor,rotulo);if(b.dataset.e!=="1")return;const x=p.datas[iso]||{};p.datas[iso]=valor?Object.assign({trab:true,s:JSON.parse(JSON.stringify(valor)),dom:d===0},x.feriado?{feriado:x.feriado,motivo:x.feriado}:{}):Object.assign({folga:true,motivo:x.feriado?`Feriado · ${x.feriado}`:"Folga"},x.feriado?{feriado:x.feriado}:{});try{await escSalvaP(p);ecRedesenha([]);toast(`${p.apelido}: só ${escDdMm(iso)} mudou.`)}catch(e){toast(msgErro(e))}})};let WK_BASE={},WK_PILHA=[],wkLoteOn=false,wkUltimo=0,wkDesfazendo=false;const wkClone=o=>JSON.parse(JSON.stringify(o||{}));function wkFoto(){WK_BASE={};(ESC.pessoas||[]).forEach(p=>WK_BASE[ESC.mes+"|"+p.chave]={semana:wkClone(p.semana),datas:wkClone(p.datas)})}function wkLote(on){wkLoteOn=on;if(on)wkUltimo=0}const _carregaEscWk=carregaEsc;carregaEsc=async function(){const r=await _carregaEscWk.apply(this,arguments);wkFoto();return r};const _escSalvaPWk=escSalvaP;escSalvaP=async function(p){const k=ESC.mes+"|"+p.chave,antes=WK_BASE[k];const r=await _escSalvaPWk.apply(this,arguments);if(!wkDesfazendo&&antes){const agora=Date.now(),topo=WK_PILHA[WK_PILHA.length-1];if(topo&&topo.mes===ESC.mes&&(wkLoteOn?wkUltimo!==0:agora-wkUltimo<1500)){if(!topo.itens.some(x=>x.chave===p.chave))topo.itens.push({chave:p.chave,semana:antes.semana,datas:antes.datas})}else{WK_PILHA.push({mes:ESC.mes,loja:p.loja,quando:agora,itens:[{chave:p.chave,semana:antes.semana,datas:antes.datas}]});if(WK_PILHA.length>30)WK_PILHA.shift()}wkUltimo=agora}WK_BASE[k]={semana:wkClone(p.semana),datas:wkClone(p.datas)};wkBotaoDesf();return r};function wkBotaoDesf(){const b=document.getElementById("wkDesf");if(b){b.disabled=!WK_PILHA.length;const n=b.querySelector(".ex-badge");if(n)n.textContent=WK_PILHA.length;else if(WK_PILHA.length)b.insertAdjacentHTML("beforeend",`<span class="ex-badge">${WK_PILHA.length}</span>`);if(!WK_PILHA.length&&n)n.remove()}}async function wkDesfazer(){const e=WK_PILHA.pop();if(!e)return toast("Nada para desfazer.");if(e.mes!==ESC.mes){await carregaEsc(e.mes)}wkDesfazendo=true;try{for(const it of e.itens){const p=ESC.pessoas.find(x=>x.chave===it.chave);if(!p)continue;p.semana=wkClone(it.semana);p.datas=wkClone(it.datas);await escSalvaP(p)}toast(`↶ Desfeito: ${e.itens.length===1?(ESC.pessoas.find(x=>x.chave===e.itens[0].chave)||{}).apelido||"1 pessoa":e.itens.length+" pessoas"}.`)}catch(err){toast(msgErro(err))}finally{wkDesfazendo=false}ecRedesenha([])}document.addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey)||e.key.toLowerCase()!=="z"||e.shiftKey)return;const v=document.getElementById("viewEscala");if(!v||v.classList.contains("hidden")||!escEditor())return;const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;e.preventDefault();wkDesfazer()});function wkApagar(){const loja=escLoja,P=escPessoasDa(loja);const ov=folha(`<span class="tag y" style="background:#FDE3E1;color:#A50E13">Apagar horários · ${esc(loja)}</span>\n    <p style="margin:12px 2px 0;font-size:14px">Os horários das <b>${P.length} pessoas</b> de ${esc(loja)} em <b>${escMesNome(ESC.mes).toLowerCase()}</b> ficam em branco, inclusive domingos e mudanças de um dia só. As pessoas continuam na escala.</p>\n    <p style="margin:8px 2px 0;font-size:13px;color:var(--muted)">Dá para voltar tudo com <b>Desfazer</b> (ou Ctrl+Z no computador).</p>\n    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="wkNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="wkSim" style="font-size:15px;padding:12px">Apagar</button></div>`);ov.querySelector("#wkNo").onclick=()=>ov.remove();ov.querySelector("#wkSim").onclick=async()=>{const b=ov.querySelector("#wkSim");b.disabled=true;b.textContent="Apagando…";wkLote(true);try{for(let i=0;i<P.length;i+=6)await Promise.all(P.slice(i,i+6).map(p=>{p.semana=escSemanaVazia();p.datas={};return escSalvaP(p)}));ov.remove();ecSnack(`Horários de ${esc(loja)} apagados`,wkDesfazer)}catch(e){toast(msgErro(e));b.disabled=false;b.textContent="Apagar"}finally{wkLote(false);ecRedesenha([])}}}const _desenhaEscWk=desenhaEsc;desenhaEsc=function(){const r=_desenhaEscWk.apply(this,arguments);const bar=document.getElementById("esBar");if(bar&&escEditor()&&(ESC.pessoas||[]).length&&!bar.querySelector("#wkDesf")){bar.insertAdjacentHTML("beforeend",`<button id="wkDesf" title="Desfazer a última alteração (Ctrl+Z)">↶ Desfazer</button><button id="wkApaga">🗑️ Apagar horários</button>`);bar.querySelector("#wkDesf").onclick=wkDesfazer;bar.querySelector("#wkApaga").onclick=wkApagar;wkBotaoDesf()}return r};document.head.insertAdjacentHTML("beforeend",`<style>\n  .rp-menu{display:grid;gap:8px;margin-top:12px}\n  .rp-menu button{display:flex;align-items:center;gap:12px;border:0;border-radius:16px;background:var(--bg);padding:14px;font:800 15px inherit;font-family:inherit;color:var(--ink);cursor:pointer;text-align:left}\n  .rp-menu button span{font-size:22px} .rp-menu button small{display:block;font-weight:500 !important;font-size:12.5px;color:var(--muted);margin-top:2px}\n  .rp-ver{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px}\n  .rp-ver div{background:var(--bg);border-radius:10px;padding:6px 2px;text-align:center;font-size:10.5px;font-weight:800;line-height:1.3;min-width:0}\n  .rp-ver div b{display:block;font-size:10px;color:var(--muted);letter-spacing:.04em} .rp-ver div.fo{color:var(--muted)} .rp-ver div.fo i{font-style:normal}\n  .rp-ver div i{font-style:normal;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  .rp-ws{display:grid;gap:6px} .rp-ws label{display:flex;align-items:center;gap:10px;background:var(--bg);border-radius:12px;padding:10px 12px;font-size:14px;cursor:pointer}\n  .rp-ws label small{margin-left:auto;color:var(--muted);font-size:12px} .rp-ws input{width:18px;height:18px;accent-color:var(--red)}\n  .rp-ws label.pad{background:#FFF6CC} body.escuro .rp-ws label.pad{background:#3A3000}\n  .rp-pp{display:flex;flex-wrap:wrap;gap:6px} .rp-pp button{border:0;border-radius:10px;padding:7px 10px;background:var(--bg);font:800 12.5px inherit;font-family:inherit;color:var(--ink);cursor:pointer}\n  .rp-pp button.on{background:var(--red);color:#fff} .rp-pp button.eu{background:var(--ink);color:var(--card);cursor:default}\n  .rp-nota{font-size:12.5px;color:var(--muted);margin:8px 2px 0}\n</style>`);const rpH=h=>h.endsWith(":00")?h.slice(0,2):h;const rpTxt=d=>d.tipo==="trab"?d.s.map(s=>`<i>${rpH(s[0])}–${rpH(s[1])}</i>`).join(""):d.tipo==="dom_def"?"<i>a definir</i>":`<i>${d.ferias?"férias":"folga"}</i>`;function rpMenu(p,semana){const ov=folha(`<span class="tag y">${esc(p.apelido)}</span>\n    <div class="rp-menu"><button id="rpRep"><span>🔁</span><div>Replicar horário<small>Copiar a semana para outras semanas, para o mês todo ou para os próximos meses</small></div></button>\n      <button id="rpEd"><span>✏️</span><div>Editar pessoa<small>Nome, loja, setor e cadastro</small></div></button></div>\n    <button class="bigbtn btn-ghost" id="rpX" style="font-size:15px;padding:12px;margin-top:12px">Fechar</button>`);ov.querySelector("#rpX").onclick=()=>ov.remove();ov.querySelector("#rpEd").onclick=()=>{ov.remove();escEditarPessoa(p)};ov.querySelector("#rpRep").onclick=()=>{ov.remove();rpFolha(p,semana)}}function rpFolha(p,semIni){const S=wkSemanas(ESC.mes),dentro=iso=>iso.startsWith(ESC.mes),prox=escMesesDepois(),P=escPessoasDa(p.loja);let modo="sem",si=semIni??0,quem=new Set([p.chave]);const ov=folha(`<span class="tag y">Replicar horário · ${esc(p.apelido)}</span>\n    <div class="vf-sec">O QUE COPIAR</div><div class="pd-seg" id="rpModo"><button data-m="sem">Uma semana</button><button data-m="mes">O mês todo</button></div>\n    <div id="rpOrig" style="margin-top:10px"></div>\n    <div class="vf-sec">PARA ONDE</div><div id="rpDest"></div>\n    <div class="vf-sec">PARA QUEM</div><div class="rp-pp" id="rpQuem"></div><p class="rp-nota">Toque nos nomes para copiar o mesmo horário para outras pessoas de ${esc(p.loja)}.</p>\n    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="rpNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="rpOk" style="font-size:15px;padding:12px">Replicar</button></div>`);const q=s=>ov.querySelector(s);const pinta=()=>{q("#rpModo").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.m===modo));if(modo==="sem"){const w=S[si];q("#rpOrig").innerHTML=`<div class="ex-f"><label>Semana<select id="rpSem">${S.map((x,i)=>`<option value="${i}" ${i===si?"selected":""}>Semana ${i+1} · ${escDdMm(x[0])} a ${escDdMm(x[6])}</option>`).join("")}</select></label></div>\n        <div class="rp-ver">${w.map(iso=>{const d=dentro(iso)?escDia(p,iso,ESC.regras):null,wd=new Date(iso+"T12:00:00").getDay();return`<div class="${!d||d.tipo!=="trab"?"fo":""}"><b>${ESC_DCURTO[wd].toUpperCase()} ${iso.slice(8)}</b>${d?rpTxt(d):"<i>—</i>"}</div>`}).join("")}</div>`;q("#rpSem").onchange=e=>{si=+e.target.value;pinta()};q("#rpDest").innerHTML=`<div class="rp-ws"><label class="pad"><input type="checkbox" id="rpPad">Virar o horário padrão do mês<small>todas as seg a sáb</small></label>\n        ${S.map((x,i)=>i===si?"":`<label><input type="checkbox" data-w="${i}">Semana ${i+1}<small>${escDdMm(x[0])} a ${escDdMm(x[6])}</small></label>`).join("")}\n        <label><input type="checkbox" id="rpTodas">Todas as outras semanas</label></div>`;q("#rpTodas").onchange=e=>q("#rpDest").querySelectorAll("[data-w]").forEach(c=>c.checked=e.target.checked);q("#rpPad").onchange=e=>q("#rpDest").querySelectorAll("[data-w],#rpTodas").forEach(c=>{c.disabled=e.target.checked;if(e.target.checked)c.checked=false})}else{q("#rpOrig").innerHTML=`<div class="rp-ver">${[1,2,3,4,5,6,0].map(wd=>{const w=p.semana[wd];const d=!w||w.folga?{tipo:"folga"}:{tipo:"trab",s:w.s};return`<div class="${d.tipo!=="trab"?"fo":""}"><b>${ESC_DCURTO[wd].toUpperCase()}</b>${rpTxt(d)}</div>`}).join("")}</div><p class="rp-nota">Horário padrão de ${escMesNome(ESC.mes).toLowerCase()} (domingos e mudanças de um dia não vão).</p>`;q("#rpDest").innerHTML=prox.length?`<div class="rp-ws">${prox.map(m=>`<label><input type="checkbox" data-mes="${m}" checked>${escMesNome(m)}</label>`).join("")}</div>`:`<div class="ec-guia" style="margin:0">Ainda não existe escala de um mês depois de ${escMesNome(ESC.mes).toLowerCase()}. Crie com <b>Replicar para outro mês</b> e depois volte aqui.</div>`}q("#rpQuem").innerHTML=P.map(x=>`<button data-k="${esc(x.chave)}" class="${x.chave===p.chave?"eu":quem.has(x.chave)?"on":""}">${esc(x.apelido)}</button>`).join("");q("#rpQuem").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{if(b.dataset.k===p.chave)return;quem.has(b.dataset.k)?quem.delete(b.dataset.k):quem.add(b.dataset.k);b.classList.toggle("on")})};q("#rpModo").querySelectorAll("button").forEach(b=>b.onclick=()=>{modo=b.dataset.m;pinta()});q("#rpNo").onclick=()=>ov.remove();q("#rpOk").onclick=async()=>{const alvosP=P.filter(x=>quem.has(x.chave)),b=q("#rpOk");if(modo==="sem"){const w=S[si],pad=q("#rpPad").checked,sems=[...q("#rpDest").querySelectorAll("[data-w]:checked")].map(c=>S[+c.dataset.w]);if(!pad&&!sems.length)return toast("Escolha para quais semanas copiar.");const fonte={};w.forEach(iso=>{if(dentro(iso))fonte[new Date(iso+"T12:00:00").getDay()]=escDia(p,iso,ESC.regras)});b.disabled=true;b.textContent="Copiando…";wkLote(true);try{for(const x of alvosP){if(pad){[1,2,3,4,5,6].forEach(wd=>{const d=fonte[wd];if(!d||d.ferias)return;x.semana[wd]=d.tipo==="trab"?{s:JSON.parse(JSON.stringify(d.s)),r:"manual"}:{folga:true}});Object.keys(x.datas).forEach(iso=>{const y=x.datas[iso];if(new Date(iso+"T12:00:00").getDay()!==0&&!y.feriado&&!y.comp&&!y.troca)delete x.datas[iso]})}else sems.forEach(ws=>ws.forEach(iso=>{if(!dentro(iso))return;const wd=new Date(iso+"T12:00:00").getDay(),d=fonte[wd],y=x.datas[iso]||{};if(!d||d.ferias||y.feriado||y.comp||y.troca)return;x.datas[iso]=d.tipo==="trab"?{trab:true,s:JSON.parse(JSON.stringify(d.s)),dom:wd===0}:d.tipo==="dom_def"?{trab:true,dom:true}:{folga:true,motivo:wd===0?"Domingo":"Folga"}}));await escSalvaP(x)}ov.remove();ecSnack(`Horário de ${esc(p.apelido)} copiado${alvosP.length>1?` para ${alvosP.length} pessoas`:""}`,wkDesfazer)}catch(e){toast(msgErro(e));b.disabled=false;b.textContent="Replicar"}finally{wkLote(false);ecRedesenha([])}}else{const meses=[...q("#rpDest").querySelectorAll("[data-mes]:checked")].map(c=>c.dataset.mes);if(!meses.length)return toast(prox.length?"Escolha para quais meses copiar.":"Não há mês seguinte com escala.");b.disabled=true;b.textContent="Copiando…";try{for(const m of meses){const E=await rpc("esc_editor",{p_token:SESSION.token,p_mes:m});for(const x of alvosP){const y=(E.pessoas||[]).find(z=>z.chave===x.chave);const sem=JSON.parse(JSON.stringify(x.semana));if(y&&y.semana&&y.semana[0])sem[0]=y.semana[0];const o=y?{chave:y.chave,loja:y.loja,apelido:y.apelido,colaborador_id:y.colaborador_id||null,ordem:y.ordem,semana:sem,datas:y.datas||{}}:{chave:x.chave,loja:x.loja,apelido:x.apelido,colaborador_id:x.colaborador_id||null,ordem:x.ordem,semana:sem,datas:{}};await rpc("esc_salvar_pessoa",{p_token:SESSION.token,p_mes:m,p_pessoa:o})}}ov.remove();toast(`Horário copiado para ${meses.map(m=>escMesNome(m).toLowerCase()).join(", ")}${alvosP.length>1?` (${alvosP.length} pessoas)`:""}.`)}catch(e){toast(msgErro(e));b.disabled=false;b.textContent="Replicar"}}};pinta()}const _desenhaEscRp=desenhaEsc;desenhaEsc=function(){const r=_desenhaEscRp.apply(this,arguments);if(escEditor()&&escAba==="pessoa")document.querySelectorAll("#esCorpo .wk td[data-pn]").forEach(td=>{const i=+td.closest(".wk").dataset.w;td.classList.add("ep-ed");td.onclick=()=>{const p=ESC.pessoas.find(x=>x.chave===td.dataset.pn);if(p)rpMenu(p,i)}});return r};document.head.insertAdjacentHTML("beforeend",`<style>\n  .hs-sem{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 0 10px;padding:2px} .hs-sem::-webkit-scrollbar{display:none}\n  .hs-sem button{flex:none;border:0;border-radius:14px;padding:8px 12px;background:var(--card);font:800 13px inherit;font-family:inherit;color:var(--ink);cursor:pointer;text-align:left;line-height:1.25}\n  .hs-sem button small{display:block;font-weight:600;font-size:11px;color:var(--muted)} .hs-sem button.on{background:var(--red);color:#fff} .hs-sem button.on small{color:rgba(255,255,255,.85)}\n  .es-h th.fe{color:#6D28D9} .es-h th small{display:block;font-size:13px;color:var(--ink);font-weight:900} .es-h th.hj small{color:var(--red)} .es-h th.fora{opacity:.35}\n</style>`);let hsSem=null;const _escVerHoraHs=escVerHora;escVerHora=function(C){const S=wkSemanas(ESC.mes),hoje=escHojeISO(),dentro=iso=>iso.startsWith(ESC.mes);if(hsSem==null||hsSem>=S.length){const i=S.findIndex(w=>w.includes(hoje));hsSem=i>=0?i:0}const barra=`<div class="hs-sem">${S.map((w,i)=>`<button data-hs="${i}" class="${hsSem===i?"on":""}">Semana ${i+1}<small>${escDdMm(w[0])} a ${escDdMm(w[6])}</small></button>`).join("")}\n    <button data-hs="-1" class="${hsSem===-1?"on":""}">Padrão do mês<small>seg a sáb</small></button></div>`;if(hsSem===-1){_escVerHoraHs(C);C.insertAdjacentHTML("afterbegin",barra)}else{const w=S[hsSem],FD=frDefs(escLoja),P=escPessoasDa(escLoja);const D=w.map(iso=>({iso:iso,wd:new Date(iso+"T12:00:00").getDay(),ok:dentro(iso)}));const dia={};P.forEach(p=>D.forEach(x=>{if(x.ok)dia[p.chave+x.iso]=escDia(p,x.iso,ESC.regras)}));const SS=(()=>{const T=new Set;P.forEach(p=>D.forEach(x=>{const d=dia[p.chave+x.iso];(d&&d.s||[]).forEach(s=>T.add(s[2]||"Loja"))}));return["Loja","Online","Depósito","Entrega","Serviços gerais"].filter(s=>T.has(s))})();if(!SS.includes(escSetorH))escSetorH=SS[0]||"Loja";const hrs=(p,iso)=>{const d=dia[p.chave+iso];return d&&d.tipo==="trab"?escHorasDe(d.s)[escSetorH]:null};let a=24,b=0;P.forEach(p=>D.forEach(x=>{const H=x.ok&&hrs(p,x.iso);if(H)H.forEach(h=>{a=Math.min(a,h);b=Math.max(b,h+1)})}));if(a>=b){a=7;b=21}const nomes=(iso,h)=>P.filter(p=>{const H=hrs(p,iso);return H&&H.has(h)});C.innerHTML=barra+`${SS.length>1?`<div class="es-lj">${SS.map(s=>`<button class="${s===escSetorH?"on":""}" data-s="${s}">${s==="Loja"?"Balcão":s}</button>`).join("")}</div>`:""}\n      <div class="es-wrap es-h"><table class="es-tab"><thead><tr><th>HORÁRIO</th>${D.map(x=>`<th class="${FD[x.iso]?"fe":""} ${x.iso===hoje?"hj":""} ${x.ok?"":"fora"}">${ESC_DIAS[x.wd].toUpperCase()}${FD[x.iso]?" ⭐":""}<small>${escDdMm(x.iso)}</small></th>`).join("")}</tr></thead><tbody>\n      ${Array.from({length:b-a},(_,i)=>a+i).map(h=>`<tr><td><span class="es-hz">${h}h–${h+1}h</span></td>${D.map(x=>{if(!x.ok)return`<td><div class="es-c fora" style="opacity:.3">—</div></td>`;const N=nomes(x.iso,h);const vazio=!N.length&&x.wd!==0;return`<td><button class="es-c" style="${vazio?"background:#FDE3E1":""}" data-hiso="${x.iso}">${N.length?N.map(p=>`<span class="es-nm">${esc(p.apelido)}</span>`).join(""):x.wd===0?"<em style='color:var(--muted)'>—</em>":"<em style='color:#A50E13'>NINGUÉM</em>"}</button></td>`}).join("")}</tr>`).join("")}\n      <tr><td><b>Folga</b></td>${D.map(x=>`<td><div class="es-c folga" style="white-space:normal">${x.ok?P.filter(p=>{const d=dia[p.chave+x.iso];return d&&d.tipo!=="trab"&&d.tipo!=="dom_def"&&d.motivo!=="Sem horário na escala"&&escSetorDe(p)===escSetorH}).map(p=>esc(p.apelido)+(dia[p.chave+x.iso].ferias?" 🏖️":"")).join(", ")||"—":""}</div></td>`).join("")}</tr>\n      </tbody></table></div><div class="es-leg"><span>Semana ${hsSem+1} com as datas de verdade: feriados, trocas, férias e mudanças de um dia entram aqui.</span>${escEditor()?"<span>Toque num dia para ver e mudar quem trabalha nele.</span>":""}</div>`;C.querySelectorAll("[data-s]").forEach(x=>x.onclick=()=>{escSetorH=x.dataset.s;escVerHora(C)});C.querySelectorAll("[data-hiso]").forEach(x=>x.onclick=()=>escMesDia(x.dataset.hiso));const W=C.querySelector(".es-wrap"),th=W&&W.querySelector("th.hj");if(th)W.scrollLeft=th.offsetLeft-90}C.querySelectorAll("[data-hs]").forEach(x=>x.onclick=()=>{hsSem=+x.dataset.hs;escVerHora(C)});const on=C.querySelector(".hs-sem .on");if(on)on.parentElement.scrollLeft=on.offsetLeft-20};document.head.insertAdjacentHTML("beforeend",`<style>\n  .mm-nav{display:flex;align-items:center;gap:8px;margin:2px 0 6px} .mm-nav b{flex:1;text-align:center;font-size:15px}\n  .mm-nav button{width:40px;height:40px;border-radius:12px;border:0;background:var(--bg);color:var(--ink);font-size:20px;font-family:inherit;cursor:pointer}\n  .mm-nav button:disabled{opacity:.3;cursor:default}\n</style>`);const mmMais=(m,k)=>{const d=new Date(m+"-15T12:00:00");d.setMonth(d.getMonth()+k);return d.toISOString().slice(0,7)};let mmOv=null;const _escMinhaFolhaMm=escMinhaFolha;escMinhaFolha=async function(mes){const hoje=escMesHoje();mes=typeof mes==="string"?mes:hoje;const ini=mmMais(hoje,-1),fim=mmMais(hoje,3);let alt=null,cur=ESCMINHA;if(mes!==hoje){try{alt=await rpc("esc_minha",{p_token:SESSION.token,p_mes:mes});alt.mes=mes}catch(e){return toast(msgErro(e))}}if(mmOv&&mmOv.isConnected)mmOv.remove();if(alt)ESCMINHA=alt;try{await _escMinhaFolhaMm()}finally{if(alt)ESCMINHA=cur}const ov=[...document.querySelectorAll(".overlay")].pop();if(!ov)return;mmOv=ov;const tag=ov.querySelector(".tag");if(!tag)return;tag.textContent="Minha escala e ponto";tag.insertAdjacentHTML("afterend",`<div class="mm-nav"><button data-mm="-1" ${mes<=ini?"disabled":""} aria-label="Mês anterior">‹</button><b>${escMesNome(mes)}</b><button data-mm="1" ${mes>=fim?"disabled":""} aria-label="Próximo mês">›</button></div>`);const vz=ov.querySelector(".ex-vazio");if(vz)vz.innerHTML=`${svg("cal")}Sua escala de ${escMesNome(mes).toLowerCase()} ainda não está no app.<br><small>${mes>hoje?"Assim que o Pedro publicar, ela aparece aqui.":"Fale com o Pedro."}</small>`;ov.querySelectorAll("[data-mm]").forEach(b=>b.onclick=()=>escMinhaFolha(mmMais(mes,+b.dataset.mm)))};(()=>{const st=document.createElement("style");st.textContent=`\n  .rl-loja{display:inline-flex;align-items:center;gap:6px;background:#FFF3CC;color:#7A5600;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:800;margin-top:10px}\n  .rl-conf{text-align:center;padding:6px 4px 0}\n  .rl-conf .ic{width:58px;height:58px;border-radius:50%;margin:4px auto 10px;display:flex;align-items:center;justify-content:center;font-size:28px;background:#FFF3CC}\n  .rl-conf .ic.v{background:#FDE3E1}\n  .rl-conf h3{font-size:18px;margin:0 0 8px;line-height:1.3}\n  .rl-conf p{font-size:14px;color:var(--muted);margin:0 0 4px;line-height:1.4}\n  .rl-conf b{color:var(--ink,#1a1a1a)}\n  .rl-passo{font-size:11.5px;font-weight:800;letter-spacing:.06em;color:var(--muted);margin-bottom:6px}\n  .rl-bk{display:flex;align-items:center;gap:10px;background:#E8F5EC;border:1px solid #BFE3CB;color:#1F6B3A;border-radius:14px;padding:9px 10px 9px 12px;margin:8px 0 2px;font-size:12.5px;line-height:1.3}\n  .rl-bk div{flex:1;min-width:0}\n  .rl-bk small{display:block;color:#3C7F55;font-size:11.5px}\n  .rl-bk button{flex:none;border:0;background:#1F6B3A;color:#fff;font-weight:800;font-size:13px;border-radius:10px;padding:8px 12px;cursor:pointer}\n`;document.head.appendChild(st)})();let ESC_BKPS=[];const rlCarregaBkps=async()=>{if(!escEditor()){ESC_BKPS=[];return}try{ESC_BKPS=await rpc("esc_backups",{p_token:SESSION.token})||[]}catch(e){ESC_BKPS=[]}};const _carregaEscRl=carregaEsc;carregaEsc=async function(mes){const r=await _carregaEscRl.apply(this,arguments);await rlCarregaBkps();return r};const rlFalta=iso=>{const h=Math.max(0,(new Date(iso)-Date.now())/36e5);return h>=24?`${Math.floor(h/24)}d ${Math.floor(h%24)}h`:`${Math.max(1,Math.round(h))}h`};const rlConfirma=(html,okTxt,cls)=>new Promise(res=>{const ov=folha(`<div class="rl-conf">${html}</div>\n    <div class="row" style="margin-top:16px"><button class="bigbtn btn-ghost" id="rlNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn ${cls||"btn-red"}" id="rlOk" style="font-size:15px;padding:12px">${okTxt}</button></div>`);ov.querySelector("#rlNo").onclick=()=>{ov.remove();res(false)};ov.querySelector("#rlOk").onclick=()=>{ov.remove();res(true)}});escReplicar=function(){const loja=escLoja;if(!loja)return toast("Escolha a loja primeiro.");const P=(ESC.pessoas||[]).filter(p=>p.loja===loja);if(!P.length)return toast(`${loja} não tem ninguém na escala deste mês.`);const base=new Date(ESC.mes+"-15T12:00:00"),M=[1,2,3].map(i=>{const x=new Date(base);x.setMonth(x.getMonth()+i);return escISO(x).slice(0,7)});let alvo=M[0],hor=true;const ov=folha(`<span class="tag y">Replicar escala de ${escMesNome(ESC.mes)}</span>\n    <div class="rl-loja">🏪 Só a loja ${esc(loja)}</div>\n    <p style="font-size:13px;color:var(--muted);margin:10px 2px 0">Copia as ${P.length} pessoas de <b>${esc(loja)}</b> para o mês escolhido. As outras lojas não mudam.</p>\n    <div class="vf-sec">PARA QUAL MÊS</div><div class="es-lj" id="rpM">${M.map(m=>`<button data-m="${m}">${escMesNome(m)}${(ESC.meses||[]).includes(m)?" ⚠️":""}</button>`).join("")}</div>\n    <div class="vf-sec">HORÁRIOS</div><div class="pd-seg" id="rpH"><button data-h="0">Zerados</button><button data-h="1">Copiar a semana</button></div>\n    <p id="rpHx" style="font-size:12.5px;color:var(--muted);margin:6px 2px 0"></p>\n    <label style="display:flex;gap:10px;align-items:center;margin:12px 2px 0;font-size:14px"><input type="checkbox" id="rpD" checked style="width:18px;height:18px;accent-color:var(--red)">Manter o horário de domingo de ${esc(loja)}</label>\n    <div id="rpAv"></div>\n    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="rpNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="rpOk" style="font-size:15px;padding:12px">${svg("cal")}Replicar</button></div>`);const q=s=>ov.querySelector(s);const pinta=()=>{q("#rpM").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.m===alvo));q("#rpH").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.h==="1"===hor));q("#rpHx").textContent=hor?"Copia os horários de segunda a sábado e as folgas. Domingos e trocas de datas não são copiados.":"Só os nomes. Todos os dias ficam sem horário para preencher.";q("#rpAv").innerHTML=(ESC.meses||[]).includes(alvo)?`<div class="es-alerta" style="background:#FDE3E1;color:#A50E13">${escMesNome(alvo)} já tem escala. Os horários de ${esc(loja)} nesse mês serão substituídos (fica um backup de 2 dias).</div>`:""};q("#rpM").querySelectorAll("button").forEach(b=>b.onclick=()=>{alvo=b.dataset.m;pinta()});q("#rpH").querySelectorAll("button").forEach(b=>b.onclick=()=>{hor=b.dataset.h==="1";pinta()});q("#rpNo").onclick=()=>ov.remove();q("#rpOk").onclick=async()=>{const dom=q("#rpD").checked,existe=(ESC.meses||[]).includes(alvo);ov.style.display="none";const ok1=await rlConfirma(`<div class="rl-passo">CONFIRMAÇÃO 1 DE 2</div><div class="ic">🔁</div>\n      <h3>Você deseja replicar para ${escMesNome(alvo)} a loja ${esc(loja)}?</h3>\n      <p>${P.length} pessoas de ${esc(loja)} · ${hor?"com os horários da semana":"com horários zerados"}</p>`,"Sim, continuar");if(!ok1){ov.style.display="";return}const ok2=await rlConfirma(`<div class="rl-passo">CONFIRMAÇÃO 2 DE 2</div><div class="ic v">⚠️</div>\n      <h3>Tem certeza?</h3>\n      <p>${existe?`A escala de <b>${esc(loja)}</b> em <b>${escMesNome(alvo)}</b> vai ser <b>substituída</b>.`:`Vai criar a escala de <b>${esc(loja)}</b> em <b>${escMesNome(alvo)}</b>.`}</p>\n      <p>As outras lojas não mudam. Fica um backup por 2 dias para desfazer.</p>`,"Confirmar e replicar");if(!ok2){ov.style.display="";return}const vazio=()=>{const o={};[1,2,3,4,5,6].forEach(d=>o[d]={folga:true,vazio:true});o[0]={folga:true};return o};const pessoas=P.map(p=>{const s=hor?JSON.parse(JSON.stringify(p.semana)):vazio();if(hor&&p.semana.fd!=null)s.fd=p.semana.fd;return{chave:p.chave,loja:p.loja,apelido:p.apelido,colaborador_id:p.colaborador_id||null,ordem:p.ordem,semana:s,datas:{}}});const domS=dom?(ESC.regras.domingo||{})[loja]||null:null;const mods=typeof ecModelos==="function"?ecModelos(loja).map(m=>m.s):[];try{await rpc("esc_replicar_loja",{p_token:SESSION.token,p_origem:escMesNome(ESC.mes),p_mes:alvo,p_loja:loja,p_pessoas:pessoas,p_domingo:domS,p_modelos:mods.length?mods:null});ov.remove();toast(`${loja}: escala replicada para ${escMesNome(alvo)}. Backup guardado por 2 dias.`);await carregaEsc(alvo);escLoja=loja;escAba="pessoa";desenhaEsc()}catch(e){ov.style.display="";toast(msgErro(e))}};pinta()};const rlReverter=async b=>{const ok=await rlConfirma(`<div class="ic">↩️</div><h3>Desfazer a replicação?</h3>\n    <p>A escala de <b>${esc(b.loja)}</b> em <b>${escMesNome(b.mes)}</b> volta a ser como estava antes de ${new Date(b.criado_em).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}.</p>\n    <p>O que foi mudado em ${esc(b.loja)} depois disso nesse mês será perdido.</p>`,"Desfazer","btn-red");if(!ok)return;try{await rpc("esc_reverter",{p_token:SESSION.token,p_id:b.id});toast(`${b.loja}: ${escMesNome(b.mes)} voltou ao que era antes.`);const L=escLoja;await carregaEsc(ESC.mes);escLoja=L;desenhaEsc()}catch(e){toast(msgErro(e))}};const _desenhaEscRl=desenhaEsc;desenhaEsc=function(){const r=_desenhaEscRl.apply(this,arguments);document.querySelectorAll(".rl-bkw").forEach(x=>x.remove());const bt=document.getElementById("esRep");if(bt&&escLoja){bt.innerHTML=`${svg("cal")}Replicar ${esc(escLoja)} para outro mês`;const B=(ESC_BKPS||[]).filter(b=>b.loja===escLoja);if(B.length){const box=document.createElement("div");box.className="rl-bkw";box.innerHTML=B.map(b=>`<div class="rl-bk"><div>↩️ Backup de ${esc(b.loja)} · ${escMesNome(b.mes)}<small>Replicado ${b.por?"por "+esc(b.por.split(" ")[0])+" ":""}· expira em ${rlFalta(b.expira_em)}</small></div><button data-bk="${b.id}">Desfazer</button></div>`).join("");const alvo=bt.parentElement;alvo.parentElement.insertBefore(box,alvo.nextSibling);box.querySelectorAll("[data-bk]").forEach(x=>x.onclick=()=>rlReverter(B.find(b=>b.id===+x.dataset.bk)))}}return r};/* ---------- ao entrar ---------- */
const loginAnt = doLogin;
doLogin = async function(e){ atendimento = false; VENDAS = null; REDE = null; return loginAnt(e); };
if (document.getElementById("loginForm")) document.getElementById("loginForm").onsubmit = doLogin;
if (SESSION && SESSION.token && document.getElementById("viewLogin").classList.contains("hidden")) show("viewHome");
window.FMP_INICIO = { abreRanking, abreRede, abreMeta, irPara, abreHist, abrePromo, tbAdmin, abreDias, carregaLemb, abreComb };
})();
