/* =====================================================================
   Kit Clínico TCC — TESTES PROJETIVOS E EXPRESSIVOS: HTP e TAT (v3.32)
   Resumo de estudo, em palavras próprias, a partir de:
   • Borsa, Lins e Cardoso (2018) — HTP;  • Lelé (2018) — TAT (Escola de Paris);
   • aula de MAP III (Encontro 3, AVA).
   NÃO reproduz pranchas, cartões, protocolos de inquérito nem chaves de
   interpretação dos manuais. Uso profissional: só com formação e manual
   original; confira o parecer atual no SATEPSI.
   ===================================================================== */
Object.assign(REF, {
  N_HTP18: "Borsa, J. C., Lins, M. R. C., & Cardoso, L. M. (2018). Teste da Casa-Árvore-Pessoa (HTP) na avaliação da personalidade. In C. S. Hutz, D. R. Bandeira, & C. M. Trentini (Orgs.), Avaliação psicológica da inteligência e da personalidade (cap. 17.2). Porto Alegre: Artmed.",
  N_BUCK03: "Buck, J. N. (2003). H-T-P: casa, árvore, pessoa — técnica projetiva de desenho: manual e guia de interpretação (R. Tardivo, Trad.). São Paulo: Vetor. (Confira edição e ano no exemplar.)",
  N_TAT18: "Lelé, A. J. (2018). Teste de Apercepção Temática (TAT): abordagem da Escola de Paris. In C. S. Hutz, D. R. Bandeira, & C. M. Trentini (Orgs.), Avaliação psicológica da inteligência e da personalidade (cap. 16.3). Porto Alegre: Artmed.",
  N_MORGAN35: "Morgan, C. D., & Murray, H. A. (1935). A method for investigating fantasies: the Thematic Apperception Test. Archives of Neurology and Psychiatry, 34(2), 289–306.",
  N_MURR43: "Murray, H. A. (1943). Thematic Apperception Test: manual. Cambridge, MA: Harvard University Press. (Citado em Lelé, 2018, como 1943/2005; confira a edição.)",
  N_BRELET03: "Brelet-Foulard, F., & Chabert, C. (2003). Nouveau manuel du TAT: approche psychanalytique. Paris: Dunod. (Citado em Lelé, 2018, como 2003/2008; confira a edição.)",
  N_AULAMAP3: "Anhanguera. (2025). Medidas e Avaliação em Psicologia III: Encontro 3 — testes projetivos e expressivos (HTP e TAT) [videoaula]. AVA."
});

