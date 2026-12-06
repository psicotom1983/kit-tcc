/* =====================================================================
   Kit Clínico TCC — EVIDÊNCIAS, ABORDAGENS, AVAL_ESCALAS (v3.14)
   Carrega depois de respiracao-medicina.js.
   1) Evidências recentes de respiração (verificadas em 03/12/2026)
   2) Panorama de outras abordagens com história e base científica
   3) Escalas e instrumentos de avaliação + fichas próprias (sem itens
      de testes protegidos por direitos autorais)
   Itens [CONFIRMAR] não foram checados na fonte original.
   ===================================================================== */

["Psicodinâmica", "Humanista", "Psicologia positiva", "Terapia do esquema", "Avaliação"].forEach(a => {
  if (!ABORDAGENS.includes(a)) ABORDAGENS.push(a);
});

Object.assign(REF, {
  FIN23: "Fincham, G. W., Strauss, C., Montero-Marin, J., & Cavanagh, K. (2023). Effect of breathwork on stress and mental health: A meta-analysis of randomised-controlled trials. Scientific Reports, 13, 432. https://doi.org/10.1038/s41598-022-27247-y",
  MAG21: "Magnon, V., Dutheil, F., & Vallet, G. T. (2021). Benefits from one session of deep and slow breathing on vagal tone and anxiety in young and older adults. Scientific Reports, 11, 19267. https://doi.org/10.1038/s41598-021-98736-9",
  MA17: "Ma, X., Yue, Z.-Q., Gong, Z.-Q., Zhang, H., Duan, N.-Y., Shi, Y.-T., Wei, G.-X., & Li, Y.-F. (2017). The effect of diaphragmatic breathing on attention, negative affect and stress in healthy adults. Frontiers in Psychology, 8, 874. https://doi.org/10.3389/fpsyg.2017.00874",
  HOP19: "Hopper, S. I., Murray, S. L., Ferrara, L. R., & Singleton, J. K. (2019). Effectiveness of diaphragmatic breathing for reducing physiological and psychological stress in adults: a quantitative systematic review. JBI Database of Systematic Reviews and Implementation Reports, 17(9), 1855–1876. https://doi.org/10.11124/JBISRIR-2017-003848",
  LEY21B: "Leyro, T. M., Versella, M. V., Yang, M.-J., Brinkman, H. R., Hoyt, D. L., & Lehrer, P. (2021). Respiratory therapy for the treatment of anxiety: Meta-analytic review and regression. Clinical Psychology Review, 84, 101980. https://doi.org/10.1016/j.cpr.2021.101980",
  CHI24: "Chin, P., Gorman, F., Beck, F., Russell, B. R., Stephan, K. E., & Harrison, O. K. (2024). A systematic review of brief respiratory, embodiment, cognitive, and mindfulness interventions to reduce state anxiety. Frontiers in Psychology, 15, 1412928. https://doi.org/10.3389/fpsyg.2024.1412928",
  SPB24: "The effect of slow-paced breathing on cardiovascular and emotion functions: A meta-analysis and systematic review. (2024). Mindfulness, 15, 1–18. https://doi.org/10.1007/s12671-023-02294-2 [CONFIRMAR autores]",
  PIZ21: "Pizzoli, S. F. M., Marzorati, C., Gatti, D., Monzani, D., Mazzocco, K., & Pravettoni, G. (2021). A meta-analysis on heart rate variability biofeedback and depressive symptoms. Scientific Reports, 11, 6650. https://doi.org/10.1038/s41598-021-86149-7",
  HRV20: "Heart rate variability biofeedback improves emotional and physical health and performance: A systematic review and meta analysis. (2020). Applied Psychophysiology and Biofeedback, 45(3), 109–129. https://doi.org/10.1007/s10484-020-09466-z [CONFIRMAR autores: Lehrer et al.]",
  HAM20: "Hamasaki, H. (2020). Effects of diaphragmatic breathing on health: A narrative review. Medicines, 7(10), 65. https://doi.org/10.3390/medicines7100065",
  BAL23B: "Balban, M. Y., Neri, E., Kogon, M. M., Weed, L., Nouriani, B., Jo, B., Holl, G., Zeitzer, J. M., Spiegel, D., & Huberman, A. D. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine, 4(1), 100895. https://doi.org/10.1016/j.xcrm.2022.100895",
  KIM12B: "Kim, S., Wollburg, E., & Roth, W. T. (2012). Opposing breathing therapies for panic disorder: a randomized controlled trial of lowering vs raising end-tidal PCO2. Journal of Clinical Psychiatry, 73(7), 931–939. https://doi.org/10.4088/JCP.11m07068",
  SAL99: "Salkovskis, P. M., Clark, D. M., Hackmann, A., Wells, A., & Gelder, M. G. (1999). An experimental investigation of the role of safety-seeking behaviours in the maintenance of panic disorder with agoraphobia. Behaviour Research and Therapy, 37(6), 559–574. https://doi.org/10.1016/S0005-7967(98)00153-3",
  WIL15: "Willhelm, A. R., Andretta, I., & Ungaretti, M. S. (2015). Importância das técnicas de relaxamento na terapia cognitiva para ansiedade. Contextos Clínicos, 8(1), 80–88. [CONFIRMAR páginas finais]",
  ZAC18B: "Zaccaro, A., Piarulli, A., Laurino, M., Garbella, E., Menicucci, D., Neri, B., & Gemignani, A. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12, 353. https://doi.org/10.3389/fnhum.2018.00353",
  SAL91: "Salkovskis, P. M. (1991). The importance of behaviour in the maintenance of anxiety and panic: A cognitive account. Behavioural Psychotherapy, 19(1), 6–19.",
  /* abordagens */
  FRE00: "Freud, S. (1900). A interpretação dos sonhos. [CONFIRMAR edição brasileira]",
  SHE10: "Shedler, J. (2010). The efficacy of psychodynamic psychotherapy. American Psychologist, 65(2), 98–109. [CONFIRMAR]",
  ROG51: "Rogers, C. R. (1951). Client-centered therapy: Its current practice, implications, and theory. Houghton Mifflin.",
  SEL00: "Seligman, M. E. P., & Csikszentmihalyi, M. (2000). Positive psychology: An introduction. American Psychologist, 55(1), 5–14.",
  YOU03: "Young, J. E., Klosko, J. S., & Weishaar, M. E. (2003). Schema therapy: A practitioner's guide. Guilford Press.",
  LIN93: "Linehan, M. M. (1993). Cognitive-behavioral treatment of borderline personality disorder. Guilford Press.",
  BEC79: "Beck, A. T., Rush, A. J., Shaw, B. F., & Emery, G. (1979). Cognitive therapy of depression. Guilford Press.",
  MIN74: "Minuchin, S. (1974). Families and family therapy. Harvard University Press.",
  /* avaliação */
  KRO01: "Kroenke, K., Spitzer, R. L., & Williams, J. B. W. (2001). The PHQ-9: Validity of a brief depression severity measure. Journal of General Internal Medicine, 16(9), 606–613.",
  SPI06: "Spitzer, R. L., Kroenke, K., Williams, J. B. W., & Löwe, B. (2006). A brief measure for assessing generalized anxiety disorder: The GAD-7. Archives of Internal Medicine, 166(10), 1092–1097.",
  LOV95: "Lovibond, S. H., & Lovibond, P. F. (1995). Manual for the Depression Anxiety Stress Scales (2nd ed.). Psychology Foundation. [adaptação brasileira: CONFIRMAR]",
  COH83: "Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress. Journal of Health and Social Behavior, 24(4), 385–396.",
  BAE06: "Baer, R. A., Smith, G. T., Hopkins, J., Krietemeyer, J., & Toney, L. (2006). Using self-report assessment methods to explore facets of mindfulness. Assessment, 13(1), 27–45.",
  BON11: "Bond, F. W., Hayes, S. C., Baer, R. A., et al. (2011). Preliminary psychometric properties of the Acceptance and Action Questionnaire–II. Behavior Therapy, 42(4), 676–688.",
  VAN85: "van Dixhoorn, J., & Duivenvoorden, H. J. (1985). Efficacy of Nijmegen Questionnaire in recognition of the hyperventilation syndrome. Journal of Psychosomatic Research, 29(2), 199–206.",
  SHE97: "Shear, M. K., Brown, T. A., Barlow, D. H., et al. (1997). Multicenter collaborative Panic Disorder Severity Scale. American Journal of Psychiatry, 154(11), 1571–1575.",
  LIP00: "Lipp, M. E. N. (2000). Manual do Inventário de Sintomas de Stress para Adultos de Lipp (ISSL). Casa do Psicólogo. [instrumento de uso restrito; consultar o SATEPSI]",
  CFP: "Conselho Federal de Psicologia. SATEPSI — Sistema de Avaliação dos Testes Psicológicos. Lista de testes favoráveis ao uso profissional. https://satepsi.cfp.org.br"
});

