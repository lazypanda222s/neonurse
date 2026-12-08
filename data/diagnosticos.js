/* Diagnósticos de enfermagem — guia rápido do NeoNurse.
   Só o NOME do diagnóstico e o domínio seguem a taxonomia NANDA-I; todo o resto (explicação, fatores, como reconhecer,
   exemplo de escrita, resultados e intervenções) é texto educativo próprio. A definição oficial, o código, os fatores
   e as características definidoras oficiais estão no livro NANDA-I (consulte a edição vigente).
   Campos: id · n nome · d domínio (1–13) · t tipo (p = com foco no problema, r = de risco, s = promoção da saúde)
   o o que quer dizer · f fatores que costumam levar a ele · c como reconhecer · ex exemplo de escrita
   noc resultados esperados · nic intervenções · al nomes alternativos usados em outras edições */
window.DX_DOM = {1:"Promoção da saúde",2:"Nutrição",3:"Eliminação e troca",4:"Atividade/repouso",5:"Percepção/cognição",6:"Autopercepção",7:"Papéis e relacionamentos",8:"Sexualidade",9:"Enfrentamento/tolerância ao estresse",10:"Princípios da vida",11:"Segurança/proteção",12:"Conforto",13:"Crescimento/desenvolvimento"};
window.DX_TIPO = {p:["Com foco no problema","orange"], r:["De risco","yellow"], s:["Promoção da saúde","green"]};
window.DX = []; /* lista completa em diagnosticos-2.js (NANDA-I 2024–2026) */
/* Ligações: diagnósticos sugeridos por grupo de medicamentos e por medicamento específico (somados). */
window.DX_CAT = {
 "Emergência":["debito","choque-r","perf-cereb-r"], "Eletrólitos":["eletro-r","vol-def","vol-exc"], "Obstetrícia":["binomio-r","sangramento-r","dor-parto"],
 "Endócrino":["glicemia-r","conhec","saude-autocontrole"], "UTI / Vasoativas":["debito","perf-perif","choque-r"], "Sedação e analgesia":["dor-aguda","padrao-resp","quedas-r","aspiracao-r"],
 "Neurologia e psiquiatria":["lesao-r","confusao-r","quedas-r"], "Cardiovascular":["debito","quedas-r","conhec","nao-adesao"], "Anticoagulantes":["sangramento-r","quedas-r","conhec"],
 "Hemostasia":["sangramento-r"], "Gastrointestinal":["nausea","vol-def-r"], "Corticoides":["infeccao-r","glicemia-r"], "Antimicrobianos":["infeccao-r","alergia-r","diarreia"],
 "Vitaminas e suplementos":["nutri-menor","constipacao-r"], "Respiratório":["padrao-resp","vias-aereas","troca-gases"], "Dermatológicos e tópicos":["pele","conforto"],
 "Contracepção":["decisao-melhora","conhec"], "Antirretrovirais":["nao-adesao","infeccao-r","medo"], "Tuberculose e hanseníase":["nao-adesao","infeccao-r","nutri-menor"], "Antiparasitários":["nutri-menor","infeccao-r"]
};
window.DX_FARM = {
 furosemida:["eletro-r","vol-def-r","vol-exc"], hidroclorotiazida:["eletro-r","vol-def-r"], espironolactona:["eletro-r"], kcl:["eletro-r"], digoxina:["eletro-r","debito"],
 captopril:["perf-card-r"], enalapril:["perf-card-r"], losartana:["perf-card-r"], anlodipino:["perf-card-r"], aas:["sangramento-r"], clopidogrel:["sangramento-r"],
 morfina:["constipacao-r","retencao","padrao-resp","nausea"], fentanil:["ventilacao","padrao-resp"], tramadol:["nausea","constipacao-r"], midazolam:["confusao-r","aspiracao-r"],
 propofol:["ventilacao","aspiracao-r"], rocuronio:["ventilacao","lpp-r"], dexmedetomidina:["debito"], cetamina:["confusao-r"],
 dipirona:["hipertermia"], paracetamol:["hipertermia"], ibuprofeno:["sangramento-r"], diclofenaco:["sangramento-r"], cetoprofeno:["sangramento-r"],
 "insulina-regular":["eletro-r"], glibenclamida:["quedas-r"], gliclazida:["quedas-r"], glicose50:["confusao"], tiamina:["confusao"],
 haloperidol:["violencia-r"], clorpromazina:["violencia-r","quedas-r"], diazepam:["padrao-resp"], fenitoina:["lesao-r"], manitol:["vol-def-r","eletro-r"],
 nicotina:["comport-risco","autocuidado-melhora"], "sulfato-magnesio":["padrao-resp","lesao-r"], ocitocina:["dor-parto"], misoprostol:["dor-parto"],
 naloxona:["dor-aguda","padrao-resp"], flumazenil:["lesao-r"], "penicilina-benzatina":["dor-aguda"], ceftriaxona:["dor-aguda"], vancomicina:["alergia-r"], gentamicina:["eletro-r"],
 aciclovir:["pele","dor-aguda"], fluconazol:["mucosa"], nistatina:["mucosa"], miconazol:["pele"], "sulfato-ferroso":["constipacao-r","fadiga"], "acido-folico":["binomio-r"],
 "vitamina-a":["desenvolv-r"], sro:["vol-def","diarreia"], "sf09":["vol-def"], "ringer-lactato":["vol-def"], ondansetrona:[], metoclopramida:["confusao-r"],
 rhze:["envenenamento-r"], rifampicina:["envenenamento-r"], dapsona:["imagem"], clofazimina:["imagem"], heparina:["eletro-r"], enoxaparina:[], "vitamina-k":["sangramento-r"],
 salbutamol:["ansiedade"], prednisona:["imagem"], hidrocortisona:[], metformina:["diarreia"], levotiroxina:["fadiga"], "levonorgestrel-emergencia":["ansiedade"]
};
/* Diagnósticos sugeridos por ficha de doença (somados aos que já estão na ficha). */
window.DX_DOE = {
 has:["quedas-r","saude-autocontrole"], ic:["intol-ativ","vol-exc"], pcr:["debito","perf-cereb-r"], choque:["debito"], anafilaxia:["vias-aereas"], dm:["saude-autocontrole","perf-perif","pele-r"],
 dor:["sono"], inflam:["mobilidade"], sedacao:["lpp-r","ventilacao"], convulsao:["aspiracao-r"], neuro:["aspiracao-r"], psiq:["confusao"], trombo:["mobilidade"],
 sangra:["vol-def"], nausea:["vol-def-r","nutri-menor"], diarreia:["vol-def"], eletro:["vol-exc","vol-def"], infec:["hipertermia","confusao-r"], itu:["hipertermia"],
 resp_inf:["padrao-resp"], asma:["ansiedade"], ist:["ansiedade"], hiv:["nao-adesao"], tb:["vias-aereas"], hans:["pele-r"], fungo:["mucosa"], parasit:["desenvolv-r"],
 pele:["lpp-r","dor-aguda"], contracep:["conhec"], gest:["amamentacao","sangramento-r"], mulher:["dor-aguda"], carencia:["intol-ativ"], tireoide:["saude-autocontrole"],
 intox:["suicidio-r","aspiracao-r"], dengue:["vol-def-r","sangramento-r","hipertermia"], tabag:["autocuidado-melhora"]
};
