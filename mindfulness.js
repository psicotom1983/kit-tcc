/* =====================================================================
   Kit Clínico TCC — MINDFULNESS (aprofundado) e ligação com respiração
   Carrega depois de respiracao.js. Itens marcados [CONFIRMAR] ainda não
   foram conferidos na fonte original: confira edição, volume e páginas
   antes de citar em trabalhos.
   ===================================================================== */

Object.assign(REF, {
  GOY14: "Goyal, M., Singh, S., Sibinga, E. M. S., et al. (2014). Meditation programs for psychological stress and well-being: A systematic review and meta-analysis. JAMA Internal Medicine, 174(3), 357–368. https://doi.org/10.1001/jamainternmed.2013.13018",
  GOL18: "Goldberg, S. B., Tucker, R. P., Greene, P. A., Davidson, R. J., Wampold, B. E., Kearney, D. J., & Simpson, T. L. (2018). Mindfulness-based interventions for psychiatric disorders: A systematic review and meta-analysis. Clinical Psychology Review. [CONFIRMAR volume e páginas]",
  HOL11: "Hölzel, B. K., Lazar, S. W., Gard, T., Schuman-Olivier, Z., Vago, D. R., & Ott, U. (2011). How does mindfulness meditation work? Proposing mechanisms of action from a conceptual and neural perspective. Perspectives on Psychological Science, 6(6), 537–559. https://doi.org/10.1177/1745691611419671",
  LEH14: "Lehrer, P. M., & Gevirtz, R. (2014). Heart rate variability biofeedback: How and why does it work? Frontiers in Psychology, 5, 756. https://doi.org/10.3389/fpsyg.2014.00756",
  GER18: "Gerritsen, R. J. S., & Band, G. P. H. (2018). Breath of life: The respiratory vagal stimulation model of contemplative activity. Frontiers in Human Neuroscience, 12, 397. https://doi.org/10.3389/fnhum.2018.00397",
  SEG02: "Segal, Z. V., Williams, J. M. G., & Teasdale, J. D. (2002). Mindfulness-based cognitive therapy for depression: A new approach to preventing relapse. Guilford Press. [CONFIRMAR edição usada: há edição revisada posterior]",
  TEA00: "Teasdale, J. D., Segal, Z. V., Williams, J. M. G., et al. (2000). Prevention of relapse/recurrence in major depression by mindfulness-based cognitive therapy. Journal of Consulting and Clinical Psychology, 68(4), 615–623. https://doi.org/10.1037/0022-006X.68.4.615",
  KZ90: "Kabat-Zinn, J. (1990). Full catastrophe living: Using the wisdom of your body and mind to face stress, pain, and illness. Delacorte. [CONFIRMAR editora e ano da sua edição: há registros de 1990 e de 1991]",
  MISC_INSTR: "Instrumentos citados em estudos de respiração e atenção plena (ex.: escalas de ansiedade e de gravidade do pânico, inventários de ansiedade e depressão). Verifique a licença de uso antes de aplicar."
});

if (!ABORDAGENS.includes("Mindfulness")) ABORDAGENS.push("Mindfulness");

/* ----- Histórias (curiosidades) ----- */
const MIND_HISTORIA = [
  ["De uma clínica em Massachusetts", "Em 1979, Jon Kabat-Zinn fundou um programa de oito semanas no Stress Reduction Clinic, da University of Massachusetts Medical Center, para pessoas com doenças crônicas que não estavam respondendo bem aos tratamentos tradicionais."],
  ["Biologia e meditação", "Kabat-Zinn foi treinado como biólogo molecular e estudou tradições zen e vipassana. Ele quis testar se a prática da atenção plena reduziria o estresse e os sintomas dos pacientes."],
  ["Do hospital para a TCC", "O MBSR inspirou o MBCT, criado por Segal, Williams e Teasdale para pessoas com depressão recorrente. A ideia era treinar a pessoa a sair de pensamentos depressivos automáticos quando o humor começa a cair."],
  ["Prevenção de recaída", "O estudo de Teasdale e colaboradores (2000) testou o MBCT em pacientes que já tinham se recuperado da depressão. Ele é um dos marcos da integração entre mindfulness e TCC."],
  ["Mais evidência, mais cautela", "Uma meta-análise de 2014 (Goyal et al.) mostrou efeitos pequenos a moderados em estresse, ansiedade e depressão, mas aponta que os estudos precisam de desenhos mais fortes. O debate continua."],
  ["Como funciona?", "Hölzel e colaboradores (2011) propuseram quatro componentes: regulação da atenção, consciência corporal, regulação emocional e mudança de perspectiva sobre o próprio eu."]
];

