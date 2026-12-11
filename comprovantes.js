/* Motor de conciliação do caixa: PIX e cartões (Sistema LinksBig x Itaú x Rede) + comprovantes */
const ENG = (() => {
const r2 = v => Math.round(v * 100) / 100;
const fixRef = (X, ws) => { // Itaú vem com dimensão errada
  let maxR = 0, maxC = 0;
  for (const k in ws) { if (k[0] === '!') continue; const c = X.utils.decode_cell(k); if (c.r > maxR) maxR = c.r; if (c.c > maxC) maxC = c.c; }
  ws['!ref'] = X.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: maxR, c: maxC } });
};
const rowsOf = (X, buf) => { const wb = X.read(buf, { type: 'array' }); const ws = wb.Sheets[wb.SheetNames[0]]; fixRef(X, ws); return X.utils.sheet_to_json(ws, { header: 1, raw: true, defval: null }); };
const isNA = v => v === null || v === undefined || v === '' || (typeof v === 'number' && isNaN(v));
const fracMin = v => { // número serial excel ou string HH:MM:SS -> minutos do dia
  if (typeof v === 'number') { const f = v - Math.floor(v); return Math.round(f * 86400) / 60; }
  const m = String(v).match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*$/); if (!m) return null;
  return +m[1] * 60 + +m[2] + (+(m[3] || 0)) / 60;
};
const serialDate = v => { if (typeof v !== 'number') { const m = String(v).match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; } const d = new Date(Math.round((Math.floor(v) - 25569) * 864e5)); return d.toISOString().slice(0, 10); };
const hm = m => m == null ? '' : String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.floor(m % 60)).padStart(2, '0');
const hms = m => m == null ? '' : hm(m) + ':' + String(Math.round((m * 60) % 60) % 60).padStart(2, '0');

function detect(rows) {
  const txt = rows.slice(0, 12).map(r => r.join(' ')).join(' ').toUpperCase();
  if (txt.includes('VENDAS POR TIPO DE PAGAMENTO')) return 'sistema';
  if (txt.includes('HORA DA VENDA') && txt.includes('MODALIDADE')) return 'rede';
  if (txt.includes('LANÇAMENTOS') || txt.includes('LANCAMENTOS') || txt.includes('AGÊNCIA')) return 'itau';
  return null;
}

const tipoCartao = t => { const x = String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  if (/PIX/.test(x)) return null; if (/CRED/.test(x)) return 'credito'; if (/DEB/.test(x)) return 'debito'; if (/CART|MAESTRO|ELO|VISA|MASTER/.test(x)) return 'cartao'; return null; };
function parseSistema(raw, LEIT) {
  const rows = [], sub = {}, outros = [], cart = []; let cur = null, data = null;
  raw.forEach((r, i) => {
    if (typeof r[0] === 'string' && r[0].startsWith('Nome da Filial')) { cur = r[0].split('POPULAR ')[1].trim(); return; }
    if (cur === null) return;
    if (!isNA(r[4]) && !isNA(r[8])) {
      if (String(r[7]).trim().toUpperCase() === 'PIX') {
        data = data || serialDate(r[4]);
        rows.push({ loja: cur, min: fracMin(r[4]), data: serialDate(r[4]), lanc: parseInt(r[5]), tipo: isNA(r[2]) ? 'BALCÃO' : 'TELE ENTREGA', valor: r2(+r[8]), linha: i + 1 });
      } else if (tipoCartao(r[7])) {
        data = data || serialDate(r[4]);
        cart.push({ loja: cur, min: fracMin(r[4]), data: serialDate(r[4]), lanc: parseInt(r[5]), tipo: isNA(r[2]) ? 'BALCÃO' : 'TELE ENTREGA', forma: String(r[7]).trim(), mod: tipoCartao(r[7]), valor: r2(+r[8]), linha: i + 1 });
      } else outros.push([cur, i + 1, r[7], r[8]]);
    } else if (isNA(r[4]) && !isNA(r[8]) && !(cur in sub)) sub[cur] = r2(+r[8]);
  });
  for (const l of Object.keys(sub).sort()) {
    const q = rows.filter(x => x.loja === l), t = r2(q.reduce((a, b) => a + b.valor, 0));
    LEIT.push(['Sistema', l, 'Vendas PIX lidas', q.length, t, sub[l], Math.abs(t - sub[l]) < 0.005 ? 'OK' : 'DIFERENÇA NA LEITURA']);
  }
  const gc = {}; cart.forEach(x => { const k = x.loja + '|' + x.mod; (gc[k] = gc[k] || []).push(x); });
  for (const k of Object.keys(gc).sort()) { const [l, m] = k.split('|'); LEIT.push(['Sistema', l, 'Vendas no cartão (' + m + ') lidas', gc[k].length, r2(gc[k].reduce((a, x) => a + x.valor, 0)), null, 'OK']); }
  for (const o of outros) LEIT.push(['Sistema', o[0], `Linha ${o[1]} não é PIX nem cartão (${o[2]})`, 1, o[3], null, 'IGNORADA']);
  return { s: rows, sub, data, cart };
}

function parseItau(raw, LEIT) {
  const h = raw.findIndex(r => String(r[0] ?? '').trim() === 'Data');
  const b = [];
  for (let k = h + 1; k < raw.length; k++) {
    const r = raw[k]; if (isNA(r[1])) continue;
    b.push({ data: serialDate(r[0]), lanc: String(r[1]), nome: String(r[2] ?? ''), doc: String(r[3] ?? ''), valor: r2(+r[4]), linha: k + 1 });
  }
  const cls = r => { const L = r.lanc.toUpperCase();
    if (L.startsWith('PIX') && r.doc.startsWith('14.952.026')) return 'Transferência entre lojas';
    if (L.startsWith('PIX')) return 'PIX cliente';
    if (L.startsWith('RECEBIMENTO REDE')) return 'Liquidação cartões Rede';
    if (L.startsWith('RECEBIMENTOS') && r.doc.startsWith('14.952.026')) return 'Transferência entre lojas';
    return 'OUTRO (não classificado)'; };
  b.forEach(r => r.classe = cls(r));
  const g = {}; b.forEach(r => (g[r.classe] = g[r.classe] || []).push(r));
  for (const c of Object.keys(g).sort()) LEIT.push(['Itaú', '-', c, g[c].length, r2(g[c].reduce((a, x) => a + x.valor, 0)), null, c.startsWith('OUTRO') ? 'CONFERIR' : 'OK']);
  LEIT.push(['Itaú', '-', 'TOTAL de linhas lidas', b.length, r2(b.reduce((a, x) => a + x.valor, 0)), null, 'OK']);
  return { b, bp: b.filter(r => r.classe === 'PIX cliente') };
}

function parseRede(raw, LEIT) {
  const hi = raw.findIndex(r => r.some(c => String(c ?? '').trim().toLowerCase() === 'hora da venda'));
  const H = raw[hi].map(c => String(c ?? '').trim().toLowerCase()); const ix = n => H.indexOf(n);
  const rd = [];
  for (let k = hi + 1; k < raw.length; k++) {
    const r = raw[k]; const v = r[ix('valor da venda original')]; if (isNA(v)) continue;
    const cnpj = String(r[ix('cnpj')]).replace(/\D/g, '');
    rd.push({ loja: 'LOJA ' + parseInt(cnpj.slice(-6, -2)), min: fracMin(r[ix('hora da venda')]), data: serialDate(r[ix('data da venda')]), st: String(r[ix('status da venda')]), v: r2(+v),
      maq: String(r[ix('código da maquininha')]), mod: String(r[ix('modalidade')]).toLowerCase(), idt: String(r[ix('id transação')] ?? ''), linha: k + 1 });
  }
  const g = {}; rd.forEach(r => { const k = r.loja + '|' + r.st; (g[k] = g[k] || []).push(r); });
  rd.forEach(r => { const m = r.mod.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); r.tipo = /pix/.test(m) ? 'pix' : /cred/.test(m) ? 'credito' : /deb/.test(m) ? 'debito' : 'outro'; });
  for (const k of Object.keys(g).sort()) { const [l, st] = k.split('|'); const q = g[k];
    ['pix', 'credito', 'debito', 'outro'].forEach(t => { const z = q.filter(x => x.tipo === t); if (z.length) LEIT.push(['Rede', l, (t === 'pix' ? 'PIX' : t === 'outro' ? 'Outra modalidade' : 'Cartão ' + t) + ' maquininha ' + st, z.length, r2(z.reduce((a, x) => a + x.v, 0)), null, 'OK']); }); }
  return { rd, rp: rd.filter(r => r.st === 'pago' && r.mod === 'pix'), rc: rd.filter(r => r.st === 'pago' && (r.tipo === 'credito' || r.tipo === 'debito')) };
}

function interp(x, xp, fp) { if (!xp.length) return 0; if (x <= xp[0]) return fp[0]; if (x >= xp[xp.length - 1]) return fp[fp.length - 1];
  let i = 1; while (xp[i] < x) i++; const t = (x - xp[i - 1]) / (xp[i] - xp[i - 1]); return fp[i - 1] + t * (fp[i] - fp[i - 1]); }
function rollMed(a, w) { const h = Math.floor(w / 2); return a.map((_, i) => { const s = a.slice(Math.max(0, i - h), Math.min(a.length, i + h + 1)).sort((x, y) => x - y); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }); }

function estimarHora(s, bp) {
  const cnt = (arr, f) => { const m = new Map(); arr.forEach(x => m.set(f(x), (m.get(f(x)) || 0) + 1)); return m; };
  const vs = cnt(s, x => x.valor), vb = cnt(bp, x => x.valor);
  const firstS = new Map(); s.forEach(x => { if (!firstS.has(x.valor)) firstS.set(x.valor, x.min); });
  const anc = [];
  for (const [v, c] of vs) if (c === 1 && vb.get(v) === 1 && v > 0) anc.push([bp.findIndex(x => x.valor === v), firstS.get(v)]);
  anc.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const P = anc.map(a => a[0]), T = rollMed(anc.map(a => a[1]), 5);
  bp.forEach((x, j) => x.est = interp(j, P, T));
}

/* Húngaro (e-maxx) n<=m, custo mínimo */
function hungarian(A, n, m) {
  const u = new Float64Array(n + 1), v = new Float64Array(m + 1), p = new Int32Array(m + 1), way = new Int32Array(m + 1);
  for (let i = 1; i <= n; i++) {
    p[0] = i; let j0 = 0; const minv = new Float64Array(m + 1).fill(Infinity), used = new Uint8Array(m + 1);
    do { used[j0] = 1; const i0 = p[j0]; let delta = Infinity, j1 = 0; const row = A[i0 - 1];
      for (let j = 1; j <= m; j++) if (!used[j]) { const cur = row[j - 1] - u[i0] - v[j]; if (cur < minv[j]) { minv[j] = cur; way[j] = j0; } if (minv[j] < delta) { delta = minv[j]; j1 = j; } }
      for (let j = 0; j <= m; j++) if (used[j]) { u[p[j]] += delta; v[j] -= delta; } else minv[j] -= delta;
      j0 = j1; } while (p[j0] !== 0);
    do { const j1 = way[j0]; p[j0] = p[j1]; j0 = j1; } while (j0);
  }
  return p; // p[j] = linha (1-based) atribuída à coluna j
}

function combos2(arr, f) { for (let a = 0; a < arr.length; a++) for (let b = a + 1; b < arr.length; b++) if (f(arr[a], arr[b]) === false) return; }