/* =============== 1) Evidências de respiração =============== */
const RESP_EVID = [
  ["Meta-análise de ECRs (Fincham et al., 2023)", "Breathwork mostrou efeito pequeno a médio sobre estresse autorreferido (g = −0,35), com 12 ensaios no desfecho principal. Os estudos eram, em geral, de risco de viés moderado.", "FIN23"],
  ["Uma sessão de respiração lenta (Magnon et al., 2021)", "Cinco minutos de respiração profunda e lenta aumentaram a atividade parasimpática (potência HF) e reduziram a ansiedade-estado em jovens e idosos.", "MAG21"],
  ["Respiração diafragmática (Ma et al., 2017)", "Em adultos saudáveis, o treino melhorou a atenção sustentada e o afeto negativo, e reduziu o cortisol salivar.", "MA17"],
  ["Revisão sistemática JBI (Hopper et al., 2019)", "Só três estudos atenderam aos critérios (1 ensaio randomizado e 2 quase-experimentais), com heterogeneidade grande demais para meta-análise. Conclusão cautelosa.", "HOP19"],
  ["Terapia respiratória e ansiedade (Leyro et al., 2021)", "Em 40 ensaios randomizados, intervenções respiratórias melhoraram a ansiedade-traço de modo moderado a grande, mais contra controle inativo do que contra tratamento ativo. Alta heterogeneidade.", "LEY21B"],
  ["Intervenções breves para ansiedade-estado (Chin et al., 2024)", "Técnicas cognitivas e de embodiment foram consistentemente úteis; técnicas só respiratórias deram resultados inconsistentes, e dependem da técnica e da pessoa.", "CHI24"],
  ["Respiração lenta e função cardiovascular", "31 estudos (n = 1133) mostraram efeitos imediatos na pressão sistólica e na variabilidade da frequência cardíaca, com ritmo perto de 6 respirações por minuto.", "SPB24"],
  ["Biofeedback de VFC", "Meta-análises indicam melhora em ansiedade e depressão, com maiores efeitos em ansiedade, depressão e raiva, e poucos estudos por tema.", "HRV20"],
  ["Cyclic sighing (Balban et al., 2023)", "Em ensaio remoto de 1 mês com 5 min por dia, o suspiro cíclico melhorou o humor e reduziu a frequência respiratória mais do que a meditação mindfulness.", "BAL23B"],
  ["Pânico (Kim, Wollburg e Roth, 2012)", "Dois treinos respiratórios opostos (reduzir ou elevar o CO2 expirado) reduziram a gravidade do pânico, o que sugere que a mudança não depende só da correção do CO2.", "KIM12B"],
  ["Comportamentos de segurança (Salkovskis et al., 1999)", "No pânico com agorafobia, parar os comportamentos de segurança no experimento levou a maior queda de crenças catastróficas. Respiração usada como fuga pode manter o medo.", "SAL99"]
];