/* ----- Avaliação ----- */
const MIND_AVAL = [
  ["Ansiedade e estado emocional (autorrelato)", "Escala de nota de 0 a 10 antes e depois da prática; ou escalas padronizadas (ver aviso de licença).", "Uso clínico e em casa."],
  ["Humor (afeto positivo e negativo)", "Escala curta de 1 a 5 para sentimentos bons e ruins, usada no estudo de cyclic sighing (Balban et al., 2023).", "Pesquisa e acompanhamento."],
  ["Frequência respiratória", "Respirações por minuto em 1 minuto, antes e depois da prática.", "Simples, sem equipamento."],
  ["Medidas fisiológicas", "Frequência cardíaca e variabilidade (VFC), com equipamento de biofeedback.", "Pesquisa e serviços especializados."],
  ["Recaída depressiva", "Acompanhamento de sintomas por meses após o fim do programa (desenho usado em estudos de MBCT).", "Prevenção de recaída."]
];

/* ----- Fichas ----- */
FICHAS.mindRegistro = () => `<p>Prática diária de atenção plena. Use 1 linha por dia e anote o que notou, sem julgar.</p>
<table><tr><th>Dia</th><th>Prática (respiração, escaneamento corporal, atenção aos sons)</th><th>Minutos</th><th>Como estava (0–10)</th><th>O que notei</th></tr>${blankRows(5, 7)}</table>
<p><small>Lembre: não há certo ou errado. Quando a mente se distrair, volte gentilmente ao foco.</small></p>`;
FICHAS.mindEspaco = () => `<h3>Espaço de respiração de 3 minutos (MBCT)</h3><ol><li><b>Consciência:</b> o que está passando agora? Pensamentos, emoções, corpo. Só note.</li><li><b>Foco:</b> leve a atenção para a respiração, no abdômen ou no nariz.</li><li><b>Expansão:</b> amplie a atenção para o corpo inteiro e leve esse cuidado para o próximo momento do dia.</li></ol><table><tr><th>Dia</th><th>Quando pratiquei</th><th>O que notei</th></tr>${blankRows(3, 7)}</table>`;

