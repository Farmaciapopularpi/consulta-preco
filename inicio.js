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
  <div class="cardv" id="rkResumo"></div>
  <div style="display:flex;justify-content:space-between;align-items:center;padding:20px 8px 0"><b style="font-size:17px">Vendedores</b><span style="font-size:13px;color:var(--muted)">maior → menor venda</span></div>
  <div class="lista" id="rkLista"></div>
  <p style="margin:14px 8px 0;font-size:12px;color:var(--muted)">Toque num vendedor para ver o relatório completo.</p>
</main>
<main id="viewRede" class="hidden">
  <div class="h-top"><button class="rbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button><button class="rbtn js-tema" aria-label="Tema"></button></div>
  <div class="r-tit"><small>ADMINISTRADOR</small><h1>Visão da rede</h1><p id="rdSub"></p></div>
  <div class="cardv" id="rdResumo"></div>
  <div class="lista" id="rdLista"></div>
</main>`);
document.body.insertAdjacentHTML("beforeend", `<div id="gaveta" aria-hidden="true"><div class="veu" id="gvVeu"></div><nav aria-label="Menu" id="gvNav"></nav></div>`);
document.querySelector("header").insertAdjacentHTML("afterbegin", `<button class="hbtn js-menu" aria-label="Abrir menu">${svg("menu")}</button>`);
aplicaTema(document.body.classList.contains("escuro"));

/* ---------- navegação ---------- */
const NOVAS = ["viewHome","viewRank","viewRede"];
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
    else if (dest === "painel") openAdmin();
    else if (dest === "senha") trocarSenha();
    else if (dest === "sair") confirmBox("Sair do app neste aparelho?", () => doLogout());
  }, 180);
}

/* ---------- menu lateral ---------- */
function itensMenu(){
  const p = perfil(), I = [];
  I.push(["home","casa","Início"],["scan","scan","Consultar preço"],["cesta","cesta","Cesta / orçamento"],["comp","pix","Comprovantes PIX"]);
  if (p !== "admin") I.push(["meta","meta","Minha meta"]);
  if (p === "gerente") I.push(["rank","ranking","Ranking da loja"]);
  if (p === "admin") I.push(["#","","GESTÃO"],["rede","rede","Visão da rede"],["rank","ranking","Rankings das lojas"],["painel","engr","Preços e usuários"]);
  I.push(["#","","CONTA"],["tema", "lua", ""],["senha","chave","Trocar minha senha"],["sair","sair","Sair"]);
  return I;
}
function desenhaGaveta(){
  const nav = document.getElementById("gvNav");
  const marcado = {viewHome:"home",viewScan:"scan",viewCesta:"cesta",viewComp:"comp",viewRank:"rank",viewRede:"rede",viewAdmin:"painel"}[atual] || "";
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
  if (p === "gerente") tiles += `<button class="tile" data-ir="rank">${svg("ranking","ic-r")}<b>Ranking da loja</b></button><button class="tile" data-ir="meta">${svg("meta","ic-g")}<b>Meta da loja</b></button>`;
  if (p === "vendedor") tiles += `<button class="tile" data-ir="meta" style="grid-column:span 2;flex-direction:row;align-items:center;justify-content:flex-start;min-height:0">${svg("meta","ic-g")}<b>Minha meta</b></button>`;
  if (p === "admin") tiles += `<button class="tile" data-ir="rede">${svg("rede","ic-r")}<b>Visão da rede</b></button><button class="tile" data-ir="rank">${svg("ranking","ic-g")}<b>Rankings</b></button>`;
  const T = document.getElementById("hTiles"); T.innerHTML = tiles;
  T.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => irPara(b.dataset.ir));
  pintaCard();
  carregaVendas();
}
const atz = t => t ? `<div class="atz"><i></i>Atualizado em ${esc(quando(t))}</div>` : "";
function pintaCard(){
  const p = perfil(), corpo = document.getElementById("hCorpo"), olho = document.getElementById("hOlho");
  olho.innerHTML = svg(visivel ? "olhoX" : "olho"); olho.setAttribute("aria-label", visivel ? "Esconder valores" : "Mostrar valores");
  const promo = (typeof promoAtiva === "function" && promoAtiva()) ? `<span class="chipc">${esc(campNome())} · ativa</span>` : "";
  if (p === "admin"){
    const L = (REDE && REDE.lojas) || [];
    const vend = L.reduce((a, l) => a + Number(l.vendido || 0), 0), meta = L.reduce((a, l) => a + Number(l.meta || 0), 0);
    document.getElementById("hTitulo").textContent = "Vendido pela rede em " + mesNome(REDE && REDE.periodo);
    corpo.innerHTML = !L.length ? `<div class="aviso">Ainda não há relatório de vendas importado.</div>` :
      `${atz(L.reduce((m, l) => (l.atualizado_em && (!m || l.atualizado_em > m)) ? l.atualizado_em : m, ""))}<div class="lab">Geral · ${L.length} lojas</div><div class="big" id="hV1">${OCULTO}</div>
       <div class="sep"></div><div class="lab">Meta da rede</div><div class="mid" id="hV2">${OCULTO}</div>
       <div class="rod"><span>${meta ? (visivel ? pct(vend / meta) + " da meta" : "") : ""}</span></div>${promo}`;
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
  if (!VENDAS.periodo){ corpo.innerHTML = `<div class="aviso">Ainda não há relatório de vendas importado.</div>${promo}`; olho.style.visibility = "hidden"; return; }
  corpo.innerHTML = `${atz(VENDAS.atualizado_em)}<div class="lab">Geral</div><div class="big" id="hV1">${OCULTO}</div>
    <div class="sep"></div><div class="lab">Genéricos e similares</div><div class="mid" id="hV2">${OCULTO}</div>
    <div class="rod"><span></span><button data-ir="meta">Ver meta</button></div>${promo}`;
  corpo.querySelector("[data-ir]").onclick = () => abreMeta();
  if (visivel){ animaNumero(document.getElementById("hV1"), VENDAS.geral); animaNumero(document.getElementById("hV2"), VENDAS.genericos); }
}
document.getElementById("hOlho").onclick = () => { visivel = !visivel; pintaCard(); };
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
  if (!v || !v.periodo){ toast("Ainda não há relatório de vendas importado."); return; }
  const meta = Number(v.loja_meta || 0), vend = Number(v.loja_vendido || 0);
  const hoje = new Date(), [a, m] = v.periodo.split("-").map(Number), dm = new Date(a, m, 0).getDate();
  const mesAtual = hoje.getFullYear() === a && hoje.getMonth() + 1 === m;
  const restam = mesAtual ? Math.max(1, dm - hoje.getDate() + 1) : 0, falta = Math.max(0, meta - vend);
  const part = vend && v.geral ? v.geral / vend : 0;
  ov.innerHTML = `<div class="sheet" role="dialog"><span class="tag y">${svg("meta")} ${perfil() === "gerente" ? "Meta da loja" : "Minha meta"}</span>
    <div class="pname" style="font-size:18px;margin-top:10px">Loja ${esc(v.loja)} · ${mesNome(v.periodo)}</div>
    <div style="margin-top:12px">
      <div class="met"><span>Meta da loja</span><b>${meta ? brl(meta) : "—"}</b></div>
      <div class="met"><span>Vendido pela loja</span><b>${brl(vend)}</b></div>
      <div class="met"><span>Atingido</span><b style="color:var(--ok)">${meta ? pct(vend / meta) : "—"}</b></div>
      <div class="met"><span>Falta para a meta</span><b>${meta ? brl(falta) : "—"}</b></div>
      ${restam && falta ? `<div class="met"><span>Por dia até o fim do mês (${restam} ${restam === 1 ? "dia" : "dias"})</span><b>${brl(falta / restam)}</b></div>` : ""}
      ${v.vinculado ? `<div class="met"><span>Minha parte nas vendas da loja</span><b>${pct(part)}</b></div>
      <div class="met"><span>Meu ticket médio</span><b>${brl(v.total_tk)}</b></div>
      <div class="met"><span>Unidades que vendi</span><b>${int(v.total_und)}</b></div>` : ""}
    </div>
    <p style="font-size:12px;color:var(--muted);margin:12px 0 0">Atualizado em ${esc(quando(v.atualizado_em))}</p>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="mtFechar">Fechar</button></div></div>`;
  ov.classList.remove("hidden");
  document.getElementById("mtFechar").onclick = closeResult;
  ov.onclick = e => { if (e.target === ov) closeResult(); };
}

/* ---------- ranking ---------- */
const LOJAS = ["Valença","Novo Oriente","Pimenteiras","Inhuma","Ipiranga","Elesbão Veloso"];
let RANK = null, lojaSel = null;
async function abreRanking(loja){
  if (loja) lojaSel = loja;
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
  try{ RANK = await rpc("vendas_ranking", {p_token: SESSION.token, p_loja: p === "admin" ? lojaSel : null}); }
  catch(e){ document.getElementById("rkLista").innerHTML = `<div class="vrow">${esc(msgErro(e))}</div>`; return; }
  const r = RANK, meta = Number(r.meta || 0), vend = Number(r.vendido || 0);
  document.getElementById("rkSub").textContent = `Loja ${r.loja} · ${mesNome(r.periodo)}${r.atualizado_em ? " · atualizado " + quando(r.atualizado_em) : ""}`;
  document.getElementById("rkResumo").innerHTML = !r.periodo ? `<div class="aviso">Ainda não há relatório de vendas importado.</div>` :
    `<div class="cab"><span>Vendido pela loja</span></div><div class="big" style="font-size:30px">${brl(vend)}</div>
     <div class="kgrid"><div><span>Meta</span><b>${meta ? brl(meta) : "—"}</b></div><div><span>Atingido</span><b style="color:var(--ok)">${meta ? pct(vend / meta) : "—"}</b></div>
     <div><span>Falta</span><b>${meta ? brl(Math.max(0, meta - vend)) : "—"}</b></div><div><span>Média por dia</span><b>${brl(vend / diasNoPeriodo(r.periodo))}</b></div>
     <div><span>Unidades</span><b>${int(r.unidades)}</b></div><div><span>Vendedores</span><b>${int(r.vendedores)}</b></div></div>`;
  document.getElementById("rkLista").innerHTML = (r.lista || []).map((v, i) => `<button class="vrow" data-i="${i}"><span class="pos ${i < 3 ? "p" + (i + 1) : ""}">${i + 1}</span>
    <span class="nm"><span class="l1"><b>${esc(v.nome)}</b><b>${brl(v.geral)}</b></span><span class="l2" style="display:block">Genéricos ${brl(v.genericos)} · Tk ${brl(v.total_tk)} · ${int(v.total_und)} und.</span></span></button>`).join("") || `<div class="vrow" style="color:var(--muted)">Sem vendedores nesse relatório.</div>`;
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
    </div><div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="dvFechar">Fechar</button></div></div>`;
  ov.classList.remove("hidden");
  document.getElementById("dvFechar").onclick = closeResult;
  ov.onclick = e => { if (e.target === ov) closeResult(); };
}
document.getElementById("rkImg").onclick = async () => { if (!RANK || !RANK.periodo) return; mostraImagem(await imagemRanking(RANK), `ranking-${RANK.loja}-${RANK.periodo}.png`.replace(/\s+/g, "-").toLowerCase()); };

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
async function abreRede(){
  show("viewRede");
  document.getElementById("rdLista").innerHTML = `<div class="vrow" style="color:var(--muted)">Carregando…</div>`;
  try{ REDE = await rpc("vendas_rede", {p_token: SESSION.token}); }
  catch(e){ document.getElementById("rdLista").innerHTML = `<div class="vrow">${esc(msgErro(e))}</div>`; return; }
  const L = REDE.lojas || [], vend = L.reduce((a, l) => a + Number(l.vendido || 0), 0), meta = L.reduce((a, l) => a + Number(l.meta || 0), 0);
  const und = L.reduce((a, l) => a + Number(l.unidades || 0), 0), vds = L.reduce((a, l) => a + Number(l.vendedores || 0), 0);
  document.getElementById("rdSub").textContent = `${L.length} lojas · ${mesNome(REDE.periodo)}`;
  document.getElementById("rdResumo").innerHTML = `<div class="cab"><span>Vendido pela rede</span></div><div class="big" style="font-size:30px">${brl(vend)}</div>
    <div class="kgrid"><div><span>Meta</span><b>${brl(meta)}</b></div><div><span>Atingido</span><b style="color:var(--ok)">${meta ? pct(vend / meta) : "—"}</b></div>
    <div><span>Unidades</span><b>${int(und)}</b></div><div><span>Vendedores</span><b>${int(vds)}</b></div></div>`;
  document.getElementById("rdLista").innerHTML = L.map(l => {
    const p = l.meta ? l.vendido / l.meta : 0;
    return `<button class="lrow" data-l="${esc(l.loja)}"><span><b>${esc(l.loja)}</b><small>Meta ${brl(l.meta)} · ${esc(quando(l.atualizado_em))}</small></span>
      <span class="d"><b>${brl(l.vendido)}</b><small style="color:${p >= .9 ? "var(--ok)" : "#B45309"};font-weight:700">${pct(p)} da meta</small></span></button>`;
  }).join("");
  document.querySelectorAll("#rdLista [data-l]").forEach(b => b.onclick = () => abreRanking(b.dataset.l));
}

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

/* ---------- ao entrar ---------- */
const loginAnt = doLogin;
doLogin = async function(e){ atendimento = false; VENDAS = null; REDE = null; return loginAnt(e); };
if (document.getElementById("loginForm")) document.getElementById("loginForm").onsubmit = doLogin;
if (SESSION && SESSION.token && document.getElementById("viewLogin").classList.contains("hidden")) show("viewHome");
window.FMP_INICIO = { abreRanking, abreRede, abreMeta, irPara };
})();