const RESP_LIMITES = [
  "Muitos estudos são curtos, têm amostras pequenas e não fazem seguimento de longo prazo.",
  "Há alta heterogeneidade entre protocolos (técnica, tempo, população, tipo de controle).",
  "Respiração isolada tem resultados inconsistentes; costuma funcionar melhor como complemento da terapia.",
  "Técnicas com hiperventilação ou retenções longas podem piorar sintomas em pessoas com pânico, asma ou problemas cardíacos.",
  "Não substitui avaliação e tratamento médico ou psicológico."
];

const QUADRO_SINTESE = `<p>Modelo próprio para a revisão bibliográfica. Preencha uma linha por artigo.</p>
<table><tr><th>Autor / ano</th><th>Título</th><th>Base e tipo de estudo</th><th>Amostra</th><th>Técnica respiratória</th><th>Desfecho medido</th><th>Resultado principal</th><th>Limites</th></tr>${blankRows(8, 12)}</table>`;

/* =============== 2) Abordagens =============== */
const ABORD_PANORAMA = [
  { id: "ab-psicodinamica", nome: "Psicodinâmica e psicanálise: história e base científica", ab: "Psicodinâmica",
    ind: "Para estudo. Entender como surgiu a clínica do inconsciente e o que a pesquisa atual diz sobre as terapias psicodinâmicas.",
    passos: [
      "Origem: Sigmund Freud (1856–1939) fundou a psicanálise em Viena e publicou A interpretação dos sonhos em 1900. Ideia central: parte da vida mental é inconsciente e os sintomas têm sentido.",
      "Desdobramentos: Jung (psicologia analítica), Adler (psicologia individual), Klein e Winnicott (relações de objeto), Bowlby (apego) e Lacan.",
      "Técnica: associação livre, interpretação, análise da transferência e das defesas.",
      "Evidência: meta-análises apontam que a terapia psicodinâmica de curta e longa duração tem efeitos comparáveis a outras terapias em vários transtornos, com benefício que costuma crescer após o fim do tratamento (Shedler, 2010).",
      "Limites: parte das teorias é difícil de testar; a pesquisa varia muito de formato para formato."
    ],
    refs: ["FRE00", "SHE10"] },
  { id: "ab-humanista", nome: "Humanista e centrada na pessoa: história e base científica", ab: "Humanista",
    ind: "Para estudo e como base de vínculo terapêutico em qualquer abordagem.",
    passos: [
      "Origem: Carl Rogers (1902–1987) propôs a terapia centrada no cliente nos anos 1940–1950, em oposição à psicanálise e ao behaviorismo.",
      "Condições facilitadoras: empatia, consideração positiva incondicional e congruência do terapeuta.",
      "Contexto: surge junto da psicologia humanista (Maslow, Frankl, May) como a chamada terceira força.",
      "Evidência: pesquisa de processo mostra que a aliança terapêutica e a empatia predizem resultado em várias abordagens.",
      "Uso no Kit: a escuta empática e o vínculo servem de base para aplicar as técnicas de TCC, respiração e mindfulness."
    ],
    refs: ["ROG51"] },
  { id: "ab-positiva", nome: "Psicologia positiva: história e base científica", ab: "Psicologia positiva",
    ind: "Para estudo e para intervenções de bem-estar e força de caráter.",
    passos: [
      "Origem: Martin Seligman e Mihaly Csikszentmihalyi lançaram o campo em 2000, com foco em emoções positivas, forças e sentido.",
      "Teorias: bem-estar, fluxo (flow), forças de caráter, otimismo aprendido, modelo PERMA (emoções positivas, engajamento, relações, sentido e realização).",
      "Intervenções: diário de gratidão, uso das forças, atos de bondade, visualização do melhor eu possível.",
      "Evidência: efeitos pequenos a moderados em bem-estar e sintomas depressivos, com benefício maior em quem tem sofrimento leve a moderado.",
      "Limites: evitar tratar o pensamento positivo como solução para sofrimento grave."
    ],
    refs: ["SEL00"] },
  { id: "ab-esquema", nome: "Terapia do esquema: história e base científica", ab: "Terapia do esquema",
    ind: "Para estudo e para casos com padrões antigos e persistentes, como transtornos de personalidade.",
    passos: [
      "Origem: Jeffrey Young desenvolveu a terapia nos anos 1990 a partir da TCC de Beck, para pacientes que não respondiam bem ao tratamento padrão.",
      "Conceitos: esquemas iniciais desadaptativos, necessidades emocionais não atendidas na infância, modos de esquema.",
      "Técnicas: reparentalização limitada, trabalho com imagens, cadeira vazia, experimentos comportamentais.",
      "Evidência: ensaios mostram eficácia no transtorno de personalidade borderline, com mais pesquisa necessária em outros quadros.",
      "Relação com a TCC: amplia o foco para história de vida e emoção."
    ],
    refs: ["YOU03", "BEC79"] },
  { id: "ab-dbt-hist", nome: "DBT e ACT: história e base científica (complemento)", ab: "DBT",
    ind: "Para estudo. Como a terceira onda da TCC surgiu e o que une DBT, ACT e mindfulness.",
    passos: [
      "DBT: Marsha Linehan criou a terapia comportamental dialética nos anos 1980–1990 para pessoas com risco de suicídio e borderline. Combina mudança (TCC) e aceitação (mindfulness).",
      "Módulos da DBT: mindfulness, tolerância ao mal-estar, regulação emocional e efetividade interpessoal.",
      "ACT: Steven Hayes, Kirk Strosahl e Kelly Wilson publicaram o livro de referência em 1999. Foco em flexibilidade psicológica, valores e ação comprometida.",
      "Terceira onda: a primeira onda foi o behaviorismo, a segunda a TCC cognitiva e a terceira inclui DBT, ACT, MBCT e terapia metacognitiva.",
      "Respiração aparece como porta de entrada para atenção plena e regulação emocional em todas elas."
    ],
    refs: ["LIN93", "HAYES99", "BEC79"] },
  { id: "ab-sistemica-hist", nome: "Sistêmica: história e base científica (complemento)", ab: "Sistêmica",
    ind: "Para estudo e para entender o ciclo familiar e a estrutura do sistema.",
    passos: [
      "Origem: terapia familiar nos anos 1950, a partir da teoria geral dos sistemas e da cibernética (Bateson, Haley, Minuchin, Bowen).",
      "Ideia central: o problema é visto no sistema de relações, não só no indivíduo; a mudança de um membro muda o sistema.",
      "Escolas: estrutural (Minuchin), estratégica (Haley), Milão (Selvini Palazzoli), narrativa (White e Epston).",
      "Evidência: terapia familiar tem boa evidência para adolescentes com problemas de comportamento, uso de substâncias e transtornos alimentares.",
      "Ferramentas do Kit: genograma, ecomapa, perguntas circulares e reenquadramento."
    ],
    refs: ["MIN74"] }
];