/* ----- Técnicas ----- */
TECNICAS.push(
  { id: "mindAtencaoFocada", nome: "Atenção focada na respiração (concentração)", ab: "Mindfulness", ficha: "mindRegistro",
    ind: "Início do treino de atenção; ansiedade difusa; quem se distrai com facilidade. Base de quase todas as práticas.",
    passos: [
      "Sente-se com a postura confortável e feche os olhos se quiser",
      "Escolha um ponto de atenção (o ar no nariz, ou o abdômen subindo e descendo)",
      "Mantenha a atenção nesse ponto por 5 a 10 minutos",
      "Quando a mente se distrair (é normal, acontece o tempo todo), note o que a distraiu e volte ao ponto sem se criticar",
      "Ao final, observe como está o corpo e a mente, sem julgar"
    ],
    refs: ["HOL11", "GER18", "GOY14"] },
  { id: "mindMonitor", nome: "Monitoramento aberto (open monitoring)", ab: "Mindfulness",
    ind: "Depois de ter alguma estabilidade na atenção focada. Para observar pensamentos e sensações sem se prender a eles.",
    passos: [
      "Comece com a respiração como âncora",
      "Quando surgir um som, pensamento, emoção ou sensação, note-o com uma palavra (ex.: “pensando”, “som”, “tensão”)",
      "Deixe o objeto passar e volte à observação geral, sem seguir o conteúdo",
      "Termine com 1 minuto de atenção ao corpo inteiro"
    ],
    refs: ["GER18", "HOL11"] },
  { id: "mindEscaneamento", nome: "Escaneamento corporal (body scan)", ab: "Mindfulness",
    ind: "Tensão física, dificuldade de perceber o corpo, insônia (com cuidado); parte central do MBSR.",
    passos: [
      "Deite-se ou sente-se confortavelmente",
      "Leve a atenção, com calma, para os pés, depois panturrilhas, coxas, quadril, barriga, peito, mãos, braços, ombros, pescoço e rosto",
      "Em cada área, apenas observe sensações (calor, peso, formigamento, ou nada), sem tentar mudá-las",
      "Se encontrar tensão, respire nela por alguns segundos e solte sem forçar",
      "Dure de 20 a 40 minutos no treino formal; na rotina, cerca de 3 a 5 minutos"
    ],
    refs: ["KZ90", "GOY14"] },
  { id: "mindEspaco3", nome: "Espaço de respiração de 3 minutos (MBCT)", ab: "Mindfulness", ficha: "mindEspaco",
    ind: "Momentos do dia, pausas, antes de reagir a algo difícil; é a prática central de recaída no MBCT.",
    passos: [
      "Consciência: note o que está acontecendo agora (pensamentos, emoções, corpo)",
      "Foco: concentre-se na respiração, no abdômen ou no nariz",
      "Expansão: amplie a atenção para o corpo e para o ambiente, e siga com essa atenção no próximo momento do dia"
    ],
    refs: ["SEG02", "TEA00"] },
  { id: "mindPilotoAuto", nome: "Piloto automático e ruminação: reconhecer e voltar ao presente", ab: "Mindfulness",
    ind: "Quem fica preso em pensamentos repetitivos (ruminação) ou age sem perceber. Muito usado em prevenção de recaída.",
    passos: [
      "Reconheça o momento em que se percebe pensando sem saber o que está pensando",
      "Dê nome ao processo: “isso é ruminação” ou “estou no piloto automático”",
      "Volte a uma âncora sensorial (respiração, contato com os pés, sons)",
      "Escolha uma ação pequena e consciente para o momento"
    ],
    refs: ["SEG02", "TEA00", "HOL11"] },
  { id: "mindAutocompaixao", nome: "Atenção plena com autocompaixão", ab: "Mindfulness",
    ind: "Autocrítica intensa, vergonha, sofrimento que se repete. Integra a atenção plena com gentileza consigo.",
    passos: [
      "Ao perceber sofrimento, toque no próprio peito ou coloque a mão no corpo, se quiser",
      "Diga, em silêncio, uma frase de cuidado (ex.: “isso é difícil agora, posso ser gentil comigo”)",
      "Respire algumas vezes e observe a sensação de acolhimento, sem exigir que mude",
      "Registre o que notou"
    ],
    refs: ["SEG02", "KZ90"] },
  { id: "mindHist", nome: "Curiosidade: história do mindfulness na psicologia", ab: "Mindfulness",
    ind: "Para estudo e para contextualizar o trabalho. Mostra de onde vem a prática e como ela entrou na TCC.",
    passos: MIND_HISTORIA.map(([a, b]) => a + ": " + b),
    refs: ["KZ90", "SEG02", "TEA00", "GOY14", "HOL11"] },
  { id: "mindAval", nome: "Como avaliar a prática de mindfulness (medidas)", ab: "Mindfulness",
    ind: "Para registrar evolução, em clínica ou em trabalhos. Escolha a medida conforme o recurso disponível.",
    passos: MIND_AVAL.map(([a, b, c]) => a + ": " + b + " Uso: " + c).concat([REF.MISC_INSTR]),
    refs: ["BAL23", "GOY14", "GOL18"] }
);

GLOSS.push(
  ["Atenção plena (mindfulness)", "Conceitos", "Atenção ao momento presente, com postura de aceitação e sem julgamento.", "Base de MBSR, MBCT e práticas de respiração.", ["HOL11"]],
  ["MBSR", "Técnicas", "Programa de oito semanas, criado por Jon Kabat-Zinn, que combina meditação, consciência corporal e yoga.", "Estresse, dor e ansiedade em contexto de saúde.", ["KZ90"]],
  ["MBCT", "Técnicas", "Terapia cognitiva baseada em atenção plena, criada para prevenir recaída em depressão recorrente.", "Prevenção de recaída depressiva.", ["SEG02", "TEA00"]],
  ["Escaneamento corporal", "Técnicas", "Atenção sucessiva às partes do corpo, sem tentar mudar as sensações.", "Tensão física e consciência corporal.", ["KZ90"]],
  ["Monitoramento aberto", "Técnicas", "Observar qualquer experiência que surge, sem se prender a um foco.", "Depois de treinar a atenção focada.", ["GER18"]],
  ["Concentração focada", "Técnicas", "Manter a atenção em um único ponto, como a respiração.", "Início do treino de atenção.", ["GER18"]],
  ["Ruminação", "Conceitos", "Pensamento repetitivo e preso ao passado ou a preocupações, sem resolução.", "Trabalhado em prevenção de recaída.", ["SEG02"]],
  ["Piloto automático", "Conceitos", "Agir ou pensar sem perceber o que se está fazendo.", "Base do treino de atenção no MBCT.", ["SEG02"]]
);