/* cartões: venda no cartão (LinksBig) x transação de crédito/débito na maquininha Rede, mesma loja */
function conciliarCartoes(cart, rc) {
  cart.forEach(x => { x.ref = null; x.status = x.valor < 0 ? 'ESTORNO NO SISTEMA' : null; x.dif = 0; });
  rc.forEach(x => x.vendas = []);
  const pos = cart.map((_, i) => i).filter(i => cart[i].valor > 0), INF = 1e6, NAO = 100;
  if (pos.length && rc.length) {
    const C = pos.map(i => { const r = cart[i]; return rc.map(t => {
      if (t.loja !== r.loja) return INF; const d = r2(t.v - r.valor); if (Math.abs(d) > 0.009) return INF;
      const dt = Math.abs(t.min - r.min); if (dt > 240) return INF;
      return Math.min(dt, 240) / 6 + (dt > 60 ? 40 : 0) + (r.mod !== 'cartao' && t.tipo !== r.mod ? 25 : 0); }); });
    const n = pos.length, m = rc.length + n, A = C.map(row => row.concat(new Array(n).fill(NAO)));
    const p = hungarian(A, n, m);
    for (let jj = 1; jj <= rc.length; jj++) { if (!p[jj]) continue; const a = p[jj] - 1; if (C[a][jj - 1] >= INF) continue;
      const r = cart[pos[a]], t = rc[jj - 1], dt = Math.abs(t.min - r.min);
      r.ref = jj - 1; t.vendas.push(pos[a]);
      r.status = dt > 60 ? 'CONFERIR: HORÁRIO DISTANTE' : (r.mod !== 'cartao' && t.tipo !== r.mod) ? 'CONFERIR: ' + (t.tipo === 'credito' ? 'PASSOU NO CRÉDITO' : 'PASSOU NO DÉBITO') : 'OK - CARTÃO'; }
  }
  cart.forEach((r, i) => { if (r.status) return; let best = null;
    rc.forEach((t, j) => { if (t.vendas.length || t.loja !== r.loja) return; const dt = Math.abs(t.min - r.min); if (dt <= 20 && (!best || dt < best[0])) best = [dt, j]; });
    if (best) { const t = rc[best[1]]; r.ref = best[1]; t.vendas.push(i); r.dif = r2(t.v - r.valor); r.status = r.dif < 0 ? 'CARTÃO COM VALOR MENOR' : 'CARTÃO COM VALOR MAIOR'; } });
  cart.forEach(r => { if (!r.status) r.status = 'SEM CARTÃO NA MAQUININHA'; });
  return rc.filter(t => !t.vendas.length);
}
function conciliar({ sis, itau, rede }) {
  const LEIT = [];
  const S = parseSistema(sis, LEIT), I = parseItau(itau, LEIT), R = parseRede(rede, LEIT);
  const s = S.s, bp = I.bp, rp = R.rp;
  estimarHora(s, bp);
  const NAO = 100, INF = 1e6;
  const pos = s.map((x, i) => i).filter(i => s[i].valor > 0);
  const cols = bp.map((_, j) => ['I', j]).concat(rp.map((_, k) => ['R', k]));
  const C = pos.map(i => { const r = s[i]; const tl = r.tipo === 'TELE ENTREGA' ? 180 : 90;
    return cols.map(([src, j]) => { let v, dt, tl2;
      if (src === 'I') { v = bp[j].valor; dt = Math.abs(bp[j].est - r.min); tl2 = tl; }
      else { if (rp[j].loja !== r.loja) return INF; v = rp[j].v; dt = Math.abs(rp[j].min - r.min); tl2 = 120; }
      const d = r2(v - r.valor); let cv;
      if (d === 0) cv = 0; else if (d > 0 && d <= 1) cv = 10 + d * 10; else if (d < 0 && d >= -1) cv = 30 + Math.abs(d) * 20; else return INF;
      if (d < 0 && dt > tl2) return INF;
      const ct = Math.min(dt, 300) / 10 + (dt > tl2 ? 50 : 0);
      return cv + ct - (src === 'R' ? 2 : 0) + 2; }); });
  const n = pos.length, A = C.map(row => row.concat(new Array(n).fill(NAO))), m = cols.length + n;
  const p = hungarian(A, n, m);
  s.forEach(x => { x.fonte = null; x.ref = null; x.status = x.valor < 0 ? 'ESTORNO NO SISTEMA' : null; x.dif = 0; });
  const usedI = new Set(), usedR = new Set();
  for (let jj = 1; jj <= m; jj++) {
    if (!p[jj] || jj > cols.length) continue; const a = p[jj] - 1, i = pos[a], [src, j] = cols[jj - 1], r = s[i];
    if (C[a][jj - 1] >= INF) continue;
    const val = src === 'I' ? bp[j].valor : rp[j].v, dt = Math.abs((src === 'I' ? bp[j].est : rp[j].min) - r.min), d = r2(val - r.valor);
    const tl = src === 'I' ? (r.tipo === 'TELE ENTREGA' ? 180 : 90) : 120; let st;
    if (dt > tl) st = 'CONFERIR: PIX EM HORÁRIO DISTANTE'; else if (d < 0) st = 'PAGO A MENOS';
    else if (src === 'R') st = d === 0 ? 'OK - MAQUININHA REDE' : 'OK - MAQUININHA REDE (ARREDONDOU)';
    else st = d === 0 ? 'OK' : 'OK - CLIENTE ARREDONDOU';
    Object.assign(r, { fonte: src, ref: j, status: st, dif: d }); (src === 'I' ? usedI : usedR).add(j);
  }
  let fI = bp.map((_, j) => j).filter(j => !usedI.has(j));
  s.forEach(r => { if (r.status) return; let best = null;
    combos2(fI.filter(j => Math.abs(bp[j].est - r.min) <= 120), (j1, j2) => { const d = r2(bp[j1].valor + bp[j2].valor - r.valor); if (d >= 0 && d <= 1 && (!best || d < best[0])) best = [d, j1, j2]; });
    if (best) { const [d, j1, j2] = best; fI = fI.filter(j => j !== j1 && j !== j2); usedI.add(j1); usedI.add(j2); Object.assign(r, { status: 'CONFERIR: PAGO EM 2 PIX', fonte: 'I2', ref: [j1, j2], dif: d }); } });
  const miss = s.map((_, i) => i).filter(i => !s[i].status);
  combos2(miss, (i1, i2) => { if (s[i1].status || s[i2].status || s[i1].loja !== s[i2].loja || Math.abs(s[i1].min - s[i2].min) > 30) return;
    const tot = r2(s[i1].valor + s[i2].valor);
    for (const j of fI) { const d = r2(bp[j].valor - tot); if (d >= 0 && d <= 1 && Math.abs(bp[j].est - s[i1].min) <= 120) {
      for (const i of [i1, i2]) Object.assign(s[i], { status: 'CONFERIR: 2 VENDAS NUM PIX SÓ', fonte: 'I', ref: j, dif: 0 });
      fI = fI.filter(x => x !== j); usedI.add(j); break; } } });
  s.forEach(r => { if (!r.status) r.status = 'SEM PIX NO BANCO'; });
  // ligação PIX -> venda (para os comprovantes)
  bp.forEach(x => x.vendas = []); rp.forEach(x => x.vendas = []);
  s.forEach((r, i) => { if (r.fonte === 'I') bp[r.ref].vendas.push(i); else if (r.fonte === 'R') rp[r.ref].vendas.push(i); else if (r.fonte === 'I2') r.ref.forEach(j => bp[j].vendas.push(i)); });
  const fB = bp.filter((_, j) => !usedI.has(j)), fR = rp.filter((_, j) => !usedR.has(j));
  const sumv = a => r2(a.reduce((t, x) => t + x, 0));
  LEIT.push(['Fechamento', '-', 'PIX Itaú de clientes: ligados a vendas + sem venda', usedI.size + fB.length, sumv(bp.map(x => x.valor)), sumv(bp.map(x => x.valor)), usedI.size + fB.length === bp.length ? 'OK' : 'ERRO']);
  LEIT.push(['Fechamento', '-', 'PIX Rede pagos: ligados a vendas + sem venda', usedR.size + fR.length, sumv(rp.map(x => x.v)), sumv(rp.map(x => x.v)), usedR.size + fR.length === rp.length ? 'OK' : 'ERRO']);
  LEIT.push(['Fechamento', '-', 'Vendas PIX do sistema com situação definida', s.filter(x => x.status).length, sumv(s.map(x => x.valor)), sumv(Object.values(S.sub)), s.every(x => x.status) ? 'OK' : 'ERRO']);
  const cart = S.cart, rc = R.rc, fRc = conciliarCartoes(cart, rc);
  LEIT.push(['Fechamento', '-', 'Cartões Rede pagos (ligados a vendas + sem venda)', rc.length, sumv(rc.map(x => x.v)), sumv(rc.map(x => x.v)), 'OK']);
  LEIT.push(['Fechamento', '-', 'Vendas no cartão do sistema com situação definida', cart.filter(x => x.status).length, sumv(cart.map(x => x.valor)), null, cart.every(x => x.status) ? 'OK' : 'ERRO']);
  return { s, bp, rp, rd: R.rd, b: I.b, fB, fR, LEIT, data: S.data, cart, rc, fRc };
}

/* ===== COMPROVANTES x BANCO x VENDAS ===== */
const norm = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
function nomeParecido(a, b) { // 0..1
  const A = norm(a).split(' ').filter(w => w.length > 2), B = new Set(norm(b).split(' ').filter(w => w.length > 2));
  if (!A.length || !B.size) return 0; return A.filter(w => B.has(w)).length / Math.min(A.length, B.size);
}
const digits = t => String(t || '').replace(/\D/g, '');