/* =============== 3) Escalas e avaliação =============== */
const AVAL_ESCALAS = [
  ["PHQ-9", "Sintomas depressivos (9 itens, 2 semanas).", "Rastreio e acompanhamento; não é diagnóstico.", "Livre para uso clínico.", "KRO01"],
  ["GAD-7", "Ansiedade generalizada (7 itens).", "Rastreio e acompanhamento da ansiedade.", "Livre para uso clínico.", "SPI06"],
  ["DASS-21 / DASS-42", "Depressão, ansiedade e estresse (3 subescalas).", "Perfil geral e comparação entre sintomas.", "Escala de domínio livre para uso não comercial; confirmar versão brasileira.", "LOV95"],
  ["PSS-10", "Estresse percebido no último mês.", "Útil em TCC de estresse cotidiano.", "Uso livre em pesquisa; confirmar adaptação brasileira.", "COH83"],
  ["ISSL (Lipp)", "Sintomas de estresse em adultos e fases (alerta, resistência, quase-exaustão, exaustão).", "Instrumento brasileiro de uso por psicólogos.", "Teste restrito; consultar o SATEPSI e comprar o material.", "LIP00"],
  ["PDSS", "Gravidade do transtorno de pânico.", "Usada nos ensaios de respiração em pânico.", "Verificar permissão de uso.", "SHE97"],
  ["Questionário de Nijmegen", "Rastreio de síndrome de hiperventilação (16 itens).", "Útil para respiração disfuncional.", "Verificar permissão de uso.", "VAN85"],
  ["FFMQ", "Cinco facetas da atenção plena.", "Medir mindfulness antes e depois do programa.", "Verificar permissão de uso.", "BAE06"],
  ["AAQ-II", "Flexibilidade psicológica e evitação experiencial.", "Medida de ACT.", "Verificar permissão de uso.", "BON11"],
  ["BDI-II e BAI (Beck)", "Depressão e ansiedade.", "Instrumentos clássicos de uso por psicólogos.", "Material pago e restrito; consultar o SATEPSI.", "CFP"],
  ["STAI (Spielberger)", "Ansiedade-estado e ansiedade-traço.", "Bastante usada em estudos de respiração.", "Material pago; consultar o SATEPSI.", "CFP"]
];

