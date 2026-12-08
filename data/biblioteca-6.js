/* Biblioteca NeoNurse — parte 6: ilustrações (feridas, injeções, higiene das mãos), sinais vitais do RN e
   valores laboratoriais de RN, criança e adolescente com fontes. Texto educativo próprio. */
(function(){
  const T = window.TEMAS || [], G = (window.ILU || {}).galeria || (() => "");
  const get = id => T.find(t => t.id === id);
  const ins = (id, idx, secs) => { const t = get(id); if (t) t.s.splice(idx, 0, ...secs); };
  const add = (id, secs) => { const t = get(id); if (t) t.s = t.s.concat(secs); };

  // ================= CURATIVO =================
  const cur = get("curativo");
  if (cur) {
    const at = h => cur.s.findIndex(x => x[0].startsWith(h));
    const imgsTec = ["Ilustrações: tipos de tecido no leito da ferida", G([
      ["granulacao","Granulação","Vermelho vivo, úmido, brilhante e granuloso. Ferida cicatrizando bem."],
      ["epitelizacao","Epitelização","Pele nova rosa-clara, fina e brilhante, das bordas para o centro. Fase final."],
      ["esfacelo","Esfacelo (necrose de liquefação)","Tecido amarelado, mole e aderido, sobre o leito. Precisa de desbridamento."],
      ["necrose","Necrose seca (escara)","Preta ou marrom-escura, seca e endurecida. Avaliar desbridamento."],
      ["pseudomonas","Suspeita de Pseudomonas","Secreção esverdeada/azulada, cheiro adocicado. Comunicar e colher cultura se prescrito."],
      ["hipergranulacao","Hipergranulação","Granulação que passa da altura da pele, muito vermelha e que sangra fácil. Comunicar."],
      ["maceracao","Maceração da pele ao redor","Pele branca, enrugada e úmida em volta: excesso de umidade. Usar cobertura mais absorvente e proteger a pele."]
    ])];
    const imgsPct = ["Como definir a porcentagem de cada tecido", `<div class="ilu-grid">${["porcentagem","relogio"].map(k => `<div class="ilu">${ILU.img[k]}</div>`).join("")}</div><ul style="margin-top:10px"><li><b>1.</b> Limpe a ferida antes de avaliar.</li><li><b>2.</b> Imagine a ferida dividida em <b>10 faixas iguais</b> (cada faixa = 10%) ou em 4 quadrantes (cada um = 25%).</li><li><b>3.</b> Conte quantas faixas cada tecido ocupa. Ex.: 6 faixas vermelhas = 60% granulação; 3 amarelas = 30% esfacelo; 1 preta = 10% necrose.</li><li><b>4.</b> A soma precisa dar <b>100%</b>.</li><li><b>5.</b> Use o relógio para localizar túneis e descolamentos: 12 h = cabeça, 6 h = pés. Meça C (comprimento, de cima para baixo) × L (largura, de lado a lado) × profundidade.</li><li><b>6.</b> Fotografe sempre na mesma distância e luz (se a instituição permitir) para comparar a evolução.</li></ul>`];
    const imgsEx = ["Ilustrações: tipo e quantidade de exsudato (na gaze)", G([
      ["ex_seroso","Seroso","Claro, amarelo-palha, aguado. Normal nos primeiros dias."],
      ["ex_serossang","Serossanguinolento","Rosado. Comum na ferida em cicatrização."],
      ["ex_sangue","Sanguinolento","Vermelho vivo. Trauma no leito ou sangramento: comprimir e comunicar se não parar."],
      ["ex_purulento","Purulento","Espesso, amarelo, verde ou marrom, às vezes com cheiro. Sinal de infecção."],
      ["ex_pseudo","Esverdeado","Verde-azulado com cheiro adocicado: suspeita de Pseudomonas."],
      ["q_ausente","Quantidade: ausente","Gaze seca. Atenção: leito seco demais atrasa a cicatrização."],
      ["q_pouco","Pouco (escasso)","Mancha pequena, menos de 25% da gaze."],
      ["q_moderado","Moderado","Mancha de 25–75% da gaze."],
      ["q_abundante","Abundante","Mais de 75% da gaze ou vazando: trocar mais vezes e usar cobertura absorvente."]
    ])];
    const imgsFase = ["Ilustrações: fases da cicatrização", G([
      ["f_hemostasia","1. Hemostasia (minutos a horas)","Sangramento para e forma-se o coágulo escuro."],
      ["f_inflamacao","2. Inflamação (dias 1 a 4–5)","Vermelhidão e inchaço leves ao redor, calor, dor e exsudato seroso. Esperado, deve diminuir."],
      ["f_proliferacao","3. Proliferação (dias 4 a 21)","Granulação vermelho-viva, ferida menor e mais rasa, bordas rosadas avançando."],
      ["f_maturacao","4. Maturação (21 dias a 2 anos)","Cicatriz rosada que vai clareando e ficando plana."]
    ])];
    const imgsTipo = ["Ilustrações: ferida cirúrgica × ferida aberta", G([
      ["primeira","Ferida cirúrgica — 1ª intenção","Bordas unidas por pontos, grampos ou cola. Cicatriza rápido e com cicatriz fina. Curativo seco nas primeiras 24–48 h."],
      ["segunda","Ferida aberta — 2ª intenção","Bordas afastadas; cicatriza de baixo para cima com granulação. Leva semanas; precisa de cobertura úmida."],
      ["terceira","3ª intenção (fechamento tardio)","Fica aberta alguns dias (infecção, contaminação) e depois é fechada pelo cirurgião."],
      ["deiscencia","Deiscência","Abertura da ferida cirúrgica. Cobrir com gaze úmida em SF 0,9% e comunicar o médico."]
    ])];
    let i = at("O que observar"); if (i >= 0) cur.s.splice(i, 0, imgsTec, imgsPct);
    i = at("Exsudato"); if (i >= 0) cur.s.splice(i + 1, 0, imgsEx);
    i = at("Como a ferida evolui"); if (i >= 0) cur.s.splice(i + 1, 0, imgsFase, imgsTipo);
  }

  // ================= VIAS IM / SC / ID =================
  ins("vias-administracao", 0, [["Ilustrações: locais de aplicação", G([
    ["im_ventro","IM — Ventroglúteo (preferencial)","Mão oposta ao lado: palma no trocânter maior, indicador na espinha ilíaca anterossuperior (EIAS), dedo médio abre em V em direção à crista ilíaca. Aplicar no centro do V. Adulto até 4–5 mL."],
    ["im_vasto","IM — Vasto lateral e reto femoral","Dividir a coxa em 3 partes entre trocânter e joelho: aplicar no terço médio, face lateral (vasto lateral — preferencial no lactente) ou anterior (reto femoral)."],
    ["im_deltoide","IM — Deltoide","Triângulo 3–5 cm (2–3 dedos) abaixo do acrômio, no meio do braço. Volumes pequenos (até 2–3 mL no adulto) e vacinas."],
    ["im_dorso","IM — Dorsoglúteo (evitar)","Quadrante superior externo da nádega. Evitar: risco de atingir o nervo ciático; prefira o ventroglúteo."],
    ["sc_locais","SC — Locais","Abdome (afastado 2–3 dedos do umbigo), face posterior do braço, face anterior e lateral da coxa e parte superior do glúteo. Fazer rodízio."],
    ["id_locais","ID — Locais","Face anterior do antebraço (PPD e testes) e inserção inferior do deltoide direito (BCG). Forma pápula."],
    ["angulos","Ângulos de cada via","IM 90° · SC 90° (agulha curta ou prega) ou 45° (pessoa magra) · ID 10–15° com bisel para cima."]
  ], ["angulos"])],
  ["Volumes máximos IM por idade (aproximados)", ["<b>Vasto lateral:</b> RN 0,5 mL · lactente 1 mL · criança 1,5–2 mL · adolescente/adulto 4–5 mL.","<b>Ventroglúteo:</b> lactente 0,5–1 mL (se usado) · criança 1,5–2 mL · adolescente/adulto 4–5 mL.","<b>Deltoide:</b> não usar em lactentes para volumes grandes · criança 0,5 mL · adolescente/adulto 2–3 mL.","Agulhas comuns: IM adulto 25×7, 30×7 ou 30×8 (conforme massa muscular e viscosidade); criança 20×5,5 ou 25×6; SC 13×4,5; ID 13×3,8 ou 13×4,5."]]]);

  // ================= HIGIENE DAS MÃOS =================
  ins("lavagem-maos", 1, [["Ilustração: lavagem com água e sabão (40–60 s)", G([
    ["m0","Molhar e aplicar sabão","Molhar as mãos e aplicar sabão suficiente para cobrir toda a superfície."],
    ["m1","Palma com palma","Esfregar as palmas uma na outra."],
    ["m2","Palma sobre o dorso","Palma direita sobre o dorso esquerdo, dedos entrelaçados, e vice-versa."],
    ["m3","Entre os dedos","Palma com palma, dedos entrelaçados, esfregando os espaços."],
    ["m4","Dorso dos dedos","Dorso dos dedos contra a palma oposta, com os dedos “travados”."],
    ["m5","Polegares","Segurar o polegar com a outra mão e girar. Trocar de mão."],
    ["m6","Pontas dos dedos e unhas","Esfregar as pontas dos dedos na palma da outra mão em movimentos circulares."],
    ["m7","Punhos","Girar a mão em volta do punho oposto."],
    ["m8","Enxaguar","Enxaguar bem, sem encostar na pia, com as mãos para baixo."],
    ["m9","Secar","Secar com papel toalha descartável, das mãos para os punhos."],
    ["m10","Fechar a torneira","Se a torneira for manual, fechar usando o próprio papel toalha."],
    ["alcool","Preparação alcoólica (20–30 s)","Mesmos movimentos dos passos 1 a 7, até secar sozinho. Não usar com mãos visivelmente sujas."]
  ])]]);

  // ================= SINAIS VITAIS =================
  const sv = get("sinais-vitais");
  if (sv) {
    const i = sv.s.findIndex(x => /^Criança/.test(x[0]));
    const rn = ["Recém-nascido (RN)", [
      "<b>FC:</b> 120–160 bpm (dormindo pode cair até ~100 bpm; chorando até ~180 bpm). Abaixo de 100 bpm na sala de parto = ventilar.",
      "<b>FR:</b> 40–60 irpm. Acima de 60 irpm = taquipneia; pausas acima de 20 segundos = apneia.",
      "<b>Temperatura axilar:</b> 36,5–37,5 °C. Abaixo de 36,5 °C = hipotermia (leve 36,0–36,4 · moderada 32,0–35,9 · grave abaixo de 32 °C, OMS).",
      "<b>PA (RN a termo):</b> PAS cerca de 60–90 mmHg · PAD 30–60 mmHg · PAM em mmHg aproximadamente igual à idade gestacional em semanas (prematuro).",
      "<b>SpO₂:</b> ≥95% após a transição. Nos primeiros minutos de vida (pré-ductal, mão direita): 1 min 60–65% · 3 min 70–75% · 5 min 80–85% · 10 min 85–95%. Teste do coraçãozinho entre 24 e 48 h: ≥95% na mão direita e no pé, com diferença ≤3%.",
      "<b>Glicemia:</b> manter ≥45–47 mg/dL (abaixo disso = hipoglicemia neonatal, conforme protocolo).",
      "<b>Diurese:</b> 1–3 mL/kg/h (primeira micção em até 24–48 h). <b>Peso ao nascer a termo:</b> 2.500–4.000 g; perda de até 10% na 1ª semana é esperada, recupera em 10–15 dias.",
      "<b>Dor:</b> escala NIPS (0–7; ≥4 = dor)."]];
    const cri = ["Criança: valores por idade (com unidades)", [
      "<b>Lactente (1–12 meses):</b> FC 100–160 bpm · FR 30–50 irpm · PAS 70–100 mmHg · PAD 50–65 mmHg.",
      "<b>1–3 anos:</b> FC 90–150 bpm · FR 24–40 irpm · PAS 80–110 mmHg · PAD 50–80 mmHg.",
      "<b>3–5 anos:</b> FC 80–140 bpm · FR 22–34 irpm · PAS 80–110 mmHg · PAD 50–80 mmHg.",
      "<b>6–12 anos:</b> FC 70–120 bpm · FR 18–30 irpm · PAS 90–120 mmHg · PAD 60–80 mmHg.",
      "<b>Adolescente (13–18 anos):</b> FC 60–100 bpm · FR 12–20 irpm · PAS 110–135 mmHg · PAD 65–85 mmHg.",
      "<b>Temperatura axilar (todas as idades):</b> 35,5–37,2 °C; febre ≥37,8 °C.",
      "<b>SpO₂:</b> ≥95%.",
      "<b>Hipotensão (PAS mínima):</b> RN abaixo de 60 mmHg · lactente abaixo de 70 mmHg · 1–10 anos abaixo de 70 + (2 × idade em anos) mmHg · acima de 10 anos abaixo de 90 mmHg.",
      "A PA na criança deve ser interpretada pelas tabelas de percentil (idade, sexo e altura): hipertensão = ≥ percentil 95 em 3 ocasiões.",
      "<b>Diurese:</b> lactente 2 mL/kg/h · criança 1 mL/kg/h · adolescente 0,5–1 mL/kg/h."]];
    if (i >= 0) sv.s.splice(i, 1, rn, cri); else sv.s.push(rn, cri);
    sv.s.push(["Fontes", "Diretriz Brasileira de Hipertensão Arterial 2025 (SBC/SBH/SBN); Sociedade Brasileira de Diabetes (Diretriz 2024–2025); Programa de Reanimação Neonatal da Sociedade Brasileira de Pediatria (SBP); AHA/PALS (valores pediátricos); OMS (hipotermia neonatal); Ministério da Saúde."]);
    sv.d = "RN, criança, adolescente e adulto: valores com unidades para PA, FC, FR, temperatura, SpO₂, glicemia e dor.";
  }

  // ================= EXAMES: RN, CRIANÇA E ADOLESCENTE + FONTES =================
  const FONTE_ADULTO = "Valores de referência usuais de laboratórios clínicos brasileiros (SBPC/ML) e literatura de clínica médica. <b>Cada laboratório tem sua própria faixa: use sempre a referência impressa no laudo.</b>";
  const FONTE_PED = "The Harriet Lane Handbook (23ª ed.); Tratado de Pediatria da Sociedade Brasileira de Pediatria (SBP); Nelson Tratado de Pediatria. <b>Valores aproximados — variam conforme o método e o laboratório.</b>";
  const ped = {
    hemograma: [["RN, criança e adolescente", [
      "<b>RN (1º–3º dia):</b> Hb 14–24 g/dL · Ht 44–64% · leucócitos 9.000–30.000/mm³ (predomínio de neutrófilos) · plaquetas 150.000–450.000/mm³.",
      "<b>2 meses:</b> Hb 9–14 g/dL (queda esperada = anemia fisiológica do lactente, entre 6 e 12 semanas).",
      "<b>6 meses–2 anos:</b> Hb 10,5–13,5 g/dL · leucócitos 6.000–17.500/mm³ (predomínio de linfócitos).",
      "<b>2–6 anos:</b> Hb 11,5–13,5 g/dL · leucócitos 5.000–15.500/mm³.",
      "<b>6–12 anos:</b> Hb 11,5–15,5 g/dL · leucócitos 4.500–13.500/mm³.",
      "<b>Adolescente (12–18 anos):</b> Hb feminino 12–16 g/dL · masculino 13–16 g/dL · leucócitos 4.500–13.000/mm³.",
      "<b>Anemia (OMS):</b> 6–59 meses Hb abaixo de 11 g/dL · 5–11 anos abaixo de 11,5 g/dL · 12–14 anos abaixo de 12 g/dL.",
      "Plaquetas: 150.000–450.000/mm³ em todas as idades."]]],
    "glicemia-exames": [["RN, criança e adolescente", [
      "<b>RN:</b> manter ≥45–47 mg/dL; abaixo disso = hipoglicemia neonatal (ver tema Hipoglicemia neonatal). Nas primeiras horas de vida valores mais baixos podem ser transitórios — seguir o protocolo.",
      "<b>Criança e adolescente:</b> jejum normal 70–99 mg/dL. Diabetes com os mesmos critérios do adulto (jejum ≥126, TOTG 2 h ≥200, HbA1c ≥6,5% ou glicemia ao acaso ≥200 com sintomas).",
      "<b>TOTG na criança:</b> glicose 1,75 g/kg (máximo 75 g).",
      "<b>Meta no diabetes tipo 1 (criança/adolescente):</b> HbA1c abaixo de 7%; tempo no alvo (70–180 mg/dL) acima de 70%.",
      "Fontes: SBD (Diretriz 2024–2025), ISPAD, SBP."]]],
    "renal-exames": [["RN, criança e adolescente", [
      "<b>Creatinina:</b> RN 0,3–1,0 mg/dL (nos primeiros dias reflete a da mãe e vai caindo) · lactente 0,2–0,4 · criança 0,3–0,7 · adolescente 0,5–1,0 mg/dL.",
      "<b>Ureia:</b> RN 6–40 mg/dL · criança e adolescente 10–40 mg/dL.",
      "<b>Filtração glomerular:</b> no RN é baixa (cerca de 20–40 mL/min/1,73 m²) e chega ao valor do adulto por volta dos 2 anos.",
      "Cálculo na criança (Schwartz à beira do leito): TFG = 0,413 × altura (cm) ÷ creatinina (mg/dL)."]]],
    eletrolitos: [["RN, criança e adolescente", [
      "<b>Sódio:</b> 135–145 mEq/L em todas as idades.",
      "<b>Potássio:</b> RN 3,7–5,9 · lactente 4,1–5,3 · criança 3,4–4,7 · adolescente 3,5–5,0 mEq/L (coleta de calcanhar hemolisa e aumenta o potássio).",
      "<b>Cálcio total:</b> RN 7,6–10,4 · criança 8,8–10,8 · adolescente 8,4–10,2 mg/dL. Cálcio iônico RN 1,0–1,4 mmol/L.",
      "<b>Fósforo:</b> RN 4,8–8,2 · 1–3 anos 3,8–6,5 · 4–11 anos 3,7–5,6 · 12–15 anos 2,9–5,4 mg/dL (mais alto pelo crescimento).",
      "<b>Magnésio:</b> 1,6–2,6 mg/dL."]]],
    hepatica: [["RN, criança e adolescente", [
      "<b>Bilirrubina no RN:</b> a icterícia fisiológica aparece após 24 h, tem pico no 3º–5º dia e some em até 2 semanas (a termo). Icterícia nas primeiras 24 h = sempre patológica. A indicação de fototerapia usa os gráficos por idade em horas (nomograma de Bhutani/SBP).",
      "<b>Bilirrubina direta:</b> acima de 1 mg/dL (ou acima de 20% da total) no RN = colestase: investigar (fezes claras e urina escura).",
      "<b>Fosfatase alcalina:</b> bem mais alta na infância e na adolescência por causa do crescimento ósseo (pode passar de 300–500 U/L sem doença).",
      "<b>AST/ALT:</b> RN até cerca de 2× o valor do adulto; criança e adolescente semelhantes ao adulto (até ~40 U/L).",
      "<b>Albumina:</b> RN 2,5–3,4 · criança e adolescente 3,5–5,0 g/dL."]]],
    lipidograma: [["Criança e adolescente (2–19 anos)", [
      "<b>Colesterol total:</b> desejável abaixo de 170 mg/dL.",
      "<b>LDL:</b> abaixo de 110 mg/dL. <b>Não-HDL:</b> abaixo de 120 mg/dL.",
      "<b>HDL:</b> acima de 45 mg/dL.",
      "<b>Triglicérides (jejum):</b> 0–9 anos abaixo de 75 mg/dL · 10–19 anos abaixo de 90 mg/dL.",
      "Fonte: Atualização da Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose (SBC) e SBP."]]],
    coagulacao: [["RN, criança e adolescente", [
      "<b>RN:</b> TP e TTPa naturalmente mais longos (fatores dependentes de vitamina K baixos) — TTPa pode chegar a cerca de 40–55 s e RNI até ~1,5 nos primeiros dias. Por isso todo RN recebe <b>vitamina K</b> ao nascer.",
      "<b>Prematuro:</b> valores ainda mais prolongados.",
      "<b>Criança acima de 6 meses e adolescente:</b> valores próximos aos do adulto.",
      "Fibrinogênio: 150–400 mg/dL em todas as idades."]]],
    tireoide: [["RN, criança e adolescente", [
      "<b>RN:</b> o TSH sobe muito nas primeiras horas de vida e cai nos dias seguintes — por isso o <b>teste do pezinho</b> é colhido entre o 3º e o 5º dia.",
      "<b>TSH (aproximado):</b> 1–4 semanas 1,7–9,1 · lactente 0,7–6,0 · criança 0,7–5,0 · adolescente 0,5–4,5 mUI/L.",
      "<b>T4 livre:</b> RN 0,9–2,3 · criança 0,8–2,0 · adolescente 0,8–1,8 ng/dL.",
      "TSH alterado no pezinho = convocação imediata (hipotireoidismo congênito precisa de tratamento nas primeiras 2 semanas)."]]],
    eas: [["Criança: coleta e interpretação", [
      "<b>Saco coletor:</b> só o resultado negativo é confiável (contamina muito); trocar a cada 30–60 min.",
      "<b>Urocultura positiva por método:</b> jato médio ≥100.000 UFC/mL · sondagem vesical ≥10.000–50.000 UFC/mL · punção suprapúbica: qualquer crescimento.",
      "Lactente com febre sem foco: considerar EAS e urocultura colhidos por sondagem."]]],
    "gasometria-exame": [["Valores de referência por idade", [
      "<b>Adulto e criança:</b> pH 7,35–7,45 · PaCO₂ 35–45 mmHg · PaO₂ 80–100 mmHg · HCO₃ 22–26 mEq/L · BE −2 a +2 · SatO₂ ≥95%.",
      "<b>RN (arterial):</b> pH 7,30–7,45 · PaCO₂ 35–45 mmHg · PaO₂ 50–80 mmHg · HCO₃ 20–26 mEq/L.",
      "<b>Sangue de cordão (artéria umbilical):</b> pH ≥7,20 é esperado; abaixo de 7,0 sugere asfixia.",
      "Fonte adulto: " + FONTE_ADULTO]]],
    "marcadores-inflam": [["RN e criança", [
      "<b>PCR no RN:</b> sobe 6–8 h após o início da infecção; 2 valores normais com 24 h de intervalo ajudam a afastar sepse neonatal.",
      "<b>Procalcitonina no RN:</b> sobe naturalmente nas primeiras 24–48 h de vida — interpretar conforme as horas de vida.",
      "<b>Criança e adolescente:</b> PCR abaixo de 0,5–1 mg/dL; lactato abaixo de 2 mmol/L (como no adulto)."]]],
  };
  T.filter(t => t.a === "exames").forEach(t => {
    if (ped[t.id]) t.s = t.s.concat(ped[t.id]);
    if (!t.s.some(x => x[0] === "Fontes")) t.s.push(["Fontes", ped[t.id] ? FONTE_ADULTO.replace("<b>", "Adulto: <b>") + " RN, criança e adolescente: " + FONTE_PED : FONTE_ADULTO]);
  });
  // o tema de glicemia já cita a SBD; reforçar a fonte
  const ge = get("glicemia-exames"); if (ge) ge.s = ge.s.map(x => x[0] === "Fontes" ? ["Fontes", "Sociedade Brasileira de Diabetes — Diretriz 2024–2025; ISPAD (pediatria); SBP. " + FONTE_PED] : x);
})();
