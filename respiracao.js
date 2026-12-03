/* =====================================================================
   Kit Clínico TCC — ÁREA DE RESPIRAÇÃO (módulo 1)
   Carrega depois de abordagens.js. Técnicas, evidências, histórico e
   referências. Confira edição, volume e páginas na fonte original antes
   de citar em trabalhos. Itens marcados [CONFIRMAR] ainda não foram
   checados na fonte.
   ===================================================================== */

Object.assign(REF, {
  ZAC18: "Zaccaro, A., Piarulli, A., Laurino, M., Garbella, E., Menicucci, D., Neri, B., & Gemignani, A. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12, 353. https://doi.org/10.3389/fnhum.2018.00353",
  BAL23: "Balban, M. Y., Neri, E., Kogon, M. M., Weed, L., Nouriani, B., Jo, B., Holl, G., Zeitzer, J. M., Spiegel, D., & Huberman, A. D. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine, 4(1), 100895. https://doi.org/10.1016/j.xcrm.2022.100895",
  MEU08: "Meuret, A. E., Wilhelm, F. H., Ritz, T., & Roth, W. T. (2008). Feedback of end-tidal pCO2 as a therapeutic approach for panic disorder. [CONFIRMAR revista, volume e páginas: PMID 17681544]",
  KIM12: "Kim, S., Wollburg, E., & Roth, W. T. (2012). Opposing breathing therapies for panic disorder: A randomized controlled trial of lowering vs raising end-tidal PCO2. Journal of Clinical Psychiatry, 73(7), 931–939. https://doi.org/10.4088/JCP.11m07068",
  MEU11: "Meuret, A. E., Rosenfield, D., Seidel, A., Bhaskara, L., & Hofmann, S. G. ([ANO A CONFIRMAR]). Respiratory and cognitive mediators of treatment change in panic disorder: Evidence for intervention specificity. [CONFIRMAR revista, volume e páginas: PMC3327286]",
  LEY85: "Ley, R. (1985). Blood, breath, and fears: A hyperventilation theory of panic attacks. [CONFIRMAR referência completa: citada em Meuret et al.]",
  KLE93: "Klein, D. F. (1993). False suffocation alarms, spontaneous panics, and related conditions. Archives of General Psychiatry. [CONFIRMAR volume e páginas: citada em Meuret et al.]",
  JER06: "Jerath et al. (2006). [CONFIRMAR referência completa: citada em Zaccaro et al. 2018 sobre pranayama]",
  SLOWMA: "Meta-análise sobre respiração lenta e frequência cardíaca (“The Effect of Slow-Paced Breathing on Cardiovascular and Emotion Functions”). [CONFIRMAR autores, revista e ano]",
  FLEM25: "Ensaio randomizado sobre respiração lenta como intervenção just-in-time para ansiedade (80 adultos com ansiedade subclínica), Applied Psychophysiology and Biofeedback, 2025, DOI 10.1007/s10484-025-09760-8. [CONFIRMAR autores]",
  SCI25: "“The effect of slow breathing in regulating anxiety”, Scientific Reports, 2025, DOI 10.1038/s41598-025-92017-5. [CONFIRMAR autores]"
});

/* ----- Histórias e curiosidades (aparecem como “curiosidade” na área) ----- */
const RESP_HISTORIA = [
  ["Origem na tradição indiana", "O controle da respiração (pranayama) faz parte da tradição do yoga, e o texto clássico dos Yoga Sutras de Patanjali menciona a respiração como via para o estado de meditação (samadhi). Pesquisas modernas começaram a estudar essas práticas décadas depois."],
  ["Hiperventilação e pânico", "Desde os anos 1980, a hipótese de que a respiração excessiva dispara o pânico (Ley, 1985) orientou o treino respiratório. Depois, Klein (1993) propôs um “alarme de sufocação”, em que a sensação de falta de ar é um sinal de alerta falso. Essas ideias seguem sendo discutidas."],
  ["Da suspeita à medição", "Durante muito tempo, os treinos respiratórios foram avaliados pelo que a pessoa sentia, sem medir o CO2. A medição do CO2 expirado (capnometria) trouxe um critério objetivo para ver se a respiração mudou de fato."],
  ["Dois caminhos opostos", "Um ensaio randomizado comparou treinos que querem aumentar o CO2 com treinos que querem diminuí-lo: ambos reduziram a gravidade do pânico, o que mostra que o mecanismo ainda não está claro (Kim et al., 2012)."]
];