/* cps: [{id, vendedor, vendedorNome, loja, valor, data (AAAA-MM-DD), hora (HH:MM[:SS]), pagador, cpf, e2e, lanc, hash, recebedorDoc, criadoEm}] */
function cruzarComprovantes(res, cps) {
  const { s, bp, rp, data } = res;
  const out = cps.map(c => ({ ...c, min: c.hora ? fracMin(c.hora) : null, status: null, obs: [...(c.alertas || [])], pix: null, vendas: [] }));
  // 1) duplicados (mesmo arquivo, mesmo ID, ou mesmo valor+data+hora+pagador)
  const seen = new Map();
  [...out].sort((a, b) => (a.criadoEm || 0) - (b.criadoEm || 0)).forEach(c => {
    const keys = [];
    if (c.hash) keys.push('h' + c.hash);
    if (c.e2e) keys.push('e' + String(c.e2e).toUpperCase());
    if (c.valor && c.data && c.hora) keys.push(`v${c.valor}|${c.data}|${String(c.hora).slice(0, 5)}|${norm(c.pagador)}`);
    const k = keys.find(k => seen.has(k));
    if (k) { const o = seen.get(k); c.status = 'DUPLICADO'; c.obs.push(`Igual ao comprovante de ${o.vendedorNome} (${o.data ? o.data.split('-').reverse().join('/') : ''} ${o.hora || ''}, R$ ${fmt(o.valor)})`); c.dupDe = o.id; }
    else keys.forEach(k => seen.set(k, c));
  });
  // 2) recebedor
  out.forEach(c => { const d = digits(c.recebedorDoc); if (d && d.length >= 8 && !d.startsWith('14952026')) c.obs.push('Recebedor do comprovante não é a farmácia (' + c.recebedorDoc + ')'); });
  // 3) casamento comprovante -> PIX (Itaú ou Rede), só do dia importado
  const fora = out.filter(c => !c.status && c.data && data && c.data !== data);
  fora.forEach(c => { c.status = 'FORA DO DIA IMPORTADO'; });
  const cand = out.filter(c => !c.status);
  const cols = bp.map((_, j) => ['I', j]).concat(rp.map((_, k) => ['R', k]));
  const INF = 1e6, NAO = 200;
  const C = cand.map(c => cols.map(([src, j]) => {
    const x = src === 'I' ? bp[j] : rp[j], v = src === 'I' ? x.valor : x.v;
    if (Math.abs(r2(v - c.valor)) > 0.009) return INF;
    let cost = 5;
    if (c.min != null) { const t = src === 'I' ? x.est : x.min, dt = Math.abs(t - c.min); if (src === 'R' && dt > 10) return INF; cost += Math.min(dt, 600) / (src === 'I' ? 15 : 2); }
    if (src === 'I' && c.pagador) { const np = nomeParecido(c.pagador, x.nome); cost += np >= 0.5 ? -4 : 6; }
    if (src === 'I' && c.cpf) { const a = digits(c.cpf), b = digits(x.doc); if (a.length >= 3 && b.length >= 3) cost += (b.includes(a.slice(3, 9)) || a.includes(b.slice(3, 9))) ? -3 : 4; }
    if (src === 'R' && c.loja && x.loja !== c.loja) cost += 15;
    if (c.finalidade && c.finalidade !== 'venda') { if (x.vendas.length) cost += 25; }  // baixa/recarga: prefere PIX que não é de venda
    else { if (!x.vendas.length) cost += 3;
      if (c.lanc) { const vi = s.findIndex(q => String(q.lanc) === String(c.lanc)); if (vi >= 0 && x.vendas.includes(vi)) cost -= 10; } }
    return cost; }));
  const n = cand.length;
  if (n) {
    const A = C.map(row => row.concat(new Array(n).fill(NAO))), m = cols.length + n, p = hungarian(A, n, m);
    for (let jj = 1; jj <= cols.length; jj++) { if (!p[jj]) continue; const a = p[jj] - 1; if (C[a][jj - 1] >= INF) continue; const [src, j] = cols[jj - 1]; cand[a].pix = { src, j }; }
  }
  // 4) situação de cada comprovante
  const lancIdx = new Map(s.map((q, i) => [String(q.lanc), i]));
  cand.forEach(c => {
    if (!c.pix) {
      c.status = 'SEM PIX NO BANCO';
      const quase = bp.filter(x => Math.abs(x.valor - c.valor) <= 1 && x.valor !== c.valor).length + rp.filter(x => Math.abs(x.v - c.valor) <= 1 && x.v !== c.valor).length;
      c.obs.push(quase ? 'Nenhum PIX com esse valor exato no extrato (há PIX com valor parecido: conferir leitura)' : 'Nenhum PIX com esse valor no extrato Itaú nem na Rede');
      if (c.lanc && lancIdx.has(String(c.lanc)) && (!c.finalidade || c.finalidade === 'venda')) c.vendas = [lancIdx.get(String(c.lanc))];
      return; }
    const x = c.pix.src === 'I' ? bp[c.pix.j] : rp[c.pix.j];
    c.pixInfo = c.pix.src === 'I' ? { fonte: 'Itaú', nome: x.nome, doc: x.doc, hora: '~' + hm(x.est), linha: x.linha, valor: x.valor } : { fonte: 'Rede ' + x.loja, nome: 'Maquininha ' + x.maq, doc: '', hora: hms(x.min), linha: x.linha, valor: x.v };
    if (c.finalidade && c.finalidade !== 'venda') {
      const nomeF = c.finalidade === 'baixa' ? 'BAIXA EM CONTA' : 'RECARGA';
      if (c.finalidade === 'baixa' && c.cliente) c.obs.unshift('Cliente: ' + c.cliente);
      if (x.vendas.length) { c.status = 'CONFERIR: PIX LIGADO A VENDA'; c.obs.push(`Enviado como ${nomeF.toLowerCase()}, mas este PIX bate com a venda ${x.vendas.map(i => s[i].lanc).join(' + ')} do LinksBig`); }
      else c.status = 'OK · ' + nomeF;
      return; }
    let vs = x.vendas.slice();
    if (c.lanc && lancIdx.has(String(c.lanc))) { const vi = lancIdx.get(String(c.lanc)); if (!vs.includes(vi)) { c.obs.push(`Nº de venda informado (${c.lanc}) não é a venda ligada a este PIX`); vs = [vi]; } }
    else if (c.lanc) c.obs.push(`Nº de venda informado (${c.lanc}) não existe no relatório do LinksBig`);
    c.vendas = vs;
    if (!vs.length) { c.status = 'PIX SEM VENDA NO SISTEMA'; c.obs.push('O PIX caiu, mas nenhuma venda PIX foi ligada a ele (venda lançada em outra forma de pagamento?)'); return; }
    const tot = r2(vs.reduce((t, i) => t + s[i].valor, 0)), d = r2(c.valor - tot);
    if (vs.some(i => s[i].loja !== c.loja) && c.loja) c.obs.push('Venda de outra loja (' + [...new Set(vs.map(i => s[i].loja))].join(', ') + ')');
    if (d < -0.009) { c.status = 'VALOR MENOR QUE A VENDA'; c.obs.push(`Comprovante R$ ${fmt(c.valor)} x venda R$ ${fmt(tot)}`); }
    else if (d > 1) { c.status = 'VALOR MAIOR QUE A VENDA'; c.obs.push(`Comprovante R$ ${fmt(c.valor)} x venda R$ ${fmt(tot)}`); }
    else c.status = c.obs.length ? 'OK COM OBSERVAÇÃO' : 'OK';
  });
  // 5) marcação na venda
  s.forEach(q => q.comprovantes = []);
  out.forEach(c => { if (c.status !== 'DUPLICADO') c.vendas.forEach(i => s[i].comprovantes.push(c)); });
  return out;
}
const fmt = v => v == null || v === '' ? '' : Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ===== LEITURA DE TEXTO DE COMPROVANTE (PDF com texto) ===== */
function lerTexto(t) {
  const T = String(t).replace(/ /g, ' ');
  const o = {};
  const vals = [...T.matchAll(/R\$\s*([\d.]{1,9},\d{2})/g)].map(m => +m[1].replace(/\./g, '').replace(',', '.'));
  if (vals.length) o.valor = vals[0];
  const MES = { jan: 1, fev: 2, mar: 3, abr: 4, mai: 5, jun: 6, jul: 7, ago: 8, set: 9, out: 10, nov: 11, dez: 12 };
  let m = T.match(/(\d{2})\/(\d{2})\/(\d{2,4})/);
  if (m) o.data = `${m[3].length === 2 ? '20' + m[3] : m[3]}-${m[2]}-${m[1]}`;
  else if ((m = T.match(/(\d{1,2})\s*(?:de\s*)?(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-zç]*\.?\s*(?:de\s*)?(\d{4})/i))) o.data = `${m[3]}-${String(MES[m[2].toLowerCase()]).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  m = T.match(/(?:^|\D)([01]\d|2[0-3])[:h]([0-5]\d)(?::([0-5]\d))?/); if (m) o.hora = `${m[1]}:${m[2]}${m[3] ? ':' + m[3] : ''}`;
  m = T.match(/\b(E\d{8}[A-Za-z0-9]{23})\b/); if (m) o.e2e = m[1];
  m = T.match(/(?:pagador|origem|quem pagou|\bde\b)[\s:]*\n?\s*(?:nome[\s:]*)?([A-ZÀ-Ú][A-Za-zÀ-ú]+(?: [A-Za-zÀ-ú]+){1,5})/i); if (m) o.pagador = m[1].trim();
  return o;
}

return { rowsOf, detect, conciliar, cruzarComprovantes, lerTexto, hm, hms, fmt, r2, norm };
})();

/* =========================================================
   ABA COMPROVANTES PIX
   Colaborador anexa o comprovante (print, foto ou PDF); o app lê valor,
   data e hora no próprio celular (pdf.js / Tesseract) e envia ao Supabase.
   Gerente (⚙) vê todos e cruza com LinksBig + extrato Itaú + Rede.
   ========================================================= */
(function(){
const CP = {};
/* Loja do app (cidade) -> loja dos relatórios (CNPJ final 000N). PREENCHER com o Romeu. */
const LOJA_MAP = { "Valença": "LOJA 1", "Novo Oriente": "LOJA 2", "Pimenteiras": "LOJA 3", "Inhuma": "LOJA 4", "Ipiranga": "LOJA 5" };
const lojaRel = l => LOJA_MAP[l] || l;
const TESS_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
const PDF_URL = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js";
const PDF_WORKER = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
const XLSX_URL = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
const money = v => ENG.fmt(v);
const dBR = d => d ? String(d).slice(0,10).split("-").reverse().join("/") : "";
const hojeISO = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0,10); };

/* ---------- estilos e telas ---------- */
document.head.insertAdjacentHTML("beforeend", `<style>
.cp-card{background:#fff;border-radius:18px;padding:16px;box-shadow:0 4px 18px rgba(0,0,0,.06);margin-bottom:14px}
.cp-card h3{margin:0 0 6px;font-size:17px;font-weight:800}
.cp-card p{margin:0 0 10px;color:var(--muted);font-size:13.5px}
.cp-drop{border:2px dashed #E3DFD8;border-radius:16px;padding:20px;text-align:center;display:block;cursor:pointer}
.cp-drop b{display:block;font-size:16px;color:var(--red)}
.cp-drop span{font-size:13px;color:var(--muted)}
.cp-prev{display:flex;gap:12px;align-items:flex-start;margin-top:12px}
.cp-prev img{width:110px;max-height:220px;object-fit:contain;border-radius:10px;border:1px solid #E3DFD8;flex:none;background:#fafafa}
.cp-f{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:1;min-width:0}
.cp-f label{display:flex;flex-direction:column;font-size:12px;font-weight:600;color:var(--muted);gap:3px;min-width:0}
.cp-f label.w{grid-column:1/-1}
.cp-f input,.cp-f select,.cp-sel{width:100%;padding:10px;border-radius:10px;border:1.5px solid #E3DFD8;font-size:15px;font-family:inherit;background:#fff;min-width:0}
.cp-msg{font-size:13px;padding:9px 11px;border-radius:10px;background:var(--yellow-soft);color:var(--red-dark);margin-top:8px}
.cp-msg.ok{background:#E3F4E8;color:var(--ok)}
.cp-item{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid #F0ECE6}
.cp-item .g{flex:1;min-width:0}
.cp-item .v{font-weight:800}
.cp-item small{color:var(--muted);display:block;font-size:12px}
.cp-th{width:38px;height:52px;border-radius:6px;background:#F0ECE6;object-fit:cover;flex:none;cursor:zoom-in}
.cp-chip{display:inline-block;font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;white-space:nowrap}
.cp-ok{background:#E3F4E8;color:#118A3E}.cp-bad{background:#FDE3E1;color:#A50E13}.cp-warn{background:#FFF4CC;color:#8A5A00}.cp-mut{background:#F0ECE6;color:#6B6B75}
.cp-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:10px 0}
.cp-tile{border:1.5px solid #E3DFD8;border-radius:12px;padding:8px 10px;background:#fff;text-align:left}
.cp-tile b{display:block;font-size:22px}.cp-tile span{font-size:11.5px;color:var(--muted)}
.cp-tile.on{border-color:var(--red)}
.cp-tw{overflow-x:auto;margin-top:8px}
.cp-tw table{border-collapse:collapse;width:100%;font-size:12.5px}
.cp-tw th{text-align:left;font-size:11px;color:var(--muted);padding:6px;border-bottom:1.5px solid #E3DFD8;white-space:nowrap}
.cp-tw td{padding:6px;border-bottom:1px solid #F0ECE6;vertical-align:top}
.cp-n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.cp-slots{display:grid;grid-template-columns:1fr;gap:6px;margin:10px 0}
.cp-slot{font-size:13px;padding:8px 10px;border-radius:10px;border:1.5px solid #E3DFD8}
.cp-slot.ok{border-color:var(--ok);background:#E3F4E8}
.cp-zoom{position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:50;display:grid;place-items:center;padding:16px}
.cp-zoom img{max-width:100%;max-height:90vh;border-radius:8px}
.cp-spin{display:inline-block;width:14px;height:14px;border:2px solid #E3DFD8;border-top-color:var(--red);border-radius:50%;animation:cpsp .8s linear infinite;vertical-align:-2px}
@keyframes cpsp{to{transform:rotate(360deg)}}
.cp-rev{background:#E3F4E8;color:#118A3E;display:inline-flex;align-items:center;gap:4px}
.cp-rev svg{width:12px;height:12px}
.cp-btnrev{font-size:12px;font-weight:800;padding:5px 10px;border-radius:999px;border:1.5px solid #E3DFD8;background:#fff;color:var(--red);cursor:pointer;white-space:nowrap;font-family:inherit}
.cp-btnrev.on{border-color:#BFE3CB;color:#118A3E}
.cp-revinfo{font-size:12px;color:#3E5A47;background:#F1F9F3;border-radius:10px;padding:7px 9px;margin-top:6px;line-height:1.35}
.cp-revinfo s{color:var(--muted)}
.cp-banner{display:flex;gap:10px;align-items:center;background:#F1F9F3;border:1.5px solid #CFE9D8;border-radius:14px;padding:10px 12px;margin-bottom:6px;font-size:13px;color:#2F5A3D}
.cp-banner svg{width:22px;height:22px;flex:none;color:#118A3E}
.cp-banner b{color:#118A3E}
.cp-fil{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
.cp-fil button{font-size:12px;font-weight:700;padding:6px 11px;border-radius:999px;border:1.5px solid #E3DFD8;background:#fff;cursor:pointer;font-family:inherit}
.cp-fil button.on{border-color:var(--red);color:var(--red);background:#FFF5F5}
.cp-chk{display:flex;gap:10px;align-items:center;padding:12px;border-radius:14px;border:1.5px solid #CFE9D8;background:#F1F9F3;margin-top:12px;font-weight:700;color:#2F5A3D;cursor:pointer}
.cp-chk input{width:22px;height:22px;accent-color:#118A3E;flex:none}
.cp-chk small{display:block;font-weight:500;color:#5C7A66;font-size:12px}
.cp-ck{width:30px;height:30px;border-radius:50%;border:2px solid #CFCAC2;background:#fff;display:grid;place-items:center;cursor:pointer;padding:0;color:transparent;transition:all .15s;flex:none}
.cp-ck svg{width:16px;height:16px}
.cp-ck.on{background:#118A3E;border-color:#118A3E;color:#fff}
.cp-ckc{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:#118A3E;background:#E3F4E8;border-radius:999px;padding:5px 10px;align-self:center}
.cp-ckc svg{width:14px;height:14px;flex:none}.cp-ckc{white-space:nowrap}
tr.cp-feito td{background:#FAFDFB}
.cp-conc{display:flex;flex-direction:column;gap:4px;margin-top:14px;padding:11px 13px;border-radius:14px;background:#F7F5F2;font-size:13px;color:#5B5B66}
.cp-conc b{color:#1C1C22;font-size:14px}
.cp-conc.ok{background:#F1F9F3;border:1.5px solid #CFE9D8}
.cp-conc button{border:1.5px solid #E3DFD8;background:#fff;border-radius:999px;padding:3px 10px;margin:4px 4px 0 0;font-family:inherit;font-weight:700;font-size:12.5px;cursor:pointer}
.cp-fins{display:grid;gap:8px}
.cp-finbtn{display:flex;gap:12px;align-items:center;text-align:left;padding:13px 14px;border-radius:16px;border:2px solid #E3DFD8;background:#fff;cursor:pointer;font-family:inherit;color:inherit}
.cp-finbtn .e{font-size:26px;line-height:1;flex:none;width:34px;text-align:center}
.cp-finbtn b{display:block;font-size:15.5px}
.cp-finbtn small{display:block;color:var(--muted);font-size:12.5px;margin-top:1px}
.cp-finbtn.on{border-color:var(--red);background:#FFF5F5}
.cp-fin{background:#F0ECE6;color:#4A4A55;font-weight:700;white-space:normal;border-radius:10px;max-width:220px}
.cp-fin-baixa{background:#E8EEFC;color:#2847A0}
.cp-fin-recarga{background:#F3E8FC;color:#6B2BA0}
button.cp-fin,span.cp-fin[data-trocar]{cursor:pointer}
.cp-sum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.cp-sum div{border-radius:12px;padding:8px 10px;background:#F7F5F2}
.cp-sum b{display:block;font-size:16px}.cp-sum span{font-size:11.5px;color:var(--muted)}
.cp-sum2 small{display:block;font-size:11.5px;color:var(--muted);margin-top:2px}
body.escuro .cp-fil button,body.escuro .cp-conc button{background:#1F1F23;border-color:#34343A;color:var(--ink)}
body.escuro .cp-fil button.on{background:#3A1214;border-color:#FF6B70;color:#FF8A8E}
body.escuro tr.cp-feito td{background:#0E1D14}
body.escuro .cp-ck{background:#1F1F23;border-color:#4A4A52}
body.escuro .cp-ck.on{background:#118A3E;border-color:#118A3E;color:#fff}
body.escuro .cp-btnrev{background:#1F1F23;border-color:#3A3A40;color:#FF6B70} body.escuro .cp-btnrev.on{border-color:#1E4A2C;color:#4ADE80}
body.escuro .cp-ckc,body.escuro .cp-rev,body.escuro .cp-ok,body.escuro .cp-msg.ok{background:#0F2A18;color:#4ADE80}
body.escuro .cp-bad{background:#3A1214;color:#FF8A8E} body.escuro .cp-warn{background:#3A3000;color:#FFE27A} body.escuro .cp-mut{background:#2A2A30;color:#B5B5BD}
body.escuro .cp-conc{background:#1A1A1E;color:#B5B5BD} body.escuro .cp-conc b{color:var(--ink)} body.escuro .cp-conc.ok{background:#0E1D14;border-color:#1E4A2C}
body.escuro .cp-banner,body.escuro .cp-revinfo,body.escuro .cp-chk{background:#0E1D14;border-color:#1E4A2C;color:#B8E6C6} body.escuro .cp-chk small{color:#8FBF9E}
body.escuro .cp-sum div{background:#1F1F23}
body.escuro .cp-finbtn{background:#1F1F23;border-color:#34343A;color:var(--ink)} body.escuro .cp-finbtn.on{background:#3A1214;border-color:#FF6B70}
body.escuro .cp-fin{background:#2A2A30;color:#D4D4DA} body.escuro .cp-fin-baixa{background:#16213D;color:#9DB5FF} body.escuro .cp-fin-recarga{background:#2A1640;color:#D3A6FF}
body.escuro .cp-card{background:var(--card);box-shadow:none} body.escuro .cp-tile,body.escuro .cp-slot{background:#1F1F23;border-color:#34343A;color:var(--ink)}
body.escuro .cp-slot.ok{background:#0E1D14;border-color:#1E4A2C} body.escuro .cp-drop{border-color:#3A3A40}
body.escuro .cp-tw th{border-color:#34343A} body.escuro .cp-tw td{border-color:#26262B}
body.escuro .cp-item{border-color:#26262B} body.escuro .cp-th{background:#2A2A30} body.escuro .cp-prev img{background:#1F1F23;border-color:#34343A}
body.escuro .cp-f input,body.escuro .cp-f select,body.escuro .cp-f textarea,body.escuro .cp-sel{background:#1F1F23;border-color:#34343A;color:var(--ink)}
.cp-f textarea{width:100%;padding:10px;border-radius:10px;border:1.5px solid #E3DFD8;font-size:15px;font-family:inherit;min-height:64px;resize:vertical}
</style>`);

const app = document.querySelector(".app");
app.insertAdjacentHTML("beforeend", `
<main id="viewComp" class="hidden">
  <div class="cp-card">
    <h3>Comprovante PIX</h3>
    <p>Anexe o print da tela do celular do cliente, uma foto ou o PDF do banco. O app lê valor, data e hora; você só confere.</p>
    <label class="cp-drop"><b>📎 Anexar comprovante</b><span>Print, foto ou PDF</span><input type="file" id="cpFile" accept="image/*,application/pdf" hidden></label>
    <div id="cpRasc"></div>
  </div>
  <div class="cp-card"><h3>Meus envios</h3><div id="cpMeus"><p>Carregando…</p></div></div>
  <button class="bigbtn btn-ghost" id="cpVoltar">Voltar para consulta</button>
</main>
<main id="viewCompAdmin" class="hidden">
  <div class="cp-card">
    <h3>Comprovantes recebidos</h3>
    <div class="row" style="margin-top:4px"><input type="date" id="cpaData" class="cp-sel"><select id="cpaLoja" class="cp-sel"><option value="">Todas as lojas</option></select></div>
    <div id="cpaLista"><p>Carregando…</p></div>
  </div>
  <div class="cp-card">
    <h3>Conciliação do caixa</h3>
    <p>PIX, crédito e débito. Anexe os 3 relatórios do mesmo dia: LinksBig (Vendas por Tipo de Pagamento), extrato Itaú e relatório Rede. Pode escolher os 3 de uma vez.</p>
    <label class="cp-drop"><b>📄 Anexar relatórios</b><span>.xls / .xlsx</span><input type="file" id="cpaFiles" multiple accept=".xls,.xlsx" hidden></label>
    <div class="cp-slots" id="cpaSlots"></div>
    <button class="bigbtn btn-red" id="cpaCruzar" disabled>Cruzar agora</button>
    <div id="cpaRes"></div>
  </div>
  <button class="bigbtn btn-ghost" id="cpaVoltar">Voltar</button>
</main>`);

/* botão no topo */
const btnCesta = document.getElementById("btnCesta");
btnCesta.insertAdjacentHTML("beforebegin", `<button class="iconbtn hidden" id="btnComp" aria-label="Comprovantes PIX" style="margin-right:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h4"/></svg></button>`);
/* painel no ⚙ */
document.getElementById("btnBack").insertAdjacentHTML("beforebegin", `<div class="panel"><h3>Comprovantes PIX</h3><p>Ver os comprovantes enviados pelos colaboradores e cruzar com o extrato do banco e o LinksBig.</p><button class="bigbtn btn-yellow" id="cpAbrirAdmin" type="button">Abrir comprovantes</button></div>`);

/* integra com show() do app */
const showOrig = window.show;
window.show = show = function(view){
  ["viewComp","viewCompAdmin"].forEach(v => document.getElementById(v).classList.add("hidden"));
  showOrig(view);
  document.getElementById("btnComp").classList.toggle("hidden", !SESSION || view === "viewLogin");
};
function abrir(view){ try{ stopScan(); }catch(e){} showOrig("__nenhuma__"); ["viewLogin","viewScan","viewAdmin","viewCesta"].forEach(v => $(v).classList.add("hidden"));
  ["viewComp","viewCompAdmin"].forEach(v => $(v).classList.toggle("hidden", v !== view)); $("btnComp").classList.remove("hidden"); window.scrollTo(0,0); }

$("btnComp").onclick = () => { if (!$("viewComp").classList.contains("hidden")) return show("viewScan"); abrir("viewComp"); carregarMeus(); };
$("cpVoltar").onclick = () => show("viewScan");
$("cpaVoltar").onclick = () => openAdmin();
$("cpAbrirAdmin").onclick = () => { abrir("viewCompAdmin"); if (!$("cpaData").value) $("cpaData").value = hojeISO(); carregarAdmin(); };
$("cpaData").onchange = carregarAdmin; $("cpaLoja").onchange = desenharAdmin;

function sessaoErro(e){ if (/SESSAO_INVALIDA|USUARIO_DESATIVADO/.test(String(e.message))){ wipeLocal().then(() => showLogin(msgErro(e))); return true; } return false; }

/* ---------- leitura do comprovante ---------- */
let tessP = null, pdfP = null;
function carregaPdf(){ return pdfP = pdfP || loadScript(PDF_URL).then(() => { pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_WORKER; return pdfjsLib; }); }
function carregaTess(){ return tessP = tessP || loadScript(TESS_URL).then(() => Tesseract.createWorker("por")); }

function imgDeArquivo(blob){ return new Promise((res, rej) => { const u = URL.createObjectURL(blob), i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u; }); }
function canvasDe(img, maxW){ const s = Math.min(1, maxW / img.width), c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); return c; }
function cinza(c){ const x = c.getContext("2d"), d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4){ const g = 0.3*p[i] + 0.59*p[i+1] + 0.11*p[i+2]; p[i] = p[i+1] = p[i+2] = g; } x.putImageData(d, 0, 0); return c; }
const toBlob = (c, q) => new Promise(r => c.toBlob(r, "image/jpeg", q));
const b64 = blob => new Promise(r => { const f = new FileReader(); f.onload = () => r(String(f.result).split(",")[1]); f.readAsDataURL(blob); });
async function sha(buf){ const d = await crypto.subtle.digest("SHA-256", buf); return [...new Uint8Array(d)].slice(0, 16).map(b => b.toString(16).padStart(2, "0")).join(""); }

/* Interpreta o texto de um comprovante (bancos brasileiros) */
function lerComprovante(t){
  const T = String(t).replace(/ /g, " ").replace(/[|]/g, " ");
  const L = T.split(/\n+/).map(s => s.trim()).filter(Boolean);
  const o = {}, val = s => +s.replace(/\s/g, "").replace(/\./g, "").replace(",", ".");
  const reV = /R\s?\$\s*([\d.\s]{1,10},\s?\d{2})/i;
  for (let i = 0; i < L.length && o.valor == null; i++){
    if (/valor|total|quantia|pago|transfer/i.test(L[i]) && !/saldo|tarifa|limite/i.test(L[i])){
      const m = (L[i] + " " + (L[i+1] || "")).match(reV) || (L[i+1] || "").match(/^([\d.]{1,9},\d{2})$/); if (m) o.valor = val(m[1]); } }
  if (o.valor == null){ const m = T.match(reV); if (m) o.valor = val(m[1]); }
  const MES = {jan:1,fev:2,mar:3,abr:4,mai:5,jun:6,jul:7,ago:8,set:9,out:10,nov:11,dez:12};
  let m = T.match(/(\d{2})\s?\/\s?(\d{2})\s?\/\s?(\d{4}|\d{2})/);
  if (m) o.data = `${m[3].length === 2 ? "20" + m[3] : m[3]}-${m[2]}-${m[1]}`;
  else if ((m = T.match(/(\d{1,2})\s*(?:de\s*)?(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-zç]*\.?\s*(?:de\s*)?(\d{4})/i))) o.data = `${m[3]}-${String(MES[m[2].toLowerCase()]).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  // hora: só confia quando está junto da data, de "às/hora/horário" ou tem segundos; hora solta costuma ser o relógio do celular
  const reH = /(?:^|[^\d])([01]\d|2[0-3])\s?[:h]\s?([0-5]\d)(?:\s?:\s?([0-5]\d))?/, reD = /\d{2}\s?\/\s?\d{2}\s?\/\s?\d{2,4}|\d{1,2}\s*(?:de\s*)?(?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)/i;
  let hBoa = null, hSolta = null;
  L.forEach((l, i) => { const x = l.match(reH); if (!x) return; const h = `${x[1]}:${x[2]}${x[3] ? ":" + x[3] : ""}`;
    if (!hBoa && (x[3] || reD.test(l) || /\b(?:às|as|hora|horário|horario)\b/i.test(l) || reD.test(L[i-1] || "") && /hora|horário/i.test(L[i-1] || ""))) hBoa = h; else if (!hSolta) hSolta = h; });
  if (hBoa) o.hora = hBoa; else if (hSolta) { o.horaIncerta = hSolta; }
  m = T.replace(/\s/g, "").match(/E\d{8}[A-Za-z0-9]{23}/); if (m) o.e2e = m[0];
  for (let i = 0; i < L.length && !o.pagador; i++){
    if (/^(de|origem|pagador|quem pagou|dados do pagador|remetente)\b/i.test(L[i])){
      const resto = L[i].replace(/^(de|origem|pagador|quem pagou|dados do pagador|remetente)[:\s]*/i, "").replace(/^nome[:\s]*/i, "");
      const cand = resto.length > 4 ? resto : (L[i+1] || "").replace(/^nome[:\s]*/i, "");
      if (/^[A-Za-zÀ-ú][A-Za-zÀ-ú .]{4,}$/.test(cand)) o.pagador = cand.trim(); } }
  const docs = [...T.matchAll(/\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/g)].map(x => x[0]);
  if (/14\.?952\.?026/.test(T)) o.recebedorOk = true; else if (docs.length) o.recebedorDoc = docs[0];
  if (/agendad|agendamento/i.test(T)) o.situacao = "agendado"; else if (/pendente|em processamento/i.test(T)) o.situacao = "pendente";
  if (!/pix/i.test(T)) o.semPix = true;
  return o;
}
CP.lerComprovante = lerComprovante;

let R = null; // rascunho
$("cpFile").onchange = e => { const f = e.target.files[0]; e.target.value = ""; if (f) escolher(f); };
async function escolher(file){
  const buf = await file.arrayBuffer();
  R = { file, hash: await sha(buf), tipo: file.type === "application/pdf" ? "pdf" : "imagem", lendo: true, lido: {}, c: { data: hojeISO() }, aviso: "", fin: null };
  desenharRasc();
  const meu = R;
  escolherFinalidade(null, "").then(f => { if (R !== meu) return; if (!f){ R = null; desenharRasc(); return; } R.fin = f.finalidade; R.cliente = f.cliente; if (!R.lendo) desenharRasc(); });
  try{
    let canvas, texto = "";
    if (R.tipo === "pdf"){
      const lib = await carregaPdf(), pdf = await lib.getDocument({ data: new Uint8Array(buf) }).promise;
      for (let p = 1; p <= Math.min(pdf.numPages, 2); p++){ const tc = await (await pdf.getPage(p)).getTextContent(); texto += tc.items.map(i => i.str + (i.hasEOL ? "\n" : " ")).join("") + "\n"; }
      const pg = await pdf.getPage(1), vp = pg.getViewport({ scale: 2 }); canvas = document.createElement("canvas"); canvas.width = vp.width; canvas.height = vp.height;
      await pg.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
      R.fonte = "texto do PDF";
    } else canvas = canvasDe(await imgDeArquivo(file), 1600);
    R.foto = await toBlob(cinza(canvasDe(canvas, 560)), 0.45);   // cópia leve para guardar (fica 60 dias no banco)
    R.prev = URL.createObjectURL(R.foto);
    desenharRasc();
    if (texto.replace(/\s/g, "").length < 30){
      const w = await carregaTess(); const r = await w.recognize(cinza(canvasDe(canvas, 1400)));
      texto = r.data.text; R.fonte = "leitura da imagem";
    }
    R.texto = texto.slice(0, 4000);
    R.lido = lerComprovante(texto);
    for (const k of ["valor","data","hora","pagador","e2e"]) if (R.lido[k] != null) R.c[k] = R.lido[k];
    const av = [], falta = [];
    if (R.lido.hora == null) falta.push("hora");
    if (!R.lido.pagador) falta.push("nome de quem pagou");
    if (falta.length) R.lido.incompleto = falta;
    if (falta.length && R.lido.valor != null) av.push(`⚠️ Comprovante incompleto: não aparece ${falta.join(" nem ")}. Parece ser só a tela "Pix enviado". Peça ao cliente para tocar em "Abrir comprovante" e anexe a foto do comprovante completo.${falta.includes("hora") ? " Se não der, digite a hora do PIX olhando o celular do cliente." : ""}`);
    else if (R.lido.valor == null || R.lido.hora == null) av.push("Não consegui ler tudo. Confira valor, data e hora olhando o comprovante.");
    if (R.lido.situacao) av.push(`O comprovante parece ser de PIX ${R.lido.situacao.toUpperCase()}, não de pagamento concluído.`);
    if (R.lido.recebedorDoc) av.push(`Confira o recebedor: aparece o documento ${R.lido.recebedorDoc}, que não é da farmácia.`);
    if (R.lido.semPix) av.push("Não encontrei a palavra PIX neste comprovante.");
    R.aviso = av.join(" ");
  }catch(err){ console.error(err); R.aviso = "Não consegui ler automaticamente. Preencha valor, data e hora olhando o comprovante."; R.fonte = "manual"; }
  R.lendo = false; desenharRasc();
}

function desenharRasc(){
  const box = $("cpRasc"); if (!R){ box.innerHTML = ""; return; }
  const img = R.prev ? `<img src="${R.prev}" alt="">` : "";
  if (R.lendo){ box.innerHTML = `<div class="cp-prev">${img}<p style="margin:0"><span class="cp-spin"></span> Lendo valor, data e hora… (na primeira vez demora um pouco mais)</p></div>`; return; }
  if (!R.fin){ box.innerHTML = `<div class="cp-prev">${img}<p style="margin:0">Escolha para que foi o PIX.</p></div>`; return; }
  const c = R.c, v = k => esc(c[k] ?? "");
  box.innerHTML = `<div style="margin:12px 0 -4px">${chipFin(R.fin, R.cliente, 'data-trocar="1" role="button" title="Trocar"')}<small style="color:var(--muted);display:block;margin-top:3px">Errou o tipo? Toque na etiqueta para trocar.</small></div><div class="cp-prev">${img}<div class="cp-f">
    <label>Valor (R$) *<input id="cpV" inputmode="decimal" value="${c.valor != null ? String(c.valor).replace(".", ",") : ""}"></label>
    <label>Hora *<input id="cpH" type="time" step="1" value="${v("hora")}"></label>
    <label>Data *<input id="cpD" type="date" value="${v("data")}"></label>
    <label>Atendimento<select id="cpA"><option>BALCÃO</option><option>ENTREGA / ONLINE</option></select></label>
    ${R.fin === "venda" ? `<label class="w">Nº da venda no LinksBig (se souber)<input id="cpL" inputmode="numeric" value="${v("lanc")}"></label>` : ""}
    <label class="w">Quem pagou<input id="cpP" value="${v("pagador")}"></label>
  </div></div>
  <div class="cp-msg ${R.aviso ? "" : "ok"}">${esc(R.aviso || "Lido pelo app (" + R.fonte + "). Confira antes de enviar.")}</div>
  <div class="row"><button class="bigbtn btn-ghost" id="cpCancel" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="cpEnviar" style="font-size:15px;padding:12px">Enviar</button></div><div id="cpEnvMsg"></div>`;
  $("cpCancel").onclick = () => { R = null; desenharRasc(); };
  box.querySelector("[data-trocar]").onclick = async () => { const f = await escolherFinalidade(R.fin, R.cliente, "Trocar tipo do PIX"); if (f && R){ R.fin = f.finalidade; R.cliente = f.cliente; desenharRasc(); } };
  $("cpEnviar").onclick = enviar;
}

async function enviar(){
  const msg = $("cpEnvMsg"), valor = parseMoney($("cpV").value), hora = $("cpH").value, data = $("cpD").value;
  if (!valor || valor <= 0 || !hora || !data){ msg.innerHTML = '<div class="cp-msg">Preencha valor, data e hora.</div>'; return; }
  const c = { valor, hora: hora.length === 5 ? hora + ":00" : hora, data, lanc: $("cpL") ? $("cpL").value.replace(/\D/g, "") : "", finalidade: R.fin, cliente: R.cliente || "", pagador: $("cpP").value.trim(), atendimento: $("cpA").value, e2e: R.c.e2e || "" };
  const editado = [];
  if (R.lido.valor != null && Math.abs(R.lido.valor - valor) > 0.005) editado.push("valor");
  if (R.lido.hora && R.lido.hora.slice(0, 5) !== c.hora.slice(0, 5)) editado.push("hora");
  if (R.lido.data && R.lido.data !== data) editado.push("data");
  $("cpEnviar").disabled = true; msg.innerHTML = '<div class="cp-msg ok">Enviando…</div>';
  try{
    const r = await rpc("comp_enviar", { p_token: SESSION.token, p_imagem: R.foto ? await b64(R.foto) : null,
      p_dados: { ...c, hash: R.hash, tipo_arquivo: R.tipo, lido_por: R.fonte || "manual", lido: R.lido, editado, texto: R.texto || "" } });
    R = null; desenharRasc();
    $("cpRasc").innerHTML = `<div class="cp-msg ok">✅ Comprovante de ${money(valor)} enviado (${FIN_CURTO[c.finalidade]}).${r && r.duplicado ? " Atenção: este arquivo já tinha sido enviado antes." : ""}</div>`;
    carregarMeus();
  }catch(e){ if (sessaoErro(e)) return; $("cpEnviar").disabled = false; msg.innerHTML = `<div class="cp-msg">Não consegui enviar: ${esc(msgErro(e))}</div>`; }
}

const ST_COR = s => !s ? "cp-mut" : (s === "OK" || /^OK · /.test(s)) ? "cp-ok" : /SEM PIX|DUPLIC|MENOR|MAIOR/.test(s) ? "cp-bad" : /FORA/.test(s) ? "cp-mut" : "cp-warn";
const primeiroNomeCp = n => String(n || "").trim().split(/\s+/)[0];
const ICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const ESC_ESCUDO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>';
const PEND = s => !!s && !/^OK|^FORA/.test(s);
const FIN = { venda: ["🛒", "Venda de produtos"], baixa: ["📒", "Baixa em conta de cliente"], recarga: ["📱", "Recarga via PIX"] };
const FIN_CURTO = { venda: "Venda", baixa: "Baixa em conta", recarga: "Recarga" };
const chipFin = (f, cli, attr) => `<span class="cp-chip cp-fin cp-fin-${f || "venda"}" ${attr || ""}>${FIN[f || "venda"][0]} ${FIN_CURTO[f || "venda"]}${cli ? " · " + esc(cli) : ""}</span>`;
/* pop-up de escolha da finalidade (obrigatório) */
function escolherFinalidade(atual, cliAtual, titulo){
  return new Promise(res => {
    const ov = document.createElement("div"); ov.className = "overlay";
    ov.innerHTML = `<div class="sheet" role="dialog" aria-label="Finalidade do PIX">
      <h3 style="margin:0 0 4px;font-size:19px">${titulo || "Este PIX foi para quê?"}</h3>
      <p style="margin:0 0 12px;color:var(--muted);font-size:13.5px">Escolha certo para não misturar na conferência.</p>
      <div class="cp-fins">${Object.keys(FIN).map(k => `<button type="button" class="cp-finbtn ${k === atual ? "on" : ""}" data-fin="${k}"><span class="e">${FIN[k][0]}</span><span><b>${FIN[k][1]}</b><small>${k === "venda" ? "Produto vendido no caixa (aparece no LinksBig)" : k === "baixa" ? "Cliente pagando conta a prazo" : "Recarga de celular paga no PIX"}</small></span></button>`).join("")}</div>
      <div id="finCli" class="cp-f" style="display:${atual === "baixa" ? "grid" : "none"};margin-top:12px"><label class="w">Nome do cliente da conta *<input id="finCliIn" value="${esc(cliAtual || "")}" placeholder="Como está no cadastro do Linx" autocomplete="off"></label></div>
      <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="finNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="finOk" style="font-size:15px;padding:12px" ${atual ? "" : "disabled"}>Continuar</button></div>
    </div>`;
    document.body.appendChild(ov);
    let sel = atual || null; const q = x => ov.querySelector(x);
    ov.querySelectorAll("[data-fin]").forEach(b => b.onclick = () => { sel = b.dataset.fin; ov.querySelectorAll("[data-fin]").forEach(o => o.classList.toggle("on", o === b));
      q("#finCli").style.display = sel === "baixa" ? "grid" : "none"; q("#finOk").disabled = false; if (sel === "baixa") q("#finCliIn").focus(); });
    q("#finNo").onclick = () => { ov.remove(); res(null); };
    q("#finOk").onclick = () => { const cli = q("#finCliIn").value.trim();
      if (sel === "baixa" && cli.length < 3){ toast("Informe o nome do cliente da conta."); q("#finCliIn").focus(); return; }
      ov.remove(); res({ finalidade: sel, cliente: sel === "baixa" ? cli : "" }); };
  });
}
const chipRev = () => `<span class="cp-chip cp-rev">${ICK}Revisado pelo gerente</span>`;
const dhBR = t => { if (!t) return ""; const d = new Date(t); return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) + " " + d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); };
const CAMPO = { valor: "Valor", data: "Data", hora: "Hora", lanc: "Nº da venda", pagador: "Pagador", finalidade: "Tipo", cliente: "Cliente" };
const corTxt = (cor, atual) => Object.keys(cor || {}).map(k => `${CAMPO[k] || k}: <s>${esc(k === "valor" ? money(+cor[k]) : k === "data" ? dBR(cor[k]) : k === "hora" ? String(cor[k] || "").slice(0, 5) : k === "finalidade" ? FIN_CURTO[cor[k]] || cor[k] : cor[k])}</s> → ${esc(k === "valor" ? money(+atual[k]) : k === "data" ? dBR(atual[k]) : k === "hora" ? String(atual[k] || "").slice(0, 5) : k === "finalidade" ? FIN_CURTO[atual[k]] || atual[k] : atual[k])}`).join("<br>");
async function verImagem(id){
  const z = document.createElement("div"); z.className = "cp-zoom"; z.innerHTML = '<span class="cp-spin"></span>'; z.onclick = () => z.remove(); document.body.appendChild(z);
  try{ const r = await rpc("comp_imagem", { p_token: SESSION.token, p_id: id }); z.innerHTML = r ? `<img src="data:image/jpeg;base64,${r}" alt="Comprovante">` : '<p style="color:#fff">Foto não disponível. As fotos ficam guardadas por 60 dias; os dados do comprovante continuam salvos.</p>'; }
  catch(e){ z.innerHTML = `<p style="color:#fff">${esc(msgErro(e))}</p>`; }
}

async function carregarMeus(){
  const box = $("cpMeus");
  try{
    const l = await rpc("comp_meus", { p_token: SESSION.token, p_limite: 40 }) || [];
    if (!l.length){ box.innerHTML = "<p>Você ainda não enviou comprovantes.</p>"; return; }
    const nRev = l.filter(c => c.revisado_em).length, nPend = l.filter(c => !c.revisado_em && PEND(c.status)).length;
    box.innerHTML = (nRev || nPend ? `<div class="cp-banner">${ESC_ESCUDO}<div>${nRev ? `O gerente revisou <b>${nRev} comprovante${nRev > 1 ? "s" : ""}</b> seu${nRev > 1 ? "s" : ""}.` : ""}${nPend ? ` ${nPend} pendência${nPend > 1 ? "s" : ""} em análise.` : ""}</div></div>` : "") +
      l.map(c => `<div class="cp-item" style="align-items:flex-start"><button class="cp-th" data-img="${c.id}" aria-label="Ver comprovante">🧾</button><div class="g"><span class="v">${money(c.valor)}</span>
      <small>${dBR(c.data)} ${esc(String(c.hora).slice(0, 5))}${c.pagador ? " · " + esc(c.pagador) : ""}${c.lanc ? " · venda " + esc(c.lanc) : ""}</small>
      <div style="margin-top:5px">${chipFin(c.finalidade, c.cliente, c.revisado_em ? "" : `data-fin-id="${c.id}" role="button" title="Trocar tipo"`)}</div>
      ${c.revisado_em ? `<div style="margin-top:6px">${chipRev()}</div><div class="cp-revinfo">${PEND(c.status) ? `Pendência resolvida: <s>${esc(c.status)}</s><br>` : ""}${c.correcao && Object.keys(c.correcao).length ? corTxt(c.correcao, c) + "<br>" : ""}${c.nota_gerente ? `<b>Gerente:</b> ${esc(c.nota_gerente)}<br>` : ""}<span style="color:var(--muted)">Revisado em ${dhBR(c.revisado_em)}</span></div>` : ""}</div>
      ${c.revisado_em ? "" : c.status ? `<span class="cp-chip ${ST_COR(c.status)}">${esc(c.status)}</span>` : `<button class="mini" data-del="${c.id}">Excluir</button>`}</div>`).join("");
    box.querySelectorAll("[data-img]").forEach(b => b.onclick = () => verImagem(+b.dataset.img));
    box.querySelectorAll("[data-fin-id]").forEach(b => b.onclick = async () => { const c = l.find(x => x.id === +b.dataset.finId);
      const f = await escolherFinalidade(c.finalidade || "venda", c.cliente, "Trocar tipo do PIX"); if (!f) return;
      try{ await rpc("comp_finalidade", { p_token: SESSION.token, p_id: c.id, p_finalidade: f.finalidade, p_cliente: f.cliente }); toast("Tipo alterado."); carregarMeus(); }catch(e){ toast(msgErro(e)); } });
    box.querySelectorAll("[data-del]").forEach(b => b.onclick = () => confirmBox("Excluir este comprovante?", async () => {
      try{ await rpc("comp_excluir", { p_token: SESSION.token, p_id: +b.dataset.del }); carregarMeus(); }catch(e){ toast(msgErro(e)); } }));
  }catch(e){ if (!sessaoErro(e)) box.innerHTML = `<p>${esc(msgErro(e))}</p>`; }
}

/* ---------- gerente ---------- */
let LISTA = [], ARQ = {}, RES = null, FILTRO = null, SOPEND = false, RES_INFO = null, RECENTES = []; const ROWS = {};
/* resultado da conciliação fica salvo no banco, por dia */
function resParaSalvar(R){
  const idx = new Map(R.cps.map((c, i) => [c, i]));
  return JSON.parse(JSON.stringify({ data: R.data, s: R.s, bp: R.bp, rp: R.rp, cps: R.cps, LEIT: R.LEIT, cart: R.cart || [], rc: R.rc || [] },
    (k, v) => k === "comprovantes" && Array.isArray(v) ? v.map(c => idx.has(c) ? { __c: idx.get(c) } : c) : v));
}
function resDoBanco(o){
  const R = o; R.s.forEach(q => q.comprovantes = (q.comprovantes || []).map(x => x && x.__c != null ? R.cps[x.__c] : x)); return R;
}
async function carregaConc(d){
  try{
    const r = await rpc("conc_obter", { p_token: SESSION.token, p_data: d }); RECENTES = (r && r.recentes) || [];
    if (r && r.resultado){ RES = resDoBanco(r.resultado); RES_INFO = { por: r.feito_por, em: r.feito_em }; FILTRO = null; desenharRes(); return; }
  }catch(e){ RECENTES = []; }
  if (!RES || RES.data !== d){ RES = null; RES_INFO = null; }
  if (!RES) semConc(d);
}
function semConc(d){
  const outras = RECENTES.filter(x => x !== d).slice(0, 5);
  $("cpaRes").innerHTML = `<div class="cp-conc"><b>Ainda não há conciliação do dia ${dBR(d)}.</b>${outras.length ? `<span>Conciliações salvas: ${outras.map(x => `<button type="button" data-cd="${x}">${dBR(x)}</button>`).join("")}</span>` : ""}</div>`;
  $("cpaRes").querySelectorAll("[data-cd]").forEach(b => b.onclick = () => { $("cpaData").value = b.dataset.cd; carregarAdmin(); });
}
const ckBtn = c => `<button type="button" class="cp-ck ${c && c.conferido_em ? "on" : ""}" data-ck="${c ? c.id : ""}" aria-label="Conferido" title="${c && c.conferido_em ? "Conferido por " + esc(c.conferido_por || "") + " em " + dhBR(c.conferido_em) : "Marcar como conferido"}">${ICK}</button>`;
async function conferir(id, onde){
  const alvos = [...new Set([ROWS[id], LISTA.find(x => x.id === id)].filter(Boolean))], c = alvos[0]; if (!c) return;
  const novo = !c.conferido_em, ant = { conferido_em: c.conferido_em, conferido_por: c.conferido_por };
  const poe = o => { alvos.forEach(x => Object.assign(x, o)); desenharAdmin(); if (RES) desenharRes(); };
  poe({ conferido_em: novo ? new Date().toISOString() : null, conferido_por: novo ? (SESSION.nome || "") : null });
  try{ const r = await rpc("comp_conferir", { p_token: SESSION.token, p_id: id, p_ok: novo }); poe({ conferido_em: r.conferido_em, conferido_por: r.conferido_por }); }
  catch(e){ poe(ant); toast(msgErro(e)); }
}
async function carregarAdmin(){
  const box = $("cpaLista"); box.innerHTML = '<p><span class="cp-spin"></span> Carregando…</p>';
  try{
    const d = $("cpaData").value;
    LISTA = await rpc("comp_listar", { p_token: SESSION.token, p_inicio: d, p_fim: d }) || []; LISTA.forEach(c => ROWS[c.id] = c);
    const lojas = [...new Set(LISTA.map(c => c.loja))].sort(), at = $("cpaLoja").value;
    $("cpaLoja").innerHTML = '<option value="">Todas as lojas</option>' + lojas.map(l => `<option ${l === at ? "selected" : ""}>${esc(l)}</option>`).join("");
    desenharAdmin();
    carregaConc(d);
  }catch(e){ if (!sessaoErro(e)) box.innerHTML = `<p>${esc(msgErro(e))}</p>`; }
}
function desenharAdmin(){
  const loja = $("cpaLoja").value, l0 = LISTA.filter(c => !loja || c.loja === loja);
  if (!l0.length){ $("cpaLista").innerHTML = "<p>Nenhum comprovante neste dia.</p>"; return; }
  const nP = l0.filter(c => PEND(c.status) && !c.revisado_em).length, nR = l0.filter(c => c.revisado_em).length, nC = l0.filter(c => c.conferido_em).length;
  const l = SOPEND === "c" ? l0.filter(c => !c.conferido_em) : SOPEND ? l0.filter(c => PEND(c.status) && !c.revisado_em) : l0;
  $("cpaLista").innerHTML = `<p style="margin:8px 0 0">${l0.length} comprovantes · ${money(l0.reduce((t, c) => t + +c.valor, 0))}</p>
    <div class="cp-fil"><button type="button" data-sp="0" class="${SOPEND ? "" : "on"}">Todos</button><button type="button" data-sp="c" class="${SOPEND === "c" ? "on" : ""}">A conferir (${l0.length - nC})</button><button type="button" data-sp="1" class="${SOPEND === true ? "on" : ""}">Pendências abertas (${nP})</button><span class="cp-ckc">${ICK}${nC} de ${l0.length} conferidos</span>${nR ? `<span class="cp-chip cp-rev" style="align-self:center">${ICK}${nR} revisado${nR > 1 ? "s" : ""}</span>` : ""}</div>
    ${l.length ? `<div class="cp-tw"><table><thead><tr><th title="Conferido">✓</th><th></th><th>Hora</th><th class="cp-n">Valor</th><th>Colaborador</th><th>Pagador</th><th>Situação</th></tr></thead><tbody>` +
    l.map(c => `<tr class="${c.conferido_em ? "cp-feito" : ""}"><td>${ckBtn(c)}</td><td><button class="cp-th" data-img="${c.id}">🧾</button><br><button type="button" class="cp-btnrev ${c.revisado_em ? "on" : ""}" data-rev="${c.id}" style="margin-top:6px">${c.revisado_em ? "Editar" : "Revisar"}</button></td><td>${esc(String(c.hora).slice(0, 5))}</td><td class="cp-n">${money(+c.valor)}</td><td>${esc(c.colaborador)}<br><small style="color:var(--muted)">${esc(c.loja)}</small><div style="margin-top:4px">${chipFin(c.finalidade, c.cliente)}</div></td><td>${esc(c.pagador || "")}${c.lanc ? `<br><small style="color:var(--muted)">venda ${esc(c.lanc)}</small>` : ""}</td>
      <td>${c.status ? `<span class="cp-chip ${ST_COR(c.status)}">${esc(c.status)}</span>` : ""}${c.revisado_em ? " " + chipRev() : ""}${c.nota_gerente ? `<br><small style="color:var(--muted)">${esc(c.nota_gerente)}</small>` : ""}${c.lido_por === "manual" ? ' <span class="cp-chip cp-warn">digitado</span>' : (c.editado && c.editado.length ? ` <span class="cp-chip cp-warn">alterou ${esc(c.editado.join(", "))}</span>` : "")}${c.lido && c.lido.incompleto && c.lido.incompleto.length ? ' <span class="cp-chip cp-warn">incompleto</span>' : ""}</td></tr>`).join("") + "</tbody></table></div>" : `<p>${SOPEND === "c" ? "Tudo conferido. 👏" : "Nenhuma pendência aberta. 👏"}</p>`}`;
  $("cpaLista").querySelectorAll("[data-img]").forEach(b => b.onclick = () => verImagem(+b.dataset.img));
  $("cpaLista").querySelectorAll("[data-sp]").forEach(b => b.onclick = () => { SOPEND = b.dataset.sp === "1" ? true : b.dataset.sp === "c" ? "c" : false; desenharAdmin(); });
  $("cpaLista").querySelectorAll("[data-ck]").forEach(b => b.onclick = () => conferir(+b.dataset.ck));
  $("cpaLista").querySelectorAll("[data-rev]").forEach(b => b.onclick = () => revisar(+b.dataset.rev));
}

$("cpaFiles").onchange = async e => {
  if (typeof XLSX === "undefined") await loadScript(XLSX_URL);
  const nao = [];
  for (const f of e.target.files){ try{ const rows = ENG.rowsOf(XLSX, new Uint8Array(await f.arrayBuffer())), k = ENG.detect(rows); if (k) ARQ[k] = { nome: f.name, rows }; else nao.push(f.name); }catch(_){ nao.push(f.name); } }
  e.target.value = ""; slots(); if (nao.length) toast("Não reconheci: " + nao.join(", "));
};
function slots(){
  $("cpaSlots").innerHTML = [["sistema", "LinksBig"], ["itau", "Extrato Itaú"], ["rede", "Relatório Rede"]].map(([k, t]) => `<div class="cp-slot ${ARQ[k] ? "ok" : ""}"><b>${t}:</b> ${ARQ[k] ? "✓ " + esc(ARQ[k].nome) : "falta"}</div>`).join("");
  $("cpaCruzar").disabled = !(ARQ.sistema && ARQ.itau && ARQ.rede);
}
slots();
$("cpaCruzar").onclick = async () => {
  try{
    RES = ENG.conciliar({ sis: ARQ.sistema.rows, itau: ARQ.itau.rows, rede: ARQ.rede.rows });
    const cps = (await rpc("comp_listar", { p_token: SESSION.token, p_inicio: RES.data, p_fim: RES.data }) || []).map(c => (ROWS[c.id] = c, {
      id: c.id, vendedorNome: c.colaborador, loja: lojaRel(c.loja), lojaApp: c.loja, valor: +c.valor, data: String(c.data).slice(0, 10), hora: String(c.hora).slice(0, 8),
      pagador: c.pagador, e2e: c.e2e, lanc: c.lanc, hash: c.hash, finalidade: c.finalidade || "venda", cliente: c.cliente, criadoEm: Date.parse(c.criado_em) || 0, recebedorDoc: c.lido && c.lido.recebedorDoc,
      alertas: [ ...(c.lido_por === "manual" ? ["Valores digitados pelo colaborador (sem leitura automática)"] : []),
        ...(c.editado && c.editado.length ? ["Colaborador alterou " + c.editado.join(", ") + " (lido: " + c.editado.map(k => k === "valor" ? money(c.lido && c.lido.valor) : (c.lido && c.lido[k])).join(", ") + ")"] : []),
        ...(c.lido && c.lido.situacao ? ["Comprovante parece " + c.lido.situacao] : []),
        ...(c.lido && c.lido.incompleto && c.lido.incompleto.length ? ["Comprovante incompleto (sem " + c.lido.incompleto.join(" e sem ") + "): conferir"] : []) ] }));
    RES.cps = ENG.cruzarComprovantes(RES, cps); FILTRO = null; RES_INFO = { por: SESSION.nome, em: new Date().toISOString(), agora: true }; desenharRes();
    try{ await rpc("conc_salvar", { p_token: SESSION.token, p_data: RES.data, p_resultado: resParaSalvar(RES) }); RES_INFO.salvo = true; }
    catch(e){ RES_INFO.erro = msgErro(e); }
    if ($("cpaData").value !== RES.data){ const R = RES, I = RES_INFO; $("cpaData").value = R.data; await carregarAdmin(); RES = R; RES_INFO = I; }
    desenharRes();
    try{ await rpc("comp_salvar_status", { p_token: SESSION.token, p_itens: RES.cps.map(c => ({ id: c.id, status: c.status, obs: c.obs.join(". ") })) }); }catch(e){ toast("Cruzamento feito, mas não consegui salvar a situação: " + msgErro(e)); }
  }catch(e){ console.error(e); toast("Erro ao cruzar: " + e.message); }
};
function desenharRes(){
  const s = RES.s, cps = RES.cps, cnt = {}; cps.forEach(c => cnt[c.status] = (cnt[c.status] || 0) + 1);
  const ord = ["OK", "OK · BAIXA EM CONTA", "OK · RECARGA", "OK COM OBSERVAÇÃO", "SEM PIX NO BANCO", "DUPLICADO", "VALOR MENOR QUE A VENDA", "VALOR MAIOR QUE A VENDA", "PIX SEM VENDA NO SISTEMA", "CONFERIR: PIX LIGADO A VENDA", "FORA DO DIA IMPORTADO"];
  const lista = cps.filter(c => !FILTRO || c.status === FILTRO).sort((a, b) => PEND(b.status) - PEND(a.status) || a.hora.localeCompare(b.hora));
  const tot = f => cps.filter(c => (c.finalidade || "venda") === f && c.status !== "DUPLICADO"), sumF = f => tot(f).reduce((t, c) => t + c.valor, 0);
  const usados = new Set(cps.filter(c => c.pix).map(c => c.pix.src + c.pix.j));
  const soltos = RES.bp.map((x, j) => ({ src: "I", j, fonte: "Itaú", hora: "~" + ENG.hm(x.est), nome: x.nome, valor: x.valor, vendas: x.vendas }))
    .concat(RES.rp.map((x, j) => ({ src: "R", j, fonte: "Rede " + x.loja, hora: ENG.hm(x.min), nome: "Maquininha " + x.maq, valor: x.v, vendas: x.vendas })))
    .filter(x => !x.vendas.length && !usados.has(x.src + x.j) && x.valor > 0);
  RES.soltos = soltos;
  const vtxt = c => c.vendas.map(i => `${s[i].loja} · ${s[i].lanc} · ${ENG.hm(s[i].min)} · ${money(s[i].valor)}`).join(" + ");
  const prob = s.filter(q => !q.status.startsWith("OK"));
  const info = RES_INFO ? `<div class="cp-conc ok"><b>Conciliação de ${dBR(RES.data)}</b><span>${RES_INFO.agora ? "Feita agora" : "Feita em " + dhBR(RES_INFO.em)}${RES_INFO.por ? " por " + esc(primeiroNomeCp(RES_INFO.por)) : ""}${RES_INFO.erro ? " · <b style='color:var(--red)'>não consegui salvar: " + esc(RES_INFO.erro) + "</b>" : RES_INFO.agora && !RES_INFO.salvo ? " · salvando…" : " · fica salva aqui"}. Para refazer, anexe os 3 arquivos de novo.</span></div>` : "";
  $("cpaRes").innerHTML = info + `<h3 style="margin:16px 0 4px">Dia ${dBR(RES.data)}: ${cps.length} comprovantes</h3>
    <div class="cp-sum">${["venda", "baixa", "recarga"].map(f => `<div><span>${FIN[f][0]} ${FIN_CURTO[f]} (${tot(f).length})</span><b>${money(sumF(f))}</b></div>`).join("")}</div>
    <div class="cp-tiles">${ord.filter(k => cnt[k]).map(k => `<button class="cp-tile ${FILTRO === k ? "on" : ""}" data-f="${k}"><b>${cnt[k]}</b><span>${k}</span></button>`).join("")}</div>
    ${cps.length ? `<div class="cp-tw"><table><thead><tr><th title="Conferido">✓</th><th>Situação</th><th>Colaborador</th><th>Hora</th><th class="cp-n">Valor</th><th>PIX no banco</th><th>Venda</th><th>Observação</th><th></th></tr></thead><tbody>${lista.map(c => `<tr class="${ROWS[c.id] && ROWS[c.id].conferido_em ? "cp-feito" : ""}"><td>${ROWS[c.id] ? ckBtn(ROWS[c.id]) : ""}</td>
      <td><span class="cp-chip ${ST_COR(c.status)}">${esc(c.status)}</span></td><td>${esc(c.vendedorNome)}<br><small style="color:var(--muted)">${esc(c.lojaApp || c.loja)}</small></td><td>${esc(c.hora.slice(0, 5))}</td><td class="cp-n">${money(c.valor)}<br>${chipFin(c.finalidade, c.cliente)}</td>
      <td>${c.pixInfo ? esc(c.pixInfo.fonte + " " + c.pixInfo.hora) + "<br>" + esc(c.pixInfo.nome) : "—"}</td><td>${esc(vtxt(c)) || "—"}</td><td>${esc(c.obs.join(". "))}${ROWS[c.id] && ROWS[c.id].revisado_em ? "<br>" + chipRev() : ""}</td><td><button type="button" class="cp-btnrev ${ROWS[c.id] && ROWS[c.id].revisado_em ? "on" : ""}" data-rev="${c.id}">${ROWS[c.id] && ROWS[c.id].revisado_em ? "Editar" : "Revisar"}</button></td></tr>`).join("")}</tbody></table></div>` : "<p>Nenhum comprovante enviado para esse dia.</p>"}
    <h3 style="margin:16px 0 4px">PIX no banco sem venda e sem comprovante: ${soltos.length}${soltos.length ? " · " + money(soltos.reduce((t, x) => t + x.valor, 0)) : ""}</h3>
    <p>Normalmente é baixa em conta ou recarga que ninguém anexou.</p>
    ${soltos.length ? `<div class="cp-tw"><table><thead><tr><th>Banco</th><th>Hora</th><th>Pagador</th><th class="cp-n">Valor</th></tr></thead><tbody>${soltos.sort((a, b) => a.hora.replace("~", "").localeCompare(b.hora.replace("~", ""))).map(x => `<tr><td>${esc(x.fonte)}</td><td>${esc(x.hora)}</td><td>${esc(x.nome || "")}</td><td class="cp-n">${money(x.valor)}</td></tr>`).join("")}</tbody></table></div>` : ""}
    <h3 style="margin:16px 0 4px">Vendas PIX que precisam de atenção: ${prob.length}</h3>
    <p>${s.length} vendas PIX (${money(s.reduce((t, q) => t + q.valor, 0))}). ${s.filter(q => q.valor > 0 && !q.comprovantes.length).length} sem comprovante anexado.</p>
    <div class="cp-tw"><table><thead><tr><th>Loja</th><th>Hora</th><th>Venda</th><th class="cp-n">Valor</th><th>Situação no banco</th><th>Comprovante</th></tr></thead><tbody>${prob.sort((a, b) => a.loja.localeCompare(b.loja) || a.min - b.min).map(q => `<tr>
      <td>${esc(q.loja)}</td><td>${ENG.hms(q.min)}</td><td>${q.lanc}</td><td class="cp-n">${money(q.valor)}</td><td><span class="cp-chip ${ST_COR(q.status.replace("PAGO A MENOS", "MENOR"))}">${esc(q.status)}</span></td>
      <td>${q.comprovantes.length ? q.comprovantes.map(c => esc(c.vendedorNome + " (" + money(c.valor) + ")")).join("; ") : "nenhum"}</td></tr>`).join("")}</tbody></table></div>
    ${secaoCartoes()}
    <div class="row"><button class="bigbtn btn-ghost" id="cpaExcel" style="font-size:15px;padding:12px">Baixar Excel</button></div>`;
  $("cpaRes").querySelectorAll("[data-f]").forEach(b => b.onclick = () => { FILTRO = FILTRO === b.dataset.f ? null : b.dataset.f; desenharRes(); });
  $("cpaRes").querySelectorAll("[data-rev]").forEach(b => b.onclick = () => revisar(+b.dataset.rev));
  $("cpaRes").querySelectorAll("[data-ck]").forEach(b => b.onclick = () => conferir(+b.dataset.ck));
  $("cpaExcel").onclick = excel;
}
function secaoCartoes(){
  const cart = RES.cart || [], rc = RES.rc || [];
  if (!cart.length && !rc.length) return `<h3 style="margin:18px 0 4px">💳 Cartões (crédito e débito)</h3><p>Nenhuma venda no cartão nos relatórios deste dia.</p>`;
  const soma = a => a.reduce((t, x) => t + (x.valor ?? x.v), 0);
  const sisC = cart.filter(x => x.mod === 'credito'), sisD = cart.filter(x => x.mod === 'debito'), sisX = cart.filter(x => x.mod === 'cartao');
  const redC = rc.filter(x => x.tipo === 'credito'), redD = rc.filter(x => x.tipo === 'debito');
  const prob = cart.filter(x => !x.status.startsWith("OK")), solto = rc.filter(t => !(t.vendas || []).length);
  const linha = (t, a, b) => { const d = Math.round((soma(b) - soma(a)) * 100) / 100;
    return `<div><span>${t}</span><b>${money(soma(a))}</b><small>Maquininha: ${money(soma(b))}${Math.abs(d) > 0.009 ? ` · <em style="color:var(--red);font-style:normal">dif. ${money(d)}</em>` : " · ✓"}</small></div>`; };
  return `<h3 style="margin:18px 0 4px">💳 Cartões (crédito e débito)</h3>
    <p>${cart.length} vendas no cartão no sistema · ${rc.length} transações de cartão na maquininha Rede.</p>
    <div class="cp-sum cp-sum2">${linha("Crédito (" + sisC.length + ")", sisC, redC)}${linha("Débito (" + sisD.length + ")", sisD, redD)}${sisX.length ? `<div><span>Cartão sem tipo (${sisX.length})</span><b>${money(soma(sisX))}</b></div>` : ""}</div>
    <h3 style="margin:14px 0 4px;font-size:15px">Vendas no cartão que precisam de atenção: ${prob.length}</h3>
    ${prob.length ? `<div class="cp-tw"><table><thead><tr><th>Loja</th><th>Hora</th><th>Venda</th><th>Forma no sistema</th><th class="cp-n">Valor</th><th>Situação</th><th>Na maquininha</th></tr></thead><tbody>${prob.sort((a, b) => a.loja.localeCompare(b.loja) || a.min - b.min).map(q => { const t = q.ref != null ? rc[q.ref] : null;
      return `<tr><td>${esc(q.loja)}</td><td>${ENG.hms(q.min)}</td><td>${q.lanc}</td><td>${esc(q.forma)}</td><td class="cp-n">${money(q.valor)}</td><td><span class="cp-chip ${/^CONFERIR/.test(q.status) ? "cp-warn" : "cp-bad"}">${esc(q.status)}</span></td><td>${t ? esc((t.tipo === "credito" ? "Crédito" : "Débito") + " · " + ENG.hm(t.min) + " · " + money(t.v) + " · maq. " + t.maq) : "—"}</td></tr>`; }).join("")}</tbody></table></div>` : `<p>Tudo certo com os cartões. 👏</p>`}
    ${solto.length ? `<h3 style="margin:14px 0 4px;font-size:15px">Cartão na maquininha sem venda no sistema: ${solto.length} · ${money(soma(solto))}</h3>
      <div class="cp-tw"><table><thead><tr><th>Loja</th><th>Hora</th><th>Tipo</th><th>Maquininha</th><th class="cp-n">Valor</th></tr></thead><tbody>${solto.sort((a, b) => a.loja.localeCompare(b.loja) || a.min - b.min).map(t => `<tr><td>${esc(t.loja)}</td><td>${ENG.hm(t.min)}</td><td>${t.tipo === "credito" ? "Crédito" : "Débito"}</td><td>${esc(t.maq)}</td><td class="cp-n">${money(t.v)}</td></tr>`).join("")}</tbody></table></div>` : ""}`;
}
function revisar(id){
  const c = ROWS[id]; if (!c) return;
  const ov = document.createElement("div"); ov.className = "overlay"; const h5 = String(c.hora || "").slice(0, 5);
  ov.innerHTML = `<div class="sheet" role="dialog" aria-label="Revisar comprovante">
    <h3 style="margin:0 0 2px;font-size:19px">Revisar comprovante</h3>
    <p style="margin:0 0 10px;color:var(--muted);font-size:13.5px">${esc(c.colaborador)} · ${esc(c.loja)}${c.status ? ` · <span class="cp-chip ${ST_COR(c.status)}">${esc(c.status)}</span>` : ""}</p>
    ${c.obs ? `<div class="cp-msg" style="margin:0 0 10px">${esc(c.obs)}</div>` : ""}
    <div class="cp-f">
      <label>Valor (R$)<input id="rvValor" inputmode="decimal" value="${(+c.valor).toFixed(2).replace(".", ",")}"></label>
      <label>Nº da venda<input id="rvLanc" inputmode="numeric" value="${esc(c.lanc || "")}"></label>
      <label>Data<input id="rvData" type="date" value="${esc(String(c.data).slice(0, 10))}"></label>
      <label>Hora<input id="rvHora" type="time" value="${esc(h5)}"></label>
      <label>Tipo do PIX<select id="rvFin">${Object.keys(FIN).map(k => `<option value="${k}" ${k === (c.finalidade || "venda") ? "selected" : ""}>${FIN[k][0]} ${FIN_CURTO[k]}</option>`).join("")}</select></label>
      <label id="rvCliL" style="display:${c.finalidade === "baixa" ? "flex" : "none"}">Cliente da conta<input id="rvCli" value="${esc(c.cliente || "")}"></label>
      <label class="w">Pagador<input id="rvPag" value="${esc(c.pagador || "")}"></label>
      <label class="w">Recado para o colaborador (opcional)<textarea id="rvNota" maxlength="300" placeholder="Ex.: PIX localizado no extrato da Rede, tudo certo.">${esc(c.nota_gerente || "")}</textarea></label>
    </div>
    <label class="cp-chk"><input type="checkbox" id="rvOk" ${c.revisado_em || !c.revisado_por ? "checked" : ""}><span>Revisado pelo gerente<small>${c.revisado_em ? `Marcado em ${dhBR(c.revisado_em)} por ${esc(c.revisado_por || "")}` : "O colaborador passa a ver este comprovante como revisado."}</small></span></label>
    <div class="row" style="margin-top:14px"><button class="bigbtn btn-ghost" id="rvNo" style="font-size:15px;padding:12px">Cancelar</button><button class="bigbtn btn-red" id="rvSim" style="font-size:15px;padding:12px">Salvar</button></div>
  </div>`;
  document.body.appendChild(ov);
  ov.onclick = e => { if (e.target === ov) ov.remove(); };
  ov.querySelector("#rvNo").onclick = () => ov.remove();
  ov.querySelector("#rvFin").onchange = e => { ov.querySelector("#rvCliL").style.display = e.target.value === "baixa" ? "flex" : "none"; };
  ov.querySelector("#rvSim").onclick = async () => {
    const q = s => ov.querySelector(s).value.trim(), v = parseFloat(q("#rvValor").replace(/\./g, "").replace(",", "."));
    if (!(v > 0)) { toast("Valor inválido."); return; }
    const novo = { valor: Math.round(v * 100) / 100, lanc: q("#rvLanc"), data: q("#rvData"), hora: q("#rvHora"), pagador: q("#rvPag") }, dados = {};
    if (novo.valor !== +c.valor) dados.valor = novo.valor;
    if (novo.lanc !== (c.lanc || "")) dados.lanc = novo.lanc;
    if (novo.data && novo.data !== String(c.data).slice(0, 10)) dados.data = novo.data;
    if (novo.hora && novo.hora !== h5) dados.hora = novo.hora;
    if (novo.pagador !== (c.pagador || "")) dados.pagador = novo.pagador;
    const fin = q("#rvFin"), cli = fin === "baixa" ? q("#rvCli") : "";
    if (fin === "baixa" && cli.length < 3) { toast("Informe o nome do cliente da conta."); return; }
    if (fin !== (c.finalidade || "venda")) dados.finalidade = fin;
    if (cli !== (c.cliente || "")) dados.cliente = cli;
    const b = ov.querySelector("#rvSim"); b.disabled = true; b.innerHTML = '<span class="cp-spin"></span>';
    try{
      const r = await rpc("comp_revisar", { p_token: SESSION.token, p_id: id, p_revisado: ov.querySelector("#rvOk").checked, p_nota: q("#rvNota"), p_dados: dados });
      Object.assign(c, r); ov.remove(); toast(r.revisado_em ? "Marcado como revisado." : "Alterações salvas.");
      const i = LISTA.findIndex(x => x.id === id); if (i >= 0) LISTA[i] = c;
      desenharAdmin(); if (RES) desenharRes();
    }catch(e){ b.disabled = false; b.textContent = "Salvar"; toast(msgErro(e)); }
  };
}
function excel(){
  const s = RES.s, wb = XLSX.utils.book_new(), add = (n, r) => XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(r), n);
  add("Comprovantes", [["Situação", "Tipo", "Cliente (baixa)", "Colaborador", "Loja", "Data", "Hora", "Valor", "Pagador", "ID transação", "PIX encontrado", "Hora do PIX", "Pagador no banco", "Linha extrato", "Venda(s)", "Observação"],
    ...RES.cps.map(c => [c.status, FIN_CURTO[c.finalidade || "venda"], c.cliente || "", c.vendedorNome, c.lojaApp || c.loja, dBR(c.data), c.hora, c.valor, c.pagador, c.e2e, c.pixInfo ? c.pixInfo.fonte : "", c.pixInfo ? c.pixInfo.hora : "", c.pixInfo ? c.pixInfo.nome : "", c.pixInfo ? c.pixInfo.linha : "", c.vendas.map(i => s[i].lanc).join(" + "), c.obs.join(". ")])]);
  add("Vendas PIX", [["Loja", "Hora", "Nº venda", "Tipo", "Valor", "Situação no banco", "Diferença", "Comprovante"], ...s.map(q => [q.loja, ENG.hms(q.min), q.lanc, q.tipo, q.valor, q.status, q.dif, q.comprovantes.map(c => c.vendedorNome + " " + money(c.valor) + " " + c.status).join("; ")])]);
  add("Cartões", [["Loja", "Hora", "Nº venda", "Forma", "Valor", "Situação", "Maquininha", "Tipo na maquininha", "Hora na maquininha", "Valor na maquininha"], ...(RES.cart || []).map(q => { const t = q.ref != null ? RES.rc[q.ref] : null; return [q.loja, ENG.hms(q.min), q.lanc, q.forma, q.valor, q.status, t ? t.maq : "", t ? t.tipo : "", t ? ENG.hm(t.min) : "", t ? t.v : ""]; }),
    ...(RES.rc || []).filter(t => !(t.vendas || []).length).map(t => [t.loja, ENG.hm(t.min), "", "", "", "CARTÃO SEM VENDA NO SISTEMA", t.maq, t.tipo, ENG.hm(t.min), t.v])]);
  add("PIX sem venda e comprov.", [["Banco", "Hora", "Pagador", "Valor"], ...(RES.soltos || []).map(x => [x.fonte, x.hora, x.nome, x.valor])]);
  add("Conferência de leitura", [["Arquivo", "Loja", "O que foi lido", "Qtd", "Valor lido", "Esperado", "Situação"], ...RES.LEIT]);
  const out = XLSX.write(wb, { type: "array", bookType: "xlsx" });
  downloadBlob(out, `Comprovantes_${dBR(RES.data).replace(/\//g, "-")}.xlsx`, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
}

window.CP = CP;
})();
