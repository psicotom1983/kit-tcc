/* =====================================================================
   Kit Clínico TCC — RESPIRAÇÃO NA MEDICINA E NA PSICOTERAPIA (módulo 2)
   Carrega depois de autores.js. Aplicações, técnicas, evidências,
   história e referências. Itens [CONFIRMAR] ainda não foram checados
   na fonte original: confira autores, volume e páginas antes de citar.
   ===================================================================== */

Object.assign(REF, {
  LEY21: "Leyro, T. M., Versella, M., Yang, M.-J., Brinkman, H. R., Hoyt, D. L., & Lehrer, P. (2021). Respiratory therapy for the treatment of anxiety: Meta-analytic review and regression. [CONFIRMAR revista, volume e páginas: PMC8302658]",
  BRS23: "Breathwork interventions for adults with clinically diagnosed anxiety disorders: A scoping review. (2023). Brain Sciences, 13(2), 256. https://doi.org/10.3390/brainsci13020256 [CONFIRMAR autores completos]",
  FRO24: "A systematic review of brief respiratory, embodiment, cognitive, and mindfulness interventions to reduce state anxiety. (2024). Frontiers in Psychology. https://doi.org/10.3389/fpsyg.2024.1412928 [PROSPERO CRD42024507585; CONFIRMAR autores]",
  MOR25: "Morgan, S. P., Lengacher, C. A., & Seo, Y. (2025). A systematic review of breathing exercise interventions: An integrative complementary approach for anxiety and stress in adult populations. [CONFIRMAR revista; DOI 10.1177/08980101241273860]",
  BOU16: "Boulding, R., Stacey, R., Niven, R., & Fowler, S. J. (2016). Dysfunctional breathing: A review of the literature and proposal for classification. European Respiratory Review, 25(141), 287–294. https://doi.org/10.1183/16000617.0088-2015",
  JBI19: "Effectiveness of diaphragmatic breathing for reducing physiological and psychological stress in adults: A quantitative systematic review. (2019). JBI Database of Systematic Reviews and Implementation Reports, 17(9), 1855–1876. https://doi.org/10.11124/JBISRIR-2017-003848",
  COC_PLB: "Cochrane Database of Systematic Reviews. Breathing exercises for chronic obstructive pulmonary disease (CD008250.pub2). [CONFIRMAR autores e ano]",
  COC_DB: "Cochrane Database of Systematic Reviews. Breathing exercises for dysfunctional breathing/hyperventilation syndrome in adults (CD009041.pub2). [CONFIRMAR autores e ano]",
  BRU05: "Bruton, A., & Lewith, G. T. (2005). The Buteyko breathing technique for asthma: A review. Complementary Therapies in Medicine, 13(1), 41–46. https://doi.org/10.1016/j.ctim.2005.01.003",
  BUT24: "Cochrane Australia (2024). Systematic review of the effects of the Buteyko Method of breathing retraining. Relatório para o governo australiano (PROSPERO CRD42023466774). [CONFIRMAR]",
  JAC34: "Jacobson, E. (1934). You must relax. McGraw-Hill. [CONFIRMAR edição]",
  JAC38: "Jacobson, E. (1938). Progressive relaxation: A physiological and clinical investigation of muscular states and their significance in psychological and medical practice. University of Chicago Press.",
  DEG: "DeGuire, S., Gevirtz, R., Hawkinson, D., & Dixon, K. (Biofeedback Self Regulation). Breathing retraining: A three-year follow-up study of treatment for hyperventilation syndrome and associated functional cardiac symptoms. [CONFIRMAR volume e ano]",
  JPR96: "Influence of breathing therapy on complaints, anxiety, and breathing pattern in patients with hyperventilation syndrome and anxiety disorders. (1996). Journal of Psychosomatic Research, 41(5), 481–493. https://doi.org/10.1016/S0022-3999(96)00220-6 [CONFIRMAR autores]",
  TRI22: "Efeito dos exercícios respiratórios sobre índices respiratórios e ansiedade em transtorno de ansiedade generalizada: ensaio clínico randomizado duplo-cego (41 pacientes). (2022). [CONFIRMAR autores e revista]"
});

