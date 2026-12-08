# NeoNurse

App de farmacologia e cálculos de enfermagem: funciona no PC, no tablet e no celular, e também offline depois de instalado.

## O que tem
- **Fármacos**: 159 medicamentos com apresentação, dose adulta e pediátrica, diluição, administração, efeitos adversos, cuidados e contraindicações. Os de alta vigilância vêm marcados. Os que o enfermeiro pode prescrever (Anexo II da Res. Cofen 801/2026) têm a marca "Prescrição Enf." e um filtro próprio.
- **Prescrição**: como prescrever, checklist do Art. 3º, tipos de receituário, receita eletrônica, boas práticas, exemplos de receitas, notificação de eventos adversos, base legal e a lista completa do Anexo II por área. Inclui um gerador de receituário (simples ou sujeito à retenção) para imprimir ou salvar em PDF.
- **Cálculos**: 47 calculadoras em 14 categorias (medicamentos, gotejamento, infusão contínua, soluções, balanço hídrico, pediatria, hemodinâmica, respiratório, gasometria, obstetrícia, nutrição, emergência, hemoterapia, biossegurança e gestão).
- **Biblioteca**: 205 temas em 11 áreas, com texto próprio guiado pelos assuntos das apostilas.
- **Doenças e condições** (Biblioteca → Doenças): 36 fichas no roteiro O que é? / Por que acontece? / Como reconhecer? / Como tratar? / Como cuidar?, com fisiopatologia passo a passo, cuidados de enfermagem, públicos especiais, quadros de destaque, medicamentos ligados, busca em fontes oficiais e checklist de 15 itens (salvo no aparelho).
- **Escalas**: 15 escores interativos (Glasgow, RASS, Braden, Morse, Apgar, NEWS2, etc.).
- **Revisão**: flashcards dos fármacos com repetição espaçada.
- Busca por nome em tudo, favoritos e itens recentes.

## Como abrir no computador
Dê dois cliques em `index.html`. No modo offline e para instalar, o app precisa estar hospedado num endereço (veja abaixo).

## Como usar no celular e no tablet
Publique a pasta `neonurse` num hospedeiro gratuito de site estático (GitHub Pages, Netlify ou Cloudflare Pages). Depois abra o link no celular e escolha **Adicionar à tela inicial**.

## Como editar o conteúdo
- Fármacos: `data/farmacos.js` e `data/farmacos-aps.js`
- Prescrição e lista do Anexo II: `data/prescricao.js`
- Filtros (doenças, gestante, idoso), controle especial, "médico presente" e exemplos de receita: `data/filtros.js`
- Calculadoras: `data/calculos.js`
- Escalas: `data/escalas.js`
- Biblioteca: `data/biblioteca.js` + `biblioteca-2.js`, `-3`, `-4` (carregar depois do primeiro)
- Fichas de doenças e fontes oficiais: `data/doencas.js`
- Diagnósticos de enfermagem (nomes NANDA-I + guia próprio) e ligações com fármacos/doenças: `data/diagnosticos.js`
- Intervenções (NIC) e resultados (NOC) — títulos oficiais + guia próprio: `data/nicnoc.js` + `data/nicnoc-2.js` (demais títulos); diagnósticos extras em `data/diagnosticos-2.js`

Depois de alterar os arquivos, mude a versão em `sw.js` (hoje `neonurse-v10`; use `neonurse-v11` na próxima) para os aparelhos receberem a atualização.

> Material educativo. Não substitui a prescrição, a bula, o protocolo institucional nem o julgamento clínico.