[
  {
    id: "av-htp", nome: "HTP — Casa, Árvore, Pessoa (teste gráfico projetivo/expressivo)", ab: "Instrumentos e escalas",
    ind: "Avaliação da personalidade por desenhos: a casa lembra o ambiente e o convívio familiar, a árvore os sentimentos mais profundos e a pessoa a imagem de si e o ajustamento. A partir de 8 anos, aplicação individual.",
    passos: [
      "Antes: confirme que você tem formação, o manual original e o parecer atual no SATEPSI. Faça a entrevista inicial e construa vínculo (rapport); sem isso, não aplique. Se a pessoa tem muito medo de desenhar, considere aplicar o HTP depois de testes mais estruturados.",
      "Ambiente: sala silenciosa, só você e a pessoa, mesa vazia (só a folha da vez, lápis nº 2 e borracha). Material: 3 a 4 folhas A4 brancas, lápis preto nº 2, borracha, caneta e relógio para você, e o protocolo. Não usar régua. Deixe lenço de papel ao alcance, fora da mesa.",
      "Fase 1 (associação, não verbal e quase sem estrutura): peça um desenho por folha, nesta ordem: casa, árvore, pessoa. Opcional, a seu critério: uma pessoa do sexo oposto à desenhada. Dê a instrução breve e geral e NÃO interfira, não converse nem corrija. Anote o tempo, a latência (do pedido ao início), as pausas, rasuras, comentários espontâneos, a posição da folha (e se a pessoa girou) e a postura diante da tarefa.",
      "Fase 2 (inquérito, verbal): depois dos desenhos, pergunte sobre cada um conforme o protocolo do manual; perguntas extras para esclarecer são permitidas. Inclua perguntas como de quem ou de que a figura lembra a pessoa. Não analise o desenho separado do inquérito.",
      "Versão cromática (facultativa): repita a série com giz de cera (ao menos 8 cores) e novo inquérito. Atinge camadas mais profundas, mas exige cuidado com a vulnerabilidade da pessoa.",
      "Interpretação (qualitativa): reúna três fontes: o desenho (atitude, tempo/latência/pausas, proporção, perspectiva, uso da margem, transparências, detalhes presentes/ausentes/enfatizados), o que a pessoa disse no inquérito e o comportamento observado. Analise cada desenho e depois os desenhos como um conjunto.",
      "Leia com cautela e integre: nenhum item sozinho define força ou fraqueza, e a maioria tem mais de um sentido. Relacione com entrevista, história e outros instrumentos. Considere a cultura (exemplo da aula: a chaminé não é comum em casas de várias regiões do Brasil; ausência não significa frieza afetiva).",
      "Registre no prontuário: o que foi pedido, as observações, o relato da pessoa e a hipótese clínica, sem reproduzir o desenho fora do necessário. Guarde o desenho com sigilo."
    ],
    refs: ["N_HTP18", "N_BUCK03", "N_HTP48", "N_AULAMAP3"],
    cuid: "Evidências: o capítulo de Borsa, Lins e Cardoso (2018) aponta falta de estudos de validade, precisão e normas para a população brasileira, e que interpretar itens isolados é pouco confiável. Use como apoio clínico, não como prova ou diagnóstico. Não use a análise de itens de livros populares. Aplicação mais fácil em crianças e adolescentes; adultos podem resistir a desenhar. Tempo típico de 30 a 50 minutos (até 90 em alguns casos, segundo a aula). Confira o status atual no SATEPSI."
  },
  {
    id: "av-tat", nome: "TAT — Teste de Apercepção Temática (projetivo narrativo)", ab: "Instrumentos e escalas",
    ind: "Avaliação da personalidade e do funcionamento psíquico a partir de histórias inventadas diante de cartões com imagens ambíguas. Criado por Morgan e Murray (1935). Aqui, a abordagem da Escola de Paris.",
    passos: [
      "Antes: formação em técnicas projetivas e no método usado, material original do teste e confirmação do parecer atual no SATEPSI. Faça a entrevista inicial (motivo da consulta, demanda), crie ambiente de confiança e aplique de modo individual e em contexto clínico.",
      "Escolha o método. Murray: instrução pede uma história para cada cartão, com começo, meio e fim (o que levou à cena, o que acontece, o desfecho e os sentimentos), com inquérito ao final sobre a origem das ideias. Escola de Paris: material reduzido, uma única sessão e ordem fixa dos cartões, escolhidos conforme sexo e idade (a partir de 6 anos).",
      "Escola de Paris, instrução: “imagine uma história a partir do cartão”, dita uma vez, no início e sem repetir. Entregue um cartão por vez, na ordem. Antes do último cartão (o cartão em branco), dê uma instrução nova, específica para ele.",
      "Não há inquérito por cartão nem pedido de título. Se a pessoa está muito inibida ou mal, pode haver intervenção mínima, avaliando o efeito: ajuda, reforça a defesa ou é sentida como invasão.",
      "Registre ao pé da letra o que a pessoa diz, mais comportamento e emoções. Marque o tempo de forma discreta (sem clima de prova): latência inicial (da entrega até começar a falar), latência durante a narrativa (silêncios) e tempo total do cartão.",
      "Análise (Murray): análise formal (organização, estilo, riqueza) e análise de conteúdo (motivações e traços do herói, forças do ambiente, desenvolvimento e desfecho, relações). Escola de Paris: leitura do protocolo inteiro, com base na teoria psicanalítica, identificando mecanismos de defesa, a organização psíquica e como a pessoa lida com os conflitos que os cartões despertam (diferença de gerações e de sexos).",
      "Integre com entrevista, história e outros instrumentos (a Escola de Paris usa o TAT junto com o Rorschach). O resultado é parcial e relativo ao momento e ao contexto, nunca definitivo."
    ],
    refs: ["N_TAT18", "N_MORGAN35", "N_MURR43", "N_BRELET03", "N_AULAMAP3"],
    cuid: "Interpretação com alta subjetividade: exige treino e supervisão e não tem pontuação objetiva única. Não é teste de inteligência nem de habilidades. Não reproduza cartões ou protocolos fora do material original. Confira o status atual no SATEPSI e use só em contexto clínico individual."
  }
].forEach(t => { const i = TECNICAS.findIndex(x => x.id === t.id); if (i >= 0) TECNICAS.splice(i, 1); TECNICAS.push(t); });

GLOSS.push(
  ["Técnica projetiva", "Avaliação psicológica", "Tarefa pouco estruturada, com estímulos vagos, em que a pessoa projeta modos de perceber e sentir. Não há resposta certa ou errada e as respostas são ilimitadas.", "Contar uma história a partir de uma imagem ambígua (TAT).", ["N_TAT18", "N_AULAMAP3"]],
  ["Técnica expressiva (gráfica)", "Avaliação psicológica", "Baseada no grafismo: a pessoa produz algo (desenho, cópia, pintura), com lápis e papel.", "Desenhar casa, árvore e pessoa (HTP).", ["N_HTP18", "N_AULAMAP3"]],
  ["Apercepção", "Avaliação psicológica", "Dar significado ao que se percebe a partir da experiência anterior; é a base teórica do nome do TAT.", "Duas pessoas veem a mesma imagem e contam histórias diferentes.", ["N_TAT18"]],
  ["Inquérito (HTP)", "Avaliação psicológica", "Fase verbal, depois dos desenhos, em que o psicólogo pergunta sobre o que foi desenhado. A análise não deve separar o desenho do inquérito.", "“De quem essa casa lembra você?”", ["N_HTP18"]],
  ["Latência", "Avaliação psicológica", "Tempo entre o pedido (ou a entrega do cartão) e o início da resposta. Pausas e demora podem indicar conflito ou resistência, sempre para ser conferido com outras informações.", "Demorar muito para começar o desenho da pessoa.", ["N_HTP18", "N_TAT18"]],
  ["Escola de Paris (TAT)", "Avaliação psicológica", "Abordagem do TAT baseada na teoria psicanalítica freudiana, com material reduzido, ordem fixa e foco nos mecanismos de defesa e na organização psíquica.", "Instrução única no início e sem inquérito por cartão.", ["N_TAT18", "N_BRELET03"]]
);
