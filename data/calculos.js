/* Central de Cálculos NeoNurse.
   Cada calculadora: id, n (nome), d (descrição), cat (categoria), f (campos), run(v) → resultado ou null.
   Campo: {id, t:'num'|'opt'|'date'|'checks'|'drug'|'preset', l, u, def, hint, tog:[...] (unidades), opts:[[valor, rótulo]]} */
(function(){
const N = x => { if (x===undefined||x===null||x==="") return NaN; return parseFloat(String(x).replace(",", ".")); };
const ok = (...a) => a.every(x => isFinite(x));
const F = (x, d=1) => isFinite(x) ? x.toLocaleString("pt-BR",{minimumFractionDigits:d,maximumFractionDigits:d}) : "—";
const Fx = (x, d=2) => isFinite(x) ? x.toLocaleString("pt-BR",{maximumFractionDigits:d}) : "—"; // sem zeros à direita
const MASS = {g:1000, mg:1, mcg:0.001};
const KIND = u => (u in MASS) ? "m" : u; // mEq, UI, mUI
function unitFactor(from, to){ // converte numerador
  if (from in MASS && to in MASS) return MASS[from]/MASS[to];
  const U = {UI:1000, mUI:1};
  if (from in U && to in U) return U[from]/U[to];
  if (from===to) return 1;
  return NaN;
}
const today = () => { const d=new Date(); d.setHours(0,0,0,0); return d; };
const parseDate = s => { if(!s) return null; const [y,m,d]=s.split("-").map(Number); const dt=new Date(y,m-1,d); return isNaN(dt)?null:dt; };
const fmtDate = d => d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric"});
const DAY = 86400000;

window.CALC_CATS = [
 {id:"med",n:"Medicamentos",cor:"orange"},
 {id:"inf",n:"Infusão e gotejamento",cor:"blue"},
 {id:"sol",n:"Soluções e eletrólitos",cor:"teal"},
 {id:"bh",n:"Balanço e função renal",cor:"blue"},
 {id:"ped",n:"Pediatria e neonatologia",cor:"pink"},
 {id:"hemo",n:"Hemodinâmica",cor:"red"},
 {id:"resp",n:"Respiratório",cor:"teal"},
 {id:"lab",n:"Gasometria e laboratório",cor:"purple"},
 {id:"obs",n:"Obstetrícia",cor:"pink"},
 {id:"nut",n:"Nutrição e antropometria",cor:"green"},
 {id:"eme",n:"Emergência e queimados",cor:"red"},
 {id:"hmt",n:"Hemoterapia",cor:"red"},
 {id:"bio",n:"Biossegurança e CME",cor:"green"},
 {id:"ges",n:"Gestão e epidemiologia",cor:"yellow"},
];

// Presets de infusão contínua
const INF_PRESETS = [
 {k:"nora64",n:"Noradrenalina 16 mg/250 mL",du:"mcg/kg/min",c:64,cu:"mcg",dose:0.1,faixa:"0,05–1 mcg/kg/min",drug:"noradrenalina"},
 {k:"nora16",n:"Noradrenalina 4 mg/250 mL",du:"mcg/kg/min",c:16,cu:"mcg",dose:0.1,faixa:"0,05–1 mcg/kg/min",drug:"noradrenalina"},
 {k:"dobuta",n:"Dobutamina 250 mg/250 mL",du:"mcg/kg/min",c:1000,cu:"mcg",dose:5,faixa:"2,5–20 mcg/kg/min",drug:"dobutamina"},
 {k:"dopa",n:"Dopamina 250 mg/250 mL",du:"mcg/kg/min",c:1000,cu:"mcg",dose:5,faixa:"2–20 mcg/kg/min",drug:"dopamina"},
 {k:"adre",n:"Adrenalina 4 mg/250 mL",du:"mcg/kg/min",c:16,cu:"mcg",dose:0.05,faixa:"0,01–0,5 mcg/kg/min",drug:"adrenalina"},
 {k:"nipride",n:"Nitroprussiato 50 mg/250 mL",du:"mcg/kg/min",c:200,cu:"mcg",dose:0.5,faixa:"0,3–10 mcg/kg/min",drug:"nitroprussiato"},
 {k:"tridil",n:"Nitroglicerina 50 mg/250 mL",du:"mcg/min",c:200,cu:"mcg",dose:10,faixa:"5–200 mcg/min",drug:"nitroglicerina"},
 {k:"vaso",n:"Vasopressina 20 UI/100 mL",du:"UI/min",c:0.2,cu:"UI",dose:0.03,faixa:"0,01–0,04 UI/min",drug:"vasopressina"},
 {k:"fenta",n:"Fentanil 1.000 mcg/100 mL",du:"mcg/kg/h",c:10,cu:"mcg",dose:1,faixa:"0,7–10 mcg/kg/h",drug:"fentanil"},
 {k:"mida",n:"Midazolam 150 mg/150 mL",du:"mg/kg/h",c:1,cu:"mg",dose:0.05,faixa:"0,02–0,1 mg/kg/h",drug:"midazolam"},
 {k:"propofol",n:"Propofol 1% (10 mg/mL)",du:"mg/kg/h",c:10,cu:"mg",dose:1,faixa:"0,3–3 mg/kg/h",drug:"propofol"},
 {k:"dexmed",n:"Dexmedetomidina 200 mcg/50 mL",du:"mcg/kg/h",c:4,cu:"mcg",dose:0.5,faixa:"0,2–1,4 mcg/kg/h",drug:"dexmedetomidina"},
 {k:"insulina",n:"Insulina regular 100 UI/100 mL",du:"UI/kg/h",c:1,cu:"UI",dose:0.1,faixa:"CAD: 0,1 UI/kg/h",drug:"insulina-regular"},
 {k:"heparina",n:"Heparina 25.000 UI/250 mL",du:"UI/kg/h",c:100,cu:"UI",dose:18,faixa:"TEV: 18 UI/kg/h (SCA 12)",drug:"heparina"},
 {k:"ocito",n:"Ocitocina 5 UI/500 mL",du:"mUI/min",c:10,cu:"mUI",dose:2,faixa:"Iniciar 1–2 mUI/min; aumentar 1–2 a cada 30–40 min",drug:"ocitocina"},
 {k:"amio",n:"Amiodarona 900 mg/500 mL",du:"mg/min",c:1.8,cu:"mg",dose:1,faixa:"1 mg/min por 6 h → 0,5 mg/min por 18 h",drug:"amiodarona"},
 {k:"mg",n:"Sulfato de Mg 5 g/500 mL (10 mg/mL)",du:"mg/min",c:10,cu:"mg",dose:16.67,faixa:"1 g/h = 16,7 mg/min",drug:"sulfato-magnesio"},
 {k:"livre",n:"Personalizado",du:"mcg/kg/min",c:NaN,cu:"mcg",dose:NaN,faixa:""},
];
const DOSE_UNITS = ["mcg/kg/min","mcg/kg/h","mg/kg/h","mcg/min","mg/min","mg/h","UI/h","UI/kg/h","UI/min","mUI/min"];
function parseDU(du){ const p=du.split("/"); return {num:p[0], kg:p.length===3, t:p[p.length-1]}; }

window.CALCS = [
// ===================== MEDICAMENTOS =====================
{id:"regra3",cat:"med",n:"Regra de três (dose a administrar)",d:"Quanto aspirar da apresentação disponível.",
 f:[{id:"p",t:"num",l:"Dose prescrita",u:"mg",tog:["mg","mcg","g","UI","mEq"],c:"blue"},
    {id:"d",t:"num",l:"Quantidade disponível na apresentação",u:"mg",tog:["mg","mcg","g","UI","mEq"],c:"purple"},
    {id:"v",t:"num",l:"Volume da apresentação",u:"mL",hint:"Ex.: ampola de 500 mg em 2 mL → disponível 500 e volume 2."}],
 run(v){ const fp=unitFactor(v.p_u,v.d_u); const p=N(v.p)*fp, d=N(v.d), vol=N(v.v);
  if(!ok(p,d,vol)||d<=0) return null;
  const ml=p*vol/d;
  return {lab:"Volume a administrar",big:Fx(ml,2),unit:"mL",cap:`${Fx(N(v.p),3)} ${v.p_u} da apresentação ${Fx(d,3)} ${v.d_u}/${Fx(vol,2)} mL`,
   rows:[["Concentração",`${Fx(d/vol,3)} ${v.d_u}/mL`],["Ampolas/frascos necessários",Fx(Math.ceil(p/d-1e-9),0)]],
   f:`${Fx(p,3)} × ${Fx(vol,2)} ÷ ${Fx(d,3)} = ${Fx(ml,2)} mL`,
   alerts: ml>10?[["warn","Volume alto: confira a prescrição e a apresentação."]]:[]}; }},

{id:"dose-peso",cat:"med",n:"Dose por peso (mg/kg)",d:"Escolha o fármaco e calcule o volume pelo peso.",
 f:[{id:"drug",t:"drug"},
    {id:"peso",t:"num",l:"Peso",u:"kg",c:"orange"},
    {id:"dose",t:"num",l:"Dose",u:"mg/kg",tog:["mg/kg","mcg/kg","g/kg","mEq/kg","UI/kg"],c:"blue"},
    {id:"conc",t:"num",l:"Concentração",u:"mg/mL",tog:["mg/mL","mcg/mL","g/mL","mEq/mL","UI/mL"],c:"purple"},
    {id:"max",t:"num",l:"Dose máxima por dose (opcional)",u:"",hint:"Na mesma unidade da concentração (mg, mcg...). Preenchida automaticamente quando o fármaco tem limite cadastrado."}],
 run(v){ const peso=N(v.peso), dose=N(v.dose), conc=N(v.conc);
  if(!ok(peso,dose,conc)||conc<=0) return null;
  const dn=v.dose_u.split("/")[0], cn=v.conc_u.split("/")[0];
  const fac=unitFactor(dn,cn); if(!isFinite(fac)) return {err:"As unidades da dose e da concentração não são compatíveis."};
  let total=peso*dose; let alerts=[]; const max=N(v.max);
  let totalConc=total*fac; let limit=false;
  // dose máxima está na unidade do numerador da concentração (padrão dos presets)
  if(isFinite(max) && totalConc>max+1e-9){ alerts.push(["danger",`Dose calculada (${Fx(totalConc,3)} ${cn}) acima do máximo de ${Fx(max,3)} ${cn}. Volume limitado à dose máxima.`]); totalConc=max; limit=true; }
  const ml=totalConc/conc;
  alerts.push(["info","Confira sempre a prescrição, a apresentação disponível e o protocolo da instituição."]);
  return {lab:"Volume a administrar",big:Fx(ml,3),unit:"mL",cap:`Dose total: ${Fx(totalConc,3)} ${cn}${limit?" (dose máxima)":""}`,
   rows:[["Peso",`${Fx(peso,2)} kg`],["Dose prescrita",`${Fx(dose,3)} ${v.dose_u}`],["Dose total",`${Fx(total,3)} ${dn}`],["Concentração",`${Fx(conc,3)} ${v.conc_u}`]],
   f:`${Fx(peso,2)} kg × ${Fx(dose,3)} ${v.dose_u} ÷ ${Fx(conc,3)} ${v.conc_u} = ${Fx(ml,3)} mL`,alerts}; }},

{id:"dose-diaria",cat:"med",n:"Dose diária fracionada (mg/kg/dia)",d:"Divide a dose diária pelo número de tomadas.",
 f:[{id:"peso",t:"num",l:"Peso",u:"kg",c:"orange"},
    {id:"dose",t:"num",l:"Dose diária",u:"mg/kg/dia",c:"blue"},
    {id:"x",t:"opt",l:"Tomadas por dia",opts:[["1","1× (24/24 h)"],["2","2× (12/12 h)"],["3","3× (8/8 h)"],["4","4× (6/6 h)"],["6","6× (4/4 h)"]],def:"3"},
    {id:"conc",t:"num",l:"Concentração da apresentação",u:"mg/mL",c:"purple",hint:"Ex.: amoxicilina 250 mg/5 mL = 50 mg/mL."},
    {id:"max",t:"num",l:"Dose máxima diária (opcional)",u:"mg"}],
 run(v){ const peso=N(v.peso),dose=N(v.dose),x=N(v.x),conc=N(v.conc),max=N(v.max);
  if(!ok(peso,dose,x)) return null;
  let dia=peso*dose, alerts=[]; if(isFinite(max)&&dia>max){alerts.push(["danger",`Ultrapassa o máximo diário de ${Fx(max)} mg — limitado ao máximo.`]); dia=max;}
  const porDose=dia/x; const ml=ok(conc)&&conc>0?porDose/conc:NaN;
  return {lab:"Por tomada",big:ok(ml)?Fx(ml,2):Fx(porDose,2),unit:ok(ml)?"mL":"mg",cap:ok(ml)?`${Fx(porDose,2)} mg a cada ${24/x} h`:`a cada ${24/x} h`,
   rows:[["Dose diária total",`${Fx(dia,2)} mg/dia`],["Dose por tomada",`${Fx(porDose,2)} mg`],["Intervalo",`${24/x}/${24/x} h`]].concat(ok(ml)?[["Volume por tomada",`${Fx(ml,2)} mL`]]:[]),
   f:`${Fx(peso,2)} × ${Fx(dose,2)} = ${Fx(peso*dose,2)} mg/dia ÷ ${x} = ${Fx(porDose,2)} mg${ok(ml)?` ÷ ${Fx(conc,2)} = ${Fx(ml,2)} mL`:""}`,alerts}; }},

{id:"conversao",cat:"med",n:"Conversão de unidades",d:"g, mg, mcg, L, mL, dL.",
 f:[{id:"x",t:"num",l:"Valor",u:""},
    {id:"de",t:"opt",l:"De",opts:[["g","g"],["mg","mg"],["mcg","mcg"],["L","L"],["dL","dL"],["mL","mL"]],def:"mg"},
    {id:"para",t:"opt",l:"Para",opts:[["g","g"],["mg","mg"],["mcg","mcg"],["L","L"],["dL","dL"],["mL","mL"]],def:"mcg"}],
 run(v){ const x=N(v.x); if(!ok(x)) return null;
  const T={g:["m",1000],mg:["m",1],mcg:["m",0.001],L:["v",1000],dL:["v",100],mL:["v",1]};
  const a=T[v.de],b=T[v.para]; if(a[0]!==b[0]) return {err:"Não é possível converter massa em volume."};
  const r=x*a[1]/b[1];
  return {lab:"Resultado",big:Fx(r,6),unit:v.para,cap:`${Fx(x,6)} ${v.de} = ${Fx(r,6)} ${v.para}`,
   rows:[["1 g","1.000 mg"],["1 mg","1.000 mcg"],["1 L","1.000 mL"]],f:`${Fx(x,6)} × ${Fx(a[1]/b[1],6)} = ${Fx(r,6)}`}; }},

{id:"percentual",cat:"med",n:"Concentração percentual e proporção",d:"Converte % e 1:1.000 em mg/mL.",
 f:[{id:"modo",t:"opt",l:"Tipo de concentração",opts:[["pct","Porcentagem (%)"],["prop","Proporção (1:X)"]],def:"pct"},
    {id:"pct",t:"num",l:"Concentração (% ou o X de 1:X)",u:"",hint:"Ex.: SF 0,9 · glicose 50 · adrenalina 1:1.000 → digite 1000."},
    {id:"vol",t:"num",l:"Volume (opcional)",u:"mL"}],
 run(v){ const p=N(v.pct), vol=N(v.vol); if(!ok(p)||p<=0) return null;
  const mgml = v.modo==="pct" ? p*10 : 1000/p;
  const rows=[["mg/mL",Fx(mgml,4)],["g/L",Fx(mgml,4)],["g em 100 mL",Fx(mgml/10,4)]];
  if(ok(vol)) rows.push([`Total em ${Fx(vol)} mL`,`${Fx(mgml*vol,3)} mg (${Fx(mgml*vol/1000,4)} g)`]);
  return {lab:"Concentração",big:Fx(mgml,4),unit:"mg/mL",cap:v.modo==="pct"?`${Fx(p,3)}% = ${Fx(p,3)} g em 100 mL`:`1:${Fx(p,0)} = 1 g em ${Fx(p,0)} mL`,rows,
   f:v.modo==="pct"?`${Fx(p,3)} g ÷ 100 mL × 1.000 = ${Fx(mgml,4)} mg/mL`:`1.000 mg ÷ ${Fx(p,0)} mL = ${Fx(mgml,4)} mg/mL`}; }},

{id:"reconstituicao",cat:"med",n:"Reconstituição de pó e dose",d:"Concentração final do frasco-ampola e volume da dose.",
 f:[{id:"q",t:"num",l:"Quantidade no frasco",u:"mg",tog:["mg","g","UI","mcg"],c:"orange"},
    {id:"dil",t:"num",l:"Volume de diluente",u:"mL",c:"blue"},
    {id:"po",t:"num",l:"Volume ocupado pelo pó (se houver)",u:"mL",def:"0",hint:"Algumas bulas informam o volume final (ex.: penicilina cristalina)."},
    {id:"dose",t:"num",l:"Dose prescrita",u:"mg",tog:["mg","g","UI","mcg"],c:"purple"}],
 run(v){ const q=N(v.q), dil=N(v.dil), po=N(v.po)||0; if(!ok(q,dil)||dil+po<=0) return null;
  const vf=dil+po, conc=q/vf; const dose=N(v.dose)*unitFactor(v.dose_u,v.q_u);
  const ml=ok(dose)?dose/conc:NaN;
  return {lab:ok(ml)?"Volume a aspirar":"Concentração final",big:ok(ml)?Fx(ml,2):Fx(conc,3),unit:ok(ml)?"mL":`${v.q_u}/mL`,cap:`Volume final ${Fx(vf,2)} mL · ${Fx(conc,3)} ${v.q_u}/mL`,
   rows:[["Volume final",`${Fx(vf,2)} mL`],["Concentração",`${Fx(conc,3)} ${v.q_u}/mL`]].concat(ok(ml)?[["Dose",`${Fx(dose,3)} ${v.q_u}`]]:[]),
   f:ok(ml)?`${Fx(dose,3)} × ${Fx(vf,2)} ÷ ${Fx(q,3)} = ${Fx(ml,2)} mL`:`${Fx(q,3)} ÷ ${Fx(vf,2)} = ${Fx(conc,3)}`}; }},

{id:"penicilina",cat:"med",n:"Penicilina cristalina (UI)",d:"Reconstituição considerando o volume do pó.",
 f:[{id:"fr",t:"opt",l:"Frasco",opts:[["5000000","5.000.000 UI"],["1000000","1.000.000 UI"]],def:"5000000"},
    {id:"dil",t:"num",l:"Diluente (AD)",u:"mL",def:"8",c:"blue"},
    {id:"po",t:"num",l:"Volume do pó",u:"mL",def:"2",hint:"Frasco de 5 milhões: o pó ocupa ~2 mL; de 1 milhão: ~0,4 mL (confira a bula)."},
    {id:"dose",t:"num",l:"Dose prescrita",u:"UI",c:"purple"}],
 run(v){ const fr=N(v.fr),dil=N(v.dil),po=N(v.po)||0,dose=N(v.dose); if(!ok(fr,dil)) return null;
  const vf=dil+po, conc=fr/vf; const ml=ok(dose)?dose/conc:NaN;
  return {lab:ok(ml)?"Volume a aspirar":"Concentração",big:ok(ml)?Fx(ml,2):Fx(conc,0),unit:ok(ml)?"mL":"UI/mL",cap:`${Fx(fr,0)} UI em ${Fx(vf,2)} mL = ${Fx(conc,0)} UI/mL`,
   rows:[["Volume final",`${Fx(vf,2)} mL`],["Concentração",`${Fx(conc,0)} UI/mL`]].concat(ok(dose)?[["Dose",`${Fx(dose,0)} UI`]]:[]),
   f:ok(ml)?`${Fx(dose,0)} × ${Fx(vf,2)} ÷ ${Fx(fr,0)} = ${Fx(ml,2)} mL`:"",
   alerts:[["info","Diluir a dose aspirada em 50–100 mL de SF/SG e infundir em 30–60 min."]]}; }},

{id:"rediluicao",cat:"med",n:"Rediluição",d:"Quando a dose é muito pequena para aspirar da primeira diluição.",
 f:[{id:"q",t:"num",l:"Quantidade no frasco/ampola",u:"mg",c:"orange"},
    {id:"v1",t:"num",l:"Volume da 1ª diluição",u:"mL",c:"blue"},
    {id:"asp",t:"num",l:"Volume aspirado da 1ª diluição",u:"mL",hint:"Ex.: aspira 1 mL e completa até 10 mL."},
    {id:"vf",t:"num",l:"Volume final da rediluição",u:"mL"},
    {id:"dose",t:"num",l:"Dose prescrita",u:"mg",c:"purple"}],
 run(v){ const q=N(v.q),v1=N(v.v1),asp=N(v.asp),vf=N(v.vf),dose=N(v.dose); if(!ok(q,v1,asp,vf)||v1<=0||vf<=0) return null;
  const c1=q/v1, c2=c1*asp/vf, ml=ok(dose)?dose/c2:NaN;
  return {lab:ok(ml)?"Volume da rediluição a administrar":"Concentração final",big:ok(ml)?Fx(ml,2):Fx(c2,4),unit:ok(ml)?"mL":"mg/mL",
   cap:`1ª: ${Fx(c1,4)} mg/mL → rediluída: ${Fx(c2,4)} mg/mL`,
   rows:[["Concentração 1ª diluição",`${Fx(c1,4)} mg/mL`],["Quantidade aspirada",`${Fx(c1*asp,4)} mg`],["Concentração final",`${Fx(c2,4)} mg/mL`]],
   f:ok(ml)?`${Fx(dose,4)} ÷ ${Fx(c2,4)} = ${Fx(ml,2)} mL`:""}; }},

{id:"unidades-insulina",cat:"med",n:"Insulina e heparina (UI → mL)",d:"Volume a aspirar em unidades internacionais.",
 f:[{id:"tipo",t:"opt",l:"Apresentação",opts:[["100","Insulina U-100 (100 UI/mL)"],["5000","Heparina 5.000 UI/mL"],["20000","Heparina SC 5.000 UI/0,25 mL"],["0","Outra"]],def:"100"},
    {id:"conc",t:"num",l:"Concentração",u:"UI/mL",w:{tipo:"0"}},
    {id:"dose",t:"num",l:"Dose prescrita",u:"UI",c:"purple"}],
 run(v){ const conc=v.tipo==="0"?N(v.conc):N(v.tipo), dose=N(v.dose); if(!ok(conc,dose)||conc<=0) return null;
  const ml=dose/conc; const rows=[["Concentração",`${Fx(conc,0)} UI/mL`]];
  if(v.tipo==="100") rows.push(["Seringa de insulina U-100",`${Fx(dose,1)} UI (marcas da seringa)`],["Seringa de 3 mL",`${Fx(ml,3)} mL`]);
  return {lab:"Volume a aspirar",big:Fx(ml,3),unit:"mL",cap:`${Fx(dose,1)} UI`,rows,f:`${Fx(dose,1)} UI ÷ ${Fx(conc,0)} UI/mL = ${Fx(ml,3)} mL`,
   alerts:[["warn","Medicamento de alta vigilância: faça dupla checagem."]]}; }},

{id:"superficie",cat:"med",n:"Superfície corporal e dose por m²",d:"Fórmula de Mosteller.",
 f:[{id:"peso",t:"num",l:"Peso",u:"kg",c:"orange"},{id:"alt",t:"num",l:"Altura",u:"cm",c:"blue"},{id:"dose",t:"num",l:"Dose (opcional)",u:"mg/m²",c:"purple"}],
 run(v){ const p=N(v.peso),a=N(v.alt),d=N(v.dose); if(!ok(p,a)) return null;
  const sc=Math.sqrt(p*a/3600);
  return {lab:"Superfície corporal",big:Fx(sc,2),unit:"m²",cap:ok(d)?`Dose total: ${Fx(sc*d,2)} mg`:"Mosteller",
   rows:ok(d)?[["Dose por m²",`${Fx(d,2)} mg/m²`],["Dose total",`${Fx(sc*d,2)} mg`]]:[],
   f:`√(${Fx(a,0)} × ${Fx(p,1)} ÷ 3.600) = ${Fx(sc,2)} m²`}; }},

// ===================== INFUSÃO =====================
{id:"gotejamento",cat:"inf",n:"Gotejamento (macro e microgotas)",d:"Gotas/min, microgotas/min e mL/h.",
 f:[{id:"vol",t:"num",l:"Volume a infundir",u:"mL",c:"blue"},
    {id:"tempo",t:"num",l:"Tempo",u:"h",tog:["h","min"],c:"orange"},
    {id:"eq",t:"opt",l:"Equipo",opts:[["20","Macrogotas (20 gt/mL)"],["60","Microgotas (60 mcgt/mL)"],["15","Hemocomponente (15 gt/mL)"]],def:"20"}],
 run(v){ const vol=N(v.vol),t=N(v.tempo),eq=N(v.eq); if(!ok(vol,t)||t<=0) return null;
  const min=v.tempo_u==="h"?t*60:t; const gt=vol*eq/min; const mlh=vol/(min/60);
  const unid=eq===60?"microgotas/min":"gotas/min";
  return {duo:[{lab:"Gotejamento",big:Fx(Math.round(gt),0),unit:"",cap:unid},{lab:"Velocidade",big:Fx(mlh,1),unit:"mL/h",cap:"bomba de infusão"}],
   rows:[["Valor exato",`${Fx(gt,2)} ${unid}`],["Intervalo entre gotas",`${Fx(60/gt,1)} s`],["Gotas em 15 s (conferência)",Fx(gt/4,1)],["Tempo total",`${Fx(min/60,2)} h (${Fx(min,0)} min)`]],
   f:`${Fx(vol,0)} mL × ${eq} ÷ ${Fx(min,0)} min = ${Fx(gt,1)} ${unid}`,
   alerts:[["info","Confira o fator de gotejamento na embalagem do equipo."]]}; }},

{id:"bomba",cat:"inf",n:"Tempo de infusão e volume restante",d:"Quando termina a infusão programada.",
 f:[{id:"vol",t:"num",l:"Volume total",u:"mL",c:"blue"},{id:"vel",t:"num",l:"Velocidade",u:"mL/h",c:"orange"},{id:"inf",t:"num",l:"Volume já infundido (opcional)",u:"mL",def:"0"}],
 run(v){ const vol=N(v.vol),vel=N(v.vel),inf=N(v.inf)||0; if(!ok(vol,vel)||vel<=0) return null;
  const rest=Math.max(vol-inf,0), h=rest/vel; const fim=new Date(Date.now()+h*3600000);
  const hh=Math.floor(h), mm=Math.round((h-hh)*60);
  return {duo:[{lab:"Tempo restante",big:`${hh}h${String(mm).padStart(2,"0")}`,unit:"",cap:`${Fx(rest,0)} mL restantes`},{lab:"Término previsto",big:fim.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),unit:"",cap:fim.toLocaleDateString("pt-BR")}],
   rows:[["Tempo total da infusão",`${Fx(vol/vel,2)} h`],["Volume restante",`${Fx(rest,0)} mL`],["Microgotas/min equivalentes",Fx(vel,0)]],
   f:`${Fx(rest,0)} mL ÷ ${Fx(vel,1)} mL/h = ${Fx(h,2)} h`}; }},

{id:"droga-vasoativa",cat:"inf",n:"Infusão contínua (dose ↔ mL/h)",d:"Drogas vasoativas, sedação, insulina, heparina, ocitocina.",
 f:[{id:"pre",t:"preset",l:"Solução padrão",presets:INF_PRESETS},
    {id:"modo",t:"opt",l:"Calcular",opts:[["mlh","Dose → mL/h"],["dose","mL/h → dose"]],def:"mlh"},
    {id:"peso",t:"num",l:"Peso",u:"kg",c:"orange",kg:"dose"},
    {id:"dose",t:"num",l:"Dose",u:"mcg/kg/min",tog:DOSE_UNITS,c:"blue",w:{modo:"mlh"}},{id:"dose_u_only",t:"unit",l:"Unidade da dose",src:"dose",w:{modo:"dose"}},
    {id:"vel",t:"num",l:"Velocidade da bomba",u:"mL/h",w:{modo:"dose"}},
    {id:"conc",t:"num",l:"Concentração da solução",u:"mcg/mL",tog:["mcg/mL","mg/mL","UI/mL","mUI/mL"],c:"purple",hint:"Quantidade total da droga ÷ volume total da solução."}],
 run(v){ const pu=parseDU(v.dose_u); const peso=N(v.peso), conc=N(v.conc), cn=v.conc_u.split("/")[0];
  if(!ok(conc)||conc<=0) return null; if(pu.kg && !ok(peso)) return null;
  const fac=unitFactor(pu.num,cn); if(!isFinite(fac)) return {err:"Unidade da dose incompatível com a da concentração (ex.: mcg com UI)."};
  const tmul=pu.t==="min"?60:1, w=pu.kg?peso:1;
  const pre=INF_PRESETS.find(p=>p.k===v.pre); const faixa=pre&&pre.faixa?[["Faixa usual",pre.faixa]]:[];
  if(v.modo==="dose"){ const vel=N(v.vel); if(!ok(vel)) return null;
   const dose=vel*conc/(fac*tmul*w);
   return {lab:"Dose em infusão",big:Fx(dose,3),unit:v.dose_u,cap:`${Fx(vel,1)} mL/h de ${Fx(conc,3)} ${v.conc_u}`,
    rows:[...(pu.kg?[["Peso",`${Fx(peso,1)} kg`]]:[]),["Velocidade",`${Fx(vel,1)} mL/h`],["Concentração",`${Fx(conc,3)} ${v.conc_u}`],...faixa],
    f:`${Fx(vel,1)} × ${Fx(conc,3)} ÷ (${pu.kg?Fx(peso,1)+" × ":""}${tmul}${fac!==1?" × "+Fx(fac,4):""}) = ${Fx(dose,3)}`,alerts:[["warn","Alta vigilância: dupla checagem da concentração e da programação."]]}; }
  const dose=N(v.dose); if(!ok(dose)) return null;
  const mlh=dose*w*tmul*fac/conc;
  return {lab:"Velocidade da bomba",big:Fx(mlh,1),unit:"mL/h",cap:`${Fx(dose,3)} ${v.dose_u}`,
   rows:[...(pu.kg?[["Peso",`${Fx(peso,1)} kg`]]:[]),["Dose",`${Fx(dose,3)} ${v.dose_u}`],["Concentração",`${Fx(conc,3)} ${v.conc_u}`],["Dose por hora",`${Fx(dose*w*tmul,3)} ${pu.num}/h`],...faixa],
   f:`${Fx(dose,3)}${pu.kg?" × "+Fx(peso,1):""} × ${tmul}${fac!==1?" × "+Fx(fac,4):""} ÷ ${Fx(conc,3)} = ${Fx(mlh,1)} mL/h`,
   alerts:[["warn","Alta vigilância: dupla checagem da concentração e da programação da bomba."]]}; }},

// ===================== SOLUÇÕES =====================
{id:"kcl",cat:"sol",n:"Cloreto de potássio (mEq → mL)",d:"Volume de KCl, concentração no soro e velocidade.",
 f:[{id:"meq",t:"num",l:"Prescrição",u:"mEq",c:"orange"},
    {id:"apr",t:"opt",l:"Apresentação",opts:[["2.56","KCl 19,1% (2,56 mEq/mL)"],["1.34","KCl 10% (1,34 mEq/mL)"]],def:"2.56"},
    {id:"soro",t:"num",l:"Volume do soro (opcional)",u:"mL",c:"blue"},
    {id:"h",t:"num",l:"Tempo de infusão (opcional)",u:"h"},
    {id:"via",t:"opt",l:"Acesso",opts:[["p","Periférico"],["c","Central"]],def:"p"}],
 run(v){ const meq=N(v.meq),apr=N(v.apr),soro=N(v.soro),h=N(v.h); if(!ok(meq)) return null;
  const ml=meq/apr, rows=[["Concentração da ampola",`${Fx(apr,2)} mEq/mL`],["Ampolas de 10 mL",Fx(ml/10,2)]], alerts=[];
  if(ok(soro)){ const cL=meq/((soro+ml)/1000); rows.push(["Concentração final",`${Fx(cL,1)} mEq/L`]);
   if(v.via==="p"&&cL>40) alerts.push(["danger","Acima de 40 mEq/L em acesso periférico: risco de flebite e dor — confira o protocolo."]);
   if(v.via==="c"&&cL>100) alerts.push(["danger","Concentração muito alta — confira a prescrição."]); }
  if(ok(h)&&h>0){ const r=meq/h; rows.push(["Velocidade",`${Fx(r,1)} mEq/h`]); if(ok(soro)) rows.push(["Bomba",`${Fx((soro+ml)/h,1)} mL/h`]);
   if(v.via==="p"&&r>10) alerts.push(["danger","Mais de 10 mEq/h em acesso periférico."]); if(v.via==="c"&&r>20) alerts.push(["danger","Mais de 20 mEq/h: só com monitorização em UTI, conforme protocolo."]); }
  alerts.push(["warn","NUNCA administrar KCl em bolus ou IV direto. Homogeneizar o soro após adicionar."]);
  return {lab:"Volume de KCl",big:Fx(ml,2),unit:"mL",cap:`${Fx(meq,1)} mEq`,rows,f:`${Fx(meq,1)} mEq ÷ ${Fx(apr,2)} mEq/mL = ${Fx(ml,2)} mL`,alerts}; }},

{id:"transformacao-soro",cat:"sol",n:"Transformação de soro glicosado",d:"Ex.: SG 5% → SG 10% com glicose 50%.",
 f:[{id:"vol",t:"num",l:"Volume do soro",u:"mL",def:"500",c:"blue"},
    {id:"ca",t:"num",l:"Concentração atual",u:"%",def:"5"},
    {id:"cd",t:"num",l:"Concentração desejada",u:"%",def:"10",c:"orange"},
    {id:"camp",t:"num",l:"Concentração da ampola",u:"%",def:"50",c:"purple"},
    {id:"met",t:"opt",l:"Método",opts:[["sub","Retirar do soro e repor com ampola"],["add","Apenas acrescentar"]],def:"sub"}],
 run(v){ const V=N(v.vol),ca=N(v.ca),cd=N(v.cd),camp=N(v.camp); if(!ok(V,ca,cd,camp)) return null;
  if(!(cd>ca&&camp>cd)) return {err:"A concentração desejada deve ser maior que a atual e menor que a da ampola."};
  let x, rows;
  if(v.met==="sub"){ x=V*(cd-ca)/(camp-ca); rows=[["Retirar do soro",`${Fx(x,1)} mL`],["Acrescentar da ampola",`${Fx(x,1)} mL`],["Volume final",`${Fx(V,0)} mL`],["Ampolas de 10 mL",Fx(x/10,2)]]; }
  else { x=V*(cd-ca)/(camp-cd); rows=[["Acrescentar da ampola",`${Fx(x,1)} mL`],["Volume final",`${Fx(V+x,1)} mL`],["Ampolas de 10 mL",Fx(x/10,2)]]; }
  const gt=(V*ca/100);
  return {lab:"Glicose a acrescentar",big:Fx(x,1),unit:"mL",cap:`de glicose ${Fx(camp,0)}% para SG ${Fx(cd,1)}%`,rows,
   f:v.met==="sub"?`${Fx(V,0)} × (${Fx(cd,1)} − ${Fx(ca,1)}) ÷ (${Fx(camp,0)} − ${Fx(ca,1)}) = ${Fx(x,1)} mL`:`${Fx(V,0)} × (${Fx(cd,1)} − ${Fx(ca,1)}) ÷ (${Fx(camp,0)} − ${Fx(cd,1)}) = ${Fx(x,1)} mL`}; }},

{id:"diluicao-c1v1",cat:"sol",n:"Diluição (C1 × V1 = C2 × V2)",d:"Volume do concentrado para obter a concentração desejada.",
 f:[{id:"c1",t:"num",l:"Concentração inicial (C1)",u:"",c:"orange"},{id:"c2",t:"num",l:"Concentração desejada (C2)",u:"",c:"blue",hint:"Use a mesma unidade em C1 e C2 (%, mg/mL...)."},{id:"v2",t:"num",l:"Volume final desejado (V2)",u:"mL",c:"purple"}],
 run(v){ const c1=N(v.c1),c2=N(v.c2),v2=N(v.v2); if(!ok(c1,c2,v2)||c1<=0) return null; if(c2>c1) return {err:"C2 não pode ser maior que C1."};
  const v1=c2*v2/c1; return {lab:"Volume do concentrado (V1)",big:Fx(v1,2),unit:"mL",cap:`+ ${Fx(v2-v1,2)} mL de diluente`,rows:[["Concentrado",`${Fx(v1,2)} mL`],["Diluente",`${Fx(v2-v1,2)} mL`],["Volume final",`${Fx(v2,2)} mL`]],f:`V1 = ${Fx(c2,3)} × ${Fx(v2,2)} ÷ ${Fx(c1,3)} = ${Fx(v1,2)} mL`}; }},

// ===================== BALANÇO / RENAL =====================
{id:"balanco-hidrico",cat:"bh",n:"Balanço hídrico",d:"Entradas − saídas no período, com perdas insensíveis opcionais.",
 f:[{id:"e1",t:"num",l:"Entradas — via oral",u:"mL",c:"blue"},{id:"e2",t:"num",l:"Entradas — soros e medicações IV",u:"mL",c:"blue"},{id:"e3",t:"num",l:"Entradas — dieta enteral/parenteral",u:"mL",c:"blue"},{id:"e4",t:"num",l:"Entradas — outros (hemocomponentes, lavagens)",u:"mL",c:"blue"},
    {id:"s1",t:"num",l:"Saídas — diurese",u:"mL",c:"red"},{id:"s2",t:"num",l:"Saídas — drenos e sondas",u:"mL",c:"red"},{id:"s3",t:"num",l:"Saídas — vômitos e evacuações",u:"mL",c:"red"},{id:"s4",t:"num",l:"Saídas — outros (ultrafiltração, sangramento)",u:"mL",c:"red"},
    {id:"pi",t:"opt",l:"Perdas insensíveis estimadas",opts:[["0","Não incluir"],["1","Incluir"]],def:"0"},
    {id:"peso",t:"num",l:"Peso (débito urinário e perdas insensíveis)",u:"kg"},{id:"h",t:"num",l:"Período",u:"h",def:"24"}],
 run(v){ const s=k=>N(v[k])||0; const ent=s("e1")+s("e2")+s("e3")+s("e4"); let sai=s("s1")+s("s2")+s("s3")+s("s4");
  if(ent===0&&sai===0) return null; let pi=0; const peso=N(v.peso),h=N(v.h)||24;
  if(v.pi==="1"&&ok(peso)){ pi=peso*0.5*h; sai+=pi; }
  const bh=ent-sai; const lvl=bh>0?"info":bh<0?"warn":"ok";
  const rows=[["Total de entradas",`${Fx(ent,0)} mL`],["Total de saídas",`${Fx(sai,0)} mL`]];
  if(pi) rows.push(["Perdas insensíveis (0,5 mL/kg/h)",`${Fx(pi,0)} mL`]);
  if(ok(peso)&&s("s1")) rows.push(["Débito urinário",`${Fx(s("s1")/peso/h,2)} mL/kg/h`]);
  return {lvl,lab:`Balanço do período (${Fx(h,0)} h)`,big:(bh>0?"+":"")+Fx(bh,0),unit:"mL",cap:bh>0?"Balanço positivo":bh<0?"Balanço negativo":"Balanço neutro",rows,
   f:`${Fx(ent,0)} − ${Fx(sai,0)} = ${Fx(bh,0)} mL`,alerts:[["info","Positivo ou negativo não significa bom ou ruim por si só: interprete com o quadro clínico."]]}; }},

{id:"debito-urinario",cat:"bh",n:"Débito urinário",d:"mL/kg/h para avaliar oligúria.",
 f:[{id:"vol",t:"num",l:"Volume de urina",u:"mL",c:"blue"},{id:"peso",t:"num",l:"Peso",u:"kg",c:"orange"},{id:"h",t:"num",l:"Período",u:"h",def:"6"},
    {id:"pop",t:"opt",l:"Paciente",opts:[["a","Adulto"],["c","Criança"],["n","Neonato"]],def:"a"}],
 run(v){ const vol=N(v.vol),p=N(v.peso),h=N(v.h); if(!ok(vol,p,h)||p<=0||h<=0) return null;
  const du=vol/p/h; const lim={a:0.5,c:1,n:1}[v.pop]; const lvl=du<lim?"bad":"ok";
  return {lvl,lab:"Débito urinário",big:Fx(du,2),unit:"mL/kg/h",cap:du<lim?`Oligúria (< ${Fx(lim,1)} mL/kg/h)`:"Dentro do esperado",
   rows:[["Referência mínima",`${Fx(lim,1)} mL/kg/h`],["Diurese no período",`${Fx(vol,0)} mL em ${Fx(h,0)} h`],["Diurese horária",`${Fx(vol/h,1)} mL/h`]],
   f:`${Fx(vol,0)} ÷ (${Fx(p,1)} × ${Fx(h,0)}) = ${Fx(du,2)} mL/kg/h`}; }},

{id:"clcr",cat:"bh",n:"Clearance de creatinina (Cockcroft-Gault)",d:"Estimativa da função renal para ajuste de dose.",
 f:[{id:"idade",t:"num",l:"Idade",u:"anos"},{id:"peso",t:"num",l:"Peso",u:"kg",c:"orange"},{id:"cr",t:"num",l:"Creatinina sérica",u:"mg/dL",c:"purple"},{id:"sexo",t:"opt",l:"Sexo",opts:[["m","Masculino"],["f","Feminino"]],def:"m"}],
 run(v){ const i=N(v.idade),p=N(v.peso),cr=N(v.cr); if(!ok(i,p,cr)||cr<=0) return null;
  let c=(140-i)*p/(72*cr); if(v.sexo==="f") c*=0.85;
  const st=c>=90?["Normal (G1)","ok"]:c>=60?["Leve redução (G2)","ok"]:c>=45?["G3a","warn"]:c>=30?["G3b","warn"]:c>=15?["Grave (G4)","bad"]:["Falência renal (G5)","bad"];
  return {lvl:st[1],lab:"Clearance estimado",big:Fx(c,1),unit:"mL/min",cap:st[0],rows:[["Fórmula","Cockcroft-Gault"],["Fator sexo",v.sexo==="f"?"× 0,85":"—"]],
   f:`(140 − ${Fx(i,0)}) × ${Fx(p,1)} ÷ (72 × ${Fx(cr,2)})${v.sexo==="f"?" × 0,85":""} = ${Fx(c,1)}`,alerts:[["info","Use o peso real com cautela em obesos; ajustes de dose seguem a bula/protocolo."]]}; }},

// ===================== PEDIATRIA =====================
{id:"holliday",cat:"ped",n:"Holliday-Segar e regra 4-2-1",d:"Necessidade hídrica de manutenção.",
 f:[{id:"peso",t:"num",l:"Peso",u:"kg",c:"orange"}],
 run(v){ const p=N(v.peso); if(!ok(p)||p<=0) return null;
  const dia=p<=10?p*100:p<=20?1000+(p-10)*50:1500+(p-20)*20; const h=p<=10?p*4:p<=20?40+(p-10)*2:60+(p-20);
  return {duo:[{lab:"Por dia",big:Fx(dia,0),unit:"mL",cap:"Holliday-Segar"},{lab:"Por hora",big:Fx(h,1),unit:"mL/h",cap:"Regra 4-2-1"}],
   rows:[["Até 10 kg","100 mL/kg/dia (4 mL/kg/h)"],["10–20 kg","1.000 mL + 50 mL/kg acima de 10"],["> 20 kg","1.500 mL + 20 mL/kg acima de 20"]],
   f:p<=10?`${Fx(p,1)} × 100 = ${Fx(dia,0)} mL/dia`:p<=20?`1.000 + (${Fx(p,1)} − 10) × 50 = ${Fx(dia,0)} mL/dia`:`1.500 + (${Fx(p,1)} − 20) × 20 = ${Fx(dia,0)} mL/dia`,
   alerts:p>20&&dia>2400?[["info","Em adultos/adolescentes grandes, a manutenção costuma ser limitada a ~2.400 mL/dia."]]:[]}; }},

{id:"vig",cat:"ped",n:"Velocidade de infusão de glicose (VIG/TIG)",d:"mg/kg/min em neonatos e lactentes.",
 f:[{id:"peso",t:"num",l:"Peso",u:"kg",c:"orange"},{id:"c",t:"num",l:"Concentração de glicose da solução",u:"%",def:"10",c:"blue"},{id:"vel",t:"num",l:"Velocidade",u:"mL/h",c:"purple"}],
 run(v){ const p=N(v.peso),c=N(v.c),vel=N(v.vel); if(!ok(p,c,vel)||p<=0) return null;
  const vig=c*10*vel/(60*p); const lvl=vig<4?"warn":vig>12?"warn":"ok";
  return {lvl,lab:"VIG",big:Fx(vig,2),unit:"mg/kg/min",cap:"Habitual no RN: 4–8 mg/kg/min",rows:[["Glicose ofertada",`${Fx(c*10*vel*24/1000,1)} g/dia`],["Hídrico",`${Fx(vel*24/p,0)} mL/kg/dia`]],
   f:`${Fx(c,1)} × 10 × ${Fx(vel,1)} ÷ (60 × ${Fx(p,3)}) = ${Fx(vig,2)}`,
   alerts:c>12.5?[["warn","Concentração > 12,5% exige acesso central."]]:[]}; }},

{id:"perda-peso-rn",cat:"ped",n:"Perda de peso do recém-nascido",d:"% em relação ao peso de nascimento.",
 f:[{id:"pn",t:"num",l:"Peso ao nascer",u:"g",c:"orange"},{id:"pa",t:"num",l:"Peso atual",u:"g",c:"blue"}],
 run(v){ const pn=N(v.pn),pa=N(v.pa); if(!ok(pn,pa)||pn<=0) return null;
  const pct=(pn-pa)/pn*100; const lvl=pct>10?"bad":pct>7?"warn":"ok";
  return {lvl,lab:pct>=0?"Perda de peso":"Ganho de peso",big:Fx(Math.abs(pct),2),unit:"%",cap:`${Fx(Math.abs(pn-pa),0)} g ${pct>=0?"de perda":"de ganho"}`,
   rows:[["Esperado","Perda de até 7–10% nos primeiros dias; recuperar até 10–15 dias"]],f:`(${Fx(pn,0)} − ${Fx(pa,0)}) ÷ ${Fx(pn,0)} × 100 = ${Fx(pct,2)}%`,
   alerts:pct>10?[["danger","Perda > 10%: avaliar amamentação, hidratação e icterícia."]]:pct>7?[["warn","Perda > 7%: avaliar a pega e a técnica de amamentação."]]:[]}; }},

{id:"idade-corrigida",cat:"ped",n:"Idade corrigida do prematuro",d:"Idade cronológica, corrigida e pós-menstrual.",
 f:[{id:"nasc",t:"date",l:"Data de nascimento"},{id:"igs",t:"num",l:"Idade gestacional ao nascer — semanas",u:"sem",c:"orange"},{id:"igd",t:"num",l:"Idade gestacional ao nascer — dias",u:"dias",def:"0"},{id:"ref",t:"date",l:"Data de referência",def:"today"}],
 run(v){ const n=parseDate(v.nasc), r=parseDate(v.ref)||today(); const s=N(v.igs), d=N(v.igd)||0; if(!n||!ok(s)) return null;
  const cron=Math.round((r-n)/DAY); if(cron<0) return {err:"A data de referência é anterior ao nascimento."};
  const igDias=s*7+d; const corr=cron-(280-igDias); const pm=igDias+cron;
  const fm=x=>{ if(x<0) return `${Math.floor(-x/7)} sem e ${(-x)%7} d antes do termo`; const m=Math.floor(x/30.44); const dd=Math.round(x-m*30.44); return m>0?`${m} m e ${dd} d`:`${Math.floor(x/7)} sem e ${x%7} d`; };
  return {duo:[{lab:"Idade cronológica",big:fm(cron),unit:"",cap:`${cron} dias`},{lab:"Idade corrigida",big:igDias>=259?"—":fm(corr),unit:"",cap:igDias>=259?"RN a termo":"usar até 2–3 anos"}],
   rows:[["IG ao nascer",`${s} sem e ${d} d`],["Idade pós-menstrual",`${Math.floor(pm/7)} sem e ${pm%7} d`],["Prematuridade",igDias<196?"Extremo (< 28 sem)":igDias<224?"Muito prematuro (28–31 sem)":igDias<259?"Moderado/tardio (32–36 sem)":"Termo"]],
   f:`Corrigida = cronológica − (40 sem − IG ao nascer)`}; }},

{id:"emergencia-ped",cat:"ped",n:"Emergência pediátrica por peso",d:"Doses de PCR, choque elétrico e volume.",
 f:[{id:"peso",t:"num",l:"Peso",u:"kg",c:"orange",hint:"Sem balança: estimativa (1–10 anos) ≈ (idade × 2) + 8 kg."}],
 run(v){ const p=N(v.peso); if(!ok(p)||p<=0) return null;
  const adre=Math.min(0.01*p,1), amio=Math.min(5*p,300), atro=Math.min(0.02*p,0.5), aden=Math.min(0.1*p,6), aden2=Math.min(0.2*p,12);
  return {lab:"Desfibrilação (1º choque)",big:Fx(Math.min(2*p,200),0),unit:"J",cap:`2º choque: ${Fx(Math.min(4*p,360),0)} J · seguintes ≥ 4 J/kg (máx. 10 J/kg)`,
   rows:[["Adrenalina 0,01 mg/kg",`${Fx(adre,2)} mg = ${Fx(adre*10,1)} mL da 1:10.000`],["Amiodarona 5 mg/kg",`${Fx(amio,0)} mg = ${Fx(amio/50,1)} mL (50 mg/mL)`],["Atropina 0,02 mg/kg",`${Fx(atro,2)} mg = ${Fx(atro/0.25,2)} mL (0,25 mg/mL)`],["Adenosina 0,1 / 0,2 mg/kg",`${Fx(aden,2)} / ${Fx(aden2,2)} mg`],["Cardioversão sincronizada",`${Fx(0.5*p,0)}–${Fx(1*p,0)} J (até 2 J/kg)`],["Expansão SF 0,9%",`${Fx(p*10,0)}–${Fx(p*20,0)} mL (10–20 mL/kg)`],["Glicose 10% (hipoglicemia)",`${Fx(p*2,0)}–${Fx(p*5,0)} mL (2–5 mL/kg)`],["Midazolam IM/IN 0,2 mg/kg",`${Fx(Math.min(0.2*p,10),1)} mg`]],
   f:`Choque: ${Fx(p,1)} kg × 2 J/kg = ${Fx(2*p,0)} J`,alerts:[["warn","Referência rápida: confira cada dose com o protocolo (PALS) antes de administrar."]]}; }},

// ===================== HEMODINÂMICA =====================
{id:"pam",cat:"hemo",n:"Pressão arterial média e de pulso",d:"PAM, PP e interpretação.",
 f:[{id:"pas",t:"num",l:"Pressão sistólica",u:"mmHg",c:"red"},{id:"pad",t:"num",l:"Pressão diastólica",u:"mmHg",c:"blue"}],
 run(v){ const s=N(v.pas),d=N(v.pad); if(!ok(s,d)) return null;
  const pam=(s+2*d)/3, pp=s-d; const lvl=pam<65?"bad":pam>110?"warn":"ok";
  return {lvl,lab:"PAM",big:Fx(pam,0),unit:"mmHg",cap:pam<65?"Abaixo de 65 mmHg — risco de hipoperfusão":"Alvo usual ≥ 65 mmHg",
   rows:[["Pressão de pulso",`${Fx(pp,0)} mmHg`],["Interpretação PP",pp<25?"Convergente (baixo volume sistólico, tamponamento, choque)":pp>60?"Divergente (rigidez arterial, insuficiência aórtica, sepse)":"Normal (≈ 40 mmHg)"]],
   f:`(${Fx(s,0)} + 2 × ${Fx(d,0)}) ÷ 3 = ${Fx(pam,0)} mmHg`}; }},

{id:"indice-choque",cat:"hemo",n:"Índice de choque",d:"FC ÷ PAS — geral e obstétrico.",
 f:[{id:"fc",t:"num",l:"Frequência cardíaca",u:"bpm",c:"red"},{id:"pas",t:"num",l:"Pressão sistólica",u:"mmHg",c:"blue"},{id:"pop",t:"opt",l:"Paciente",opts:[["g","Geral"],["o","Obstétrica"]],def:"g"}],
 run(v){ const fc=N(v.fc),s=N(v.pas); if(!ok(fc,s)||s<=0) return null; const ic=fc/s;
  let lvl,cap; if(v.pop==="o"){ lvl=ic>=1.4?"bad":ic>=0.9?"warn":"ok"; cap=ic>=1.4?"≥ 1,4: necessidade de transfusão/intervenção urgente":ic>=0.9?"≥ 0,9: alerta para perda sanguínea significativa":"< 0,9: estável"; }
  else { lvl=ic>=1?"bad":ic>0.7?"warn":"ok"; cap=ic>=1?"≥ 1: instabilidade / choque provável":ic>0.7?"0,7–1: atenção":"Normal (0,5–0,7)"; }
  return {lvl,lab:"Índice de choque",big:Fx(ic,2),unit:"",cap,rows:[],f:`${Fx(fc,0)} ÷ ${Fx(s,0)} = ${Fx(ic,2)}`}; }},

{id:"ppc",cat:"hemo",n:"Pressão de perfusão cerebral",d:"PPC = PAM − PIC.",
 f:[{id:"pam",t:"num",l:"PAM",u:"mmHg",c:"red"},{id:"pic",t:"num",l:"Pressão intracraniana (PIC)",u:"mmHg",c:"purple"}],
 run(v){ const pam=N(v.pam),pic=N(v.pic); if(!ok(pam,pic)) return null; const ppc=pam-pic; const lvl=ppc<60?"bad":ppc>70?"info":"ok";
  return {lvl,lab:"PPC",big:Fx(ppc,0),unit:"mmHg",cap:"Alvo usual: 60–70 mmHg",rows:[["PIC",pic>22?`${Fx(pic,0)} mmHg — hipertensão intracraniana (> 22)`:`${Fx(pic,0)} mmHg`]],f:`${Fx(pam,0)} − ${Fx(pic,0)} = ${Fx(ppc,0)} mmHg`}; }},

// ===================== RESPIRATÓRIO =====================
{id:"o2-cilindro",cat:"resp",n:"Autonomia do cilindro de oxigênio",d:"Quanto tempo o O₂ vai durar.",
 f:[{id:"cap",t:"num",l:"Capacidade hidráulica do cilindro",u:"L",def:"7",hint:"Confira no cilindro (ex.: 3 L, 4,6 L, 7 L; grandes 40–50 L)."},{id:"p",t:"num",l:"Pressão no manômetro",u:"kgf/cm²",c:"orange"},{id:"res",t:"num",l:"Pressão de reserva (segurança)",u:"kgf/cm²",def:"20"},{id:"fl",t:"num",l:"Fluxo",u:"L/min",c:"blue"}],
 run(v){ const c=N(v.cap),p=N(v.p),r=N(v.res)||0,fl=N(v.fl); if(!ok(c,p,fl)||fl<=0) return null;
  const vol=c*Math.max(p-r,0), min=vol/fl; const hh=Math.floor(min/60), mm=Math.round(min%60);
  return {lvl:min<30?"bad":min<60?"warn":"ok",lab:"Autonomia",big:`${hh}h${String(mm).padStart(2,"0")}`,unit:"",cap:`${Fx(min,0)} minutos a ${Fx(fl,1)} L/min`,
   rows:[["Volume de O₂ disponível",`${Fx(vol,0)} L`]],f:`${Fx(c,1)} L × (${Fx(p,0)} − ${Fx(r,0)}) ÷ ${Fx(fl,1)} L/min = ${Fx(min,0)} min`}; }},

{id:"pao2-fio2",cat:"resp",n:"Relação PaO₂/FiO₂",d:"Avaliação da oxigenação (Berlim).",
 f:[{id:"pao2",t:"num",l:"PaO₂",u:"mmHg",c:"blue"},{id:"fio2",t:"num",l:"FiO₂",u:"%",c:"orange",hint:"Ar ambiente = 21%."}],
 run(v){ const pa=N(v.pao2),fi=N(v.fio2); if(!ok(pa,fi)||fi<=0) return null; const r=pa/(fi/100);
  const c=r>300?["Normal (> 300)","ok"]:r>200?["Leve (200–300)","warn"]:r>100?["Moderada (100–200)","bad"]:["Grave (≤ 100)","bad"];
  return {lvl:c[1],lab:"PaO₂/FiO₂",big:Fx(r,0),unit:"",cap:c[0],rows:[["Classificação","SDRA de Berlim (com PEEP ≥ 5)"]],f:`${Fx(pa,0)} ÷ ${Fx(fi/100,2)} = ${Fx(r,0)}`}; }},

{id:"peso-predito",cat:"resp",n:"Peso predito e volume corrente",d:"Ventilação protetora (6 mL/kg).",
 f:[{id:"alt",t:"num",l:"Altura",u:"cm",c:"blue"},{id:"sexo",t:"opt",l:"Sexo",opts:[["m","Masculino"],["f","Feminino"]],def:"m"}],
 run(v){ const a=N(v.alt); if(!ok(a)) return null; const pp=(v.sexo==="m"?50:45.5)+0.91*(a-152.4);
  return {lab:"Peso corporal predito",big:Fx(pp,1),unit:"kg",cap:"Base para o volume corrente",rows:[["VC 6 mL/kg",`${Fx(pp*6,0)} mL`],["VC 8 mL/kg",`${Fx(pp*8,0)} mL`],["VC 4 mL/kg",`${Fx(pp*4,0)} mL`]],
   f:`${v.sexo==="m"?"50":"45,5"} + 0,91 × (${Fx(a,0)} − 152,4) = ${Fx(pp,1)} kg`}; }},

{id:"fio2-cateter",cat:"resp",n:"FiO₂ estimada no cateter nasal",d:"Aproximação: 21% + 4% por L/min.",
 f:[{id:"fl",t:"num",l:"Fluxo de O₂",u:"L/min",c:"blue"}],
 run(v){ const fl=N(v.fl); if(!ok(fl)) return null; const fi=Math.min(21+4*fl,45);
  return {lab:"FiO₂ estimada",big:Fx(fi,0),unit:"%",cap:"Cateter nasal (1–6 L/min)",rows:[["Máscara simples (5–10 L/min)","35–50%"],["Máscara com reservatório (10–15 L/min)","60–90%"],["Venturi","24–50% conforme válvula"]],
   f:`21 + 4 × ${Fx(fl,1)} = ${Fx(21+4*fl,0)}%`,alerts:fl>6?[["warn","Fluxos > 6 L/min no cateter nasal não aumentam a FiO₂ e ressecam a mucosa."]]:[]}; }},

// ===================== LABORATÓRIO =====================
{id:"anion-gap",cat:"lab",n:"Ânion gap",d:"Com correção pela albumina.",
 f:[{id:"na",t:"num",l:"Sódio",u:"mEq/L"},{id:"cl",t:"num",l:"Cloro",u:"mEq/L"},{id:"hco3",t:"num",l:"Bicarbonato",u:"mEq/L"},{id:"alb",t:"num",l:"Albumina (opcional)",u:"g/dL"}],
 run(v){ const na=N(v.na),cl=N(v.cl),h=N(v.hco3),alb=N(v.alb); if(!ok(na,cl,h)) return null;
  const ag=na-(cl+h); const agc=ok(alb)?ag+2.5*(4-alb):NaN; const ref=ok(agc)?agc:ag; const lvl=ref>12?"warn":"ok";
  return {lvl,lab:"Ânion gap",big:Fx(ag,1),unit:"mEq/L",cap:"Normal: 8–12 mEq/L",rows:ok(agc)?[["AG corrigido pela albumina",`${Fx(agc,1)} mEq/L`]]:[],
   f:`${Fx(na,0)} − (${Fx(cl,0)} + ${Fx(h,0)}) = ${Fx(ag,1)}`,alerts:ref>12?[["info","AG aumentado: pensar em MUDPILES — cetoacidose, acidose lática, uremia, intoxicações (metanol, salicilato)."]]:[]}; }},

{id:"winter",cat:"lab",n:"Fórmula de Winter",d:"PaCO₂ esperada na acidose metabólica.",
 f:[{id:"hco3",t:"num",l:"Bicarbonato",u:"mEq/L"},{id:"paco2",t:"num",l:"PaCO₂ medida (opcional)",u:"mmHg"}],
 run(v){ const h=N(v.hco3),pc=N(v.paco2); if(!ok(h)) return null; const e=1.5*h+8; let cap=`Faixa esperada: ${Fx(e-2,1)} a ${Fx(e+2,1)} mmHg`, rows=[];
  if(ok(pc)) rows.push(["Interpretação",pc<e-2?"PaCO₂ abaixo do esperado → alcalose respiratória associada":pc>e+2?"PaCO₂ acima do esperado → acidose respiratória associada":"Compensação respiratória adequada"]);
  return {lab:"PaCO₂ esperada",big:Fx(e,1),unit:"mmHg",cap,rows,f:`1,5 × ${Fx(h,1)} + 8 ± 2 = ${Fx(e,1)}`}; }},

{id:"sodio-corrigido",cat:"lab",n:"Sódio corrigido pela glicemia",d:"Hiperglicemia (Katz).",
 f:[{id:"na",t:"num",l:"Sódio medido",u:"mEq/L"},{id:"gl",t:"num",l:"Glicemia",u:"mg/dL"}],
 run(v){ const na=N(v.na),g=N(v.gl); if(!ok(na,g)) return null; const c=na+1.6*((g-100)/100); const c2=na+2.4*((g-100)/100);
  return {lab:"Sódio corrigido",big:Fx(c,1),unit:"mEq/L",cap:"Fator 1,6 (Katz)",rows:[["Com fator 2,4 (Hillier)",`${Fx(c2,1)} mEq/L`]],f:`${Fx(na,0)} + 1,6 × (${Fx(g,0)} − 100) ÷ 100 = ${Fx(c,1)}`}; }},

{id:"calcio-corrigido",cat:"lab",n:"Cálcio corrigido pela albumina",d:"Estimativa, com limitações.",
 f:[{id:"ca",t:"num",l:"Cálcio total",u:"mg/dL"},{id:"alb",t:"num",l:"Albumina",u:"g/dL"}],
 run(v){ const ca=N(v.ca),a=N(v.alb); if(!ok(ca,a)) return null; const c=ca+0.8*(4-a); const lvl=c<8.5||c>10.5?"warn":"ok";
  return {lvl,lab:"Cálcio corrigido",big:Fx(c,2),unit:"mg/dL",cap:"Referência: 8,5–10,5 mg/dL",rows:[],f:`${Fx(ca,2)} + 0,8 × (4 − ${Fx(a,1)}) = ${Fx(c,2)}`,alerts:[["info","Prefira o cálcio iônico quando disponível."]]}; }},

{id:"osmolaridade",cat:"lab",n:"Osmolaridade plasmática",d:"2 × Na + glicose/18 + ureia/6.",
 f:[{id:"na",t:"num",l:"Sódio",u:"mEq/L"},{id:"gl",t:"num",l:"Glicose",u:"mg/dL"},{id:"ur",t:"num",l:"Ureia",u:"mg/dL"}],
 run(v){ const na=N(v.na),g=N(v.gl),u=N(v.ur)||0; if(!ok(na,g)) return null; const o=2*na+g/18+u/6; const ef=2*na+g/18;
  const lvl=o>320?"bad":o>295?"warn":o<275?"warn":"ok";
  return {lvl,lab:"Osmolaridade calculada",big:Fx(o,0),unit:"mOsm/L",cap:"Normal: 275–295",rows:[["Osmolaridade efetiva (sem ureia)",`${Fx(ef,0)} mOsm/L`],["Estado hiperosmolar","> 320 mOsm/L"]],f:`2 × ${Fx(na,0)} + ${Fx(g,0)}/18 + ${Fx(u,0)}/6 = ${Fx(o,0)}`}; }},

// ===================== OBSTETRÍCIA =====================
{id:"dpp-ig",cat:"obs",n:"DPP e idade gestacional (DUM)",d:"Regra de Näegele e IG na data escolhida.",
 f:[{id:"dum",t:"date",l:"Data da última menstruação (DUM)"},{id:"ref",t:"date",l:"Data de referência",def:"today"}],
 run(v){ const d=parseDate(v.dum), r=parseDate(v.ref)||today(); if(!d) return null;
  const dpp=new Date(d.getTime()+280*DAY); const dias=Math.round((r-d)/DAY); if(dias<0) return {err:"A DUM é posterior à data de referência."};
  const s=Math.floor(dias/7), dd=dias%7; const tri=s<14?"1º trimestre":s<28?"2º trimestre":"3º trimestre";
  const falta=Math.round((dpp-r)/DAY);
  return {duo:[{lab:"Idade gestacional",big:`${s}s ${dd}d`,unit:"",cap:tri},{lab:"DPP",big:dpp.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"}),unit:"",cap:String(dpp.getFullYear())}],
   rows:[["DPP completa",fmtDate(dpp)],[falta>=0?"Faltam":"Passou da DPP",`${Math.abs(falta)} dias`],["Termo","37s0d a 41s6d"],["Pós-termo a partir de",fmtDate(new Date(d.getTime()+294*DAY))]],
   f:`DPP = DUM + 280 dias (Näegele: + 7 dias − 3 meses)`,
   alerts:s>=42?[["danger","Gestação pós-termo (≥ 42 semanas)."]]:[]}; }},

{id:"sulfato-mg",cat:"obs",n:"Sulfato de magnésio (Zuspan)",d:"Ataque e manutenção na pré-eclâmpsia grave/eclâmpsia.",
 f:[{id:"atq",t:"num",l:"Dose de ataque",u:"g",def:"4",c:"orange"},{id:"apr",t:"opt",l:"Apresentação",opts:[["50","MgSO₄ 50% (0,5 g/mL)"],["10","MgSO₄ 10% (0,1 g/mL)"]],def:"50"},
    {id:"man",t:"num",l:"Manutenção",u:"g/h",def:"1",c:"blue"},{id:"sg",t:"num",l:"Solução de manutenção: gramas de MgSO₄",u:"g",def:"5"},{id:"vt",t:"num",l:"Volume total da solução",u:"mL",def:"500"}],
 run(v){ const atq=N(v.atq),apr=N(v.apr)/100,man=N(v.man),g=N(v.sg),vt=N(v.vt); if(!ok(atq)) return null;
  const mlAtq=atq/apr; const rows=[["Ataque",`${Fx(mlAtq,1)} mL de MgSO₄ ${v.apr}% (${Fx(atq,1)} g)`]];
  if(v.apr==="50") rows.push(["Sugestão de preparo do ataque",`${Fx(mlAtq,1)} mL + ${Fx(20-mlAtq,1)} mL de AD = 20 mL em 15–20 min`]);
  let mlh=NaN; if(ok(man,g,vt)&&g>0){ mlh=man*vt/g; rows.push(["Ampolas na solução",`${Fx(g/(apr*10),1)} amp de 10 mL`],["Manutenção",`${Fx(mlh,1)} mL/h (${Fx(man,1)} g/h)`]); }
  return {lab:ok(mlh)?"Manutenção na bomba":"Volume do ataque",big:ok(mlh)?Fx(mlh,1):Fx(mlAtq,1),unit:ok(mlh)?"mL/h":"mL",cap:ok(mlh)?`Ataque: ${Fx(mlAtq,1)} mL de MgSO₄ ${v.apr}%`:"",rows,
   f:ok(mlh)?`${Fx(man,1)} g/h × ${Fx(vt,0)} mL ÷ ${Fx(g,1)} g = ${Fx(mlh,1)} mL/h`:`${Fx(atq,1)} g ÷ ${Fx(apr,2)} g/mL = ${Fx(mlAtq,1)} mL`,
   alerts:[["warn","Antes de cada hora: reflexo patelar presente, FR ≥ 16 irpm, diurese ≥ 25 mL/h. Gluconato de cálcio 10% à beira do leito."]]}; }},

// ===================== NUTRIÇÃO =====================
{id:"imc",cat:"nut",n:"IMC (e ganho de peso na gestação)",d:"Classificação OMS e recomendação de ganho gestacional.",
 f:[{id:"peso",t:"num",l:"Peso (pré-gestacional, se gestante)",u:"kg",c:"orange"},{id:"alt",t:"num",l:"Altura",u:"cm",c:"blue"},{id:"gest",t:"opt",l:"Gestante?",opts:[["n","Não"],["s","Sim"]],def:"n"}],
 run(v){ const p=N(v.peso),a=N(v.alt)/100; if(!ok(p,a)||a<=0) return null; const imc=p/(a*a);
  const c=imc<18.5?["Baixo peso","warn"]:imc<25?["Eutrofia","ok"]:imc<30?["Sobrepeso","warn"]:imc<35?["Obesidade grau I","bad"]:imc<40?["Obesidade grau II","bad"]:["Obesidade grau III","bad"];
  const rows=[]; if(v.gest==="s"){ const g=imc<18.5?"12,5–18 kg":imc<25?"11,5–16 kg":imc<30?"7–11,5 kg":"5–9 kg"; rows.push(["Ganho de peso total recomendado",g],["Referência","IOM (Institute of Medicine)"]); }
  rows.push(["Peso para IMC 18,5–24,9",`${Fx(18.5*a*a,1)} a ${Fx(24.9*a*a,1)} kg`]);
  return {lvl:c[1],lab:"IMC",big:Fx(imc,1),unit:"kg/m²",cap:c[0],rows,f:`${Fx(p,1)} ÷ (${Fx(a,2)})² = ${Fx(imc,1)}`}; }},

{id:"dieta-enteral",cat:"nut",n:"Dieta enteral (contínua ou intermitente)",d:"mL/h na bomba ou gotas/min por gravidade.",
 f:[{id:"vol",t:"num",l:"Volume prescrito por dia",u:"mL",c:"blue"},{id:"modo",t:"opt",l:"Infusão",opts:[["c","Contínua"],["i","Intermitente (etapas)"]],def:"c"},
    {id:"h",t:"num",l:"Horas de infusão por dia",u:"h",def:"24",w:{modo:"c"}},{id:"et",t:"num",l:"Número de etapas por dia",u:"",def:"6",w:{modo:"i"}},{id:"min",t:"num",l:"Tempo de cada etapa",u:"min",def:"60",w:{modo:"i"}}],
 run(v){ const vol=N(v.vol); if(!ok(vol)) return null;
  if(v.modo==="c"){ const h=N(v.h); if(!ok(h)||h<=0) return null; return {lab:"Velocidade",big:Fx(vol/h,1),unit:"mL/h",cap:`${Fx(vol,0)} mL em ${Fx(h,0)} h`,rows:[["Pausa diária",`${Fx(24-h,0)} h`]],f:`${Fx(vol,0)} ÷ ${Fx(h,0)} = ${Fx(vol/h,1)} mL/h`}; }
  const et=N(v.et),mi=N(v.min); if(!ok(et,mi)||et<=0||mi<=0) return null; const pe=vol/et; const gt=pe*20/mi;
  return {duo:[{lab:"Por etapa",big:Fx(pe,0),unit:"mL",cap:`a cada ${Fx(24/et,1)} h`},{lab:"Gotejamento",big:Fx(Math.round(gt),0),unit:"gt/min",cap:`em ${Fx(mi,0)} min`}],
   rows:[["Na bomba",`${Fx(pe/(mi/60),0)} mL/h durante a etapa`]],f:`${Fx(pe,0)} mL × 20 ÷ ${Fx(mi,0)} min = ${Fx(gt,1)} gt/min`,
   alerts:[["info","Cabeceira a 30–45° e lavar a sonda com 20–30 mL de água antes e após."]]}; }},

// ===================== EMERGÊNCIA =====================
{id:"parkland",cat:"eme",n:"Reposição em queimados (Parkland)",d:"Volume de Ringer lactato nas primeiras 24 h.",
 f:[{id:"peso",t:"num",l:"Peso",u:"kg",c:"orange"},{id:"scq",t:"num",l:"Superfície corporal queimada (2º e 3º graus)",u:"%",c:"red"},
    {id:"fat",t:"opt",l:"Fator",opts:[["4","4 mL (Parkland clássico)"],["3","3 mL (criança — ATLS)"],["2","2 mL (adulto — ATLS)"]],def:"4"},
    {id:"hq",t:"num",l:"Horas desde a queimadura",u:"h",def:"0",hint:"As 24 h contam a partir da hora da queimadura, não da chegada."}],
 run(v){ const p=N(v.peso),s=N(v.scq),f=N(v.fat),hq=N(v.hq)||0; if(!ok(p,s)) return null;
  const tot=f*p*s, m8=tot/2; const rest8=Math.max(8-hq,0); const vel8=rest8>0?m8/rest8:NaN;
  return {duo:[{lab:"Total em 24 h",big:Fx(tot,0),unit:"mL",cap:"Ringer lactato"},{lab:"Primeiras 8 h",big:ok(vel8)?Fx(vel8,0):"—",unit:"mL/h",cap:ok(vel8)?`${Fx(m8,0)} mL em ${Fx(rest8,1)} h`:"já passaram 8 h"}],
   rows:[["1ª metade (até 8 h)",`${Fx(m8,0)} mL`],["2ª metade (8–24 h)",`${Fx(m8,0)} mL → ${Fx(m8/16,0)} mL/h`],["Meta de diurese",p<30?"1 mL/kg/h":"0,5 mL/kg/h"]],
   f:`${f} mL × ${Fx(p,1)} kg × ${Fx(s,1)}% = ${Fx(tot,0)} mL`,alerts:[["info","Ajuste a infusão pela diurese horária — fórmula é ponto de partida."]]}; }},

{id:"regra-nove",cat:"eme",n:"Regra dos nove (SCQ)",d:"Estimativa da superfície corporal queimada.",
 f:[{id:"pop",t:"opt",l:"Paciente",opts:[["a","Adulto"],["c","Criança (< 10 anos)"]],def:"a"},
    {id:"reg",t:"checks",l:"Regiões queimadas (inteiras)",opts:[["cab","Cabeça e pescoço"],["msd","Membro superior direito"],["mse","Membro superior esquerdo"],["ta","Tronco anterior"],["tp","Tronco posterior"],["mid","Membro inferior direito"],["mie","Membro inferior esquerdo"],["per","Períneo / genitais"]]},
    {id:"extra",t:"num",l:"Áreas parciais (palma do paciente ≈ 1%)",u:"%",def:"0"}],
 run(v){ const A={cab:9,msd:9,mse:9,ta:18,tp:18,mid:18,mie:18,per:1}, C={cab:18,msd:9,mse:9,ta:18,tp:18,mid:13.5,mie:13.5,per:1};
  const T=v.pop==="c"?C:A; const sel=(v.reg||[]); let s=sel.reduce((a,k)=>a+T[k],0)+(N(v.extra)||0); if(!s) return null; s=Math.min(s,100);
  return {lvl:s>=20?"bad":s>=10?"warn":"ok",lab:"SCQ estimada",big:Fx(s,1),unit:"%",cap:v.pop==="c"?"Criança: cabeça 18%, cada MI 13,5%":"Adulto",
   rows:sel.map(k=>[{cab:"Cabeça e pescoço",msd:"MSD",mse:"MSE",ta:"Tronco anterior",tp:"Tronco posterior",mid:"MID",mie:"MIE",per:"Períneo"}[k],`${Fx(T[k],1)}%`]),
   f:`Soma das regiões = ${Fx(s,1)}%`,alerts:s>=20?[["danger","Grande queimado (≥ 20% adulto / ≥ 10% criança): reposição IV e centro de queimados."]]:[]}; }},

// ===================== HEMOTERAPIA =====================
{id:"transfusao",cat:"hmt",n:"Velocidade de transfusão",d:"mL/h e gotas/min do hemocomponente.",
 f:[{id:"vol",t:"num",l:"Volume da bolsa",u:"mL",c:"red"},{id:"t",t:"num",l:"Tempo de infusão",u:"h",tog:["h","min"],def:"2",c:"orange",hint:"Concentrado de hemácias: geralmente 1–2 h por bolsa, máximo de 4 h."},
    {id:"eq",t:"opt",l:"Equipo de sangue",opts:[["20","20 gotas/mL"],["15","15 gotas/mL"]],def:"20"}],
 run(v){ const vol=N(v.vol),t=N(v.t),eq=N(v.eq); if(!ok(vol,t)||t<=0) return null; const min=v.t_u==="h"?t*60:t;
  const mlh=vol/(min/60), gt=vol*eq/min;
  return {duo:[{lab:"Bomba",big:Fx(mlh,0),unit:"mL/h",cap:""},{lab:"Gotejamento",big:Fx(Math.round(gt),0),unit:"gt/min",cap:`equipo ${eq} gt/mL`}],
   rows:[["Primeiros 10–15 min","Correr devagar (≈ 1/3 da velocidade) e permanecer à beira do leito"],["Tempo total",`${Fx(min,0)} min`]],
   f:`${Fx(vol,0)} × ${eq} ÷ ${Fx(min,0)} = ${Fx(gt,1)} gt/min`,
   alerts:min>240?[["danger","Tempo acima de 4 h: risco de contaminação bacteriana."]]:[["info","Sinais vitais antes, nos primeiros 15 min e ao final. Só SF 0,9% na mesma via."]]}; }},

{id:"volume-hemacias",cat:"hmt",n:"Volume de concentrado de hemácias",d:"Pelo hematócrito desejado (ou mL/kg).",
 f:[{id:"peso",t:"num",l:"Peso",u:"kg",c:"orange"},{id:"pop",t:"opt",l:"Volemia estimada",opts:[["70","Adulto (70 mL/kg)"],["80","Criança (80 mL/kg)"],["90","Recém-nascido (90 mL/kg)"]],def:"80"},
    {id:"hta",t:"num",l:"Ht atual",u:"%",c:"red"},{id:"htd",t:"num",l:"Ht desejado",u:"%",c:"blue"},{id:"htb",t:"num",l:"Ht da bolsa",u:"%",def:"60",c:"purple"}],
 run(v){ const p=N(v.peso),vs=N(v.pop),a=N(v.hta),d=N(v.htd),b=N(v.htb); if(!ok(p,a,d,b)||b<=0) return null; if(d<=a) return {err:"O Ht desejado deve ser maior que o atual."};
  const vol=p*vs*(d-a)/b;
  return {lab:"Volume a transfundir",big:Fx(vol,0),unit:"mL",cap:`${Fx(vol/p,1)} mL/kg`,rows:[["Peso",`${Fx(p,1)} kg`],["Volemia",`${Fx(p*vs,0)} mL`],["Ht atual → desejado",`${Fx(a,0)}% → ${Fx(d,0)}%`],["Ht da bolsa",`${Fx(b,0)}%`],["Regra prática pediátrica","10–15 mL/kg"]],
   f:`${Fx(p,1)} × ${vs} × (${Fx(d,0)} − ${Fx(a,0)}) ÷ ${Fx(b,0)} = ${Fx(vol,0)} mL`,alerts:[["warn","Monitore os sinais vitais durante toda a transfusão."]]}; }},

// ===================== BIOSSEGURANÇA =====================
{id:"diluicao-hipoclorito",cat:"bio",n:"Diluição de hipoclorito",d:"Preparo em ppm a partir da concentração do produto.",
 f:[{id:"c1",t:"num",l:"Concentração do produto",u:"%",def:"2,5",c:"orange",hint:"Água sanitária comum: 2,0–2,5%."},
    {id:"ppm",t:"opt",l:"Concentração desejada",opts:[["200","200 ppm (0,02%)"],["1000","1.000 ppm (0,1%)"],["5000","5.000 ppm (0,5%)"],["10000","10.000 ppm (1%)"]],def:"1000"},
    {id:"vf",t:"num",l:"Volume final",u:"L",def:"1",c:"blue"}],
 run(v){ const c1=N(v.c1)*10000, c2=N(v.ppm), vf=N(v.vf)*1000; if(!ok(c1,c2,vf)||c1<=0) return null; if(c2>c1) return {err:"A concentração desejada é maior que a do produto."};
  const v1=c2*vf/c1;
  return {lab:"Volume do produto",big:Fx(v1,0),unit:"mL",cap:`+ ${Fx(vf-v1,0)} mL de água`,rows:[["Produto",`${Fx(N(v.c1),2)}% = ${Fx(c1,0)} ppm`],["Proporção aproximada",`1 : ${Fx(vf/v1,0)}`]],
   f:`${Fx(c2,0)} ppm × ${Fx(vf,0)} mL ÷ ${Fx(c1,0)} ppm = ${Fx(v1,0)} mL`,alerts:[["info","Preparar no momento do uso, em recipiente opaco, e respeitar o tempo de contato do protocolo."]]}; }},

// ===================== GESTÃO =====================
{id:"taxa-ocupacao",cat:"ges",n:"Indicadores hospitalares",d:"Taxa de ocupação, média de permanência e giro de leitos.",
 f:[{id:"pd",t:"num",l:"Pacientes-dia no período",u:""},{id:"leitos",t:"num",l:"Leitos operacionais",u:""},{id:"dias",t:"num",l:"Dias do período",u:"dias",def:"30"},{id:"saidas",t:"num",l:"Saídas (altas + óbitos + transferências)",u:""}],
 run(v){ const pd=N(v.pd),l=N(v.leitos),d=N(v.dias),s=N(v.saidas); if(!ok(pd,l,d)||l<=0||d<=0) return null;
  const tx=pd/(l*d)*100; const rows=[["Leitos-dia",Fx(l*d,0)]];
  if(ok(s)&&s>0){ rows.push(["Média de permanência",`${Fx(pd/s,1)} dias`],["Giro de leitos",`${Fx(s/l,1)} pacientes/leito`],["Intervalo de substituição",`${Fx((l*d-pd)/s,2)} dias`]); }
  return {lvl:tx>85?"warn":"ok",lab:"Taxa de ocupação",big:Fx(tx,1),unit:"%",cap:tx>85?"Acima de 85%: risco de superlotação":"",rows,f:`${Fx(pd,0)} ÷ (${Fx(l,0)} × ${Fx(d,0)}) × 100 = ${Fx(tx,1)}%`}; }},

{id:"taxa-epi",cat:"ges",n:"Taxas e coeficientes epidemiológicos",d:"Incidência, prevalência, letalidade, cobertura vacinal...",
 f:[{id:"tipo",t:"opt",l:"Indicador",opts:[["inc","Incidência"],["prev","Prevalência"],["let","Letalidade"],["mort","Mortalidade"],["cob","Cobertura vacinal"],["inf","Mortalidade infantil"],["outro","Outro"]],def:"inc"},
    {id:"num",t:"num",l:"Numerador",u:"",hint:"Ex.: casos novos, óbitos, doses aplicadas (última dose do esquema)."},{id:"den",t:"num",l:"Denominador",u:"",hint:"Ex.: população, casos da doença, nascidos vivos, população-alvo."},
    {id:"mult",t:"opt",l:"Multiplicador",opts:[["100","× 100"],["1000","× 1.000"],["10000","× 10.000"],["100000","× 100.000"]],def:"100000"}],
 run(v){ const n=N(v.num),d=N(v.den),m=N(v.mult); if(!ok(n,d)||d<=0) return null; const r=n/d*m;
  const dica={inc:"Casos novos ÷ população exposta",prev:"Casos existentes ÷ população",let:"Óbitos pela doença ÷ casos da doença (geralmente × 100)",mort:"Óbitos ÷ população",cob:"Doses (última do esquema) ÷ população-alvo × 100",inf:"Óbitos < 1 ano ÷ nascidos vivos × 1.000",outro:""}[v.tipo];
  return {lab:"Resultado",big:Fx(r,2),unit:m===100?"%":`por ${Fx(m,0)}`,cap:dica,rows:[],f:`${Fx(n,0)} ÷ ${Fx(d,0)} × ${Fx(m,0)} = ${Fx(r,2)}`}; }},
];

window.INF_PRESETS = INF_PRESETS;
window.calcUtils = {N, Fx, F};
})();