const AVAL_REGRAS = [
  "No Brasil, o uso profissional de testes psicológicos exige consulta ao SATEPSI do Conselho Federal de Psicologia.",
  "Escala de rastreio não faz diagnóstico: use como apoio à entrevista clínica.",
  "Use sempre a versão adaptada e validada para o público, e registre data e pontuação.",
  "O Kit não reproduz os itens de testes protegidos por direitos autorais; as fichas abaixo são modelos próprios.",
  "Compare sempre a pessoa com ela mesma ao longo do tempo."
];

FICHAS.avalEstresse = () => `<p>Ficha própria (não é teste). Preencha no fim do dia por 2 semanas. Escala de 0 (nada) a 10 (muito).</p>
<table><tr><th>Data</th><th>Estresse geral</th><th>Tensão no corpo</th><th>Preocupação</th><th>Sono (horas)</th><th>Respiração que fiz</th><th>Anotações</th></tr>${blankRows(7, 14)}</table>`;
FICHAS.avalAntesDepois = () => `<p>Ficha própria para comparar antes e depois de um programa de respiração ou mindfulness.</p>
<table><tr><th>Item</th><th>Antes (data)</th><th>Depois (data)</th><th>Mudança</th></tr>
<tr><td>Escala usada (nome e pontuação)</td><td></td><td></td><td></td></tr>
<tr><td>Estresse 0–10</td><td></td><td></td><td></td></tr>
<tr><td>Ansiedade 0–10</td><td></td><td></td><td></td></tr>
<tr><td>Sono</td><td></td><td></td><td></td></tr>
<tr><td>Respirações por minuto em repouso</td><td></td><td></td><td></td></tr>
${blankRows(4, 4)}</table>`;
FICHAS.avalQuadroSintese = () => QUADRO_SINTESE;