/* ----- Histórias ----- */
const RESP_MED_HIST = [
  ["Jacobson e o relaxamento (1908 a 1938)", "Edmund Jacobson começou a pesquisa em 1908 na Universidade de Harvard. Publicou o relaxamento progressivo em 1929 e, em 1938, o livro técnico Progressive Relaxation. Ele também criou o biofeedback, ideia que depois virou base do treino de respiração com feedback."],
  ["Da medicina interna à psicologia", "Desde 1921, Jacobson aplicava princípios psicológicos à prática médica, o que depois se chamou medicina psicossomática. Essa visão de que tensão e corpo se afetam mutuamente é a base de técnicas de respiração e relaxamento."],
  ["Wolpe adapta Jacobson", "Joseph Wolpe (1958) adaptou o relaxamento de Jacobson em um programa sistemático de tratamento de ansiedade, o que levou à dessensibilização sistemática."],
  ["Buteyko na União Soviética", "O método Buteyko, na União Soviética dos anos 1950, propôs respiração reduzida e nasal para asma. Até hoje, a comunidade médica questiona a teoria e a eficácia, por falta de evidência robusta."],
  ["Pranayama", "Pranayama é o conjunto de práticas de respiração do yoga, descrito em textos antigos da Índia. Pesquisas modernas começaram a estudá-lo no fim do século XX e no início do XXI."],
  ["Hiperventilação e pânico", "Ley (1985) propôs que a hiperventilação causa sintomas de pânico; Klein (1993) propôs o alarme de sufocação. Ambas as ideias guiam até hoje os treinos respiratórios em pânico."]
];

/* ----- Aplicações ----- */
const RESP_APLIC = [
  ["Medicina: DPOC (doença pulmonar obstrutiva crônica)", "Lábios franzidos (pursed lip) e respiração diafragmática são usados para reduzir a falta de ar. Revisão Cochrane com 16 ensaios encontrou melhora na capacidade de exercício, com mudanças inconsistentes na falta de ar e na qualidade de vida."],
  ["Medicina: asma", "Respiração de controle (Buteyko, por exemplo) é usada como complemento, mas a evidência é limitada e não substitui o tratamento medicamentoso."],
  ["Medicina: respiração disfuncional e síndrome de hiperventilação", "Padrões respiratórios anormais, como respirar fundo ou rápido demais, sem causa orgânica. Cerca de 9,5% dos adultos em atenção primária no Reino Unido têm diagnóstico desse tipo."],
  ["Psicoterapia: transtornos de ansiedade", "Há evidência de que intervenções respiratórias ajudam a reduzir ansiedade, como tratamento independente ou complemento de outras terapias."],
  ["Psicoterapia: pânico", "Treinos respiratórios com feedback do CO2 reduzem a gravidade do pânico. Mas exercícios de respiração profunda e hiperventilação podem aumentar a ansiedade em pessoas com pânico, então precisam de cuidado e de treino orientado."],
  ["Estresse e saúde mental", "Revisões recentes apontam que a respiração pode ser preventiva e complementar no estresse crônico, mas faltam ensaios grandes e de longo prazo."]
];

