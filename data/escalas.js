/* Escalas e escores clínicos. items: [{l: rótulo, o: [[texto, pontos], ...]}]; r: faixas [min, max, interpretação, nível ok|warn|bad|info] */
window.ESCALAS = [
{id:"glasgow",n:"Escala de Coma de Glasgow",d:"Nível de consciência (3–15) com reatividade pupilar opcional.",cat:"Neurológico",
 items:[
  {l:"Abertura ocular",o:[["Espontânea",4],["Ao som / comando verbal",3],["À pressão (dor)",2],["Nenhuma",1]]},
  {l:"Resposta verbal",o:[["Orientada",5],["Confusa",4],["Palavras",3],["Sons",2],["Nenhuma",1]]},
  {l:"Resposta motora",o:[["Obedece comandos",6],["Localiza estímulo",5],["Flexão normal (retirada)",4],["Flexão anormal (decorticação)",3],["Extensão (descerebração)",2],["Nenhuma",1]]},
  {l:"Reatividade pupilar (Glasgow-P)",o:[["Ambas reagem",0],["Uma não reage",-1],["Nenhuma reage",-2]],opt:true}],
 r:[[13,15,"TCE leve",'ok'],[9,12,"TCE moderado",'warn'],[-1,8,"TCE grave — considerar via aérea definitiva (≤ 8)",'bad']],
 note:"Sem abertura ocular por edema ou paciente intubado: registrar como 'NT' (não testável). A reatividade pupilar é subtraída do total (Glasgow-P, 1 a 15)."},

{id:"rass",n:"RASS — Richmond Agitation-Sedation Scale",d:"Nível de agitação e sedação (+4 a −5).",cat:"UTI",
 items:[{l:"Selecione o estado do paciente",o:[["+4 Combativo — violento, perigo para a equipe",4],["+3 Muito agitado — puxa tubos/cateteres, agressivo",3],["+2 Agitado — movimentos sem propósito, briga com o ventilador",2],["+1 Inquieto — ansioso, sem movimentos agressivos",1],["0 Alerta e calmo",0],["−1 Sonolento — desperta à voz, contato visual > 10 s",-1],["−2 Sedação leve — desperta à voz, contato visual < 10 s",-2],["−3 Sedação moderada — movimento à voz, sem contato visual",-3],["−4 Sedação profunda — sem resposta à voz, move-se ao estímulo físico",-4],["−5 Não desperta — sem resposta à voz ou ao estímulo físico",-5]]}],
 r:[[1,4,"Agitação — avaliar dor, delirium e causas",'bad'],[-2,0,"Meta usual de sedação leve (0 a −2)",'ok'],[-3,-3,"Sedação moderada",'warn'],[-5,-4,"Sedação profunda — só se indicada (ex.: SDRA grave)",'bad']],
 note:"Se RASS ≥ −3, aplicar o CAM-ICU para rastrear delirium."},

{id:"ramsay",n:"Escala de Ramsay",d:"Nível de sedação (1–6).",cat:"UTI",
 items:[{l:"Selecione",o:[["1 — Ansioso, agitado ou inquieto",1],["2 — Cooperativo, orientado e tranquilo",2],["3 — Responde apenas a comandos",3],["4 — Resposta rápida a toque glabelar ou som alto",4],["5 — Resposta lenta a toque glabelar ou som alto",5],["6 — Sem resposta",6]]}],
 r:[[1,1,"Sedação insuficiente",'bad'],[2,3,"Sedação adequada (leve)",'ok'],[4,4,"Sedação moderada/profunda",'warn'],[5,6,"Sedação profunda",'bad']]},

{id:"braden",n:"Escala de Braden",d:"Risco de lesão por pressão (6–23).",cat:"Segurança do paciente",
 items:[
  {l:"Percepção sensorial",o:[["Nenhuma limitação",4],["Levemente limitada",3],["Muito limitada",2],["Totalmente limitada",1]]},
  {l:"Umidade",o:[["Raramente úmida",4],["Ocasionalmente úmida",3],["Muito úmida",2],["Constantemente úmida",1]]},
  {l:"Atividade",o:[["Anda frequentemente",4],["Anda ocasionalmente",3],["Restrito à cadeira",2],["Acamado",1]]},
  {l:"Mobilidade",o:[["Sem limitações",4],["Levemente limitada",3],["Muito limitada",2],["Totalmente imóvel",1]]},
  {l:"Nutrição",o:[["Excelente",4],["Adequada",3],["Provavelmente inadequada",2],["Muito pobre",1]]},
  {l:"Fricção e cisalhamento",o:[["Sem problema aparente",3],["Problema potencial",2],["Problema",1]]}],
 r:[[19,23,"Sem risco",'ok'],[15,18,"Risco leve",'info'],[13,14,"Risco moderado",'warn'],[10,12,"Risco alto",'bad'],[6,9,"Risco muito alto",'bad']],
 note:"Medidas: mudança de decúbito a cada 2 h, superfícies de redistribuição, hidratação da pele, controle de umidade, nutrição, proteção de proeminências ósseas."},

{id:"morse",n:"Escala de Morse",d:"Risco de queda em adultos.",cat:"Segurança do paciente",
 items:[
  {l:"Histórico de quedas (últimos 3 meses)",o:[["Não",0],["Sim",25]]},
  {l:"Diagnóstico secundário",o:[["Não",0],["Sim",15]]},
  {l:"Auxílio na deambulação",o:[["Nenhum / acamado / auxílio de enfermagem",0],["Muletas, bengala ou andador",15],["Apoia-se nos móveis",30]]},
  {l:"Terapia endovenosa / heparinizado",o:[["Não",0],["Sim",20]]},
  {l:"Marcha",o:[["Normal / acamado / cadeira de rodas",0],["Fraca",10],["Comprometida / cambaleante",20]]},
  {l:"Estado mental",o:[["Orientado / capaz quanto à própria capacidade",0],["Superestima a capacidade / esquece limitações",15]]}],
 r:[[0,24,"Baixo risco",'ok'],[25,44,"Risco moderado",'warn'],[45,125,"Alto risco",'bad']],
 note:"Medidas: grades elevadas, cama baixa e travada, campainha ao alcance, calçado antiderrapante, acompanhante, sinalização de risco."},

{id:"apgar",n:"Boletim de Apgar",d:"Vitalidade do RN no 1º e 5º minuto.",cat:"Neonatologia",
 items:[
  {l:"Frequência cardíaca",o:[["Ausente",0],["< 100 bpm",1],["≥ 100 bpm",2]]},
  {l:"Esforço respiratório",o:[["Ausente",0],["Lento, irregular",1],["Choro forte",2]]},
  {l:"Tônus muscular",o:[["Flácido",0],["Alguma flexão",1],["Movimentos ativos",2]]},
  {l:"Irritabilidade reflexa",o:[["Sem resposta",0],["Careta",1],["Choro / tosse / espirro",2]]},
  {l:"Cor",o:[["Cianose/palidez generalizada",0],["Corpo rosado, extremidades cianóticas",1],["Totalmente rosado",2]]}],
 r:[[7,10,"Boa vitalidade",'ok'],[4,6,"Asfixia moderada",'warn'],[0,3,"Asfixia grave",'bad']],
 note:"O Apgar NÃO orienta o início da reanimação (que se baseia em respiração, FC e tônus no 1º minuto de vida). Se < 7 no 5º minuto, repetir a cada 5 min até 20 min."},

{id:"silverman",n:"Boletim de Silverman-Andersen",d:"Desconforto respiratório no RN (quanto maior, pior).",cat:"Neonatologia",
 items:[
  {l:"Movimento tórax × abdome",o:[["Sincronizados",0],["Declínio inspiratório do tórax",1],["Balancim (gangorra)",2]]},
  {l:"Tiragem intercostal",o:[["Ausente",0],["Discreta",1],["Acentuada",2]]},
  {l:"Retração xifoide",o:[["Ausente",0],["Discreta",1],["Acentuada",2]]},
  {l:"Batimento de asa de nariz",o:[["Ausente",0],["Discreto",1],["Acentuado",2]]},
  {l:"Gemido expiratório",o:[["Ausente",0],["Audível só com estetoscópio",1],["Audível sem estetoscópio",2]]}],
 r:[[0,0,"Sem desconforto respiratório",'ok'],[1,4,"Desconforto leve a moderado",'warn'],[5,10,"Desconforto grave",'bad']]},

{id:"flacc",n:"FLACC",d:"Dor em crianças de 2 meses a 7 anos ou não verbais (0–10).",cat:"Dor",
 items:[
  {l:"Face",o:[["Sem expressão ou sorriso",0],["Careta ocasional, desinteressado",1],["Tremor de queixo frequente, mandíbula cerrada",2]]},
  {l:"Pernas",o:[["Posição normal ou relaxada",0],["Inquietas, tensas",1],["Chutando ou pernas encolhidas",2]]},
  {l:"Atividade",o:[["Quieta, movimenta-se fácil",0],["Contorcendo-se, tensa",1],["Arqueada, rígida ou com movimentos bruscos",2]]},
  {l:"Choro",o:[["Sem choro",0],["Gemidos ou choramingos",1],["Choro persistente, gritos, soluços",2]]},
  {l:"Consolabilidade",o:[["Satisfeita, relaxada",0],["Tranquiliza com toque/abraço/conversa",1],["Difícil de consolar",2]]}],
 r:[[0,0,"Sem dor / relaxada",'ok'],[1,3,"Desconforto leve",'info'],[4,6,"Dor moderada",'warn'],[7,10,"Dor intensa",'bad']]},

{id:"cpot",n:"CPOT — Critical-Care Pain Observation Tool",d:"Dor em adulto crítico que não se comunica (0–8).",cat:"Dor",
 items:[
  {l:"Expressão facial",o:[["Relaxada, neutra",0],["Tensa (franze a testa)",1],["Careta (olhos fechados com força)",2]]},
  {l:"Movimentos corporais",o:[["Ausentes / posição normal",0],["Proteção (toca o local da dor)",1],["Inquietação / agitação",2]]},
  {l:"Tensão muscular (flexão/extensão passiva)",o:[["Relaxado",0],["Tenso, rígido",1],["Muito tenso ou rígido",2]]},
  {l:"Adaptação ao ventilador OU vocalização",o:[["Tolera o ventilador / fala em tom normal",0],["Tosse mas tolera / suspira, geme",1],["Briga com o ventilador / grita, chora",2]]}],
 r:[[0,2,"Dor ausente ou controlada",'ok'],[3,8,"Dor provável — tratar e reavaliar",'bad']]},

{id:"qsofa",n:"qSOFA",d:"Triagem à beira do leito para pior prognóstico na suspeita de infecção.",cat:"UTI",check:true,
 items:[{l:"Frequência respiratória ≥ 22 irpm",p:1},{l:"Alteração do nível de consciência (Glasgow < 15)",p:1},{l:"Pressão arterial sistólica ≤ 100 mmHg",p:1}],
 r:[[0,1,"Baixo risco pelo qSOFA (não exclui sepse)",'ok'],[2,3,"Alto risco — avaliar disfunção orgânica e abrir protocolo de sepse",'bad']]},

{id:"news2",n:"NEWS2",d:"Escore de alerta precoce para deterioração clínica.",cat:"Deterioração clínica",
 items:[
  {l:"Frequência respiratória (irpm)",o:[["≤ 8",3],["9–11",1],["12–20",0],["21–24",2],["≥ 25",3]]},
  {l:"SpO₂ (escala 1)",o:[["≤ 91%",3],["92–93%",2],["94–95%",1],["≥ 96%",0]]},
  {l:"Oxigênio suplementar",o:[["Não (ar ambiente)",0],["Sim",2]]},
  {l:"Pressão sistólica (mmHg)",o:[["≤ 90",3],["91–100",2],["101–110",1],["111–219",0],["≥ 220",3]]},
  {l:"Frequência cardíaca (bpm)",o:[["≤ 40",3],["41–50",1],["51–90",0],["91–110",1],["111–130",2],["≥ 131",3]]},
  {l:"Consciência",o:[["Alerta",0],["Nova confusão, voz, dor ou sem resposta",3]]},
  {l:"Temperatura (°C)",o:[["≤ 35,0",3],["35,1–36,0",1],["36,1–38,0",0],["38,1–39,0",1],["≥ 39,1",2]]}],
 r:[[0,0,"Risco baixo — monitorar a cada 12 h",'ok'],[1,4,"Risco baixo — avaliação pela enfermagem (a cada 4–6 h). Se algum parâmetro = 3, chamar o médico",'info'],[5,6,"Risco médio — avaliação médica urgente, monitorar a cada hora",'warn'],[7,20,"Risco alto — resposta de emergência, monitorização contínua",'bad']]},

{id:"aldrete",n:"Aldrete e Kroulik",d:"Alta da sala de recuperação pós-anestésica (0–10).",cat:"Centro cirúrgico",
 items:[
  {l:"Atividade",o:[["Move 4 membros",2],["Move 2 membros",1],["Não move",0]]},
  {l:"Respiração",o:[["Respira profundamente e tosse",2],["Dispneia / respiração limitada",1],["Apneia",0]]},
  {l:"Circulação (PA × pré-anestésica)",o:[["± 20% do valor pré-anestésico",2],["± 20–49%",1],["± ≥ 50%",0]]},
  {l:"Consciência",o:[["Totalmente desperto",2],["Desperta ao ser chamado",1],["Não responde",0]]},
  {l:"Saturação de O₂",o:[["> 92% em ar ambiente",2],["Precisa de O₂ para > 90%",1],["< 90% mesmo com O₂",0]]}],
 r:[[9,10,"Critério de alta da RPA",'ok'],[0,8,"Manter na recuperação e reavaliar",'warn']]},

{id:"bishop",n:"Índice de Bishop",d:"Avaliação do colo uterino para indução do parto.",cat:"Obstetrícia",
 items:[
  {l:"Dilatação (cm)",o:[["0",0],["1–2",1],["3–4",2],["≥ 5",3]]},
  {l:"Apagamento",o:[["0–30%",0],["40–50%",1],["60–70%",2],["≥ 80%",3]]},
  {l:"Altura da apresentação (De Lee)",o:[["−3",0],["−2",1],["−1 / 0",2],["+1 / +2",3]]},
  {l:"Consistência do colo",o:[["Firme",0],["Médio",1],["Amolecido",2]]},
  {l:"Posição do colo",o:[["Posterior",0],["Intermediário",1],["Anterior / centralizado",2]]}],
 r:[[9,13,"Colo favorável — indução com ocitocina tende a ter sucesso",'ok'],[6,8,"Colo intermediário",'info'],[0,5,"Colo desfavorável — considerar preparo cervical (misoprostol/sonda)",'warn']]},

{id:"eva",n:"Escala visual analógica / numérica de dor",d:"Autorrelato da dor de 0 a 10.",cat:"Dor",
 items:[{l:"Nota informada pelo paciente",o:[["0 — sem dor",0],["1",1],["2",2],["3",3],["4",4],["5",5],["6",6],["7",7],["8",8],["9",9],["10 — pior dor imaginável",10]]}],
 r:[[0,0,"Sem dor",'ok'],[1,3,"Dor leve",'info'],[4,6,"Dor moderada",'warn'],[7,10,"Dor intensa",'bad']]},

{id:"cincinnati",n:"Escala pré-hospitalar de Cincinnati",d:"Triagem de AVC.",cat:"Neurológico",check:true,
 items:[{l:"Queda facial (assimetria ao sorrir)",p:1},{l:"Queda de um dos braços estendidos",p:1},{l:"Fala anormal (arrastada, palavras erradas ou mudo)",p:1}],
 r:[[0,0,"Sem achados — AVC menos provável (não exclui)",'ok'],[1,3,"Sugere AVC — anotar o horário do início e acionar o protocolo/192",'bad']]},
];