/* =============== Técnicas/entradas =============== */
TECNICAS.push(
  { id: "respEvid", nome: "Evidências científicas da respiração (resumo para clínica e TCC)", ab: "Respiração",
    ind: "Para saber o que a pesquisa realmente mostra, com os limites. Serve de base para o TCC.",
    passos: RESP_EVID.map(([a, b]) => a + ": " + b).concat(["Limites: " + RESP_LIMITES.join(" ")]),
    refs: RESP_EVID.map(e => e[2]) },
  { id: "respQuadro", nome: "Quadro-síntese para a revisão do TCC (modelo próprio)", ab: "Respiração",
    ind: "Organizar os artigos da revisão bibliográfica de forma padronizada.",
    passos: ["Uma linha por artigo", "Anote base, tipo de estudo, amostra, técnica, desfecho, resultado e limites", "Compare artigos de mesma técnica", "Use o quadro na metodologia e na discussão"],
    refs: ["FIN23", "LEY21B"], ficha: "avalQuadroSintese" },
  { id: "avalGuia", nome: "Guia de escalas e instrumentos de avaliação", ab: "Avaliação",
    ind: "Para escolher e usar escalas de rastreio e de acompanhamento com cuidado ético.",
    passos: AVAL_REGRAS.concat(AVAL_ESCALAS.map(([n, o, u, l]) => n + ": " + o + " Uso: " + u + " Licença: " + l)),
    refs: AVAL_ESCALAS.map(e => e[4]).filter((v, i, a) => a.indexOf(v) === i) },
  { id: "avalEstresse", nome: "Ficha própria de estresse diário", ab: "Avaliação",
    ind: "Acompanhar estresse, tensão, preocupação e sono por 2 semanas. Não é teste.",
    passos: ["Preencha no fim do dia", "Dê notas de 0 a 10", "Anote a técnica de respiração usada", "Compare no fim das 2 semanas"],
    refs: ["COH83"], ficha: "avalEstresse" },
  { id: "avalAntesDepois", nome: "Ficha própria antes e depois de um programa", ab: "Avaliação",
    ind: "Comparar a mesma pessoa antes e depois de um programa de respiração ou mindfulness.",
    passos: ["Aplique a mesma escala antes e depois", "Registre a data", "Anote a mudança", "Discuta o resultado com a pessoa"],
    refs: ["KRO01", "SPI06"], ficha: "avalAntesDepois" }
);
ABORD_PANORAMA.forEach(t => TECNICAS.push(t));