const RESP_AVAL = [
  ["Frequência respiratória", "Respirações por minuto, contadas em 1 minuto, antes e depois da prática.", "Acompanhamento simples, sem equipamento."],
  ["Escala de ansiedade (0–10)", "Nota da ansiedade antes e depois de cada treino.", "Uso no consultório e em casa."],
  ["Escala de gravidade do pânico", "Instrumento clínico validado para o pânico (ex.: Panic Disorder Severity Scale). Confira licença de uso antes de aplicar.", "Pânico."],
  ["Capnometria (CO2 expirado)", "Medida objetiva do CO2 expirado; exige equipamento e serviço especializado.", "Pesquisa e serviços de referência."],
  ["Variabilidade da frequência cardíaca", "Medida pelo aparelho de biofeedback ou relógio com sensor; exige interpretação técnica.", "Pesquisa e treino com biofeedback."]
];

if (!ABORDAGENS.includes("Respiração")) ABORDAGENS.push("Respiração");

TECNICAS.push(
  { id: "respLenta", nome: "Respiração lenta (ritmo pausado, abaixo de 10 respirações por minuto)", ab: "Respiração", ficha: "respRegistro",
    ind: "Ansiedade do dia a dia, tensão antes de provas, apresentações e conversas difíceis; regulação da ativação fisiológica.",
    passos: [
      "Sente-se com as costas apoiadas e solte os ombros",
      "Inspire pelo nariz em um tempo confortável (ex.: 4 segundos)",
      "Expire mais devagar que inspirou (ex.: 6 segundos), sem forçar",
      "Ritmo de referência: cerca de 6 respirações por minuto, usado em estudos de biofeedback de variabilidade da frequência cardíaca (VFC)",
      "Pratique por 5 a 10 minutos, em série, e depois também em momentos de calma (treino) antes de usar nas crises",
      "Pare e volte ao ritmo natural se sentir tontura, formigamento ou falta de ar"
    ],
    refs: ["ZAC18", "SLOWMA", "FLEM25"] },
  { id: "suspiro", nome: "Suspiro cíclico (inspiração dupla e expiração longa)", ab: "Respiração",
    ind: "Momentos de ansiedade ou sobrecarga em que se precisa de alívio rápido. Estudo remoto com 5 minutos diários por um mês.",
    passos: [
      "Inspire pelo nariz",
      "Faça uma segunda inspiração curta, para encher totalmente os pulmões",
      "Expire lentamente pela boca, por mais tempo que a inspiração",
      "Repita por cerca de 5 minutos, uma vez ao dia ou sempre que notar a ansiedade subindo"
    ],
    refs: ["BAL23"] },
  { id: "quadrada", nome: "Respiração quadrada (box breathing)", ab: "Respiração",
    ind: "Foco e regulação em situações de pressão; quem prefere um ritmo simétrico e fácil de lembrar.",
    passos: [
      "Inspire contando até 4",
      "Segure o ar contando até 4",
      "Expire contando até 4",
      "Segure sem ar contando até 4 e repita"
    ],
    refs: ["BAL23"] },
  { id: "treinoCO2", nome: "Treino respiratório para pânico (respirar mais devagar e com menos volume)", ab: "Respiração",
    ind: "Transtorno de pânico. Atenção: exige avaliação e acompanhamento; a versão com capnômetro é feita em serviços especializados.",
    passos: [
      "Avalie primeiro: hiperventilação e respiração rápida costumam aparecer no pânico",
      "Oriente respirações mais lentas e mais rasas, reduzindo o volume de cada inspiração",
      "Pratique com áudio guiado, algumas vezes ao dia, durante cerca de 4 semanas (protocolos estudados)",
      "Se houver capnômetro, use o feedback do CO2 expirado para ajustar o treino",
      "Combine com exposição às sensações corporais e reestruturação cognitiva, como nos protocolos de pânico do kit"
    ],
    refs: ["MEU08", "KIM12", "MEU11"] },
  { id: "respCiclica", nome: "Hiperventilação cíclica com retenção (respiração de alta intensidade)", ab: "Respiração",
    ind: "Pesquisada como prática de estresse; não é indicada como técnica de ansiedade sem supervisão. Não usar em grávidas, epilepsia, cardiopatia, ou histórico de desmaio — confirme com médico.",
    passos: [
      "Use somente com orientação e em local seguro, sentado ou deitado",
      "Respire rápido e profundo por cerca de 30 segundos",
      "Expire e segure o ar por alguns segundos, sem forçar",
      "Respire normalmente entre as séries",
      "Pare imediatamente se sentir mal-estar"
    ],
    refs: ["BAL23"] },
  { id: "respHist", nome: "Curiosidade: história da respiração na psicologia", ab: "Respiração",
    ind: "Para estudo e para contextualizar o trabalho. Mostra de onde vêm as técnicas e as teorias.",
    passos: RESP_HISTORIA.map(([a, b]) => a + ": " + b),
    refs: ["LEY85", "KLE93", "JER06", "KIM12"] },
  { id: "respAval", nome: "Como medir a respiração e a ansiedade (avaliação)", ab: "Respiração",
    ind: "Para registrar evolução no consultório e em trabalhos. Escolha a medida conforme o recurso disponível.",
    passos: RESP_AVAL.map(([a, b, c]) => a + ": " + b + " Uso: " + c),
    refs: ["ZAC18", "MEU08"] }
);

