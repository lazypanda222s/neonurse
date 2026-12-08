(function(){
"use strict";
// ---------- utilidades ----------
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const strip = s => String(s || "").replace(/<[^>]+>/g, "");
const store = {
  get(k, d){ try { const v = localStorage.getItem("nn_" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v){ try { localStorage.setItem("nn_" + k, JSON.stringify(v)); } catch {} }
};
const COR = {orange:"#ff8a1f",blue:"#3b9eff",purple:"#b36bff",green:"#2fcb7a",red:"#ff4d4d",yellow:"#f5b82e",teal:"#22c7c7",pink:"#ff5fa2"};
const cor = c => COR[c] || COR.orange;

// ---------- ícones ----------
const P = {
 home:'<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/>',
 pill:'<path d="M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7z"/><path d="m8.5 8.5 7 7"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
 gauge:'<path d="m12 14 4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
 back:'<path d="m15 18-6-6 6-6"/>', chev:'<path d="m9 18 6-6-6-6"/>',
 siren:'<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M5 21h14v-3H5zM12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4"/>',
 monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M6 10h3l2-3 2 6 2-3h3"/>',
 stetho:'<path d="M5 3v5a5 5 0 0 0 10 0V3"/><path d="M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>',
 baby:'<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0"/>',
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
 flask:'<path d="M9 3h6M10 3v6L4.5 19A2 2 0 0 0 6.3 22h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7 15h10"/>',
 syringe:'<path d="m18 2 4 4M16 4l4 4M19 7 9 17l-4 1 1-4L16 4"/><path d="m5 19-3 3M11 9l2 2M8 12l2 2"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
 clipboard:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h6"/>',
 alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
 copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
 refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
 play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
 drop:'<path d="M12 2.7 6.3 8.4a8 8 0 1 0 11.4 0z"/>',
 wind:'<path d="M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2"/>',
 activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
 scale:'<path d="M12 3v18M5 7h14M7 7l-4 8a4 4 0 0 0 8 0zM17 7l-4 8a4 4 0 0 0 8 0z"/>',
 flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.2.3 1.3 1.2 2.4 2.5 2.7z"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 cards:'<rect x="2" y="6" width="14" height="16" rx="2"/><path d="M6 2h14a2 2 0 0 1 2 2v14"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
};
const ic = (n, s=22, extra="") => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${P[n]||P.info}</svg>`;
const icBox = (n, c) => `<div class="ic" style="background:${cor(c)}22;color:${cor(c)}">${ic(n)}</div>`;

// ---------- dados ----------
const FARM = window.FARMACOS, CALCS = window.CALCS, CATS = window.CALC_CATS, ESC = window.ESCALAS, TEMAS = window.TEMAS, AREAS = window.AREAS;
const farm = id => FARM.find(x => x.id === id);
const calc = id => CALCS.find(x => x.id === id);
const esca = id => ESC.find(x => x.id === id);
const tema = id => TEMAS.find(x => x.id === id);
const area = id => AREAS.find(x => x.id === id);
const catOf = id => CATS.find(c => c.id === id) || CATS[0];
const CAT_IC = {med:"pill",inf:"drop",sol:"flask",bh:"scale",ped:"baby",hemo:"heart",resp:"wind",lab:"flask",obs:"heart",nut:"activity",eme:"siren",hmt:"drop",bio:"shield",ges:"users"};
const FCAT = [...new Set(FARM.map(f => f.cat))];
const FCAT_IC = {"Emergência":["siren","red"],"UTI / Vasoativas":["activity","purple"],"Sedação e analgesia":["pill","blue"],"Neurologia e psiquiatria":["activity","teal"],"Cardiovascular":["heart","red"],"Anticoagulantes":["drop","red"],"Hemostasia":["drop","pink"],"Gastrointestinal":["pill","green"],"Corticoides":["pill","yellow"],"Antimicrobianos":["shield","green"],"Endócrino":["drop","yellow"],"Eletrólitos":["flask","teal"],"Obstetrícia":["heart","pink"],"Respiratório":["wind","blue"]};
Object.assign(FCAT_IC, {"Contracepção":["heart","pink"],"Antirretrovirais":["shield","purple"],"Tuberculose e hanseníase":["wind","teal"],"Antiparasitários":["shield","yellow"],"Dermatológicos e tópicos":["drop","orange"],"Vitaminas e suplementos":["pill","green"]});
const fIc = f => FCAT_IC[f.cat] || ["pill","orange"];
const COFEN = window.COFEN_LISTA || [], GUIAS = window.PRESC_GUIAS || [];
const guia = id => GUIAS.find(x => x.id === id);
const COFEN_MAP = {};
COFEN.forEach(s => s.itens.forEach(([nome, uso, fid]) => { if (fid) (COFEN_MAP[fid] = COFEN_MAP[fid] || []).push([s, nome, uso]); }));
const isCofen = id => !!COFEN_MAP[id];
const DOENCAS = window.DOENCAS || [], FMAP = window.FILTRO_MAP || {}, CONTROLE = window.CONTROLE || {}, MED_ADM = window.MED_ADM || {}, RX_EX = window.RX_EX || {};
const DOE_N = Object.fromEntries(DOENCAS);
const FICHAS = window.FICHAS || {}, FONTES = window.FONTES || {};
const DX = window.DX || [], DX_DOM = window.DX_DOM || {}, DX_TIPO = window.DX_TIPO || {};
const DX_ALIAS = window.DX_ALIAS || {}, dxRes = id => DX_ALIAS[id] || id;
const dxById = id => DX.find(x => x.id === dxRes(id));
const DX_BY_NAME = {}; DX.forEach(x => [x.n, ...(x.al||[])].forEach(n => DX_BY_NAME[norm(n)] = x.id));
const uniq = a => [...new Set(a.filter(Boolean))];
const dxFarm = f => uniq([...((window.DX_FARM||{})[f.id]||[]), ...((window.DX_CAT||{})[f.cat]||[])].map(dxRes)).filter(dxById);
const dxDoe = c => uniq([...((FICHAS[c]||{}).enf?.nanda||[]).map(n => DX_BY_NAME[norm(n)]), ...((window.DX_DOE||{})[c]||[])].map(dxRes)).filter(dxById);
const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const NICS = {}, NOCS = {};
const addX = (a, x) => a.concat((x||[]).filter(i => !a.some(j => norm(j) === norm(i))));
(window.NIC||[]).forEach(([n, o, a]) => NICS[slug(n)] = {id:slug(n), n, o, a:addX(a, (window.NIC_X||{})[n])});
(window.NOC||[]).forEach(([n, o, e, ind]) => NOCS[slug(n)] = {id:slug(n), n, o, e, ind:addX(ind, (window.NOC_X||{})[n])});
const nicA = n => NICS[slug(n)] ? `<a class="tg nic" href="#/nic/${slug(n)}">${esc(n)} ›</a>` : `<span class="tg gray">${esc(n)}</span>`;
const nocA = n => NOCS[slug(n)] ? `<a class="tg noc" href="#/noc/${slug(n)}">${esc(n)} ›</a>` : `<span class="tg gray">${esc(n)}</span>`;
const nicNocBlock = (dxIds, extraNic=[]) => {
  const noc = uniq(dxIds.flatMap(i => dxById(i).noc || [])).slice(0, 6), nic = uniq([...extraNic, ...dxIds.flatMap(i => dxById(i).nic || [])]).slice(0, 8);
  return (noc.length ? `<div class="nn-h">Resultados esperados (NOC)</div><div class="tags">${noc.map(nocA).join("")}</div>` : "") + (nic.length ? `<div class="nn-h">Intervenções de enfermagem (NIC)</div><div class="tags">${nic.map(nicA).join("")}</div>` : "");
};
const dxChips = ids => `<div class="tags">${ids.map(i => { const x = dxById(i), tp = DX_TIPO[x.t]; return `<a class="tg dx ${tp[1]}" href="#/dx/${i}">${esc(x.n)} ›</a>`; }).join("")}</div>`;
const fm = id => { const r = FMAP[id] || ["","",""]; return {d: r[0] ? r[0].split(",") : [], g: r[1], i: r[2]}; };
const ESC_IC = {"Neurológico":["activity","purple"],"UTI":["monitor","purple"],"Segurança do paciente":["shield","yellow"],"Neonatologia":["baby","pink"],"Dor":["heart","red"],"Deterioração clínica":["alert","red"],"Centro cirúrgico":["clipboard","blue"],"Obstetrícia":["heart","pink"]};

// ---------- favoritos e recentes ----------
const isFav = k => store.get("fav", []).includes(k);
function toggleFav(k){ const f = store.get("fav", []); const i = f.indexOf(k); if (i >= 0) f.splice(i,1); else f.unshift(k); store.set("fav", f); }
function addRecent(k){ let r = store.get("rec", []).filter(x => x !== k); r.unshift(k); store.set("rec", r.slice(0, 8)); }
function refItem(k){
  const [t, id] = k.split(":");
  if (t === "f"){ const x = farm(id); if (!x) return ""; const [i,c] = fIc(x); return item(`#/farmaco/${id}`, icBox(i,c), x.n, x.cls); }
  if (t === "c"){ const x = calc(id); if (!x) return ""; const ct = catOf(x.cat); return item(`#/calc/${id}`, icBox(CAT_IC[x.cat], ct.cor), x.n, x.d); }
  if (t === "e"){ const x = esca(id); if (!x) return ""; const [i,c] = ESC_IC[x.cat] || ["gauge","orange"]; return item(`#/escala/${id}`, icBox(i,c), x.n, x.d); }
  if (t === "t"){ const x = tema(id); if (!x) return ""; const a = area(x.a); return item(`#/tema/${id}`, icBox(a.ic, a.cor), x.t, x.d); }
  if (t === "p"){ const x = guia(id); if (!x) return ""; return item(`#/presc/${id}`, icBox(x.ic, x.cor), x.t, x.d); }
  if (t === "i"){ const x = NICS[id]; if (!x) return ""; return item(`#/nic/${id}`, icBox("activity","blue"), esc(x.n), "Intervenção (NIC) · " + x.o); }
  if (t === "o"){ const x = NOCS[id]; if (!x) return ""; return item(`#/noc/${id}`, icBox("gauge","green"), esc(x.n), "Resultado esperado (NOC) · " + x.o); }
  if (t === "x"){ const x = dxById(id); if (!x) return ""; return item(`#/dx/${id}`, icBox("clipboard","teal"), esc(x.n), `Diagnóstico de enfermagem · ${DX_TIPO[x.t][0]} · Domínio ${x.d}`); }
  if (t === "d"){ const x = FICHAS[id]; if (!x) return ""; return item(`#/doenca/${id}`, icBox("heart","red"), esc(DOE_N[id]), "Ficha de doença · " + x.sist); }
  return "";
}

// ---------- componentes ----------
const item = (href, icon, t, d, extra="") => `<a class="item" href="${href}">${icon}<div class="tx"><div class="t">${t}</div>${d?`<div class="d">${esc(strip(d))}</div>`:""}${extra}</div><span class="chev">${ic("chev",18)}</span></a>`;
const head = (t, sub, {back=false, right=""}={}) => `<div class="head">${back?`<button class="back" data-back aria-label="Voltar">${ic("back",24)}</button>`:""}<div class="grow"><h1>${t}</h1>${sub?`<div class="sub">${sub}</div>`:""}</div>${right}</div>`;
const searchBox = (id, ph, val="") => `<label class="search">${ic("search")}<input id="${id}" type="search" placeholder="${ph}" value="${esc(val)}" autocomplete="off"></label>`;
const favBtn = k => `<button class="icon-btn ${isFav(k)?"on":""}" data-fav="${k}" aria-label="Favoritar">${ic("star",22, isFav(k)?'fill="currentColor"':"")}</button>`;
const alertBox = (lvl, txt) => `<div class="alert ${lvl==="danger"?"danger":lvl==="warn"?"warn":"info"}">${ic(lvl==="info"?"info":"alert",19)}<div>${txt}</div></div>`;
const chips = (list, on, attr) => `<div class="chips">${list.map(([v,l]) => `<button class="chip ${v===on?"on":""}" ${attr}="${esc(v)}">${esc(l)}</button>`).join("")}</div>`;

// ---------- índice de busca ----------
let INDEX = null;
function buildIndex(){
  INDEX = [];
  FARM.forEach(f => INDEX.push({k:"f:"+f.id, t:f.n, tx:norm([f.n,f.com,f.cls,f.cat,f.ind,f.ad,f.ped,f.dil,f.adm,f.ef,(f.cuid||[]).join(" "),f.ci,fm(f.id).d.map(x => DOE_N[x]).join(" ")].join(" ")), tn:norm(f.n+" "+f.com), g:"Fármacos"}));
  CALCS.forEach(c => INDEX.push({k:"c:"+c.id, t:c.n, tx:norm([c.n,c.d,catOf(c.cat).n,c.f.map(x=>x.l).join(" ")].join(" ")), tn:norm(c.n), g:"Calculadoras"}));
  ESC.forEach(e => INDEX.push({k:"e:"+e.id, t:e.n, tx:norm([e.n,e.d,e.cat].join(" ")), tn:norm(e.n), g:"Escalas"}));
  TEMAS.forEach(t => INDEX.push({k:"t:"+t.id, t:t.t, tx:norm([t.t,t.d,area(t.a).n,JSON.stringify(t.s).replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, " ")].join(" ")), tn:norm(t.t), g:"Biblioteca"}));
  Object.entries(FICHAS).forEach(([c, x]) => INDEX.push({k:"d:"+c, t:DOE_N[c], tx:norm([DOE_N[c], x.termo, "doenca ficha", JSON.stringify(x)].join(" ")), tn:norm(DOE_N[c]+" "+(x.termo||"")), g:"Doenças (fichas)"}));
  Object.values(NICS).forEach(x => INDEX.push({k:"i:"+x.id, t:x.n, tx:norm([x.n,"nic intervencao enfermagem",x.o,x.a.join(" ")].join(" ")), tn:norm(x.n), g:"Intervenções (NIC)"}));
  Object.values(NOCS).forEach(x => INDEX.push({k:"o:"+x.id, t:x.n, tx:norm([x.n,"noc resultado esperado",x.o,x.ind.join(" ")].join(" ")), tn:norm(x.n), g:"Resultados esperados (NOC)"}));
  DX.forEach(x => INDEX.push({k:"x:"+x.id, t:x.n, tx:norm([x.n,(x.al||[]).join(" "),"diagnostico enfermagem nanda",DX_DOM[x.d],x.o,(x.f||[]).join(" "),(x.c||[]).join(" ")].join(" ")), tn:norm(x.n), g:"Diagnósticos de enfermagem"}));
  GUIAS.forEach(g => INDEX.push({k:"p:"+g.id, t:g.t, tx:norm([g.t,g.d,"prescricao receita receituario cofen",JSON.stringify(g.s),(g.check||[]).join(" ")].join(" ")), tn:norm(g.t), g:"Prescrição"}));
}
function search(q, only){
  if (!INDEX) buildIndex();
  const w = norm(q).split(/\s+/).filter(Boolean); if (!w.length) return [];
  const res = [];
  for (const it of INDEX){
    if (only && !it.k.startsWith(only)) continue;
    if (!w.every(x => it.tx.includes(x))) continue;
    let s = 1; if (w.every(x => it.tn.includes(x))) s += 5; if (it.tn.startsWith(w[0])) s += 5;
    res.push([s, it]);
  }
  return res.sort((a,b) => b[0]-a[0]).map(x => x[1]);
}
function searchResults(q){
  const r = search(q);
  if (!r.length) return `<div class="empty-state">Nada encontrado para “${esc(q)}”.</div>`;
  const groups = {}; r.slice(0, 60).forEach(it => (groups[it.g] = groups[it.g] || []).push(it));
  return Object.entries(groups).map(([g, list]) => `<div class="sec">${g}<span class="tag">${list.length}</span></div><div class="grid two">${list.map(it => refItem(it.k)).join("")}</div>`).join("");
}

// ---------- revisão (flashcards) ----------
function allCards(){
  const cards = [];
  FARM.forEach(f => {
    cards.push({id:"c_"+f.id, deck:f.cat, k:"Classe", q:`Qual é a classe de ${f.n}?`, a:f.cls});
    cards.push({id:"i_"+f.id, deck:f.cat, k:"Indicação", q:`Para que se usa ${f.n}?`, a:f.ind});
    cards.push({id:"d_"+f.id, deck:f.cat, k:"Dose adulta", q:`Dose adulta de ${f.n}`, a:f.ad});
    if (f.cuid && f.cuid.length) cards.push({id:"k_"+f.id, deck:f.cat, k:"Cuidado de enfermagem", q:`Cuidado essencial de enfermagem com ${f.n}`, a:"• " + f.cuid.join("\n• ")});
  });
  return cards;
}
const SRS_INT = [0, 1, 3, 7, 14, 30, 60];
function dueCards(deck){
  const srs = store.get("srs", {}); const now = Date.now();
  const all = allCards().filter(c => !deck || deck === "Todos" || c.deck === deck);
  const due = all.filter(c => srs[c.id] && srs[c.id].due <= now);
  const fresh = all.filter(c => !srs[c.id]);
  return {due, fresh, total: all.length};
}
function sessionQueue(deck){ const {due, fresh} = dueCards(deck); const q = due.concat(fresh.slice(0, Math.max(0, 20 - due.length))); return q.slice(0, 20); }

// ---------- estado ----------
const state = { pq:"", pcat:"Todas", fcat:"Todos", fpre:"Todos", fdoe:"", fpub:"", fq:"", ccat:"Todos", cq:"", bq:"", eq:"", deck:"Todos", queue:null, qi:0, flip:false };
const calcVals = store.get("calcvals", {});
const saveVals = () => store.set("calcvals", calcVals);

// ---------- telas ----------
function viewHome(){
  const {due, fresh} = dueCards();
  const n = Math.min(due.length + Math.min(fresh.length, 20 - Math.min(due.length,20)), 20);
  const fav = store.get("fav", []), rec = store.get("rec", []);
  const atalhos = ["dose-peso","gotejamento","droga-vasoativa","regra3","kcl","balanco-hidrico"];
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  return `${head("NeoNurse", "Farmacologia e cálculos de enfermagem")}
  ${searchBox("q-home", "Buscar fármaco, cálculo, escala ou tema...", state.hq||"")}
  <div id="home-results"></div>
  <div id="home-body">
    <a class="hero" href="#/revisao">${`<div class="play">${ic("play",22)}</div>`}<div class="tx" style="flex:1"><div class="t">Revisão do dia</div><div class="d">~${Math.max(1,Math.round(n*0.25))} min · ${n} cards</div></div>${ic("chev",22)}</a>
    <div class="sec">Acesso rápido</div>
    <div class="tiles">
      <a class="tile" href="#/farmacos"><div class="ic" style="background:${cor("orange")}22;color:${cor("orange")}">${ic("pill")}</div><div class="t">Fármacos</div><div class="d">${FARM.length} no bulário</div></a>
      <a class="tile" href="#/calculos"><div class="ic" style="background:${cor("blue")}22;color:${cor("blue")}">${ic("calc")}</div><div class="t">Cálculos</div><div class="d">${CALCS.length} calculadoras</div></a>
      <a class="tile" href="#/biblioteca"><div class="ic" style="background:${cor("purple")}22;color:${cor("purple")}">${ic("book")}</div><div class="t">Biblioteca</div><div class="d">${TEMAS.length} temas</div></a>
      <a class="tile" href="#/escalas"><div class="ic" style="background:${cor("green")}22;color:${cor("green")}">${ic("gauge")}</div><div class="t">Escalas</div><div class="d">${ESC.length} escores</div></a>
    </div>
    ${fav.length?`<div class="sec">Favoritos</div><div class="grid two">${fav.map(refItem).join("")}</div>`:""}
    ${rec.length?`<div class="sec">Vistos recentemente</div><div class="grid two">${rec.map(refItem).join("")}</div>`:""}
    <div class="sec">Calculadoras mais usadas</div>
    <div class="grid two">${atalhos.map(id => refItem("c:"+id)).join("")}</div>
    ${!standalone?`<div class="sec">Instalar</div><div class="card" id="install-card"><div style="display:flex;gap:12px;align-items:flex-start">${icBox("download","orange")}<div style="flex:1"><div style="font-weight:700">Use como aplicativo</div><div class="d" style="color:var(--muted);font-size:13.5px;margin-top:3px" id="install-txt">No celular ou tablet: abra no navegador e use “Adicionar à tela inicial” (iPhone/iPad: botão Compartilhar → Adicionar à Tela de Início). No PC (Chrome/Edge): ícone de instalar na barra de endereço. Funciona offline depois de instalado.</div><button class="chip on" id="install-btn" style="margin-top:10px;display:none">Instalar agora</button></div></div></div>`:""}
    <p class="foot">Material educativo de apoio. Não substitui prescrição, bula, protocolo institucional nem julgamento clínico. Confira sempre doses e cálculos.</p>
  </div>`;
}

const PRE_F = [["Todos","Todos"],["__cofen","✚ Enfermeiro prescreve"],["__med","Só prescrição médica"],["__ctrl","Controle especial"],["__adm","Com médico presente"],["__alta","⚠ Alta vigilância"]];
const PUB_F = [["","Todos os públicos"],["ped","Pediatria (tem dose infantil)"],["gest_s","Gestante: pode usar"],["gest_c","Gestante: cautela"],["gest_x","Gestante: evitar"],["ido","Idoso: cautela"],["ido_ok","Idoso: sem alerta específico"]];
const GEST_TXT = {s:["Gestante: pode usar","green"],c:["Gestante: cautela","yellow"],x:["Gestante: evitar","red"]};
function farmFilterBar(){
  const sel = (k, list, v) => `<label class="fsel"><select data-fsel="${k}">${list.map(([a,b]) => `<option value="${esc(a)}" ${a===v?"selected":""}>${esc(b)}</option>`).join("")}</select></label>`;
  return `<div class="fsels">${sel("fcat", [["Todos","Todas as áreas"]].concat(FCAT.map(c => [c,c])), state.fcat)}${sel("fdoe", [["","Todas as doenças e condições"]].concat(DOENCAS), state.fdoe)}${sel("fpub", PUB_F, state.fpub)}</div>`;
}
function viewFarmacos(){
  return `${head("Fármacos", `${FARM.length} medicamentos · bulário de enfermagem`)}
  ${searchBox("q-farm", "Buscar por nome, comercial, classe, doença ou indicação...", state.fq)}
  ${chips(PRE_F, state.fpre, "data-fpre")}
  ${farmFilterBar()}
  <div id="farm-count" class="fcount"></div>
  <div id="farm-list" class="grid two">${farmList()}</div>`;
}
function farmFiltered(){
  let list = FARM;
  if (state.fq.trim()){ const ks = search(state.fq, "f:").map(x => x.k.slice(2)); list = ks.map(farm); }
  const p = state.fpre;
  if (p === "__alta") list = list.filter(f => f.alta);
  else if (p === "__cofen") list = list.filter(f => isCofen(f.id));
  else if (p === "__med") list = list.filter(f => !isCofen(f.id));
  else if (p === "__ctrl") list = list.filter(f => CONTROLE[f.id]);
  else if (p === "__adm") list = list.filter(f => MED_ADM[f.id]);
  if (state.fcat !== "Todos") list = list.filter(f => f.cat === state.fcat);
  if (state.fdoe) list = list.filter(f => fm(f.id).d.includes(state.fdoe));
  const u = state.fpub;
  if (u === "ped") list = list.filter(f => f.ped && f.ped !== "—" && !/^evitar|contraindicad/i.test(f.ped));
  else if (u.startsWith("gest_")) list = list.filter(f => fm(f.id).g === u.slice(5));
  else if (u === "ido") list = list.filter(f => fm(f.id).i === "c");
  else if (u === "ido_ok") list = list.filter(f => fm(f.id).i !== "c");
  if (!state.fq.trim()) list = [...list].sort((a,b) => a.n.localeCompare(b.n, "pt"));
  return list;
}
function farmTags(f){
  const m = fm(f.id), g = GEST_TXT[m.g];
  return `<div class="tags"><span class="tg gray">${esc(f.cat)}</span>${isCofen(f.id)?`<span class="tg green">Prescrição Enf.</span>`:`<span class="tg blue">Prescrição médica</span>`}${CONTROLE[f.id]?`<span class="tg purple">Controle especial</span>`:""}${MED_ADM[f.id]?`<span class="tg yellow">Médico presente</span>`:""}${f.alta?`<span class="tg red">Alta vigilância</span>`:""}${state.fpub.startsWith("gest_")&&g?`<span class="tg ${g[1]}">${g[0]}</span>`:""}${state.fpub==="ido"?`<span class="tg yellow">Idoso: cautela</span>`:""}</div>`;
}
function farmList(){
  const list = farmFiltered();
  const c = document.getElementById("farm-count"); const txt = `${list.length} de ${FARM.length} medicamentos`;
  if (c) c.textContent = txt; else setTimeout(() => { const e = document.getElementById("farm-count"); if (e) e.textContent = txt; });
  const fic = state.fdoe && FICHAS[state.fdoe] ? item(`#/doenca/${state.fdoe}`, icBox("book","purple"), `Ficha: ${esc(DOE_N[state.fdoe])}`, "O que é, por que acontece, como reconhecer, tratar e cuidar") : "";
  if (!list.length) return fic + `<div class="empty-state">Nenhum fármaco encontrado com esses filtros.</div>`;
  return fic + list.map(f => { const [i,c] = fIc(f); return item(`#/farmaco/${f.id}`, icBox(i,c), esc(f.n), f.cls, farmTags(f)); }).join("");
}

// palavras do texto de indicação que viram link para a ficha da doença
const DOE_KW = {
 has:["hipertensão arterial","hipertensão","HAS","crise hipertensiva","emergência hipertensiva","urgência hipertensiva"],
 ic:["insuficiência cardíaca","ICC","angina","infarto","IAM","síndrome coronariana","SCA","coronariana"],
 pcr:["parada cardiorrespiratória","PCR","assistolia","fibrilação ventricular","taquicardia ventricular","arritmias?","taquicardias?","bradicardias?","fibrilação atrial","flutter"],
 choque:["choque","hipotensão grave"], anafilaxia:["anafilaxia","anafilático","reação alérgica grave"],
 dm:["diabetes","DM1","DM2","hipoglicemia","hiperglicemia","cetoacidose"], dor:["dor","febre","analgesia","cólica"],
 inflam:["inflamação","inflamatórias?","artrite","lúpus"], sedacao:["sedação","intubação","sequência rápida","IOT","anestesia"],
 convulsao:["convulsões?","crises? convulsivas?","epilepsia","estado de mal","eclâmpsia"], neuro:["hipertensão intracraniana","edema cerebral","Wernicke"],
 psiq:["agitação","psicose","delirium","esquizofrenia"], trombo:["trombose","TVP","TEP","tromboembolismo","embolia"],
 sangra:["hemorragias?","sangramentos?","hemorragia pós-parto","HPP"], nausea:["náuseas?","vômitos?","gastrite","refluxo","úlcera","dispepsia"],
 diarreia:["diarreia","desidratação"], eletro:["hipocalemia","hipercalemia","hiponatremia","hipomagnesemia","hipocalcemia","acidose"],
 infec:["sepse","infecções? graves?","choque séptico"], itu:["infecção urinária","ITU","cistite","pielonefrite"],
 resp_inf:["pneumonia","otite","sinusite","faringite","amigdalite","infecções? respiratórias?","bronquite"], asma:["asma","DPOC","broncoespasmo","bronquiolite"],
 ist:["sífilis","gonorreia","clamídia","uretrite","cervicite","IST","herpes genital","tricomoníase","cancroide","donovanose","verrugas"], hiv:["HIV","PEP","PrEP","aids"],
 tb:["tuberculose","ILTB"], hans:["hanseníase"], fungo:["candidíase","micoses?","tinhas?","fungos?"],
 parasit:["parasitoses?","verminoses?","helmintíases?","giardíase","amebíase","ascaridíase","estrongiloidíase","oxiuríase","escabiose","pediculose"],
 pele:["impetigo","feridas?","queimaduras?","lesões? de pele","erisipela","celulite","dermatite"], contracep:["contracepção","anticoncepção","contraceptivo"],
 gest:["gestação","gestantes?","pré-eclâmpsia","indução do parto","trabalho de parto","pós-parto","puerpério","maturação pulmonar"],
 mulher:["dismenorreia","climatério","menopausa","endometriose","atrofia vaginal"], carencia:["anemia","deficiência de ferro","carência","hipovitaminose"],
 tireoide:["hipotireoidismo","hipertireoidismo"], intox:["intoxicações?","overdose","envenenamento"], dengue:["dengue","arboviroses?","chikungunya","zika"], tabag:["tabagismo","cessação do tabaco"]
};
const KW_RE = Object.entries(DOE_KW).flatMap(([c, ws]) => ws.map(w => [c, w])).sort((a, b) => b[1].length - a[1].length);
function linkDoencas(txt, mapped){
  let h = esc(txt); const used = new Set(), marks = [];
  for (const [c, w] of KW_RE){
    if (!FICHAS[c] || used.has(c)) continue;
    const re = new RegExp(`(^|[^\\p{L}])(${w})(?![\\p{L}])`, /^[A-Z]{2,}/.test(w) ? "u" : "iu");
    const m = re.exec(h); if (!m) continue;
    const s = m.index + m[1].length, e = s + m[2].length;
    if (marks.some(([a, b]) => s < b && e > a)) continue;
    marks.push([s, e, c]); used.add(c);
  }
  marks.sort((a, b) => b[0] - a[0]).forEach(([s, e, c]) => { h = h.slice(0, s) + `<a class="doe-link" href="#/doenca/${c}" title="Abrir ficha: ${esc(DOE_N[c])}">${h.slice(s, e)}</a>` + h.slice(e); });
  const rest = mapped.filter(c => FICHAS[c] && !used.has(c));
  return `<p style="white-space:pre-line">${h}</p>` + (rest.length || used.size ? `<div class="tags" style="margin-top:8px"><span style="font-size:12.5px;color:var(--muted);align-self:center">Fichas:</span>${[...used, ...rest].map(c => `<a class="tg doe" href="#/doenca/${c}">${esc(DOE_N[c])} ›</a>`).join("")}</div>` : "");
}
function viewFarmaco(id){
  const f = farm(id); if (!f) return notFound();
  addRecent("f:"+id);
  const pre = window.INF_PRESETS.find(p => p.drug === id);
  const bl = (t, body, c="orange") => body && body !== "—" ? `<div class="block"><h3><span class="dot" style="background:${cor(c)}"></span>${t}</h3>${body}</div>` : "";
  const p = s => `<p style="white-space:pre-line">${esc(s)}</p>`;
  const rel = TEMAS.filter(t => (t.f||[]).includes(id));
  return `${head(esc(f.n), esc(f.cls), {back:true, right:favBtn("f:"+id)})}
  <div class="tags" style="margin:-8px 0 14px"><span class="tg">${esc(f.cat)}</span>${f.com&&f.com!=="—"?`<span class="tg gray">${esc(f.com)}</span>`:""}${isCofen(id)?`<span class="tg green">Prescrição Enf.</span>`:`<span class="tg blue">Prescrição médica</span>`}${CONTROLE[id]?`<span class="tg purple">Controle especial</span>`:""}${MED_ADM[id]?`<span class="tg yellow">Médico presente</span>`:""}${f.alta?`<span class="tg red">Alta vigilância</span>`:""}</div>
  ${popBar(f)}
  ${MED_ADM[id]?alertBox("warn", `<b>Administração com médico presente.</b> ${esc(MED_ADM[id])}`):""}
  ${CONTROLE[id]?alertBox("warn", `<b>Controle especial (Portaria SVS/MS 344/1998).</b> ${esc(CONTROLE[id])} O enfermeiro não prescreve; administra mediante prescrição médica, com registro e guarda conforme a norma.`):""}
  ${isCofen(id)?alertBox("info", `<b>Pode ser prescrito pelo enfermeiro</b> (Anexo II da Res. Cofen 801/2026), com protocolo aprovado:<br>${COFEN_MAP[id].map(([s, nome, uso]) => `• ${esc(nome)} — ${esc(uso)} <span style="color:var(--muted)">(${esc(s.n)})</span>`).join("<br>")}<br><a href="#/prescricao" style="color:var(--accent);font-weight:600">Como prescrever →</a>`):""}
  ${f.alta?alertBox("danger","<b>Medicamento de alta vigilância.</b> Faça dupla checagem do cálculo, da diluição e da programação da bomba."):""}
  ${(f.calc||pre)?`<div class="seg">${f.calc?`<a class="chip on" href="#/calc/dose-peso?drug=${id}">${ic("calc",16,'style="display:inline;vertical-align:-3px;margin-right:6px"')}Calcular dose por peso</a>`:""}${pre?`<a class="chip on" href="#/calc/droga-vasoativa?pre=${pre.k}">${ic("drop",16,'style="display:inline;vertical-align:-3px;margin-right:6px"')}Infusão contínua</a>`:""}</div>`:""}
  <div class="cols"><div>
    ${bl("Apresentação", p(f.apr), "purple")}
    ${bl("Indicações", linkDoencas(f.ind, fm(id).d), "blue")}
    ${bl("Dose — adulto", p(f.ad), "orange")}
    ${bl("Dose — pediatria", p(f.ped), "pink")}
  </div><div>
    ${bl("Preparo e diluição", p(f.dil), "teal")}
    ${bl("Administração", p(f.adm), "green")}
    ${bl("Efeitos adversos", p(f.ef), "red")}
    ${bl("Cuidados de enfermagem", `<ul>${(f.cuid||[]).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`, "yellow")}
    ${(() => { const ids = dxFarm(f); return ids.length ? bl("Diagnósticos de enfermagem sugeridos", `${dxChips(ids)}<ul style="margin-top:10px">${ids.slice(0,3).map(i => { const x = dxById(i); return `<li><b>${esc(x.n)}:</b> ${esc((x.cuid||[])[0] || x.o)}</li>`; }).join("")}</ul>${nicNocBlock(ids, ["Administração de medicamentos","Ensino: medicamentos prescritos"])}<p style="font-size:12.5px;color:var(--muted)">Toque no diagnóstico para ver o que significa, como escrever e os cuidados. Confirme no NANDA-I e no seu julgamento clínico.</p>`, "teal") : ""; })()}
    ${bl("Contraindicações e atenção", p(f.ci), "red")}
  </div></div>
  ${rxBlock(f)}
  ${rel.length?`<div class="sec">Na biblioteca</div><div class="grid two">${rel.map(t => refItem("t:"+t.id)).join("")}</div>`:""}
  <p class="foot">Conteúdo educativo. Confirme com a bula e o protocolo da instituição.</p>`;
}
function popBar(f){
  const m = fm(f.id), g = GEST_TXT[m.g], ped = f.ped && f.ped !== "—";
  const pills = [
    g ? `<span class="tg ${g[1]}">${g[0]}</span>` : "",
    m.i === "c" ? `<span class="tg yellow">Idoso: cautela</span>` : `<span class="tg gray">Idoso: sem alerta específico</span>`,
    ped ? `<span class="tg blue">Tem dose pediátrica</span>` : `<span class="tg gray">Sem dose pediátrica aqui</span>`
  ].join("");
  const doe = m.d.map(x => `<a class="tg gray" href="${FICHAS[x]?`#/doenca/${x}`:"#/farmacos"}" ${FICHAS[x]?"":`data-doe="${x}"`}>${esc(DOE_N[x]||x)}${FICHAS[x]?" ›":""}</a>`).join("");
  return `<div class="popbar"><div class="tags">${pills}</div>${doe?`<div class="tags" style="margin-top:6px">${doe}</div>`:""}</div>`;
}
const RX_TIPO = {s:"Receituário simples (Anexo I-A)", r:"Receituário sujeito à retenção, em 2 vias (Anexo I-B) — antimicrobiano", p:"Receita + formulário do programa do SUS (dispensação pela UDM/Siclom)", u:"Aplicação ou inserção na unidade — prescrever e registrar no prontuário (receituário simples)"};
function rxBlock(f){
  const id = f.id;
  if (!isCofen(id)){
    return `<div class="sec">Como prescrever</div><div class="block rxblock"><h3><span class="dot" style="background:${cor("blue")}"></span>Prescrição exclusivamente médica</h3>
    <p>Este medicamento <b>não está no Anexo II</b> da Res. Cofen 801/2026: o enfermeiro não o prescreve. A enfermagem prepara e administra <b>mediante prescrição médica</b> (ou de protocolo institucional assinado pelo médico).</p>
    <ul><li>Confira os 9 certos: paciente, medicamento, dose, via, hora, registro, ação, forma e resposta.</li><li>Prescrição verbal só em emergência; repetir em voz alta e pedir o registro logo após.</li>${CONTROLE[id]?`<li>Receita de controle especial: ${esc(CONTROLE[id])}</li>`:""}<li>Na dúvida sobre dose, diluição ou via, questione o prescritor antes de administrar e registre.</li></ul></div>`;
  }
  const ex = RX_EX[id]; const sec = COFEN_MAP[id][0][0];
  if (!ex) return "";
  const [med, pos, qtd, tipo] = ex;
  const txt = `1. ${med}\n   ${pos}\n   Quantidade: ${qtd}`;
  return `<div class="sec">Como prescrever — exemplo pelo enfermeiro</div>
  <div class="block rxblock"><h3><span class="dot" style="background:${cor("green")}"></span>${esc(RX_TIPO[tipo])}</h3>
    <div class="rx-paper rx-mini"><div class="rx-lab" style="margin-top:0">Prescrição</div><div class="rx-body" style="min-height:0">${esc(txt)}</div>
    <div class="rx-box small"><b>Protocolo:</b> ${esc(sec.ref)} (ano) · <b>Aprovado por:</b> instituição/órgão</div>
    <div class="rx-sign" style="margin-top:12px"><div>Cidade, data</div><div class="sg"><div class="ln"></div><div>Nome do(a) enfermeiro(a)</div><div>COREN-UF 000.000-ENF</div></div></div></div>
    <ul style="margin-top:12px"><li><b>Como escrever:</b> nome genérico + concentração + forma farmacêutica; depois dose, via, intervalo e duração por extenso, e a quantidade total.</li>
    <li>Na receita também vão: o nome do serviço e o CNPJ, o nome completo do paciente com o CPF ou a data de nascimento, a data e a assinatura com o Coren (Art. 3º).</li>
    ${tipo==="r"?`<li>Antimicrobiano: 2 vias, validade de 10 dias; quantidade por extenso.</li>`:""}
    <li>O exemplo é para um adulto típico: ajuste a dose ao caso e ao protocolo aprovado no serviço.</li></ul>
    <div class="seg" style="margin:12px 0 0"><a class="chip on" href="#/receita?drug=${id}">${ic("clipboard",16,'style="display:inline;vertical-align:-3px;margin-right:6px"')}Usar no gerador de receituário</a><a class="chip" href="#/presc/requisitos">Checklist da receita</a></div>
  </div>`;
}

function viewCalculos(){
  const cats = [["Todos","Todos"]].concat(CATS.map(c => [c.id, c.n]));
  return `${head("Central de Cálculos", "Matemática aplicada à enfermagem")}
  ${searchBox("q-calc", "Buscar cálculo, fórmula ou medicamento...", state.cq)}
  ${chips(cats, state.ccat, "data-ccat")}
  <div id="calc-list">${calcList()}</div>`;
}
function calcList(){
  let list = CALCS;
  if (state.cq.trim()){ const ks = search(state.cq, "c:").map(x => x.k.slice(2)); list = ks.map(calc); }
  if (state.ccat !== "Todos") list = list.filter(c => c.cat === state.ccat);
  if (!list.length) return `<div class="empty-state">Nenhuma calculadora encontrada.</div>`;
  if (state.cq.trim()) return `<div class="grid two">${list.map(c => refItem("c:"+c.id)).join("")}</div>`;
  return CATS.map(ct => { const l = list.filter(c => c.cat === ct.id); if (!l.length) return ""; return `<div class="sec">${ct.n}<span class="tag">${l.length}</span></div><div class="grid two">${l.map(c => item(`#/calc/${c.id}`, icBox(CAT_IC[c.cat], ct.cor), esc(c.n), c.d)).join("")}</div>`; }).join("");
}

// ----- calculadora -----
let curCalc = null, curV = null;
function initVals(c, params){
  const v = Object.assign({}, calcVals[c.id] || {});
  c.f.forEach(f => {
    if (f.t === "num" && v[f.id] === undefined && f.def !== undefined) v[f.id] = f.def;
    if (f.t === "num" && f.tog && !v[f.id+"_u"]) v[f.id+"_u"] = f.u || f.tog[0];
    if (f.t === "opt" && v[f.id] === undefined) v[f.id] = f.def ?? f.opts[0][0];
    if (f.t === "date" && v[f.id] === undefined && f.def === "today") v[f.id] = new Date(Date.now() - new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
    if (f.t === "checks" && !Array.isArray(v[f.id])) v[f.id] = [];
    if (f.t === "preset" && v[f.id] === undefined) { v[f.id] = f.presets[0].k; applyPreset(v, f.presets[0]); }
  });
  if (params.drug) applyDrug(v, params.drug);
  if (params.pre){ const pf = c.f.find(x => x.t === "preset"); const p = pf && pf.presets.find(x => x.k === params.pre); if (p){ v.pre = p.k; applyPreset(v, p); } }
  return v;
}
function applyPreset(v, p){ v.dose_u = p.du; v.conc_u = p.cu + "/mL"; if (isFinite(p.c)) v.conc = String(p.c).replace(".", ","); else v.conc = ""; if (isFinite(p.dose)) v.dose = String(p.dose).replace(".", ","); else v.dose = ""; }
function applyDrug(v, id){
  const f = farm(id); if (!f || !f.calc) return; const k = f.calc;
  v.drug = id; v.dose = String(k.d).replace(".", ","); v.dose_u = k.du; v.conc = String(k.c).replace(".", ","); v.conc_u = k.cu; v.max = k.max !== undefined ? String(k.max).replace(".", ",") : "";
}
const visible = (f, v) => (!f.w || Object.entries(f.w).every(([k, val]) => v[k] === val)) && (!f.kg || String(v[f.kg + "_u"] || "").includes("/kg/"));

function fieldHTML(f, v){
  if (!visible(f, v)) return "";
  const c = f.c ? cor(f.c) : cor("orange");
  if (f.t === "num"){
    const unit = f.tog ? `<div class="tog">${(f.tog.length>3?[]:f.tog).map(u => `<button data-unit="${f.id}" data-val="${esc(u)}" class="${v[f.id+"_u"]===u?"on":""}">${esc(u)}</button>`).join("")}${f.tog.length>3?`<select data-unitsel="${f.id}" style="background:none;border:none;color:var(--accent);font-weight:700;font-size:13px;padding:6px">${f.tog.map(u => `<option ${v[f.id+"_u"]===u?"selected":""}>${esc(u)}</option>`).join("")}</select>`:""}</div>` : (f.u?`<span class="u">${esc(f.u)}</span>`:"");
    return `<div class="field" style="--fc:${c}"><label>${esc(f.l)}</label><input inputmode="decimal" data-k="${f.id}" value="${esc(v[f.id] ?? "")}" placeholder="0" autocomplete="off">${unit}</div>${f.hint?`<div class="hint">${esc(f.hint)}</div>`:`<div style="height:6px"></div>`}`;
  }
  if (f.t === "unit"){ const src = curCalc.f.find(x => x.id === f.src); return `<div class="optlabel">${esc(f.l)}</div><div class="field" style="--fc:${c}"><label>Unidade</label><select data-unitsel="${f.src}">${src.tog.map(u => `<option ${v[f.src+"_u"]===u?"selected":""}>${esc(u)}</option>`).join("")}</select></div><div style="height:6px"></div>`; }
  if (f.t === "opt") return `<div class="optlabel">${esc(f.l)}</div><div class="opts">${f.opts.map(([val,l]) => `<button data-opt="${f.id}" data-val="${esc(val)}" class="${v[f.id]===val?"on":""}">${esc(l)}</button>`).join("")}</div>`;
  if (f.t === "date") return `<div class="field" style="--fc:${c}"><label>${esc(f.l)}</label><input type="date" data-k="${f.id}" value="${esc(v[f.id]||"")}"></div><div style="height:6px"></div>`;
  if (f.t === "checks") return `<div class="optlabel">${esc(f.l)}</div><div class="checks">${f.opts.map(([val,l]) => `<label><input type="checkbox" data-chk="${f.id}" value="${val}" ${(v[f.id]||[]).includes(val)?"checked":""}>${esc(l)}</label>`).join("")}</div>`;
  if (f.t === "preset") return `<div class="field" style="--fc:${cor("purple")}"><label>${esc(f.l)}</label><select data-preset="${f.id}">${f.presets.map(p => `<option value="${p.k}" ${v[f.id]===p.k?"selected":""}>${esc(p.n)}</option>`).join("")}</select><span class="u">▾</span></div><div class="hint">${(() => { const p = f.presets.find(x => x.k === v[f.id]); return p && p.faixa ? "Faixa usual: " + esc(p.faixa) + (p.drug?` · <a href="#/farmaco/${p.drug}" style="color:var(--accent)">ver bula</a>`:"") : "Informe a dose e a concentração da sua solução."; })()}</div>`;
  if (f.t === "drug"){
    const d = v.drug && farm(v.drug);
    return `<div class="optlabel">Fármaco</div><div class="picker"><label class="search" style="margin-bottom:0">${ic("search")}<input id="drug-q" type="search" placeholder="Buscar fármaco com dose por peso..." autocomplete="off"></label><div class="list" id="drug-list" hidden></div></div>
    ${d?`<div class="drugcard"><div class="n">${ic("pill",18,`style="color:${cor("orange")}"`)}${esc(d.n)}</div><div class="c">Classe: ${esc(d.cls)}</div><div class="r">Referência: ${esc(String(d.calc.d).replace(".",","))} ${esc(d.calc.du)} · ${esc(d.calc.lbl||"")}${d.calc.max!==undefined?` · máx. ${esc(String(d.calc.max).replace(".",","))} ${esc(d.calc.cu.split("/")[0])}/dose`:""}</div><div class="c" style="margin-top:8px">Campos preenchidos com a referência — você pode alterar. <a href="#/farmaco/${d.id}" style="color:var(--accent)">Ver bula</a></div></div>`:`<div class="hint">Opcional: escolha um fármaco para preencher dose e concentração automaticamente.</div>`}`;
  }
  return "";
}
function resultHTML(c, v){
  let r = null; try { r = c.run(v); } catch(e){ console.error(e); r = {err:"Não foi possível calcular com esses valores."}; }
  if (!r) return `<div class="result empty"><div style="padding:24px 6px">${ic("calc",30,'style="margin:0 auto 10px;opacity:.6"')}Preencha os campos para ver o resultado.</div></div>`;
  if (r.err) return alertBox("danger", esc(r.err));
  const lvl = r.lvl ? " lvl-" + r.lvl : "";
  const one = x => `<div><div class="lab">${esc(x.lab)}</div><div class="big">${esc(x.big)}${x.unit?`<small>${esc(x.unit)}</small>`:""}</div>${x.cap?`<div class="cap">${esc(x.cap)}</div>`:""}</div>`;
  const top = r.duo ? `<div class="duo">${r.duo.map(one).join("")}</div>` : one(r);
  const rows = r.rows && r.rows.length ? `<hr><div class="rows">${r.rows.map(([k,val]) => `<div>${esc(k)}</div><div>${esc(val)}</div>`).join("")}</div>` : "";
  const fml = r.f ? `<div class="formula">${esc(r.f)}</div>` : "";
  const al = (r.alerts||[]).map(([l,t]) => alertBox(l, esc(t))).join("");
  return `<div class="result${lvl}">${top}${rows}${fml}</div><div style="height:10px"></div>${al}`;
}
function resultText(c, v){ try { const r = c.run(v); if (!r || r.err) return ""; const main = r.duo ? r.duo.map(x => `${x.lab}: ${x.big} ${x.unit||""}`).join(" | ") : `${r.lab}: ${r.big} ${r.unit||""}`; return `${c.n}\n${main}\n${(r.rows||[]).map(([k,val]) => `${k}: ${val}`).join("\n")}\n${r.f||""}`; } catch { return ""; } }

function viewCalc(id, params){
  const c = calc(id); if (!c) return notFound();
  addRecent("c:"+id);
  curCalc = c; curV = initVals(c, params);
  calcVals[c.id] = curV; saveVals();
  const ct = catOf(c.cat);
  return `${head(esc(c.n), esc(c.d), {back:true, right:favBtn("c:"+id)})}
  <div class="calc-wrap"><div id="calc-fields">${c.f.map(f => fieldHTML(f, curV)).join("")}</div>
  <div class="res-col"><div class="sec">Resultado <span class="tag tg" style="background:${cor(ct.cor)}22;color:${cor(ct.cor)}">${esc(ct.n)}</span></div><div id="calc-res">${resultHTML(c, curV)}</div>
  <div class="actionbar"><button class="ghost" id="calc-clear">Limpar</button><button class="primary" id="calc-copy">${ic("copy",19)} Copiar resultado</button></div></div></div>
  <p class="foot">Ferramenta educativa de conferência. Não substitui a dupla checagem nem o protocolo institucional.</p>`;
}
function refreshCalc(full){
  if (full){ $("#calc-fields").innerHTML = curCalc.f.map(f => fieldHTML(f, curV)).join(""); bindDrugPicker(); }
  $("#calc-res").innerHTML = resultHTML(curCalc, curV);
  calcVals[curCalc.id] = curV; saveVals();
}
function bindDrugPicker(){
  const q = $("#drug-q"), list = $("#drug-list"); if (!q) return;
  const withCalc = FARM.filter(f => f.calc);
  const show = () => { const s = norm(q.value); const l = withCalc.filter(f => !s || norm(f.n+" "+f.com+" "+f.cls).includes(s)).slice(0, 40);
    list.innerHTML = l.map(f => `<button data-pick="${f.id}">${esc(f.n)}<small>${esc(f.calc.lbl||f.cls)}</small></button>`).join("") || `<div class="hint" style="padding:12px">Nenhum fármaco.</div>`; list.hidden = false; };
  q.addEventListener("focus", show); q.addEventListener("input", show);
  q.addEventListener("blur", () => setTimeout(() => list.hidden = true, 200));
  list.addEventListener("mousedown", e => { const b = e.target.closest("[data-pick]"); if (!b) return; e.preventDefault(); applyDrug(curV, b.dataset.pick); list.hidden = true; refreshCalc(true); });
}

// ----- escalas -----
function viewEscalas(){
  const list = state.eq.trim() ? search(state.eq, "e:").map(x => esca(x.k.slice(2))) : ESC;
  const cats = [...new Set(list.map(e => e.cat))];
  return `${head("Escalas e escores", "Pontuação interativa com interpretação")}
  ${searchBox("q-esc", "Buscar escala...", state.eq)}
  <div id="esc-list">${cats.map(ct => `<div class="sec">${esc(ct)}</div><div class="grid two">${list.filter(e => e.cat === ct).map(e => refItem("e:"+e.id)).join("")}</div>`).join("") || `<div class="empty-state">Nenhuma escala encontrada.</div>`}</div>`;
}
let curEsc = null, escV = {};
function viewEscala(id){
  const e = esca(id); if (!e) return notFound(); addRecent("e:"+id);
  curEsc = e; escV = {};
  return `${head(esc(e.n), esc(e.d), {back:true, right:favBtn("e:"+id)})}
  <div class="calc-wrap"><div>${e.check
    ? `<div class="checks">${e.items.map((it, i) => `<label><input type="checkbox" data-esc="${i}">${esc(it.l)}<span class="pts">+${it.p}</span></label>`).join("")}</div>`
    : e.items.map((it, i) => `<div class="optlabel">${esc(it.l)}${it.opt?" <span style='text-transform:none;letter-spacing:0;color:var(--faint)'>(opcional)</span>":""}</div><div class="checks">${it.o.map(([t,p], j) => `<label><input type="radio" name="esc${i}" data-esc="${i}" value="${j}">${esc(t)}<span class="pts">${p>0?"+":""}${p}</span></label>`).join("")}</div>`).join("")}
  ${e.note?alertBox("info", esc(e.note)):""}</div>
  <div class="res-col"><div class="sec">Resultado</div><div id="esc-res">${escResult()}</div><div class="actionbar"><button class="ghost" id="esc-clear">Limpar</button><button class="primary" id="esc-copy">${ic("copy",19)} Copiar</button></div></div></div>`;
}
function escScore(){
  const e = curEsc; let s = 0, n = 0, need = 0;
  if (e.check){ e.items.forEach((it, i) => { if (escV[i]) s += it.p; }); return {s, done:true, n:e.items.length, need:e.items.length}; }
  e.items.forEach((it, i) => { if (!it.opt) need++; if (escV[i] !== undefined){ s += it.o[escV[i]][1]; if (!it.opt) n++; } });
  return {s, done: n === need, n, need};
}
function escResult(){
  const {s, done, n, need} = escScore(); const e = curEsc;
  if (!done) return `<div class="result empty"><div style="padding:18px 6px">${n} de ${need} itens respondidos<br><span style="font-size:13px">Pontuação parcial: ${s}</span></div></div>`;
  const r = e.r.find(([a,b]) => s >= a && s <= b) || [0,0,"",""];
  return `<div class="result lvl-${r[3]||"info"}"><div class="lab">Pontuação</div><div class="big">${s}</div><div class="cap" style="font-size:15px;color:var(--text);font-weight:600;margin-top:8px">${esc(r[2])}</div><hr><div class="rows">${e.r.map(([a,b,t]) => `<div>${esc(t)}</div><div>${a===b?a:`${Math.max(a,0)}–${b}`}</div>`).join("")}</div></div>`;
}

// ----- biblioteca -----
function viewBiblioteca(){
  return `${head("Biblioteca", "Clínica, procedimentos, exames e protocolos")}
  ${searchBox("q-bib", "Buscar tema, doença, exame ou procedimento...", state.bq)}
  <div id="bib-res"></div>
  <div id="bib-body"><a class="hero" href="#/doencas" style="margin-bottom:14px"><div class="play">${ic("heart",22)}</div><div class="tx" style="flex:1"><div class="t">Doenças e condições</div><div class="d">${Object.keys(FICHAS).length} fichas: o que é, por que acontece, como reconhecer, tratar e cuidar</div></div>${ic("chev",22)}</a><a class="hero" href="#/diagnosticos" style="margin-bottom:14px;background:linear-gradient(135deg,#1f8f86,#2bb3a3)"><div class="play">${ic("clipboard",22)}</div><div class="tx" style="flex:1"><div class="t">Diagnósticos de enfermagem</div><div class="d">${DX.length} diagnósticos (NANDA-I): o que significa, como escrever, NOC, NIC e cuidados</div></div>${ic("chev",22)}</a><div class="grid two" style="margin-bottom:14px">${item("#/nic", icBox("activity","blue"), "Intervenções de enfermagem (NIC)", `${Object.keys(NICS).length} intervenções: o que é e o que fazer na prática`)}${item("#/noc", icBox("gauge","green"), "Resultados esperados (NOC)", `${Object.keys(NOCS).length} resultados: o que medir e a escala de 1 a 5`)}</div><div class="tiles">${AREAS.map(a => { const n = TEMAS.filter(t => t.a === a.id).length; return `<a class="tile" href="#/area/${a.id}"><div class="ic" style="background:${cor(a.cor)}22;color:${cor(a.cor)}">${ic(a.ic)}</div><div class="t">${esc(a.n)}</div><div class="d">${n} temas</div></a>`; }).join("")}</div></div>`;
}
function bibResults(){
  if (!state.bq.trim()) return "";
  const r = search(state.bq, "t:");
  return r.length ? `<div class="sec">Temas<span class="tag">${r.length}</span></div><div class="grid two">${r.map(x => refItem(x.k)).join("")}</div>` : `<div class="empty-state">Nenhum tema encontrado.</div>`;
}
function viewArea(id){
  const a = area(id); if (!a) return notFound();
  const list = TEMAS.filter(t => t.a === id);
  return `${head(esc(a.n), `${list.length} temas`, {back:true})}<div class="grid two">${list.map(t => item(`#/tema/${t.id}`, icBox(a.ic, a.cor), esc(t.t), t.d)).join("")}</div>`;
}
function viewTema(id){
  const t = tema(id); if (!t) return notFound(); addRecent("t:"+id);
  const a = area(t.a);
  const secs = t.s.map(([h, body]) => `<div class="block${/^\s*<div class="ilu-grid/.test(body) ? " full" : ""}"><h3><span class="dot" style="background:${cor(a.cor)}"></span>${esc(h)}</h3>${Array.isArray(body)?`<ul>${body.map(x => `<li>${x}</li>`).join("")}</ul>`:/^\s*<div/.test(body)?body:`<p>${body}</p>`}</div>`);
  const half = Math.ceil(secs.length/2);
  const links = [...(t.f||[]).map(x => "f:"+x), ...(t.c||[]).map(x => "c:"+x), ...(t.e||[]).map(x => "e:"+x)].map(refItem).filter(Boolean);
  return `${head(esc(t.t), esc(t.d), {back:true, right:favBtn("t:"+id)})}
  <div class="tags" style="margin:-8px 0 14px"><a class="tg" style="background:${cor(a.cor)}22;color:${cor(a.cor)}" href="#/area/${a.id}">${esc(a.n)}</a></div>
  ${secs.length>3?`<div class="cols"><div>${secs.slice(0,half).join("")}</div><div>${secs.slice(half).join("")}</div></div>`:secs.join("")}
  ${links.length?`<div class="sec">Relacionados</div><div class="grid two">${links.join("")}</div>`:""}
  <p class="foot">Resumo educativo. Consulte protocolos e diretrizes vigentes.</p>`;
}

// ----- fichas de doenças -----
const CHK15 = ["Consigo explicar o que é a doença com minhas próprias palavras?","Sei o que causa a doença?","Consigo explicar a fisiopatologia?","Sei justificar cada sinal e sintoma importante?","Consigo reconhecer a doença em um caso clínico?","Sei interpretar os principais exames?","Consigo diferenciar essa doença de outras semelhantes?","Sei quais medicamentos são utilizados e por quê?","Sei reconhecer sinais de agravamento?","Sei qual deve ser minha primeira conduta como enfermeiro(a)?","Consigo elaborar um plano de cuidados?","Sei orientar o paciente e seus familiares?","Conheço as particularidades em diferentes faixas etárias?","Consigo resolver questões de prova sobre a doença?","Consigo explicar a doença para uma pessoa leiga?"];
const FONTES_BASE = ["ms","bvs","oms","cofen"];
const PUB_N = {neo:["Recém-nascido","baby"],ped:["Pediatria","baby"],gest:["Gestante e puérpera","heart"],adulto:["Adulto","users"],ido:["Idoso","users"]};
const gq = (t, sites) => "https://www.google.com/search?q=" + encodeURIComponent(t + " " + (sites.length > 1 ? "(" + sites.map(s => "site:" + s).join(" OR ") + ")" : "site:" + sites[0]));
function viewDoencas(){
  const q = norm(state.dq || "");
  const list = DOENCAS.filter(([c, l]) => FICHAS[c] && (!q || norm(l + " " + FICHAS[c].sist + " " + FICHAS[c].o).includes(q)));
  return `${head("Doenças e condições", `${list.length} fichas de estudo`, {back:true})}
  ${searchBox("q-doe", "Buscar doença ou sistema...", state.dq||"")}
  <div class="card" style="margin-bottom:14px"><div style="font-weight:700;margin-bottom:4px">Como estudar cada doença</div><div style="color:var(--muted);font-size:13.5px">Responda sempre às 5 perguntas: <b style="color:var(--text)">O que é? Por que acontece? Como reconhecer? Como tratar? Como cuidar?</b> Cada ficha segue esse roteiro e termina com um checklist para testar o que você aprendeu.</div></div>
  <div class="grid two" id="doe-list">${list.map(([c, l]) => doeItem(c)).join("") || `<div class="empty-state">Nada encontrado.</div>`}</div>`;
}
function doeItem(c){ const x = FICHAS[c]; const n = store.get("chk", {})[c]; const pct = n ? Math.round(n.length / CHK15.length * 100) : 0; return item(`#/doenca/${c}`, icBox("heart","red"), esc(DOE_N[c]), x.sist, pct ? `<div class="tags"><span class="tg ${pct===100?"green":""}">Domínio ${pct}%</span></div>` : ""); }
function viewDoenca(c){
  const x = FICHAS[c]; if (!x) return notFound(); addRecent("d:"+c);
  const L = v => Array.isArray(v) ? `<ul>${v.map(i => `<li>${i}</li>`).join("")}</ul>` : `<p>${v}</p>`;
  const B = (h, v, color="orange") => v && (!Array.isArray(v) || v.length) ? `<div class="block"><h3><span class="dot" style="background:${cor(color)}"></span>${h}</h3>${L(v)}</div>` : "";
  const HL = (h, v, cls) => v && (!Array.isArray(v) || v.length) ? `<div class="hl ${cls}"><div class="hl-h">${h}</div>${L(v)}</div>` : "";
  const enf = x.enf || {}, pub = x.pub || {};
  const drugs = FARM.filter(f => fm(f.id).d.includes(c));
  const fisio = x.fisio && x.fisio.length ? `<div class="block"><h3><span class="dot" style="background:${cor("purple")}"></span>Fisiopatologia passo a passo</h3><ol class="fisio">${x.fisio.map(s => `<li>${s}</li>`).join("")}</ol></div>` : "";
  const Q = [
    ["o","1. O que é?", B("Definição", x.o) + B("Classificação, tipos e estágios", x.tipos, "blue") + B("Transmissão", x.transm, "teal") + B("Precauções", x.prec, "teal")],
    ["p","2. Por que acontece?", B("Causas e fatores de risco", x.causa) + fisio],
    ["r","3. Como reconhecer?", B("Sinais e sintomas", x.sinais) + B("Sinais de alerta (piora)", x.alerta, "red") + B("Diagnóstico e exames", x.dx, "blue") + B("Diagnóstico diferencial", x.dd, "purple")],
    ["t","4. Como tratar?", B("Tratamento não farmacológico", x.nf, "green") + B("Tratamento farmacológico", x.tf, "blue") +
      (drugs.length ? `<div class="block"><h3><span class="dot" style="background:${cor("orange")}"></span>Medicamentos no bulário (${drugs.length})</h3><div class="tags">${drugs.map(f => `<a class="tg ${isCofen(f.id)?"green":"gray"}" href="#/farmaco/${f.id}">${esc(f.n)}</a>`).join("")}</div><p style="margin-top:8px"><a class="chip on" href="#/farmacos" data-doe="${c}">Ver com filtros em Fármacos</a></p><p style="font-size:12.5px;color:var(--muted)">Verde = consta no Anexo II da Res. Cofen 801/2026 (prescrição pelo enfermeiro conforme protocolo).</p></div>` : "") +
      B("Complicações e prognóstico", x.compl, "red") + B("Prevenção", x.prev, "green") + B("Notificação compulsória", x.notif, "yellow")],
    ["c","5. Como cuidar?", B("Avaliação de enfermagem (anamnese e exame físico)", enf.av) + B("Cuidados e prescrição de enfermagem", enf.cuid, "green") + B("Monitoramento", enf.mon, "blue") + (() => { const ids = dxDoe(c); const sem = (enf.nanda||[]).filter(n => !DX_BY_NAME[norm(n)]); return ids.length || sem.length ? `<div class="block"><h3><span class="dot" style="background:${cor("purple")}"></span>Diagnósticos de enfermagem</h3>${dxChips(ids)}${sem.length?`<ul style="margin-top:8px">${sem.map(n => `<li>${esc(n)}</li>`).join("")}</ul>`:""}${nicNocBlock(ids)}<p style="font-size:12.5px;color:var(--muted);margin-top:8px">Toque para ver o significado, um exemplo de como escrever e os cuidados.</p></div>` : ""; })() + B("Orientações de alta", enf.alta, "teal") +
      (Object.keys(pub).length ? `<div class="block"><h3><span class="dot" style="background:${cor("pink")}"></span>Particularidades por público</h3><ul>${Object.entries(pub).map(([k, v]) => `<li><b>${esc((PUB_N[k]||[k])[0])}:</b> ${v}</li>`).join("")}</ul></div>` : "")]
  ].filter(q => q[2]);
  const hls = HL("Qual é a primeira conduta?", x.conduta, "go") + HL("O que não posso esquecer", x.nao, "key") + HL("O que o enfermeiro não deve fazer", x.naofazer, "stop") + HL("Erros comuns na assistência", x.erros, "stop") + HL("O que mais cai em prova", x.prova, "key") + HL("Como diferenciar de doenças parecidas", x.dd, "info") + HL("Como explicar ao paciente", x.leigo, "info");
  const links = [...(x.temas||[]).map(i => "t:"+i), ...(x.c||[]).map(i => "c:"+i), ...(x.e||[]).map(i => "e:"+i)].map(refItem).filter(Boolean);
  const fontes = [...new Set([...(x.busca||[]), ...FONTES_BASE])].filter(k => FONTES[k]);
  const termo = x.termo || DOE_N[c];
  const done = store.get("chk", {})[c] || [];
  return `${head(esc(DOE_N[c]), esc(x.sist), {back:true, right:favBtn("d:"+c)})}
  <div class="chips q5">${Q.map(q => `<button class="chip" data-jump="q-${q[0]}">${q[1]}</button>`).join("")}<button class="chip" data-jump="q-hl">Destaques</button><button class="chip" data-jump="q-fontes">Fontes oficiais</button><button class="chip" data-jump="q-chk">Checklist</button></div>
  ${Q.map(q => `<div class="sec" id="q-${q[0]}">${q[1]}</div>${q[2]}`).join("")}
  <div class="sec" id="q-hl">Quadros de destaque</div><div class="hls">${hls}</div>
  ${links.length?`<div class="sec">Relacionados na Biblioteca, cálculos e escalas</div><div class="grid two">${links.join("")}</div>`:""}
  <div class="sec" id="q-fontes">Pesquisar em fontes oficiais</div>
  <div class="card"><div style="color:var(--muted);font-size:13.5px;margin-bottom:10px">Abre uma busca no Google restrita ao site oficial, com o termo “${esc(termo)}”. Confira sempre a versão mais recente de protocolos, PCDT e diretrizes.</div>
  <div class="tags">${fontes.map(k => `<a class="tg blue" target="_blank" rel="noopener" href="${gq(termo, [FONTES[k][1]])}">${esc(FONTES[k][0])} ↗</a>`).join("")}</div>
  <p style="margin-top:10px"><a class="chip on" target="_blank" rel="noopener" href="${gq(termo, fontes.map(k => FONTES[k][1]))}">Buscar em todas essas fontes ↗</a></p></div>
  <div class="sec" id="q-chk">Checklist de aprendizagem<span class="tag" id="chk-n">${done.length}/${CHK15.length}</span></div>
  <div class="card"><div style="color:var(--muted);font-size:13.5px;margin-bottom:8px">Tente responder sem consultar a ficha. Seu progresso fica salvo neste aparelho.</div>
  <div class="checks chk15">${CHK15.map((q, i) => `<label><input type="checkbox" data-dchk="${c}" value="${i}" ${done.includes(i)?"checked":""}>${esc(q)}</label>`).join("")}</div>
  <div style="display:flex;align-items:center;gap:10px;margin-top:10px"><div class="bar" style="flex:1"><div id="chk-bar" style="width:${Math.round(done.length/CHK15.length*100)}%"></div></div><span id="chk-pct" style="font-weight:700">${Math.round(done.length/CHK15.length*100)}%</span><button class="chip" data-dreset="${c}">Reiniciar</button></div></div>
  <p class="foot">Ficha educativa com texto próprio, organizada por roteiro de estudo. Não substitui protocolos, PCDT, diretrizes nem julgamento clínico.</p>`;
}

// ----- diagnósticos de enfermagem -----
function dxList(){
  const q = norm(state.xq || ""), dom = state.xdom || "";
  const list = DX.filter(x => (!dom || String(x.d) === dom) && (!q || norm([x.n, x.cod||"", (x.al||[]).join(" "), x.o, DX_DOM[x.d]].join(" ")).includes(q))).sort((a, b) => (a.ret?1:0) - (b.ret?1:0) || a.d - b.d || a.n.localeCompare(b.n));
  if (!list.length) return `<div class="empty-state">Nenhum diagnóstico encontrado.</div>`;
  let out = "", last = 0;
  list.forEach(x => { const g = x.ret ? "ret" : x.d; if (g !== last){ out += `${last ? "</div>" : ""}<div class="sec">${x.ret ? "Títulos de edições anteriores (não constam na 2024–2026)" : `Domínio ${x.d} • ${esc(DX_DOM[x.d])}`}</div><div class="grid two">`; last = g; } const tp = DX_TIPO[x.t]; out += item(`#/dx/${x.id}`, icBox("clipboard", tp[1]), esc(x.n), x.o, `<div class="tags">${x.cod ? `<span class="tg gray">${x.cod}</span>` : ""}<span class="tg ${tp[1]}">${tp[0]}</span></div>`); });
  return out + "</div>";
}
function viewDiagnosticos(){
  const doms = [["","Todos"], ...Object.entries(DX_DOM).filter(([k]) => DX.some(x => String(x.d) === k)).map(([k, v]) => [k, `${k}. ${v}`])];
  return `${head("Diagnósticos de enfermagem", `${DX.filter(x => !x.ret).length} diagnósticos da NANDA-I 2024–2026 · código e página do livro`, {back:true})}
  ${alertBox("info", "Título, código, domínio, classe e página conforme o livro <b>NANDA-I 2024–2026</b>. As explicações e as listas (características definidoras, fatores, população em risco e condições associadas) são <b>resumos próprios do NeoNurse</b>, para estudo. <b>A lista completa e a definição oficial estão no livro, na página indicada em cada diagnóstico.</b>")}
  <div class="seg" style="margin-bottom:12px"><a class="chip on" href="#/diagnosticos">Diagnósticos (NANDA-I)</a><a class="chip" href="#/nic">Intervenções (NIC)</a><a class="chip" href="#/noc">Resultados (NOC)</a></div>
  ${searchBox("q-dx", "Buscar diagnóstico...", state.xq||"")}
  ${chips(doms, state.xdom||"", "data-xdom")}
  <div id="dx-list">${dxList()}</div>`;
}
function viewDx(id){
  if (DX_ALIAS[id]) { location.replace("#/dx/" + DX_ALIAS[id]); return ""; }
  const x = dxById(id); if (!x) return notFound(); addRecent("x:"+id);
  const tp = DX_TIPO[x.t], S = x.s || [];
  const L = a => `<ul class="dx-ul">${a.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
  const farms = FARM.filter(f => dxFarm(f).includes(x.id)), does = DOENCAS.filter(([c]) => FICHAS[c] && dxDoe(c).includes(x.id));
  const sec = (k, h, arr, hint) => (x.ret ? arr && arr.length : S.includes(k)) ? `<div><h3>${h}</h3>${arr && arr.length ? L(arr) : `<p class="dx-p">${hint || "Veja a lista no livro."}</p>`}</div>` : "";
  const cat = {p:"Com foco no problema", r:"Potencial para deteriorar (risco)", s:"Potencial para melhorar (promoção da saúde)"}[x.t];
  const como = x.t === "r" ? `<ol class="dx-ul"><li>Confirme que o problema <b>ainda não existe</b>, mas há fatores de risco presentes.</li><li>Escreva: título + <b>relacionado a</b> (os fatores de risco que você encontrou). Não use “evidenciado por”.</li><li>Se houver população em risco ou condição associada, cite no histórico — elas ajudam a justificar o diagnóstico, mas a enfermagem age sobre os <b>fatores de risco</b>.</li><li>Escolha 1–2 resultados (NOC), pontue o escore atual e a meta, e prescreva as intervenções (NIC) para eliminar ou reduzir os fatores.</li></ol>`
    : x.t === "s" ? `<ol class="dx-ul"><li>Use quando a pessoa <b>expressa o desejo</b> de melhorar algo que já está razoável.</li><li>Escreva: título + <b>evidenciado por</b> (o que a pessoa disse ou demonstrou).</li><li>Combine metas com ela (NOC) e escolha intervenções (NIC) de ensino e apoio.</li></ol>`
    : `<ol class="dx-ul"><li>Confira se o paciente tem <b>características definidoras</b> (sinais e sintomas) que você observou ou ele relatou.</li><li>Identifique a <b>causa</b> (fatores relacionados) — é sobre ela que a enfermagem vai agir.</li><li>Escreva: título + <b>relacionado a</b> (fator) + <b>evidenciado por</b> (características). População em risco e condições associadas ajudam no raciocínio, mas não entram no “relacionado a”.</li><li>Escolha os resultados (NOC) com escore atual → meta e prazo, e as intervenções (NIC) com frequência.</li><li>Reavalie a cada plantão: o diagnóstico continua, melhorou ou foi resolvido?</li></ol>`;
  return `${head("", "", {back:true, right:favBtn("x:"+x.id)})}
  <div class="dx-page">
    <div class="dx-dom">Domínio ${x.d} • ${esc(DX_DOM[x.d])}${x.cl ? ` · Classe: ${esc(x.cl)}` : ""}</div>
    <div class="dx-meta">${x.cod ? `<span class="dx-cod">Código ${x.cod}</span>` : ""}<span>${cat}</span>${x.pg ? `<span>Livro NANDA-I 2024–2026: pág. ${x.pg}</span>` : ""}</div>
    <h1 class="dx-t">${esc(x.n)}</h1>
    ${x.ret ? `<div class="hl stop" style="margin-bottom:10px"><div class="hl-h">Atenção</div>Este título <b>não aparece na edição 2024–2026</b> da NANDA-I. Fica aqui só para consulta de materiais antigos. Escolha um diagnóstico atual que corresponda.</div>` : ""}
    ${x.al && x.al.length ? `<div class="dx-al">Nome em edições anteriores / também aparece como: ${x.al.map(esc).join(" · ")}</div>` : ""}
    <div class="dx-def"><div class="dx-def-h">O que quer dizer (explicação própria)</div>${esc(x.o)}</div>
    <div class="dx-cols">
      ${sec("CD", "Características definidoras", x.c, "Veja a lista no livro.")}
      ${sec("FR", "Fatores relacionados", x.t !== "r" ? x.f : [])}
      ${sec("FRisco", "Fatores de risco", x.t === "r" ? x.f : [])}
      ${sec("POP", "População em risco", x.pop)}
      ${sec("CA", "Condições associadas", x.ca)}
    </div>
    <p class="dx-p" style="font-size:12.5px">Listas em resumo próprio. ${x.pg ? `A lista oficial completa está na pág. ${x.pg} do livro.` : ""} <b>População em risco</b> = grupos mais vulneráveis (idade, situação); <b>condições associadas</b> = doenças, tratamentos ou procedimentos que a enfermagem não modifica sozinha.</p>
    <div class="dx-ex"><div class="dx-def-h">Como escrever no prontuário (exemplo)</div>${esc(x.ex)}<button class="chip" data-copy="${esc(x.ex)}" style="margin-top:10px;display:block">Copiar exemplo</button></div>
    <div class="block" style="margin-top:14px"><h3><span class="dot" style="background:${cor("blue")}"></span>Como usar este diagnóstico — passo a passo</h3>${como}</div>
    <div class="dx-cols">
      <div><h3>Resultados esperados (NOC)</h3><div class="tags">${(x.noc||[]).map(nocA).join("")}</div></div>
      <div><h3>Intervenções (NIC)</h3><div class="tags">${(x.nic||[]).map(nicA).join("")}</div></div>
    </div>
    <div class="block" style="margin-top:14px"><h3><span class="dot" style="background:${cor("green")}"></span>Cuidados / prescrição de enfermagem</h3>${L(x.cuid||[])}</div>
    ${does.length ? `<div class="sec">Aparece nas doenças</div><div class="tags">${does.map(([c, n]) => `<a class="tg doe" href="#/doenca/${c}">${esc(n)} ›</a>`).join("")}</div>` : ""}
    ${farms.length ? `<div class="sec">Medicamentos em que este diagnóstico é sugerido (${farms.length})</div><div class="tags">${farms.map(f => `<a class="tg gray" href="#/farmaco/${f.id}">${esc(f.n)}</a>`).join("")}</div>` : ""}
    <p class="dx-foot">Referência: NANDA International. <i>Diagnósticos de enfermagem da NANDA-I: definições e classificação 2024–2026</i>. Código, título, domínio, classe e página seguem o livro; explicações e listas são texto educativo próprio do NeoNurse.</p>
  </div>`;
}

// ----- NIC e NOC -----
const NN_AVISO = k => alertBox("info", `Títulos conforme a classificação <b>${k}</b>. As explicações e os exemplos são um guia de estudo próprio do NeoNurse. <b>Para a definição oficial, o código e a lista completa de ${k === "NIC" ? "atividades" : "indicadores"}, consulte o livro ${k}</b> (edição vigente).`);
function nnList(k){
  const q = norm(k === "NIC" ? state.iq || "" : state.oq || ""), M = k === "NIC" ? NICS : NOCS;
  const list = Object.values(M).filter(x => !q || norm(x.n + " " + x.o).includes(q)).sort((a, b) => a.n.localeCompare(b.n));
  if (!list.length) return `<div class="empty-state">Nada encontrado.</div>`;
  const grp = {}; list.forEach(x => { const l = norm(x.n).charAt(0).toUpperCase(); (grp[l] = grp[l] || []).push(x); });
  return Object.keys(grp).sort().map(l => `<div class="sec">${l}<span class="tag">${grp[l].length}</span></div><div class="grid two">${grp[l].map(x => item(`#/${k.toLowerCase()}/${x.id}`, icBox(k === "NIC" ? "activity" : "gauge", k === "NIC" ? "blue" : "green"), esc(x.n), x.o)).join("")}</div>`).join("");
}
function viewNN(k){
  const M = k === "NIC" ? NICS : NOCS, qid = k === "NIC" ? "q-nic" : "q-noc";
  return `${head(k === "NIC" ? "Intervenções de enfermagem (NIC)" : "Resultados esperados (NOC)", `${Object.keys(M).length} ${k === "NIC" ? "intervenções" : "resultados"} · guia rápido`, {back:true})}
  <div class="seg" style="margin-bottom:12px"><a class="chip ${k==="NIC"?"on":""}" href="#/nic">Intervenções (NIC)</a><a class="chip ${k==="NOC"?"on":""}" href="#/noc">Resultados (NOC)</a><a class="chip" href="#/diagnosticos">Diagnósticos (NANDA-I)</a></div>
  ${NN_AVISO(k)}
  <div class="card" style="margin-bottom:12px;font-size:13.5px;color:var(--muted)"><b style="color:var(--text)">Como se encaixa no processo de enfermagem:</b> o <b style="color:var(--text)">diagnóstico</b> (NANDA-I) diz qual é o problema ou risco → o <b style="color:var(--text)">resultado esperado</b> (NOC) diz aonde você quer chegar e como medir → a <b style="color:var(--text)">intervenção</b> (NIC) diz o que você vai fazer para chegar lá.</div>
  ${searchBox(qid, "Buscar...", (k === "NIC" ? state.iq : state.oq) || "")}
  <div id="nn-list">${nnList(k)}</div>`;
}
function viewNic(id){
  const x = NICS[id]; if (!x) return notFound(); addRecent("i:"+id);
  const dxs = DX.filter(d => (d.nic||[]).some(n => slug(n) === id));
  return `${head("", "", {back:true, right:favBtn("i:"+id)})}
  <div class="dx-page">
    <div class="dx-dom">Intervenção de enfermagem (NIC)</div>
    <div class="dx-meta"><span>Código: consulte o livro NIC</span></div>
    <h1 class="dx-t">${esc(x.n)}</h1>
    <div class="dx-def"><div class="dx-def-h">O que é</div>${esc(x.o)}</div>
    <h3 class="nn-h3">Na prática, o que fazer</h3><ul class="dx-ul">${x.a.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
    <div class="dx-ex"><div class="dx-def-h">Como escrever na prescrição de enfermagem</div>Use verbos de ação no infinitivo, com o que, como, quando e com que frequência. Ex.: “${esc(x.a[0])}” + a frequência (ex.: de 6/6 h, a cada plantão, antes das refeições) + quem executa, quando necessário.<div class="dx-hint">A intervenção NIC é o nome do conjunto de cuidados; na prescrição você escreve as <b>ações</b> (atividades) que fará.</div></div>
    <div class="dx-ex"><div class="dx-def-h">Como usar esta intervenção — passo a passo</div><ol class="dx-ul"><li><b>Parta do diagnóstico:</b> confirme que o paciente tem um diagnóstico de enfermagem${dxs.length ? ` em que esta intervenção se encaixa (ex.: <b>${esc(dxs[0].n)}</b>)` : ""}.</li><li><b>Defina o resultado esperado (NOC)</b> que você quer alcançar, com escore atual e meta.</li><li><b>Escolha as atividades</b> da lista acima que servem para esse paciente — não precisa usar todas.</li><li><b>Escreva na prescrição</b> cada atividade com verbo no infinitivo + frequência/horário (ex.: “${esc((x.a[1]||x.a[0]))}” de 6/6 h).</li><li><b>Execute, observe a resposta e registre</b> na evolução. Se a meta não estiver sendo atingida, troque ou acrescente atividades.</li></ol></div>
    ${dxs.length ? `<div class="sec">Usada nos diagnósticos</div>${dxChips(dxs.map(d => d.id))}` : ""}
    <p class="dx-foot">Referência oficial: <i>Classificação das Intervenções de Enfermagem (NIC)</i> — consulte a edição vigente para definição, código e atividades oficiais. Texto desta página: guia educativo próprio do NeoNurse.</p>
  </div>`;
}
function viewNoc(id){
  const x = NOCS[id]; if (!x) return notFound(); addRecent("o:"+id);
  const dxs = DX.filter(d => (d.noc||[]).some(n => slug(n) === id)), es = (window.NOC_ESC||{})[x.e] || ["",""];
  const pts = es[1].split(" · ");
  return `${head("", "", {back:true, right:favBtn("o:"+id)})}
  <div class="dx-page">
    <div class="dx-dom">Resultado esperado (NOC)</div>
    <div class="dx-meta"><span>Escala: ${esc(es[0])}</span><span>Código: consulte o livro NOC</span></div>
    <h1 class="dx-t">${esc(x.n)}</h1>
    <div class="dx-def"><div class="dx-def-h">O que mede</div>${esc(x.o)}</div>
    <h3 class="nn-h3">O que observar para pontuar (indicadores)</h3><ul class="dx-ul">${x.ind.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
    <h3 class="nn-h3">Escala de 1 a 5</h3><div class="noc-scale">${pts.map((p, i) => `<div class="noc-p p${i+1}"><b>${i+1}</b><span>${esc(p.replace(/^\d+ = /, ""))}</span></div>`).join("")}</div>
    <div class="dx-ex"><div class="dx-def-h">Como usar este resultado — passo a passo</div><ol class="dx-ul"><li><b>Escolha 2 a 4 indicadores</b> da lista acima que fazem sentido para o paciente.</li><li><b>Pontue cada indicador de 1 a 5</b> usando a escala (${esc(es[0]).toLowerCase()}). A média ou o menor valor é o <b>escore atual</b>.</li><li><b>Defina a meta</b> (escore esperado) e o <b>prazo</b> — ex.: subir de 2 para 4 em 72 h.</li><li><b>Prescreva as intervenções (NIC)</b> que vão levar à meta.</li><li><b>Reavalie</b> a cada plantão/evolução com a mesma escala e registre: melhorou, manteve ou piorou.</li></ol></div>
    <div class="dx-ex"><div class="dx-def-h">Exemplo de registro</div>Pontue na admissão (escore atual) e defina a meta (escore esperado) e o prazo. Ex.: “${esc(x.n)}: atual 2 → meta 4 em 72 h”. Reavalie a cada evolução.<div class="dx-hint">5 é sempre o melhor resultado; a meta precisa ser realista para o paciente.</div></div>
    ${dxs.length ? `<div class="sec">Usado nos diagnósticos</div>${dxChips(dxs.map(d => d.id))}` : ""}
    <p class="dx-foot">Referência oficial: <i>Classificação dos Resultados de Enfermagem (NOC)</i> — consulte a edição vigente para definição, código e indicadores oficiais. Texto desta página: guia educativo próprio do NeoNurse.</p>
  </div>`;
}

// ----- revisão -----
function viewRevisao(){
  const decks = [["Todos","Todos"]].concat(FCAT.map(c => [c,c]));
  if (!state.queue){ state.queue = sessionQueue(state.deck); state.qi = 0; state.flip = false; }
  const q = state.queue, c = q[state.qi];
  const {due, fresh, total} = dueCards(state.deck);
  const top = `${head("Revisão", `${due.length} vencidos · ${fresh.length} novos · ${total} cards`, {back:true})}${chips(decks, state.deck, "data-deck")}`;
  if (!c) return `${top}<div class="card empty-state"><div style="font-size:40px">🎉</div><div style="font-weight:700;color:var(--text);margin:8px 0">Revisão concluída!</div>Volte amanhã para os próximos cards.<div style="margin-top:14px"><button class="chip on" id="rev-more">Estudar mais 20</button></div></div>`;
  return `${top}
  <div style="display:flex;justify-content:space-between;color:var(--muted);font-size:13px"><span>${state.qi+1} de ${q.length}</span><span>${esc(c.deck)}</span></div>
  <div class="flash ${state.flip?"flip":""}" id="flash"><div class="inner">
    <div class="face"><div class="k">${esc(c.k)}</div><div class="q">${esc(c.q)}</div><div class="k" style="margin-top:14px;color:var(--faint)">toque para ver a resposta</div></div>
    <div class="face back"><div class="k">${esc(c.k)}</div><div class="a">${esc(c.a)}</div></div>
  </div></div>
  ${state.flip?`<div class="grade"><button class="g1" data-grade="1">Errei</button><button class="g2" data-grade="2">Difícil</button><button class="g3" data-grade="3">Fácil</button></div>`:`<div class="grade" style="grid-template-columns:1fr"><button class="g3" id="rev-show" style="background:var(--accent);color:#1a0d00;border:none">Mostrar resposta</button></div>`}`;
}
function grade(g){
  const c = state.queue[state.qi]; const srs = store.get("srs", {}); const cur = srs[c.id] || {b:0};
  let b = cur.b, due;
  if (g === 1){ b = 0; due = Date.now() + 10*60000; state.queue.push(c); }
  else if (g === 2){ b = Math.max(1, b); due = Date.now() + 86400000; }
  else { b = Math.min(b + 1, SRS_INT.length - 1); due = Date.now() + SRS_INT[b]*86400000; }
  srs[c.id] = {b, due}; store.set("srs", srs);
  state.qi++; state.flip = false; render();
}

// ----- prescrição -----
function viewPrescricao(){
  const total = COFEN.reduce((a, s) => a + s.itens.length, 0);
  return `${head("Prescrição", "Enfermeiro prescritor · Resolução Cofen nº 801/2026")}
  ${searchBox("q-presc", "Buscar medicamento da lista ou guia...", state.pq)}
  <a class="hero" href="#/receita" style="margin-bottom:12px"><div class="play">${ic("clipboard",22)}</div><div class="tx" style="flex:1"><div class="t">Gerar receituário</div><div class="d">Simples ou sujeito à retenção · pronto para imprimir</div></div>${ic("chev",22)}</a>
  ${alertBox("info", "O enfermeiro prescreve na <b>consulta de enfermagem</b>, com base em <b>protocolo aprovado</b> pelo serviço ou em programa de saúde pública (Art. 2º). A lista do Anexo II é o mínimo reconhecido pelo Cofen; o protocolo local pode ampliá-la.")}
  <div id="presc-guias">${prescGuias()}</div>
  <div class="sec">Medicamentos do Anexo II<span class="tag">${total}</span></div>
  ${chips([["Todas","Todas as áreas"]].concat(COFEN.map(s => [s.id, s.n])), state.pcat, "data-pcat")}
  <div id="cofen-list">${cofenList()}</div>
  <p class="foot">Resumo educativo da Res. Cofen 801/2026. Siga sempre o protocolo aprovado no seu serviço.</p>`;
}
function prescGuias(){
  const q = (state.pq || "").trim();
  const list = q ? search(q, "p:").map(x => x.k) : GUIAS.map(g => "p:" + g.id);
  if (!list.length) return "";
  return `<div class="sec">Guias<span class="tag">${list.length}</span></div><div class="grid two">${list.map(refItem).join("")}</div>`;
}
function cofenList(){
  const q = norm(state.pq || "").trim().split(/\s+/).filter(Boolean);
  const secs = state.pcat === "Todas" ? COFEN : COFEN.filter(s => s.id === state.pcat);
  const html = secs.map(s => {
    const it = s.itens.filter(([n, u, f]) => { const tx = norm([n, u, (farm(f) || {}).n, (farm(f) || {}).com, s.n].join(" ")); return q.every(w => tx.includes(w)); });
    if (!it.length) return "";
    return `<div class="sec" style="margin-top:16px">${ic(s.ic,16,`style="color:${cor(s.cor)}"`)} ${esc(s.n)}<span class="tag">${it.length}</span></div>
    <div class="crows">${it.map(([n, u, f]) => `<a class="crow" href="${farm(f)?`#/farmaco/${f}`:"#/prescricao"}"><div class="tx"><div class="t">${esc(n)}</div><div class="d">${esc(u)}</div></div><span class="chev">${ic("chev",16)}</span></a>`).join("")}
    <div class="cref">Protocolo de referência: ${esc(s.ref)}</div></div>`;
  }).join("");
  return html || `<div class="empty-state">Nenhum medicamento da lista encontrado.</div>`;
}
function viewGuia(id){
  const g = guia(id); if (!g) return notFound(); addRecent("p:" + id);
  const secs = g.s.map(([h, body]) => `<div class="block"><h3><span class="dot" style="background:${cor(g.cor)}"></span>${esc(h)}</h3>${Array.isArray(body)?`<ul>${body.map(x => `<li>${x}</li>`).join("")}</ul>`:`<p>${body}</p>`}</div>`);
  const half = Math.ceil(secs.length / 2);
  const chk = g.check ? `<div class="block"><h3><span class="dot" style="background:${cor(g.cor)}"></span>Checklist da receita <span class="tg" id="pchk-n" style="margin-left:auto;text-transform:none;letter-spacing:0">0 de ${g.check.length}</span></h3><div class="checks" style="margin:0">${g.check.map((c, i) => `<label><input type="checkbox" data-pchk="${i}"><span>${esc(c)}</span></label>`).join("")}</div></div>` : "";
  return `${head(esc(g.t), esc(g.d), {back:true, right:favBtn("p:" + id)})}
  <div class="tags" style="margin:-8px 0 14px"><a class="tg" href="#/prescricao">Prescrição · Cofen 801/2026</a></div>
  ${chk}
  ${secs.length > 3 ? `<div class="cols"><div>${secs.slice(0, half).join("")}</div><div>${secs.slice(half).join("")}</div></div>` : secs.join("")}
  <div class="sec">Ferramentas</div>
  <div class="grid two">${item("#/receita", icBox("clipboard","orange"), "Gerar receituário", "Simples ou sujeito à retenção, para imprimir")}${refItem("c:dose-peso")}</div>
  <p class="foot">Resumo educativo. Confira o texto integral da resolução e o protocolo do serviço.</p>`;
}

// ----- gerador de receituário -----
const RX_SAVE = ["nome","coren","cat","uf","esp","end","tel","email","cidade","servico","cnpj","prot","protinst","tipo"];
const rx = Object.assign({tipo:"simples", cat:"ENF"}, store.get("rx", {}));
const today = () => new Date(Date.now() - new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
if (!rx.data) rx.data = today();
function viewReceita(){
  const fi = (k, l, ph="", type="text", wide=false) => `<label class="fi${wide?" wide":""}"><span>${l}</span><input type="${type}" data-rx="${k}" value="${esc(rx[k]||"")}" placeholder="${esc(ph)}" autocomplete="off"></label>`;
  const opt = (k, list) => `<div class="opts" style="margin:0 0 12px">${list.map(([v,l]) => `<button data-rxo="${k}" data-val="${v}" class="${rx[k]===v?"on":""}">${l}</button>`).join("")}</div>`;
  return `${head("Gerar receituário", "Modelos do Anexo I da Res. Cofen 801/2026", {back:true})}
  ${opt("tipo", [["simples","Receituário simples"],["retencao","Sujeito à retenção (antimicrobianos)"]])}
  <div class="calc-wrap"><div>
    <div class="block"><h3><span class="dot"></span>Prescritor e serviço <span style="margin-left:auto;text-transform:none;letter-spacing:0;font-weight:500">salvo neste aparelho</span></h3>
      <div class="fgrid">${fi("nome","Nome completo / nome social","","text",true)}${fi("coren","Nº do Coren","000.000")}${fi("uf","UF","SP")}</div>
      ${opt("cat", [["ENF","Enfermeiro(a) — ENF"],["OBST","Obstetriz — OBST"]])}
      <div class="fgrid">${fi("esp","Especialização")}${fi("tel","Telefone")}${fi("email","E-mail","","email")}${fi("end","Endereço profissional","","text",true)}${fi("cidade","Cidade/UF")}${fi("servico","Serviço de saúde","UBS ...","text",true)}${fi("cnpj","CNPJ")}</div>
    </div>
    <div class="block"><h3><span class="dot" style="background:${cor("blue")}"></span>Paciente <span style="margin-left:auto;text-transform:none;letter-spacing:0;font-weight:500">não é salvo</span></h3>
      <div class="fgrid">${fi("pnome","Nome completo / nome social","","text",true)}${fi("pnasc","Data de nascimento","","date")}${fi("pcpf","CPF")}${fi("psexo","Sexo")}${fi("pend","Endereço","","text",true)}</div>
    </div>
    <div class="block"><h3><span class="dot" style="background:${cor("green")}"></span>Prescrição</h3>
      <select id="rx-add" class="rx-select"><option value="">+ Inserir medicamento do Anexo II...</option>${COFEN.map((s, si) => `<optgroup label="${esc(s.n)}">${s.itens.map(([n], ii) => `<option value="${si}:${ii}">${esc(n)}</option>`).join("")}</optgroup>`).join("")}</select>
      <textarea data-rx="itens" class="rx-ta" rows="9" placeholder="1. Nome genérico + concentração — forma farmacêutica&#10;   Tomar ___ por via ___, de ___ em ___ horas, por ___ dias.&#10;   Quantidade: ___">${esc(rx.itens||"")}</textarea>
      <div class="fgrid" style="margin-top:10px">${fi("prot","Protocolo utilizado e ano","PCDT IST — MS, 2022","text",true)}${fi("protinst","Instituição/órgão que aprovou o protocolo","Secretaria Municipal de Saúde","text",true)}${fi("data","Data de emissão","","date")}</div>
    </div>
  </div><div class="res-col">
    <div class="sec" style="margin-top:0">Pré-visualização</div>
    <div class="rx-prev" id="rx-prev">${receitaHTML()}</div>
    <div class="actionbar"><button class="ghost" id="rx-clear">${ic("refresh",18)}Novo paciente</button><button class="primary" id="rx-print">${ic("download",18)}Imprimir / PDF</button></div>
  </div></div>
  <p class="foot">Confira os campos obrigatórios do Art. 3º antes de assinar. A receita só é válida com assinatura do prescritor.</p>`;
}
function receitaHTML(){
  const d = rx, e = s => esc(s || "");
  const fmtD = s => s ? s.split("-").reverse().join("/") : "____/____/______";
  const coren = `COREN-${e(d.uf)||"UF"} ${e(d.coren)||"________"}-${d.cat||"ENF"}`;
  const L = n => `<span class="rx-line" style="min-width:${n}px"></span>`;
  const emit = `<div class="rx-box"><div><b>${e(d.nome)||"Nome do(a) prescritor(a)"}</b> · ${coren}${d.esp?` · ${e(d.esp)}`:""}</div><div>${[e(d.end),e(d.cidade),e(d.tel),e(d.email)].filter(Boolean).join(" · ")||"Endereço · Cidade/UF · Telefone · E-mail"}</div><div>${e(d.servico)||"Serviço de saúde"} · CNPJ: ${e(d.cnpj)||L(120)}</div></div>`;
  const pac = `<div class="rx-box"><div><b>Paciente:</b> ${e(d.pnome)||L(220)}</div><div>Nascimento: ${d.pnasc?fmtD(d.pnasc):L(80)} · Sexo: ${e(d.psexo)||L(50)} · CPF: ${e(d.pcpf)||L(110)}</div><div>Endereço: ${e(d.pend)||L(260)}</div></div>`;
  const corpo = `<div class="rx-lab">Prescrição</div><div class="rx-body">${e(d.itens)||"<span style='color:#999'>Os medicamentos aparecem aqui.</span>"}</div>
    <div class="rx-box small"><div><b>Protocolo:</b> ${e(d.prot)||L(220)}</div><div><b>Instituição/órgão que aprovou:</b> ${e(d.protinst)||L(200)}</div></div>
    <div class="rx-sign"><div>${e(d.cidade)||"Cidade"}, ${fmtD(d.data)}</div><div class="sg"><div class="ln"></div><div>${e(d.nome)||"Assinatura do(a) enfermeiro(a)"}</div><div>${coren}</div></div></div>`;
  if (d.tipo !== "retencao") return `<div class="rx-paper"><div class="rx-title">Receituário</div>${emit}${pac}${corpo}</div>`;
  const comprador = `<div class="rx-2"><div class="rx-box small"><b>Identificação do comprador</b><div>Nome: ${L(150)}</div><div>RG: ${L(70)} Órgão exp.: ${L(40)}</div><div>CPF: ${L(110)}</div><div>Endereço: ${L(130)}</div><div>Cidade: ${L(70)} UF: ${L(24)} Tel.: ${L(60)}</div></div>
    <div class="rx-box small"><b>Identificação do fornecedor</b><div>Farmacêutico(a): ${L(110)}</div><div>CRF: ${L(60)}</div><div>Farmácia: ${L(120)} CNPJ: ${L(80)}</div><div>Endereço: ${L(120)} Tel.: ${L(50)}</div><div>Data: ${L(60)} Assinatura: ${L(90)}</div></div></div>`;
  const via = n => `<div class="rx-paper"><div class="rx-title">Receituário sujeito à retenção<span class="rx-via">${n}</span></div>${emit}${pac}${corpo}${comprador}</div>`;
  return via("1ª via — Paciente") + via("2ª via — Farmácia");
}
function rxRefresh(){ const p = $("#rx-prev"); if (p) p.innerHTML = receitaHTML(); }
function rxSave(){ const o = {}; RX_SAVE.forEach(k => { if (rx[k]) o[k] = rx[k]; }); store.set("rx", o); }
function rxPrint(){
  let a = $("#print-area"); if (!a){ a = document.createElement("div"); a.id = "print-area"; document.body.appendChild(a); }
  a.innerHTML = receitaHTML(); window.print();
}

function notFound(){ return `${head("Não encontrado", "", {back:true})}<div class="empty-state">Esse conteúdo não existe.</div>`; }

// ---------- navegação ----------
const TABS = [["inicio","Início","home"],["farmacos","Fármacos","pill"],["calculos","Cálculos","calc"],["prescricao","Prescrição","clipboard"],["biblioteca","Biblioteca","book"],["escalas","Escalas","gauge"]];
function parseHash(){ const h = location.hash.replace(/^#\/?/, ""); const [path, qs] = h.split("?"); const parts = path.split("/").filter(Boolean); const params = Object.fromEntries(new URLSearchParams(qs||"")); return {parts, params}; }
function tabOf(p){ return {farmaco:"farmacos",calc:"calculos",tema:"biblioteca",area:"biblioteca",doenca:"biblioteca",doencas:"biblioteca",dx:"biblioteca",diagnosticos:"biblioteca",nic:"biblioteca",noc:"biblioteca",escala:"escalas",revisao:"inicio",presc:"prescricao",receita:"prescricao"}[p] || p || "inicio"; }
function renderNav(active){
  $("#nav").innerHTML = `<div class="brand"><svg width="30" height="30" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#ff8a1f"/><path d="M27 16h10v11h11v10H37v11H27V37H16V27h11z" fill="#1a0d00"/></svg>NeoNurse</div>` +
    TABS.map(([id,l,i]) => `<a href="#/${id}" class="${active===id?"on":""}">${ic(i)}<span>${l}</span></a>`).join("");
}
function render(){
  const {parts, params} = parseHash(); const p = parts[0] || "inicio";
  if (p !== "revisao") state.queue = null;
  renderNav(tabOf(p));
  const V = {inicio:viewHome, farmacos:viewFarmacos, calculos:viewCalculos, biblioteca:viewBiblioteca, escalas:viewEscalas, revisao:viewRevisao, prescricao:viewPrescricao, receita:viewReceita, doencas:viewDoencas, diagnosticos:viewDiagnosticos};
  let html;
  if (p === "farmaco") html = viewFarmaco(parts[1]);
  else if (p === "presc") html = viewGuia(parts[1]);
  else if (p === "receita" && params.drug && RX_EX[params.drug] && COFEN_MAP[params.drug]){
    const [med, pos, qtd, tipo] = RX_EX[params.drug];
    rx.itens = `1. ${med}\n   ${pos}\n   Quantidade: ${qtd}`; rx.tipo = tipo === "r" ? "retencao" : "simples";
    if (!rx.prot) rx.prot = COFEN_MAP[params.drug][0][0].ref;
    rxSave(); history.replaceState(null, "", "#/receita"); html = viewReceita();
  }
  else if (p === "calc") html = viewCalc(parts[1], params);
  else if (p === "escala") html = viewEscala(parts[1]);
  else if (p === "tema") html = viewTema(parts[1]);
  else if (p === "area") html = viewArea(parts[1]);
  else if (p === "doenca") html = viewDoenca(parts[1]);
  else if (p === "dx") html = viewDx(parts[1]);
  else if (p === "nic") html = parts[1] ? viewNic(parts[1]) : viewNN("NIC");
  else if (p === "noc") html = parts[1] ? viewNoc(parts[1]) : viewNN("NOC");
  else html = (V[p] || viewHome)();
  const main = $("#main"); main.innerHTML = `<div class="page">${html}</div>`;
  bindView(p, parts);
}
let lastHash = "";
window.addEventListener("hashchange", () => { const keepScroll = false; render(); if (!keepScroll) window.scrollTo(0, 0); });

// ---------- eventos ----------
function bindView(p, parts = []){
  if (p === "inicio" || p === ""){
    const q = $("#q-home"); if (!q) return;
    const upd = () => { state.hq = q.value; const has = q.value.trim(); $("#home-results").innerHTML = has ? searchResults(q.value) : ""; $("#home-body").hidden = !!has; };
    q.addEventListener("input", upd); if (q.value) upd();
    const b = $("#install-btn"); if (b && deferredPrompt){ b.style.display = "inline-block"; }
  }
  if (p === "farmacos"){ const q = $("#q-farm"); q.addEventListener("input", () => { state.fq = q.value; $("#farm-list").innerHTML = farmList(); }); }
  if (p === "calculos"){ const q = $("#q-calc"); q.addEventListener("input", () => { state.cq = q.value; $("#calc-list").innerHTML = calcList(); }); }
  if (p === "escalas"){ const q = $("#q-esc"); q.addEventListener("input", () => { state.eq = q.value; const pos = q.selectionStart; render(); const n = $("#q-esc"); n.focus(); n.setSelectionRange(pos, pos); }); }
  if (p === "biblioteca"){ const q = $("#q-bib"); const upd = () => { state.bq = q.value; $("#bib-res").innerHTML = bibResults(); $("#bib-body").hidden = !!q.value.trim(); }; q.addEventListener("input", upd); if (q.value) upd(); }
  if (p === "calc"){ bindDrugPicker(); }
  if ((p === "nic" || p === "noc") && !parts[1]){ const q = $(p === "nic" ? "#q-nic" : "#q-noc"); q.addEventListener("input", () => { state[p === "nic" ? "iq" : "oq"] = q.value; $("#nn-list").innerHTML = nnList(p.toUpperCase()); }); }
  if (p === "diagnosticos"){ const q = $("#q-dx"); q.addEventListener("input", () => { state.xq = q.value; $("#dx-list").innerHTML = dxList(); }); }
  if (p === "doencas"){ const q = $("#q-doe"); q.addEventListener("input", () => { state.dq = q.value; const qq = norm(q.value); const l = DOENCAS.filter(([c, n]) => FICHAS[c] && (!qq || norm(n + " " + FICHAS[c].sist + " " + FICHAS[c].o).includes(qq))); $("#doe-list").innerHTML = l.map(([c]) => doeItem(c)).join("") || `<div class="empty-state">Nada encontrado.</div>`; }); }
  if (p === "prescricao"){ const q = $("#q-presc"); q.addEventListener("input", () => { state.pq = q.value; $("#presc-guias").innerHTML = prescGuias(); $("#cofen-list").innerHTML = cofenList(); }); }
  if (p === "receita"){
    $("#rx-add").addEventListener("change", e => {
      const v = e.target.value; if (!v) return; const [si, ii] = v.split(":").map(Number); const s = COFEN[si], [nome] = s.itens[ii];
      const cur = (rx.itens || "").replace(/\s+$/, ""); const n = (cur.match(/^\d+\./gm) || []).length + 1;
      rx.itens = (cur ? cur + "\n\n" : "") + `${n}. ${nome}\n   Tomar/aplicar ____ por via ____, de ____ em ____ horas, por ____ dias.\n   Quantidade: ____`;
      if (!rx.prot){ rx.prot = s.ref; const pi = $('[data-rx="prot"]'); if (pi) pi.value = rx.prot; rxSave(); }
      $('[data-rx="itens"]').value = rx.itens; e.target.value = ""; rxRefresh();
    });
  }
}
document.addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.rx){ rx[t.dataset.rx] = t.value; if (RX_SAVE.includes(t.dataset.rx)) rxSave(); rxRefresh(); return; }
  if (t.dataset.dchk){ const c = t.dataset.dchk, all = store.get("chk", {}); all[c] = $$("[data-dchk]").filter(x => x.checked).map(x => +x.value); store.set("chk", all); const n = all[c].length, pct = Math.round(n / CHK15.length * 100); $("#chk-n").textContent = `${n}/${CHK15.length}`; $("#chk-bar").style.width = pct + "%"; $("#chk-pct").textContent = pct + "%"; return; }
  if (t.dataset.pchk !== undefined){ const n = $$("[data-pchk]").filter(x => x.checked).length, all = $$("[data-pchk]").length; const b = $("#pchk-n"); if (b){ b.textContent = n === all ? "Completa ✓" : `${n} de ${all}`; b.className = n === all ? "tg green" : "tg"; } return; }
  if (t.dataset.k && curCalc && $("#calc-fields")){ curV[t.dataset.k] = t.value; refreshCalc(false); }
  if (t.dataset.chk && curCalc){ const k = t.dataset.chk; const arr = new Set(curV[k]||[]); t.checked ? arr.add(t.value) : arr.delete(t.value); curV[k] = [...arr]; refreshCalc(false); }
  if (t.dataset.esc !== undefined && curEsc && $("#esc-res")){ const i = +t.dataset.esc; if (curEsc.check) escV[i] = t.checked; else escV[i] = +t.value; $("#esc-res").innerHTML = escResult(); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.preset && curCalc){ const f = curCalc.f.find(x => x.id === t.dataset.preset); const p = f.presets.find(x => x.k === t.value); curV[f.id] = p.k; applyPreset(curV, p); refreshCalc(true); }
  if (t.dataset.fsel){ state[t.dataset.fsel] = t.value; $("#farm-list").innerHTML = farmList(); return; }
  if (t.dataset.unitsel && curCalc){ curV[t.dataset.unitsel + "_u"] = t.value; refreshCalc(true); }
});
document.addEventListener("click", e => {
  const t = e.target.closest("button, a"); if (!t) return;
  if (t.hasAttribute("data-back")){ if (history.length > 1) history.back(); else location.hash = "#/inicio"; return; }
  if (t.dataset.fav){ toggleFav(t.dataset.fav); const on = isFav(t.dataset.fav); t.classList.toggle("on", on); t.innerHTML = ic("star", 22, on ? 'fill="currentColor"' : ""); return; }
  if (t.dataset.fpre !== undefined){ state.fpre = t.dataset.fpre; $$("[data-fpre]").forEach(b => b.classList.toggle("on", b === t)); $("#farm-list").innerHTML = farmList(); return; }
  if (t.dataset.xdom !== undefined){ state.xdom = t.dataset.xdom; $$("[data-xdom]").forEach(b => b.classList.toggle("on", b === t)); $("#dx-list").innerHTML = dxList(); return; }
  if (t.dataset.copy){ copy(t.dataset.copy, t); return; }
  if (t.dataset.jump){ const el = document.getElementById(t.dataset.jump); if (el) el.scrollIntoView({behavior:"smooth", block:"start"}); return; }
  if (t.dataset.dreset){ const all = store.get("chk", {}); delete all[t.dataset.dreset]; store.set("chk", all); render(); return; }
  if (t.dataset.doe){ state.fdoe = t.dataset.doe; state.fcat = "Todos"; state.fpre = "Todos"; state.fpub = ""; state.fq = ""; return; }
  if (t.dataset.pcat !== undefined){ state.pcat = t.dataset.pcat; $$("[data-pcat]").forEach(b => b.classList.toggle("on", b === t)); $("#cofen-list").innerHTML = cofenList(); return; }
  if (t.dataset.rxo){ rx[t.dataset.rxo] = t.dataset.val; rxSave(); $$(`[data-rxo="${t.dataset.rxo}"]`).forEach(b => b.classList.toggle("on", b === t)); rxRefresh(); return; }
  if (t.id === "rx-print"){ rxPrint(); return; }
  if (t.id === "rx-clear"){ ["pnome","pnasc","pcpf","psexo","pend","itens"].forEach(k => delete rx[k]); rx.data = today(); render(); return; }
  if (t.dataset.ccat !== undefined){ state.ccat = t.dataset.ccat; $$("[data-ccat]").forEach(b => b.classList.toggle("on", b === t)); $("#calc-list").innerHTML = calcList(); return; }
  if (t.dataset.deck !== undefined){ state.deck = t.dataset.deck; state.queue = null; render(); return; }
  if (t.dataset.opt && curCalc){ curV[t.dataset.opt] = t.dataset.val; refreshCalc(true); return; }
  if (t.dataset.unit && curCalc){ curV[t.dataset.unit + "_u"] = t.dataset.val; refreshCalc(true); return; }
  if (t.id === "calc-clear" && curCalc){ delete calcVals[curCalc.id]; curV = initVals(curCalc, {}); c_clearDefaults(); refreshCalc(true); return; }
  if (t.id === "calc-copy" && curCalc){ copy(resultText(curCalc, curV), t); return; }
  if (t.id === "esc-clear"){ escV = {}; $$("[data-esc]").forEach(i => i.checked = false); $("#esc-res").innerHTML = escResult(); return; }
  if (t.id === "esc-copy"){ const {s} = escScore(); const r = curEsc.r.find(([a,b]) => s >= a && s <= b); copy(`${curEsc.n}: ${s} pontos${r?" — "+r[2]:""}`, t); return; }
  if (t.id === "rev-show"){ state.flip = true; render(); return; }
  if (t.dataset.grade){ grade(+t.dataset.grade); return; }
  if (t.id === "rev-more"){ const all = allCards().filter(c => state.deck === "Todos" || c.deck === state.deck); state.queue = all.sort(() => Math.random() - .5).slice(0, 20); state.qi = 0; state.flip = false; render(); return; }
  if (t.id === "install-btn" && deferredPrompt){ deferredPrompt.prompt(); deferredPrompt = null; t.style.display = "none"; return; }
});
document.addEventListener("click", e => { const f = e.target.closest("#flash"); if (f && !state.flip){ state.flip = true; render(); } });
function c_clearDefaults(){ calcVals[curCalc.id] = curV; saveVals(); }
function copy(txt, btn){ if (!txt) return; const done = () => { const o = btn.innerHTML; btn.innerHTML = "Copiado ✓"; setTimeout(() => btn.innerHTML = o, 1400); };
  if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => {}); else { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done(); } }

// ---------- PWA ----------
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; const b = $("#install-btn"); if (b) b.style.display = "inline-block"; });
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});

if (!location.hash) location.replace("#/inicio");
render();
})();