/* =============== Glossário =============== */
GLOSS.push(
  ["Breathwork", "Conceitos", "Conjunto de práticas de respiração voluntária e controlada.", "Termo usado nas meta-análises recentes sobre estresse.", ["FIN23"]],
  ["Respiração lenta", "Técnicas", "Respirar perto de 6 vezes por minuto, com expiração mais longa.", "Aumenta a variabilidade da frequência cardíaca.", ["SPB24"]],
  ["Biofeedback de VFC", "Técnicas", "Treino em que a pessoa vê a própria variabilidade da frequência cardíaca e aprende a aumentá-la com a respiração.", "Usado em ansiedade e depressão.", ["HRV20"]],
  ["Comportamento de segurança", "Conceitos", "Ação para evitar o que se teme, que impede aprender que o perigo não acontece.", "Pode incluir uso de respiração como fuga.", ["SAL91", "SAL99"]],
  ["Ansiedade-estado e ansiedade-traço", "Conceitos", "Estado é a ansiedade do momento; traço é a tendência estável.", "Escolher o instrumento certo (por exemplo STAI).", ["CHI24"]],
  ["Meta-análise", "Conceitos", "Estudo que combina estatisticamente os resultados de vários estudos.", "Ler o tamanho do efeito e a heterogeneidade.", ["FIN23"]],
  ["Tamanho de efeito (g de Hedges)", "Conceitos", "Medida do tamanho da diferença entre grupos; perto de 0,2 é pequeno, 0,5 médio e 0,8 grande.", "Interpretar resultados de revisões.", ["FIN23"]],
  ["Heterogeneidade", "Conceitos", "Variação entre os estudos de uma revisão.", "Quando é alta, a média dos efeitos deve ser lida com cautela.", ["LEY21B"]],
  ["SATEPSI", "Conceitos", "Sistema do Conselho Federal de Psicologia que lista os testes psicológicos aprovados para uso profissional.", "Antes de comprar ou usar um teste.", ["CFP"]],
  ["Terapia centrada na pessoa", "Abordagens", "Abordagem de Carl Rogers que parte de empatia, aceitação incondicional e congruência.", "Base do vínculo terapêutico.", ["ROG51"]],
  ["Psicologia positiva", "Abordagens", "Estudo científico do bem-estar, das forças e do sentido.", "Intervenções de gratidão e uso de forças.", ["SEL00"]],
  ["Terapia do esquema", "Abordagens", "Terapia de Jeffrey Young que trabalha esquemas e modos desadaptativos formados na infância.", "Casos persistentes e transtornos de personalidade.", ["YOU03"]],
  ["Terceira onda da TCC", "Abordagens", "Conjunto de terapias que incluem aceitação, mindfulness e valores (ACT, DBT, MBCT).", "Entender a evolução da TCC.", ["HAYES99", "LIN93"]],
  ["Terapia psicodinâmica", "Abordagens", "Terapia de base psicanalítica que trabalha conflitos, defesas e relações.", "Pesquisa mostra benefício que cresce após o fim do tratamento.", ["SHE10"]]
);

/* Aba "Avaliação": escalas, fichas próprias e evidências da respiração */
function pgAvaliacao() {
  const ids = ["avalGuia", "avalEstresse", "avalAntesDepois", "respQuadro", "respEvid"];
  const li = TECNICAS.filter(t => ids.includes(t.id));
  return `<h1>Avaliação e evidências</h1><p class="muted">Guia de escalas (com a regra do SATEPSI), fichas próprias e o resumo das evidências da respiração.</p>` +
    li.map(t => `<details class="item"><summary>${esc(t.nome)}</summary><p class="muted">${esc(t.ind)}</p><ul>${t.passos.map(p => `<li>${esc(p)}</li>`).join("")}</ul>${t.ficha && FICHAS[t.ficha] ? `<div class="card">${FICHAS[t.ficha]()}</div>` : ""}<p class="ref">${(t.refs || []).map(r => esc(REF[r] || r)).join("<br>")}</p></details>`).join("");
}
