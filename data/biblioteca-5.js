/* Biblioteca NeoNurse — parte 5: atualização de glicemia (Sociedade Brasileira de Diabetes – SBD), pressão arterial
   (Diretriz Brasileira de Hipertensão Arterial 2025 – SBC/SBH/SBN), sinais vitais, curativos e ritmos da PCR.
   Texto educativo próprio. Confira sempre o protocolo da sua instituição. */
(function(){
  const T = window.TEMAS || [];
  const get = id => T.find(t => t.id === id);
  const set = (id, s, extra) => { const t = get(id); if (t) { t.s = s; Object.assign(t, extra || {}); } };
  const add = (id, s, first) => { const t = get(id); if (t) t.s = first ? s.concat(t.s) : t.s.concat(s); };
  // etiqueta colorida de faixa
  const fx = (c, txt) => `<span style="display:inline-block;padding:1px 8px;border-radius:999px;font-weight:800;font-size:12px;background:${c}26;color:${c};margin-right:4px">${txt}</span>`;
  const VERM = "#ff5a5a", LAR = "#ff9f43", AMA = "#f5c542", VERD = "#3ccf7a", AZUL = "#5aa9ff", ROXO = "#b07cff";

  // traçados de ECG simplificados (ilustrativos)
  const strip = pts => `<svg viewBox="0 0 300 60" style="width:100%;height:64px;background:#14161a;border-radius:8px;margin:6px 0;display:block" preserveAspectRatio="none"><path d="M0 30 H300 M0 15 H300 M0 45 H300" stroke="#ff7a1a22" stroke-width="1"/><polyline fill="none" stroke="#ff7a1a" stroke-width="2" stroke-linejoin="round" points="${pts}"/></svg>`;
  const ser = (fn, n) => Array.from({length:n}, (_, i) => fn(i)).join(" ");
  const FV = strip(ser(i => `${i*3},${(30 + Math.sin(i*0.9)*9 + Math.sin(i*2.3)*6 + Math.sin(i*0.37)*5).toFixed(1)}`, 101));
  const TV = strip(ser(i => { const x = i*5, p = i % 6; const y = [30, 12, 6, 30, 50, 44][p]; return `${x},${y}`; }, 61));
  const AESP = strip((() => { let p = []; for (let b = 0; b < 4; b++) { const o = b*75; p.push(`${o},30 ${o+20},30 ${o+24},27 ${o+28},30 ${o+34},30 ${o+37},34 ${o+40},8 ${o+43},40 ${o+46},30 ${o+56},30 ${o+62},24 ${o+68},30`); } p.push("300,30"); return p.join(" "); })());
  const ASS = strip(ser(i => `${i*6},${(30 + Math.sin(i*0.7)*0.8).toFixed(1)}`, 51));
  const NSR = strip((() => { let p = []; for (let b = 0; b < 4; b++) { const o = b*75; p.push(`${o},30 ${o+20},30 ${o+24},27 ${o+28},30 ${o+34},30 ${o+37},34 ${o+40},8 ${o+43},40 ${o+46},30 ${o+56},30 ${o+62},24 ${o+68},30`); } p.push("300,30"); return p.join(" "); })());

  // ================= GLICEMIA =================
  const GLI_FAIXAS = ["Como interpretar o resultado (SBD)", [
    fx(VERM,"HIPOGLICEMIA") + "<b>abaixo de 70 mg/dL</b>. Nível 1: 54–69 mg/dL (alerta) · Nível 2: <b>abaixo de 54 mg/dL</b> (importante, tratar já) · Nível 3: qualquer valor com confusão, convulsão ou necessidade de ajuda de outra pessoa (grave).",
    fx(VERD,"NORMOGLICEMIA") + "pessoa <b>sem diabetes</b>: jejum <b>70–99 mg/dL</b>; 2 h após comer abaixo de 140 mg/dL.",
    fx(AMA,"PRÉ-DIABETES") + "jejum <b>100–125 mg/dL</b> (glicemia de jejum alterada) — confirmar com exame de laboratório.",
    fx(LAR,"HIPERGLICEMIA") + "jejum <b>≥126 mg/dL</b> ou qualquer horário <b>≥200 mg/dL</b> com sintomas sugere diabetes (o diagnóstico é feito com exames de laboratório, não só com a capilar).",
    fx(VERM,"HIPERGLICEMIA GRAVE") + "<b>acima de 250 mg/dL</b>: pesquisar cetonas (risco de cetoacidose). <b>Acima de 600 mg/dL</b> ou “HI” no aparelho: risco de estado hiperglicêmico hiperosmolar — comunicar o médico imediatamente."]];
  const GLI_METAS = ["Metas para quem tem diabetes (SBD)", [
    fx(VERD,"ANTES DAS REFEIÇÕES") + "<b>80–130 mg/dL</b>.",
    fx(VERD,"2 H APÓS A REFEIÇÃO") + "<b>abaixo de 180 mg/dL</b>.",
    fx(VERD,"AO DEITAR") + "geralmente 90–150 mg/dL (individualizar).",
    "HbA1c <b>abaixo de 7%</b> para a maioria dos adultos; idosos frágeis e pessoas com hipoglicemias frequentes podem ter meta mais flexível (até 8%).",
    "Sensor contínuo: tempo no alvo (70–180 mg/dL) <b>acima de 70%</b> do dia e tempo abaixo de 70 mg/dL <b>menor que 4%</b>.",
    "Gestante com diabetes: jejum abaixo de 95, 1 h após refeição abaixo de 140 e 2 h abaixo de 120 mg/dL."]];
  const GLI_HOSP = ["No hospital (paciente internado)", [
    fx(LAR,"HIPERGLICEMIA HOSPITALAR") + "glicemia <b>acima de 140 mg/dL</b>. Persistente: 2 ou mais valores <b>acima de 180 mg/dL</b> em 24 h → comunicar para iniciar ou ajustar insulina.",
    fx(VERD,"META NA UTI") + "<b>140–180 mg/dL</b>.",
    fx(VERD,"META FORA DA UTI") + "antes das refeições <b>abaixo de 140 mg/dL</b> e valores aleatórios <b>abaixo de 180 mg/dL</b>, sem hipoglicemia.",
    "Frequência habitual: antes das refeições e ao deitar (quem come); a cada 4–6 h (dieta por sonda contínua ou jejum); de 1/1 h na insulina venosa contínua."]];
  const GLI_CONDUTA = ["O que fazer em cada faixa", [
    fx(VERM,"<70") + "Consciente: <b>regra dos 15</b> — 15 g de açúcar rápido (1 colher de sopa de açúcar em água, ou 150 mL de suco/refrigerante comum), repetir a glicemia em 15 min; repetir até ≥70 e então oferecer lanche. Inconsciente: glicose 50% IV conforme prescrição/protocolo ou glucagon IM.",
    fx(VERD,"70–180") + "Manter o esquema prescrito e registrar.",
    fx(LAR,"181–250") + "Aplicar a insulina de correção prescrita, oferecer água (se não houver restrição), reavaliar no próximo horário.",
    fx(VERM,">250") + "Insulina de correção, pesquisar cetonas, observar vômitos, dor abdominal, respiração rápida e profunda e hálito de fruta — comunicar o médico.",
    "Sempre: <b>confirmar valores muito baixos ou muito altos</b> repetindo o teste (mãos lavadas e secas) e, se possível, com glicemia de laboratório."]];
  set("glicemia-capilar", [
    ["Passo a passo", ["Explicar ao paciente e conferir a identificação.","Lavar as mãos do paciente com água morna e sabão e <b>secar bem</b> (álcool só se não houver água; esperar secar — álcool úmido altera o resultado).","Deixar o braço pendente por alguns segundos para encher os vasos.","Puncionar a <b>lateral da ponta do dedo</b> (dói menos que o centro) e fazer rodízio dos dedos.","Não espremer com força — pode diluir a gota com líquido do tecido.","Aplicar a gota na fita, comprimir o local com algodão seco.","Registrar valor, horário e relação com a refeição (jejum, antes, 2 h após)."]],
    GLI_FAIXAS, GLI_METAS, GLI_HOSP, GLI_CONDUTA,
    ["Erros que alteram o resultado", ["Dedo sujo de açúcar (fruta, doce) → valor falsamente alto.","Fita vencida, úmida ou fora da temperatura correta.","Gota pequena demais.","Má perfusão (choque, mãos frias) e hematócrito muito alto ou baixo: o valor capilar pode não ser confiável → pedir glicemia de laboratório."]]
  ], {d:"Técnica, faixas de hipo, normo e hiperglicemia e conduta (SBD).", f:["glicose50","insulina-regular"]});
  add("hipoglicemia", [["Classificação (SBD)", [fx(AMA,"NÍVEL 1") + "54–69 mg/dL — alerta: tratar com 15 g de carboidrato.", fx(LAR,"NÍVEL 2") + "abaixo de 54 mg/dL — hipoglicemia importante: tratar imediatamente.", fx(VERM,"NÍVEL 3") + "grave: alteração da consciência ou necessidade de ajuda de outra pessoa, qualquer que seja o valor."]], GLI_CONDUTA]);
  set("glicemia-exames", [
    ["Valores de referência (SBD)", [fx(VERD,"NORMAL") + "jejum <b>abaixo de 100 mg/dL</b> · TOTG 2 h abaixo de 140 · HbA1c abaixo de 5,7%.", fx(AMA,"PRÉ-DIABETES") + "jejum <b>100–125</b> · TOTG 2 h <b>140–199</b> · HbA1c <b>5,7–6,4%</b>.", fx(LAR,"DIABETES") + "jejum <b>≥126</b> · TOTG 2 h <b>≥200</b> · HbA1c <b>≥6,5%</b> · glicemia ao acaso ≥200 com sintomas.", "Sem sintomas, o diagnóstico precisa de <b>2 exames alterados</b> (o mesmo repetido ou dois diferentes).", fx(VERM,"HIPOGLICEMIA") + "abaixo de 70 mg/dL em qualquer exame."]],
    GLI_METAS,
    ["Preparo", ["Glicemia de jejum: jejum de 8 h (máximo 14 h), pode beber água.","HbA1c: não precisa de jejum; reflete a média dos últimos 2–3 meses (alterada por anemia e transfusão).","TOTG: 3 dias de alimentação normal, jejum de 8 h, ingerir 75 g de glicose em 5 min, permanecer sentado e sem fumar até a coleta de 2 h."]]
  ], {d:"Valores de normo, pré-diabetes e diabetes (SBD) e preparo."});
  const dm = get("diabetes"); if (dm) { dm.s = dm.s.map(x => x[0] === "Metas gerais" ? GLI_METAS : x); dm.s.splice(1, 0, GLI_FAIXAS); }

  // ================= PRESSÃO ARTERIAL =================
  const PA_CLASS = ["Classificação da PA no adulto (Diretriz Brasileira de Hipertensão 2025)", [
    fx(AZUL,"HIPOTENSÃO") + "PA sistólica <b>abaixo de 90 mmHg</b> ou PAM <b>abaixo de 65 mmHg</b>, principalmente com sintomas (tontura, pele fria, confusão, pouca urina).",
    fx(VERD,"NORMAL") + "<b>abaixo de 120/80 mmHg</b>.",
    fx(AMA,"PRÉ-HIPERTENSÃO") + "sistólica <b>120–139</b> e/ou diastólica <b>80–89</b> mmHg.",
    fx(LAR,"HIPERTENSÃO ESTÁGIO 1") + "<b>140–159</b> e/ou <b>90–99</b> mmHg.",
    fx(VERM,"ESTÁGIO 2") + "<b>160–179</b> e/ou <b>100–109</b> mmHg.",
    fx(VERM,"ESTÁGIO 3") + "<b>≥180</b> e/ou <b>≥110</b> mmHg.",
    "Quando sistólica e diastólica caem em faixas diferentes, vale a <b>maior</b>.",
    "Meta de tratamento para a maioria dos hipertensos: <b>abaixo de 130/80 mmHg</b> (se tolerado)."]];
  const PA_FORA = ["Medidas fora do consultório", ["MRPA (medida residencial) e MAPA de 24 h: hipertensão se média <b>≥130/80</b>.","MAPA: vigília ≥135/85 · sono ≥120/70.","Hipertensão do avental branco: alta no consultório e normal em casa. Hipertensão mascarada: normal no consultório e alta em casa."]];
  const PA_OUTROS = ["Situações especiais", [fx(AZUL,"HIPOTENSÃO ORTOSTÁTICA") + "queda de <b>≥20 mmHg na sistólica</b> ou <b>≥10 mmHg na diastólica</b> até 3 min após ficar em pé. Medir deitado e depois em pé; orientar levantar devagar.", fx(LAR,"GESTANTE") + "hipertensão se <b>≥140/90</b>; grave se <b>≥160/110</b> (comunicar imediatamente — risco de pré-eclâmpsia/eclâmpsia).", fx(VERM,"CRISE HIPERTENSIVA") + "geralmente <b>≥180/110</b>: avaliar sinais de lesão de órgão (dor no peito, falta de ar, déficit neurológico, confusão, visão turva).", "Criança e adolescente: os valores dependem de idade, sexo e altura (tabelas de percentil). Hipotensão na criança: PAS abaixo de 70 + (2 × idade em anos) de 1 a 10 anos; abaixo de 90 acima de 10 anos."]];
  const PA_COND = ["O que fazer em cada faixa (enfermagem)", [fx(AZUL,"BAIXA") + "deitar com pernas elevadas (se não houver contraindicação), checar pulso, consciência e glicemia, comunicar o médico.", fx(VERD,"NORMAL") + "registrar e manter o cuidado.", fx(AMA,"PRÉ-HAS") + "orientar mudanças de estilo de vida (menos sal, atividade física, peso, álcool).", fx(LAR,"ESTÁGIO 1–2") + "repetir após 5 min de repouso; se persistir, comunicar e conferir se os anti-hipertensivos foram tomados.", fx(VERM,"≥180/110") + "repetir, avaliar sintomas, comunicar imediatamente; não reduzir de forma brusca."]];
  const has = get("has"); if (has) has.s = [PA_CLASS, PA_FORA].concat(has.s.filter(x => !/^Classifica/.test(x[0])), [PA_OUTROS]);
  add("aferir-pa", [PA_CLASS, PA_COND, PA_OUTROS]);
  add("crise-hipertensiva", [PA_CLASS], true);

  // ================= SINAIS VITAIS =================
  set("sinais-vitais", [
    ["Pressão arterial (adulto)", PA_CLASS[1].slice(0, 6).concat(["Meta para a maioria dos hipertensos: abaixo de 130/80 mmHg."])],
    ["Frequência cardíaca (adulto)", [fx(AZUL,"BRADICARDIA") + "<b>abaixo de 60 bpm</b> (pode ser normal em atletas; preocupa se houver tontura, desmaio ou hipotensão).", fx(VERD,"NORMAL") + "<b>60–100 bpm</b>.", fx(LAR,"TAQUICARDIA") + "<b>acima de 100 bpm</b> (dor, febre, ansiedade, desidratação, sangramento, arritmia).", "Contar por 1 minuto inteiro se o pulso for irregular."]],
    ["Frequência respiratória (adulto)", [fx(AZUL,"BRADIPNEIA") + "<b>abaixo de 12 irpm</b> (sedação, opioide, lesão neurológica).", fx(VERD,"EUPNEIA") + "<b>12–20 irpm</b>.", fx(LAR,"TAQUIPNEIA") + "<b>acima de 20 irpm</b>; ≥22 irpm é sinal de alerta de sepse (qSOFA).", "Apneia: ausência de respiração. Contar sem o paciente perceber, por 1 minuto."]],
    ["Temperatura axilar", [fx(AZUL,"HIPOTERMIA") + "<b>abaixo de 35 °C</b>.", fx(VERD,"NORMAL") + "<b>35,5–37,2 °C</b>.", fx(AMA,"FEBRÍCULA") + "<b>37,3–37,7 °C</b>.", fx(LAR,"FEBRE") + "<b>≥37,8 °C</b>.", fx(VERM,"FEBRE ALTA") + "<b>≥39 °C</b>; hiperpirexia acima de 41 °C.", "Neutropênico: febre ≥37,8 °C é emergência (comunicar na hora)."]],
    ["Saturação de oxigênio (SpO₂)", [fx(VERD,"NORMAL") + "<b>≥95%</b>.", fx(AMA,"HIPOXEMIA LEVE") + "<b>91–94%</b>.", fx(LAR,"MODERADA") + "<b>86–90%</b>.", fx(VERM,"GRAVE") + "<b>≤85%</b>.", "DPOC retentor de CO₂: meta <b>88–92%</b> (excesso de O₂ pode piorar).", "Unhas pintadas, mãos frias e movimento falseiam a leitura."]],
    ["Glicemia capilar (SBD)", [fx(VERM,"HIPO") + "abaixo de 70 mg/dL.", fx(VERD,"NORMO") + "jejum 70–99 (sem diabetes); meta no diabético 80–130 antes das refeições e abaixo de 180 após.", fx(LAR,"HIPER") + "acima de 180 mg/dL (hospital: persistente se 2 valores acima de 180 em 24 h); acima de 250 pesquisar cetonas.", "Veja o tema <a href='#/tema/glicemia-capilar'>Glicemia capilar</a> para a conduta."]],
    ["Criança: valores aproximados por idade", ["<b>Recém-nascido:</b> FC 120–160 · FR 40–60 · PAS ≥60 · temperatura 36,5–37,5 °C.","<b>Lactente (1–12 meses):</b> FC 100–160 · FR 30–50 · PAS ≥70.","<b>1–3 anos:</b> FC 90–150 · FR 24–40.","<b>3–5 anos:</b> FC 80–140 · FR 22–34.","<b>6–12 anos:</b> FC 70–120 · FR 18–30.","<b>Adolescente:</b> FC 60–100 · FR 12–20.","PAS mínima (1–10 anos): 70 + (2 × idade). Abaixo disso = hipotensão.","SpO₂ ≥95% (RN nos primeiros minutos de vida a meta sobe aos poucos até 85–95% em 10 min)."]],
    ["Dor — 5º sinal vital", [fx(VERD,"0") + "sem dor.", fx(AMA,"1–3") + "leve.", fx(LAR,"4–6") + "moderada.", fx(VERM,"7–10") + "intensa: comunicar e reavaliar 30–60 min após a medicação.", "Criança pequena e paciente que não fala: escalas FLACC, BPS ou PAINAD."]],
    ["Quando comunicar na hora", ["PAS abaixo de 90 ou ≥180 mmHg; FC abaixo de 50 ou acima de 120; FR abaixo de 10 ou acima de 25; SpO₂ abaixo de 90%; temperatura abaixo de 35 ou ≥39 °C; glicemia abaixo de 70 ou acima de 250; queda do nível de consciência.","Use o escore NEWS2 para decidir com que urgência chamar a equipe."]]
  ], {d:"Adulto e criança: hipo, normal e hiper para PA, FC, FR, temperatura, SpO₂, glicemia e dor."});

  // ================= CURATIVOS =================
  set("curativo", [
    ["Antes de começar", ["Avaliar a dor e, se preciso, dar o analgésico prescrito 30–60 min antes.","Higienizar as mãos, separar o material e usar técnica limpa (ferida crônica) ou estéril (ferida cirúrgica recente, cateteres, queimaduras).","Retirar a cobertura antiga com cuidado — umedecer com soro se estiver grudada. Observar o que saiu na cobertura (cor, quantidade e cheiro do exsudato)."]],
    ["Limpeza", ["Soro fisiológico 0,9% morno em jato: seringa de 20 mL com agulha 40×12 (pressão ideal para limpar sem machucar).","Limpar <b>do menos contaminado para o mais contaminado</b>: na ferida limpa, do centro para fora; na ferida infectada, de fora para o centro.","Secar a pele ao redor (não o leito da ferida — ele deve ficar úmido).","Feridas com biofilme ou infecção: soluções antissépticas como PHMB conforme protocolo."]],
    ["O que observar a cada troca — o leito (cor do tecido)", [fx(VERM,"VERMELHO") + "<b>granulação</b> — vermelho vivo, úmido, granuloso: ferida cicatrizando bem. Manter úmido e proteger.", fx("#ff8fb1","ROSA") + "<b>epitelização</b> — pele nova rosada nas bordas: fase final. Proteger (filme, hidrocoloide fino, AGE).", fx(AMA,"AMARELO") + "<b>esfacelo</b> — tecido mole, amarelado, aderido: atrasa a cicatrização → desbridar (hidrogel, papaína, enzimático).", fx("#888","PRETO") + "<b>necrose seca/escara</b> — tecido morto, duro: desbridar. Exceção: escara seca e estável no calcanhar de paciente com má circulação — não amolecer sem avaliação.", fx(VERD,"VERDE") + "secreção esverdeada com cheiro adocicado sugere <b>Pseudomonas</b> → comunicar.", "Registre em porcentagem: ex.: “70% granulação, 30% esfacelo”."]],
    ["Exsudato (secreção)", ["<b>Tipo:</b> seroso (claro, aguado — normal no início); serossanguinolento (rosado — comum); sanguinolento (vermelho — trauma ou sangramento); <b>purulento</b> (amarelo, verde ou marrom, espesso — sinal de infecção).",fx(VERD,"AUSENTE/POUCO") + "cobertura seca ou pouco úmida.",fx(AMA,"MODERADO") + "cobertura úmida, até cerca de 25–75% molhada.",fx(LAR,"ABUNDANTE") + "cobertura encharcada, vazando — trocar mais vezes e usar cobertura absorvente (alginato, espuma)."]],
    ["Odor, bordas, pele ao redor e tamanho", ["<b>Odor:</b> avaliar só <b>depois</b> de limpar. Cheiro forte persistente = suspeita de infecção.","<b>Bordas:</b> aderidas e planas (bom); maceradas/esbranquiçadas (excesso de umidade); enroladas/endurecidas — epíbole (ferida parada); descolamento (bordas soltas por baixo).","<b>Pele ao redor:</b> vermelhidão, calor, inchaço, maceração, dermatite pelo adesivo. Proteger com creme barreira ou película protetora.","<b>Medir</b> comprimento × largura × profundidade em cm (régua descartável; profundidade com swab estéril). Referência do relógio: 12 h = cabeça do paciente.","<b>Túneis e descolamentos:</b> introduzir swab com delicadeza e anotar a direção pelo relógio (ex.: túnel de 2 cm às 3 h).","Medir pelo menos <b>1 vez por semana</b>. Se a ferida não diminuir cerca de 30–40% em 4 semanas, rever o tratamento."]],
    ["Sinais de infecção — comunicar", ["Aumento da dor, da vermelhidão (mais de 2 cm ao redor), do calor e do inchaço depois do 3º–5º dia.","Pus, mudança na cor do exsudato ou cheiro forte.","Granulação que sangra fácil, escura ou “esponjosa”; ferida que volta a aumentar.","Febre, calafrios, aumento da glicemia em diabéticos, confusão em idosos."]],
    ["De quanto em quanto tempo trocar (média)", [
      fx(AZUL,"GAZE + SORO") + "a cada 24 h ou antes, se úmida, suja ou solta.",
      fx(AZUL,"FERIDA CIRÚRGICA FECHADA") + "manter o primeiro curativo 24–48 h; depois pode ficar exposta ou com curativo simples, trocado 1 vez ao dia ou se sujar.",
      fx(AZUL,"FILME TRANSPARENTE") + "até 7 dias (cateter venoso central: até 7 dias; com gaze por baixo: a cada 48 h).",
      fx(AZUL,"HIDROCOLOIDE") + "até 7 dias; trocar quando a bolha de gel chegar a 2 cm da borda ou vazar.",
      fx(AZUL,"ESPUMA") + "até 7 dias, conforme saturação.",
      fx(AZUL,"ALGINATO DE CÁLCIO") + "quando saturado: 24 h (exsudato alto ou infecção) até 48–72 h; precisa de cobertura secundária.",
      fx(AZUL,"HIDROGEL") + "a cada 24–72 h (com cobertura secundária).",
      fx(AZUL,"CARVÃO ATIVADO COM PRATA") + "3–7 dias (cobertura secundária trocada quando saturada).",
      fx(AZUL,"PRATA (OUTRAS)") + "3–7 dias, conforme fabricante.",
      fx(AZUL,"PHMB (GAZE/SOLUÇÃO)") + "24–48 h.",
      fx(AZUL,"AGE (ÁCIDOS GRAXOS)") + "a cada 24 h ou quando a gaze secundária saturar.",
      fx(AZUL,"SULFADIAZINA DE PRATA 1%") + "a cada 12–24 h, retirando a camada anterior.",
      fx(AZUL,"PAPAÍNA") + "a cada 24 h (concentração conforme o tecido: 2% granulação, 4–6% esfacelo, 10% necrose).",
      "Trocar <b>antes do prazo</b> sempre que: estiver descolada, molhada por fora, com vazamento, suja de fezes/urina ou se houver sinais de infecção. Sempre confira o protocolo da instituição e a orientação do fabricante."]],
    ["Como a ferida evolui com os dias", [
      fx(VERM,"DIA 0 — HEMOSTASIA") + "minutos a horas: sangramento para, forma-se o coágulo.",
      fx(LAR,"DIAS 1 A 4–5 — INFLAMAÇÃO") + "vermelhidão discreta ao redor, calor leve, inchaço e dor, exsudato seroso ou serossanguinolento. <b>É esperado</b> e vai diminuindo. Preocupa se piorar depois do 3º–5º dia.",
      fx(AMA,"DIAS 4 A 21 — PROLIFERAÇÃO") + "aparece a granulação vermelho-viva e brilhante, a ferida fica mais rasa, as bordas se aproximam (contração) e surge pele nova rosada nas bordas (epitelização). O exsudato diminui.",
      fx(VERD,"DIA 21 ATÉ 1–2 ANOS — MATURAÇÃO") + "a cicatriz fica vermelha/rosada, depois clara e plana. Atinge no máximo cerca de 80% da força da pele original — proteger do sol e de traumas.",
      "<b>Ferida cirúrgica fechada (1ª intenção):</b> em 24–48 h as bordas já estão seladas; entre o 5º e 9º dia surge uma “crista” firme ao longo do corte (normal). Retirada de pontos: face 4–5 dias; couro cabeludo 7–10; tórax, abdome e braços 7–10; pernas e costas 10–14 dias.",
      "<b>Ferida aberta (2ª intenção):</b> cicatriza de baixo para cima com granulação — leva semanas. <b>Fatores que atrasam:</b> diabetes descompensado, desnutrição, tabagismo, infecção, pressão no local, edema, umidade em excesso ou ressecamento, corticoide e quimioterapia."]],
    ["Escolha da cobertura (resumo)", ["Ferida seca/necrose: hidrogel ou papaína.","Esfacelo: hidrogel, papaína ou desbridamento instrumental (profissional habilitado).","Exsudato moderado/alto: alginato ou espuma.","Pouco exsudato e limpa: hidrocoloide, AGE ou filme.","Infecção/odor: carvão ativado com prata, prata ou PHMB.","Pele íntegra em risco (prevenção de LPP): AGE, filme ou espuma de prevenção."]],
    ["Como registrar (exemplo)", "“Lesão por pressão estágio 3 em região sacral, 4 × 3 × 1 cm, leito com 80% de granulação e 20% de esfacelo, exsudato seroso moderado, sem odor após limpeza, bordas aderidas, pele perilesional íntegra, sem sinais de infecção. Dor 2/10. Realizada limpeza com SF 0,9% em jato, aplicado hidrogel e espuma. Próxima troca em 72 h ou se saturar.”"]
  ], {d:"Passo a passo, o que observar, quando trocar cada cobertura e como a ferida evolui dia a dia.", e:["braden"]});

  // ================= PCR — RITMOS =================
  const RITMOS = [
    ["Ritmos da PCR — chocáveis × não chocáveis", ["Na PCR o monitor/DEA mostra 4 ritmos. <b>Chocáveis</b> (o choque pode “reiniciar” o coração): <b>FV</b> e <b>TV sem pulso</b>. <b>Não chocáveis</b> (o choque não ajuda): <b>AESP</b> e <b>assistolia</b>.","Ritmo normal, para comparar:" + NSR]],
    ["⚡ Chocável: Fibrilação ventricular (FV)", ["Como é: <b>ondas tortas, irregulares e caóticas</b>, sem QRS nem onda P reconhecível. O coração só “treme” e não bombeia sangue." + FV, "Conduta: <b>choque imediato</b> (bifásico 120–200 J ou o que o fabricante indicar — se não souber, carga máxima; monofásico 360 J) → retomar compressões na hora por 2 min.","Adrenalina 1 mg IV/IO após o 2º choque, a cada 3–5 min. Amiodarona 300 mg após o 3º choque; 2ª dose 150 mg (alternativa: lidocaína 1–1,5 mg/kg, depois 0,5–0,75 mg/kg)."]],
    ["⚡ Chocável: Taquicardia ventricular sem pulso (TVsp)", ["Como é: <b>QRS largos, regulares, rápidos e iguais</b> (parecem “dentes de serra” grandes), geralmente acima de 150 bpm, e o paciente está <b>sem pulso</b>." + TV, "Conduta: igual à FV — choque <b>não sincronizado</b>, RCP 2 min, adrenalina e amiodarona.","<b>Atenção:</b> TV <b>com pulso</b> não é PCR — é tratada com cardioversão sincronizada ou medicação. Sempre cheque o pulso (até 10 s)."]],
    ["✋ Não chocável: Atividade elétrica sem pulso (AESP)", ["Como é: o monitor mostra um <b>ritmo organizado</b> (pode até parecer normal), mas <b>não há pulso</b>. Há eletricidade, mas o coração não bombeia." + AESP, "Conduta: <b>não chocar</b>. RCP de alta qualidade + <b>adrenalina 1 mg o quanto antes</b>, repetir a cada 3–5 min.","A AESP quase sempre tem uma causa: procurar e tratar os <b>5H e 5T</b> (hipovolemia, hipóxia, acidose, potássio alterado, hipotermia; pneumotórax, tamponamento, toxinas, trombose pulmonar e coronariana)."]],
    ["✋ Não chocável: Assistolia", ["Como é: <b>linha reta</b> (ou quase reta), sem nenhuma atividade elétrica." + ASS, "Antes de confirmar, aplique o <b>protocolo da linha reta</b>: conferir <b>cabos</b> conectados, aumentar o <b>ganho</b> e trocar a <b>derivação</b> (ver em 2 derivações). Uma FV fina pode parecer linha reta.","Conduta: <b>não chocar</b>. RCP + adrenalina 1 mg o quanto antes, a cada 3–5 min; tratar 5H e 5T."]],
    ["Ciclo de 2 minutos — o que fazer em ordem", ["1. Compressões 100–120/min, 5–6 cm de profundidade, retorno total do tórax.","2. A cada 2 min: <b>pausar menos de 10 s</b>, olhar o ritmo e decidir: chocável → choque; não chocável → seguir RCP.","3. Trocar quem comprime a cada 2 min.","4. Se o ritmo virar organizado: checar pulso. Com pulso = <b>retorno da circulação</b> (cuidados pós-PCR).","5. Anotar o horário de cada choque, droga e ritmo."]]
  ];
  const r = get("rcp-adulto");
  if (r) r.s = r.s.filter(x => !/^Ritmos chocáveis|^Não chocáveis/.test(x[0])).slice(0, 2).concat(RITMOS, r.s.filter(x => !/^Ritmos chocáveis|^Não chocáveis/.test(x[0])).slice(2));
  add("rcp-ped", [["Ritmos na criança", ["<b>Chocáveis (FV e TV sem pulso)</b> — menos comuns na criança: choque 2 J/kg → 4 J/kg → ≥4 J/kg (máximo 10 J/kg ou a dose do adulto). Adrenalina e amiodarona 5 mg/kg (ou lidocaína 1 mg/kg)." + FV, "<b>Não chocáveis (AESP, assistolia e bradicardia grave)</b> — os mais comuns, geralmente por falta de oxigênio: RCP + adrenalina 0,01 mg/kg o quanto antes, a cada 3–5 min, e ventilação eficaz." + ASS, "Bradicardia abaixo de 60 bpm com má perfusão, mesmo com oxigênio e ventilação: iniciar compressões."]]]);
})();