GLOSS.push(
  ["Respiração lenta / pausada", "Técnicas", "Respiração em ritmo lento, com expiração mais longa que a inspiração.", "Reduzir ativação fisiológica e tensão.", ["ZAC18"]],
  ["Variabilidade da frequência cardíaca (VFC)", "Conceitos", "Variação de tempo entre batimentos cardíacos; medida ligada à regulação do sistema nervoso autônomo.", "Acompanhar efeitos de exercícios de respiração no corpo.", ["ZAC18"]],
  ["Capnometria", "Conceitos", "Medida do CO2 expirado (PETCO2), usada para avaliar a respiração e a hiperventilação.", "Entender treinos respiratórios em pânico.", ["MEU08"]],
  ["Hipocapnia", "Conceitos", "Nível baixo de CO2 no sangue, geralmente associado à respiração rápida ou excessiva.", "Explicar sintomas de pânico relacionados à respiração.", ["KIM12"]],
  ["Teoria da hiperventilação do pânico", "Conceitos", "Proposta de que a respiração excessiva (ou a queda de CO2) desencadeia sintomas de pânico.", "Base de técnicas de treino respiratório.", ["LEY85", "KLE93"]],
  ["Suspiro cíclico", "Técnicas", "Inspiração dupla seguida de expiração longa, repetida por alguns minutos.", "Alívio rápido da ansiedade.", ["BAL23"]],
  ["Respiração quadrada (box breathing)", "Técnicas", "Inspirar, segurar, expirar e segurar, em tempos iguais.", "Foco e regulação em momentos de pressão.", ["BAL23"]]
);

/* ----- Modelos imprimíveis (fichas) ----- */
FICHAS.respRegistro = () => `<p>Use por 2 semanas. Anote o que fez e como ficou depois.</p>
<table><tr><th>Data / hora</th><th>Técnica (lenta, suspiro, quadrada)</th><th>Minutos</th><th>Ansiedade antes (0–10)</th><th>Respirações/min</th><th>Ansiedade depois (0–10)</th><th>O que notei</th></tr>${blankRows(7, 10)}</table>`;
FICHAS.respHistorico = () => `<p>Relato de respiração em momentos difíceis. Preencha quando sentir a ansiedade subir.</p>
<table><tr><th>Situação</th><th>Sintomas no corpo</th><th>Respiração que fiz</th><th>Como me senti depois</th></tr>${blankRows(4, 6)}</table>`;