/* ----- Técnicas ----- */
TECNICAS.push(
  { id: "plb", nome: "Lábios franzidos (pursed lip breathing)", ab: "Respiração",
    ind: "Falta de ar em DPOC; também útil para desacelerar a respiração em momentos de ansiedade, com orientação.",
    passos: [
      "Inspire pelo nariz, com a boca fechada, por cerca de 2 segundos",
      "Franza os lábios como se fosse assoprar uma vela",
      "Expire devagar pela boca franzida, em cerca de 4 a 6 segundos",
      "Repita por 5 a 10 minutos, várias vezes ao dia, com pausas se sentir tontura"
    ],
    refs: ["COC_PLB", "BOU16"] },
  { id: "diafMed", nome: "Respiração diafragmática em contexto médico", ab: "Respiração",
    ind: "Pacientes com dispneia, dor, estresse ou respiração disfuncional. Aprendizado com acompanhamento de fisioterapia ou psicologia.",
    passos: [
      "Deite-se de costas com joelhos apoiados, ou sente-se com a coluna reta",
      "Coloque uma mão no peito e outra na barriga",
      "Inspire pelo nariz, sentindo a barriga subir mais que o peito",
      "Expire devagar, com a barriga descendo",
      "Pratique por 5 a 10 minutos, 2 a 3 vezes ao dia"
    ],
    refs: ["JBI19", "COC_PLB"] },
  { id: "respDisf", nome: "Identificar respiração disfuncional", ab: "Respiração",
    ind: "Quando há falta de ar sem causa orgânica, tontura, formigamento ou sensação de não conseguir respirar fundo. Avaliação médica antes de qualquer treino.",
    passos: [
      "Observe o padrão: respiração rápida, ou profunda demais, suspiros frequentes, pausas",
      "Observe se o peito sobe mais que a barriga (assincronia tóraco-abdominal)",
      "Encaminhe ao médico para descartar causas orgânicas, se houver sintomas novos ou graves",
      "Com o diagnóstico, planeje um treino de reeducação respiratória"
    ],
    refs: ["BOU16", "COC_DB"] },
  { id: "buteykoBT", nome: "Método Buteyko (respiração reduzida e nasal)", ab: "Respiração",
    ind: "Asma e respiração excessiva, como complemento. Evidência limitada, por isso não substitui tratamento médico.",
    passos: [
      "Respire pelo nariz o tempo todo, inclusive durante o sono",
      "Reduza o volume de cada respiração, sem perder o ar",
      "Pratique a pausa de controle (tempo sem respirar após expirar) para medir o progresso",
      "Combine com relaxamento e postura, com acompanhamento de profissional"
    ],
    refs: ["BRU05", "BUT24"] },
  { id: "respHistMed", nome: "Curiosidade: história da respiração na medicina e na psicologia", ab: "Respiração",
    ind: "Para estudo e para contextualizar o trabalho. Mostra como as ideias sobre respiração mudaram.",
    passos: RESP_MED_HIST.map(([a, b]) => a + ": " + b),
    refs: ["JAC38", "JAC34", "LEY21", "BRU05"] },
  { id: "respAplicMed", nome: "Aplicações da respiração na medicina e na psicoterapia (resumo)", ab: "Respiração",
    ind: "Para planejar o uso em clínica ou no TCC, com base nas evidências disponíveis.",
    passos: RESP_APLIC.map(([a, b]) => a + ": " + b),
    refs: ["LEY21", "BRS23", "FRO24", "MOR25", "JBI19", "COC_PLB", "BOU16"] }
);

GLOSS.push(
  ["DPOC", "Conceitos", "Doença pulmonar obstrutiva crônica: limitação persistente do fluxo de ar.", "Reabilitação pulmonar, lábios franzidos e respiração diafragmática.", ["COC_PLB"]],
  ["Dispneia", "Conceitos", "Sensação de falta de ar.", "Avaliar e acompanhar respiração em medicina.", ["COC_PLB"]],
  ["Lábios franzidos", "Técnicas", "Expirar devagar pela boca semiaberta, como se fosse soprar uma vela.", "Dispneia e desaceleração respiratória.", ["COC_PLB"]],
  ["Respiração disfuncional", "Conceitos", "Padrão respiratório anormal, sem causa orgânica, que causa sintomas.", "Diagnóstico diferencial em ansiedade e medicina.", ["BOU16"]],
  ["Assincronia tóraco-abdominal", "Conceitos", "Atraso entre o movimento do tórax e o da barriga na respiração.", "Observar padrões respiratórios.", ["BOU16"]],
  ["Pausa de controle", "Conceitos", "Tempo sem respirar após expirar normalmente; usado no método Buteyko.", "Medir progresso no treino Buteyko.", ["BRU05"]]
);
