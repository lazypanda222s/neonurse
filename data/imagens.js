/* Ilustrações próprias do NeoNurse (desenhos esquemáticos em SVG, criados para fins educativos).
   window.ILU.galeria([[chave, título, legenda], ...]) devolve uma grade de cartões. */
(function(){
  let n = 0; const uid = () => "i" + (++n);
  const SK = "#e8b896", SKD = "#c98f6b", SKL = "#f3d2b8";
  const svg = (vb, inner, bg) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${bg === false ? "" : `<rect width="100%" height="100%" fill="${bg || "#f6efe9"}"/>`}${inner}</svg>`;

  // ---------- FERIDAS ----------
  // pele + halo + leito com textura
  function ferida(o){
    const id = uid(), rx = o.rx || 62, ry = o.ry || 38;
    const tex = o.tex ? `<filter id="t${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${o.tex}" numOctaves="3" seed="${o.seed||3}"/><feColorMatrix type="matrix" values="0 0 0 0 ${o.tc[0]}  0 0 0 0 ${o.tc[1]}  0 0 0 0 ${o.tc[2]}  0 0 0 ${o.ta||1.6} -0.5"/><feComposite in2="SourceGraphic" operator="in"/></filter>` : "";
    return svg("0 0 200 120", `<defs>
      <radialGradient id="h${id}"><stop offset="55%" stop-color="${o.halo||"#e9a58a"}"/><stop offset="100%" stop-color="${SK}" stop-opacity="0"/></radialGradient>
      <radialGradient id="b${id}" cx="45%" cy="40%"><stop offset="0" stop-color="${o.c1}"/><stop offset="1" stop-color="${o.c2}"/></radialGradient>${tex}</defs>
      <rect width="200" height="120" fill="${SK}"/>
      <ellipse cx="100" cy="60" rx="${rx+22}" ry="${ry+18}" fill="url(#h${id})" opacity="${o.ho==null?.8:o.ho}"/>
      <ellipse cx="100" cy="60" rx="${rx+3}" ry="${ry+3}" fill="${o.borda||"#d98b7a"}"/>
      <ellipse cx="100" cy="60" rx="${rx}" ry="${ry}" fill="url(#b${id})"/>
      ${o.tex ? `<ellipse cx="100" cy="60" rx="${rx}" ry="${ry}" fill="#fff" filter="url(#t${id})"/>` : ""}
      ${o.extra || ""}
      <ellipse cx="88" cy="48" rx="${rx*.45}" ry="${ry*.25}" fill="#fff" opacity="${(o.brilho==null?.18:o.brilho)*.5}"/>`, false);
  }
  const W = {
    granulacao: ferida({c1:"#e8323c", c2:"#9e0f1c", tex:.22, tc:[.6,.05,.08], ta:2.2, brilho:.25}),
    epitelizacao: ferida({c1:"#f6b3bd", c2:"#e48a98", tex:.05, tc:[1,.85,.88], ta:1.2, borda:"#f9d6d8", halo:"#f4c2b4", brilho:.35}),
    esfacelo: ferida({c1:"#b81f2a", c2:"#7d0e17", tex:.06, tc:[.95,.85,.35], ta:2.8, seed:7, brilho:.15}),
    necrose: ferida({c1:"#3a2a24", c2:"#120c0a", tex:.08, tc:[.25,.17,.12], ta:1.4, borda:"#6b3b2e", halo:"#c7765c", brilho:.06,
      extra:`<path d="M60 52 l18 6 l10 -8 l14 10 l20 -6 M74 72 l16 -6 l18 8 l22 -4" stroke="#000" stroke-width="1.6" fill="none" opacity=".7"/>`}),
    pseudomonas: ferida({c1:"#a3263a", c2:"#5e1020", tex:.07, tc:[.3,.7,.5], ta:1.7, seed:11, brilho:.2,
      extra:`<ellipse cx="100" cy="98" rx="40" ry="6" fill="#4fbf8f" opacity=".55"/>`}),
    hipergranulacao: ferida({c1:"#ff4a5a", c2:"#b5172a", tex:.28, tc:[.75,.1,.15], ta:2.4, rx:58, ry:34, brilho:.35,
      extra:`<ellipse cx="100" cy="60" rx="50" ry="28" fill="#ff6070" opacity=".35"/>`}),
    maceracao: ferida({c1:"#e8323c", c2:"#9e0f1c", tex:.22, tc:[.6,.05,.08], ta:2.2, rx:50, ry:30, halo:"#f7f2ea", ho:1, borda:"#f2eee6"}),
  };
  // porcentagem de tecidos
  W.porcentagem = svg("0 0 260 150", `<defs><clipPath id="cp1"><ellipse cx="110" cy="75" rx="90" ry="55"/></clipPath></defs>
    <rect width="260" height="150" fill="${SK}"/>
    <ellipse cx="110" cy="75" rx="93" ry="58" fill="#d98b7a"/>
    <g clip-path="url(#cp1)"><rect x="20" y="0" width="108" height="150" fill="#c4202c"/><rect x="128" y="0" width="54" height="150" fill="#e9c94a"/><rect x="182" y="0" width="30" height="150" fill="#221714"/></g>
    <g stroke="#fff" stroke-width="1.2" stroke-dasharray="3 3" opacity=".9"><line x1="128" y1="15" x2="128" y2="135"/><line x1="182" y1="20" x2="182" y2="130"/><line x1="20" y1="75" x2="200" y2="75"/><line x1="56" y1="20" x2="56" y2="130"/><line x1="92" y1="17" x2="92" y2="133"/><line x1="164" y1="18" x2="164" y2="132"/><line x1="146" y1="16" x2="146" y2="134"/></g>
    <g font-family="system-ui,sans-serif" font-weight="800" font-size="13" fill="#fff"><text x="62" y="62">60%</text><text x="138" y="62" fill="#4a3b00">30%</text><text x="185" y="62" font-size="10">10%</text></g>
    <g font-family="system-ui,sans-serif" font-size="9.5" fill="#222"><rect x="212" y="30" width="10" height="10" fill="#c4202c"/><text x="225" y="39">Granul.</text><rect x="212" y="50" width="10" height="10" fill="#e9c94a"/><text x="225" y="59">Esfacelo</text><rect x="212" y="70" width="10" height="10" fill="#221714"/><text x="225" y="79">Necrose</text><text x="210" y="105" font-size="8.5">Cada faixa</text><text x="210" y="116" font-size="8.5">= 10%</text></g>`, false);
  W.relogio = svg("0 0 200 150", `<rect width="200" height="150" fill="${SK}"/><ellipse cx="100" cy="78" rx="62" ry="44" fill="#c4202c"/><circle cx="100" cy="78" r="3" fill="#fff"/>
    <g font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#333" text-anchor="middle"><text x="100" y="24">12 h (cabeça)</text><text x="100" y="140">6 h (pés)</text><text x="178" y="82">3 h</text><text x="22" y="82">9 h</text></g>
    <g stroke="#fff" stroke-width="2"><line x1="38" y1="78" x2="162" y2="78"/><line x1="100" y1="34" x2="100" y2="122"/></g>
    <g font-family="system-ui,sans-serif" font-size="9" fill="#fff" font-weight="700"><text x="104" y="45">C</text><text x="140" y="74">L</text></g>
    <path d="M150 60 q20 -10 28 -24" stroke="#ffd34d" stroke-width="2.5" fill="none" stroke-dasharray="4 3"/><text x="150" y="30" font-family="system-ui,sans-serif" font-size="8.5" fill="#333">túnel às 2 h</text>`, false);

  // ---------- EXSUDATO (gaze) ----------
  function gaze(cor, tam, borda, op){
    const id = uid();
    return svg("0 0 160 120", `<defs><pattern id="g${id}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4h8M4 0v8" stroke="#ddd" stroke-width="1"/></pattern>
      <radialGradient id="e${id}"><stop offset="0" stop-color="${cor}" stop-opacity="${op||.95}"/><stop offset=".75" stop-color="${cor}" stop-opacity="${(op||.95)*.8}"/><stop offset="1" stop-color="${borda||cor}" stop-opacity="0"/></radialGradient></defs>
      <rect width="160" height="120" fill="#5b6270"/><rect x="18" y="10" width="124" height="100" rx="4" fill="#fafafa"/><rect x="18" y="10" width="124" height="100" rx="4" fill="url(#g${id})"/>
      ${tam ? `<ellipse cx="80" cy="60" rx="${tam}" ry="${tam*.78}" fill="url(#e${id})"/>` : ""}`, false);
  }
  W.ex_seroso = gaze("#f0dc8a", 40, null, .7);
  W.ex_serossang = gaze("#ef9a9a", 40, null, .85);
  W.ex_sangue = gaze("#c0182a", 40);
  W.ex_purulento = gaze("#b9b13a", 40, "#7d8a2a");
  W.ex_pseudo = gaze("#4fae8a", 40, "#2f7d63");
  W.q_ausente = gaze("#ef9a9a", 0);
  W.q_pouco = gaze("#ef9a9a", 14);
  W.q_moderado = gaze("#ef9a9a", 36);
  W.q_abundante = gaze("#ef9a9a", 78);

  // ---------- FASES DA CICATRIZAÇÃO ----------
  W.f_hemostasia = ferida({c1:"#7a0d15", c2:"#3c0408", tex:.12, tc:[.35,.02,.04], ta:1.8, rx:56, ry:20, brilho:.12,
    extra:`<path d="M60 58 q40 -10 80 0" stroke="#2a0204" stroke-width="5" fill="none" opacity=".6"/>`});
  W.f_inflamacao = ferida({c1:"#c42633", c2:"#801019", tex:.15, tc:[.95,.85,.6], ta:1.2, rx:54, ry:22, halo:"#e0584e", ho:1, borda:"#d6505a"});
  W.f_proliferacao = ferida({c1:"#e8323c", c2:"#a3121f", tex:.22, tc:[.6,.05,.08], ta:2.2, rx:40, ry:16, borda:"#f7c3c8", halo:"#efb19f", brilho:.25});
  W.f_maturacao = svg("0 0 200 120", `<rect width="200" height="120" fill="${SK}"/><path d="M50 62 q50 -8 100 0" stroke="#f1cdd0" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M50 62 q50 -8 100 0" stroke="#e7a7ae" stroke-width="3" stroke-linecap="round" fill="none" opacity=".6"/>`, false);

  // ---------- FERIDA CIRÚRGICA × ABERTA ----------
  W.primeira = svg("0 0 200 120", `<rect width="200" height="120" fill="${SK}"/><path d="M30 60 L170 60" stroke="#8a2a2e" stroke-width="3" stroke-linecap="round"/>
    ${Array.from({length:8},(_,i)=>{const x=42+i*16;return `<path d="M${x} 50 q4 10 0 20" stroke="#1d2a5a" stroke-width="2" fill="none"/><circle cx="${x}" cy="50" r="1.6" fill="#1d2a5a"/>`;}).join("")}
    <text x="100" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#5a3a2a">bordas unidas por pontos</text>`, false);
  W.segunda = ferida({c1:"#e8323c", c2:"#9e0f1c", tex:.22, tc:[.6,.05,.08], ta:2.2, rx:58, ry:36, brilho:.2,
    extra:`<ellipse cx="100" cy="64" rx="34" ry="18" fill="#7a0b14" opacity=".35"/>`});
  W.terceira = svg("0 0 200 120", `<rect width="200" height="120" fill="${SK}"/><ellipse cx="100" cy="55" rx="60" ry="22" fill="#c4202c"/><path d="M48 55 h104" stroke="#7a0b14" stroke-width="2"/>
    <text x="100" y="98" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#5a3a2a">aberta alguns dias → fechada depois</text>`, false);
  W.deiscencia = svg("0 0 200 120", `<rect width="200" height="120" fill="${SK}"/><path d="M30 60 L80 60 M120 60 L170 60" stroke="#8a2a2e" stroke-width="3"/><ellipse cx="100" cy="60" rx="22" ry="11" fill="#b81f2a"/><ellipse cx="100" cy="60" rx="12" ry="5" fill="#e9c94a" opacity=".8"/>
    ${[44,60,140,156].map(x=>`<path d="M${x} 50 q4 10 0 20" stroke="#1d2a5a" stroke-width="2" fill="none"/>`).join("")}<text x="100" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#5a3a2a">bordas que se abriram</text>`, false);

  // ---------- CORPO / LOCAIS DE INJEÇÃO ----------
  const PEL = "#f1cfb4", PELD = "#b98a6a";
  const corpoFrente = `<g fill="${PEL}" stroke="${PELD}" stroke-width="1.5">
    <circle cx="100" cy="28" r="16"/><rect x="92" y="42" width="16" height="10"/>
    <path d="M70 52 Q100 46 130 52 L136 120 Q100 128 64 120 Z"/>
    <path d="M70 54 Q58 58 54 72 L46 128 L56 130 L66 80 Z"/><path d="M130 54 Q142 58 146 72 L154 128 L144 130 L134 80 Z"/>
    <path d="M66 118 Q100 130 134 118 L132 150 L104 152 L96 152 L68 150 Z"/>
    <path d="M68 148 L96 150 L94 228 L76 228 Z"/><path d="M132 148 L104 150 L106 228 L124 228 Z"/></g>`;
  const corpoCostas = corpoFrente;
  const pin = (x, y, r, cor, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}" opacity=".55" stroke="${cor}" stroke-width="2"/>${t?`<text x="${x}" y="${y+3}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" font-weight="800" fill="#fff">${t}</text>`:""}`;
  const leg = (x, y, txt, cor) => `<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="${cor||"#333"}">${txt}</text>`;

  W.im_deltoide = svg("0 0 200 170", `<g fill="${PEL}" stroke="${PELD}" stroke-width="1.5"><path d="M60 30 Q100 18 150 34 L160 60 Q120 56 88 58 Z"/><path d="M88 52 Q120 46 150 54 Q162 70 156 110 L148 160 L104 160 Q92 110 88 52 Z"/></g>
    <circle cx="140" cy="40" r="4" fill="#5a3a2a"/>${leg(118,26,"acrômio")}
    <path d="M100 66 L150 66 L126 110 Z" fill="#ff7a1a" opacity=".45" stroke="#ff7a1a" stroke-width="2"/>
    <path d="M140 44 v18" stroke="#333" stroke-dasharray="2 2"/>${leg(146,58,"3–5 cm")}${leg(20,96,"Deltoide: triângulo")}${leg(20,108,"2–3 dedos abaixo")}${leg(20,120,"do acrômio. Até 2–3 mL")}`, "#eef3f8");
  W.im_ventro = svg("0 0 200 190", `<g fill="${PEL}" stroke="${PELD}" stroke-width="1.5"><path d="M70 10 Q110 4 130 20 Q150 60 140 100 Q150 140 132 186 L84 186 Q78 140 70 100 Q60 50 70 10 Z"/></g>
    <circle cx="96" cy="42" r="4" fill="#5a3a2a"/>${leg(30,40,"EIAS")}<circle cx="122" cy="104" r="4" fill="#5a3a2a"/>${leg(130,112,"trocânter")}
    <path d="M128 24 Q110 20 98 26" stroke="#5a3a2a" stroke-width="2" fill="none"/>${leg(132,22,"crista ilíaca")}
    <g fill="#ffd9c0" stroke="#a46b4a" stroke-width="1.3" opacity=".92"><path d="M116 104 Q100 120 112 140 L134 140 Q144 120 128 102 Z"/><path d="M114 108 L98 46 L104 44 L122 104 Z"/><path d="M120 104 L126 30 L132 32 L128 104 Z"/></g>
    <path d="M100 52 L126 36 L120 96 Z" fill="#ff7a1a" opacity=".5" stroke="#ff7a1a" stroke-width="2"/>${leg(8,170,"Palma no trocânter, indicador na")}${leg(8,182,"EIAS, médio na crista: aplicar no V")}`, "#eef3f8");
  W.im_vasto = svg("0 0 200 200", `<g fill="${PEL}" stroke="${PELD}" stroke-width="1.5"><path d="M70 10 Q100 2 130 10 L128 170 Q110 182 92 172 L72 170 Z"/><ellipse cx="100" cy="182" rx="22" ry="12"/></g>
    <circle cx="124" cy="22" r="4" fill="#5a3a2a"/>${leg(134,22,"trocânter")}<circle cx="122" cy="168" r="4" fill="#5a3a2a"/>${leg(132,170,"joelho")}
    <rect x="108" y="66" width="20" height="50" rx="6" fill="#ff7a1a" opacity=".5" stroke="#ff7a1a" stroke-width="2"/>
    <rect x="80" y="66" width="20" height="50" rx="6" fill="#5aa9ff" opacity=".45" stroke="#5aa9ff" stroke-width="2"/>
    <path d="M72 64 H130 M72 118 H130" stroke="#333" stroke-dasharray="3 3"/>${leg(6,62,"terço")}${leg(6,74,"médio")}
    ${leg(132,90,"vasto",  "#c85a00")}${leg(132,100,"lateral","#c85a00")}${leg(8,100,"reto","#2a6fc0")}${leg(8,110,"femoral","#2a6fc0")}`, "#eef3f8");
  W.im_dorso = svg("0 0 200 170", `<g fill="${PEL}" stroke="${PELD}" stroke-width="1.5"><path d="M30 20 Q100 4 170 20 Q186 80 160 150 L40 150 Q14 80 30 20 Z"/></g><path d="M100 20 V150" stroke="${PELD}"/>
    <path d="M30 70 H100 M65 20 V150" stroke="#333" stroke-dasharray="3 3"/><rect x="34" y="28" width="28" height="38" rx="6" fill="#ff5a5a" opacity=".45" stroke="#ff5a5a" stroke-width="2"/>
    <path d="M70 90 Q78 120 72 150" stroke="#f5c542" stroke-width="5" fill="none"/>${leg(76,140,"nervo ciático")}${leg(110,50,"Dorsoglúteo:")}${leg(110,62,"quadrante superior")}${leg(110,74,"externo — EVITAR")}${leg(110,86,"(risco ao ciático)","#c0392b")}`, "#eef3f8");
  W.sc_locais = svg("0 0 300 240", `<g transform="translate(0,4)">${corpoFrente}</g><g transform="translate(110,4)">${corpoCostas}</g>
    ${pin(100,100,7,"#3ccf7a")}${pin(84,104,6,"#3ccf7a")}${pin(116,104,6,"#3ccf7a")}<circle cx="100" cy="104" r="2.5" fill="#5a3a2a"/>
    ${pin(80,180,7,"#3ccf7a")}${pin(120,180,7,"#3ccf7a")}
    ${pin(160,80,7,"#3ccf7a")}${pin(250,80,7,"#3ccf7a")}${pin(190,128,7,"#3ccf7a")}${pin(230,128,7,"#3ccf7a")}
    ${leg(4,232,"Frente: abdome (afastar 2–3 dedos do umbigo) e coxas")}${leg(170,30,"Costas: braços")}${leg(170,42,"(face posterior) e")}${leg(170,54,"glúteo superior")}`, "#eef3f8");
  W.id_locais = svg("0 0 220 170", `<g fill="${PEL}" stroke="${PELD}" stroke-width="1.5"><path d="M20 60 Q60 50 150 58 L200 60 L200 96 L150 98 Q60 104 20 96 Z"/></g>
    <ellipse cx="110" cy="78" rx="30" ry="9" fill="#ff7a1a" opacity=".45" stroke="#ff7a1a" stroke-width="2"/>${leg(60,48,"Face anterior do antebraço (PPD, testes)")}
    <circle cx="110" cy="78" r="5" fill="#fff" stroke="#c98f6b"/>${leg(118,118,"pápula (casca de laranja)")}<path d="M112 84 L120 110" stroke="#333"/>
    ${leg(10,148,"BCG: inserção inferior do deltoide direito.")}${leg(10,160,"Até 0,1 mL, ângulo 10–15°, bisel para cima.")}`, "#eef3f8");
  // camadas da pele e ângulos
  W.angulos = svg("0 0 320 170", `<rect width="320" height="170" fill="#eef3f8"/><rect x="0" y="40" width="320" height="16" fill="#f3c9a8"/><rect x="0" y="56" width="320" height="34" fill="#f7e0b0"/><rect x="0" y="90" width="320" height="80" fill="#d9746b"/>
    ${leg(250,52,"epiderme/derme")}${leg(250,76,"subcutâneo")}${leg(250,130,"músculo","#fff")}
    <g stroke="#333" stroke-width="3" stroke-linecap="round"><line x1="40" y1="10" x2="40" y2="120"/><line x1="100" y1="10" x2="128" y2="80"/><line x1="160" y1="20" x2="160" y2="78"/><line x1="200" y1="36" x2="242" y2="48"/></g>
    <g font-family="system-ui,sans-serif" font-size="10" font-weight="800" fill="#1d2a5a"><text x="8" y="160">IM 90°</text><text x="88" y="160">SC 45°</text><text x="146" y="160">SC 90°</text><text x="196" y="30">ID 10–15°</text></g>
    <text x="146" y="172" font-family="system-ui,sans-serif" font-size="0">.</text>`, false);

  // ---------- MÃOS ----------
  const mao = (tr, cor) => `<g transform="${tr}" fill="${cor||"#f3cdb0"}" fill-opacity=".9" stroke="#a97a5c" stroke-width="1.4"><rect x="12" y="46" width="38" height="44" rx="13"/><rect x="13" y="16" width="8" height="36" rx="4"/><rect x="22" y="9" width="8" height="42" rx="4"/><rect x="31" y="11" width="8" height="40" rx="4"/><rect x="40" y="19" width="7.5" height="33" rx="3.8"/><rect x="0" y="52" width="9" height="28" rx="4.5" transform="rotate(-28 5 66)"/></g>`;
  const seta = (d) => `<path d="${d}" stroke="#2a8cff" stroke-width="2.4" fill="none" marker-end="url(#ar)"/>`;
  const defsSeta = `<defs><marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2a8cff"/></marker></defs>`;
  const passo = (num, inner) => svg("0 0 120 110", `${defsSeta}<rect width="120" height="110" fill="#eaf4ff"/>${inner}<circle cx="14" cy="14" r="10" fill="#2a8cff"/><text x="14" y="18" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="800" fill="#fff">${num}</text>`, false);
  W.m0 = passo(0, `<path d="M70 8 h26 v10 h-14 v8" stroke="#888" stroke-width="5" fill="none"/>${[0,1,2].map(i=>`<path d="M${82+i*3} 34 v${8+i*4}" stroke="#5aa9ff" stroke-width="2"/>`).join("")}${mao("translate(48,44) scale(.62) rotate(10 30 50)")}`);
  W.m1 = passo(1, `${mao("translate(22,18) scale(.85)")}${mao("translate(98,18) scale(-.85,.85)","#f7d9c2")}${seta("M48 100 q12 6 24 0")}`);
  W.m2 = passo(2, `${mao("translate(26,14) scale(.85)")}${mao("translate(30,26) scale(.85) rotate(12 30 50)","#f7d9c2")}${seta("M82 30 l10 10")}${seta("M30 98 q20 8 40 0")}`);
  W.m3 = passo(3, `${mao("translate(22,18) scale(.85)")}${mao("translate(102,18) scale(-.85,.85)","#f7d9c2")}<g stroke="#a97a5c" stroke-width="1" opacity=".8">${[0,1,2].map(i=>`<line x1="${44+i*8}" y1="28" x2="${48+i*8}" y2="60"/>`).join("")}</g>${seta("M60 6 v12")}${seta("M60 104 v-10")}`);
  W.m4 = passo(4, `${mao("translate(24,58) scale(.8,-.6)")}${mao("translate(96,16) scale(-.8,.6)","#f7d9c2")}${seta("M30 100 q30 10 60 0")}`);
  W.m5 = passo(5, `${mao("translate(30,16) scale(.85)")}<circle cx="34" cy="66" r="14" fill="none" stroke="#a97a5c" stroke-width="2"/>${seta("M20 52 a16 16 0 1 1 0 28")}`);
  W.m6 = passo(6, `${mao("translate(36,30) scale(.85)")}${mao("translate(66,4) scale(.55) rotate(180 30 40)","#f7d9c2")}${seta("M72 10 a12 12 0 1 1 -2 0")}`);
  W.m7 = passo(7, `<rect x="20" y="58" width="84" height="18" rx="9" fill="#f3cdb0" stroke="#a97a5c"/><rect x="52" y="48" width="22" height="38" rx="9" fill="#f7d9c2" fill-opacity=".9" stroke="#a97a5c"/>${seta("M40 44 a22 12 0 1 1 0 46")}`);
  W.m8 = passo(8, `<path d="M60 8 h30 v10 h-16 v8" stroke="#888" stroke-width="5" fill="none"/>${[0,1,2,3].map(i=>`<path d="M${70+i*3} 30 v${10+i*4}" stroke="#5aa9ff" stroke-width="2"/>`).join("")}${mao("translate(30,40) scale(.62)")}${mao("translate(96,40) scale(-.62,.62)","#f7d9c2")}`);
  W.m9 = passo(9, `<rect x="40" y="10" width="44" height="34" rx="3" fill="#fff" stroke="#bbb"/><path d="M44 16 h36 M44 24 h36 M44 32 h36" stroke="#ddd"/>${mao("translate(30,44) scale(.6)")}${mao("translate(98,44) scale(-.6,.6)","#f7d9c2")}`);
  W.m10 = passo(10, `<path d="M40 30 h40 v10 h-20 v8" stroke="#888" stroke-width="6" fill="none"/><rect x="50" y="18" width="20" height="14" rx="3" fill="#888"/><rect x="44" y="14" width="34" height="22" rx="3" fill="#fff" opacity=".85" stroke="#bbb"/>${mao("translate(44,48) scale(.6) rotate(-15 30 50)")}${leg(20,104,"fechar com o papel")}`);
  W.alcool = passo("✓", `<rect x="46" y="10" width="28" height="40" rx="6" fill="#d6ecff" stroke="#5aa9ff"/><rect x="54" y="2" width="12" height="10" fill="#5aa9ff"/>${mao("translate(30,48) scale(.6)")}${mao("translate(96,48) scale(-.6,.6)","#f7d9c2")}`);

  window.ILU = {
    img: W,
    galeria: (lista, wide) => `<div class="ilu-grid">${lista.map(([k, t, d]) => `<div class="ilu${wide && wide.includes(k) ? " wide" : ""}">${W[k] || ""}<b>${t}</b>${d ? `<span>${d}</span>` : ""}</div>`).join("")}</div>`
  };
})();
