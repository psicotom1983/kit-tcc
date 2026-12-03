/* =====================================================================
   Kit Clínico TCC — ABORDAGENS EXTRAS (Behaviorismo)
   Carrega depois de estudo.js. Acrescenta a abordagem, técnicas,
   termos do glossário e referências. Confira edição e páginas na fonte
   antes de citar em trabalhos.
   ===================================================================== */

Object.assign(REF, {
  WOLPE58: "Wolpe, J. (1958). Psychotherapy by reciprocal inhibition. Stanford University Press.",
  WOLPE61: "Wolpe, J. (1961). The systematic desensitization treatment of neuroses. Journal of Nervous and Mental Disease, 132, 189–203.",
  JAC96: "Jacobson, N. S., Dobson, K. S., Truax, P. A., Addis, M. E., Koerner, K., Gollan, J. K., Gortner, E., & Prince, S. E. (1996). A component analysis of cognitive-behavioral treatment for depression. Journal of Consulting and Clinical Psychology, 64(2), 295–304.",
  MAR01: "Martell, C. R., Addis, M. E., & Jacobson, N. S. (2001). Depression in context: Strategies for guided action. W. W. Norton.",
  SPG98: "Spiegler, M. D., & Guevremont, D. C. (1998). Contemporary behavior therapy (3rd ed.). Brooks/Cole. [confirmar edição e página: citado na revisão de Wolpe da Universidade Athabasca]",
  SKI53: "Skinner, B. F. (1953). Science and human behavior. Macmillan.",
  KB72: "Kazdin, A. E., & Bootzin, R. R. (1972). The token economy: An evaluative review. Journal of Applied Behavior Analysis, 5(3), 343–372. [confirmar páginas na fonte]"
});

if (!ABORDAGENS.includes("Behaviorismo")) ABORDAGENS.push("Behaviorismo");

TECNICAS.push(
  { id: "dessens", nome: "Dessensibilização sistemática (exposição gradual com relaxamento)", ab: "Behaviorismo",
    ind: "Fobias específicas e ansiedades ligadas a situações ou objetos claros. Desenvolvida por Wolpe.",
    passos: [
      "Ensine relaxamento antes (ex.: respiração lenta ou relaxamento muscular progressivo)",
      "Monte com o paciente uma hierarquia de situações temidas, de 0 (nenhum medo) a 100 (o maior medo)",
      "Exponha-se, em imaginação, começando pelo item mais leve, sem deixar a ansiedade passar de um nível suportável",
      "Quando o item estiver tranquilo, avance para o próximo degrau da hierarquia",
      "Depois, faça a exposição na vida real (in vivo), que costuma ser mais eficaz que a imaginária",
      "Registre o nível de medo antes e depois de cada etapa"
    ],
    refs: ["WOLPE58", "WOLPE61", "SPG98"] },
  { id: "analfunc", nome: "Análise funcional (ABC: antecedente, comportamento, consequência)", ab: "Behaviorismo",
    ind: "Quando não se sabe por que um padrão se mantém, ou para planejar qualquer intervenção comportamental.",
    passos: [
      "Descreva o comportamento-alvo de forma concreta (o que a pessoa faz, com que frequência, por quanto tempo)",
      "Antecedentes: o que vem antes? Onde, com quem, em que horário, o que pensou ou sentiu?",
      "Consequências: o que acontece logo depois? Alívio, atenção, fuga, ganho ou perda?",
      "Procure a função do comportamento: ele serve para evitar algo, obter algo ou ambos?",
      "Com essa hipótese, planeje mudanças nos antecedentes e nas consequências",
      "Reavalie depois de algumas semanas de registro"
    ],
    refs: ["MAR01", "SKI53"] },
  { id: "reforco", nome: "Reforço positivo e modelagem de comportamentos", ab: "Behaviorismo",
    ind: "Ensinar ou aumentar um comportamento novo, sobretudo em crianças, adolescentes e pessoas com pouca motivação.",
    passos: [
      "Escolha um comportamento-alvo pequeno e observável",
      "Defina uma consequência agradável que venha logo após o comportamento (elogio específico, tempo de atividade preferida, ponto ou ficha)",
      "Comece reforçando aproximações do comportamento final (modelagem), não só o resultado perfeito",
      "Aumente a exigência aos poucos, conforme o comportamento se firma",
      "Evite reforçar comportamentos indesejados sem perceber (ex.: dar atenção só quando a pessoa reclama)"
    ],
    refs: ["SKI53", "MAR01"] },
  { id: "fichas", nome: "Economia de fichas (sistema de pontos)", ab: "Behaviorismo",
    ind: "Contextos com regras claras, como escola, enfermaria e grupos; também como apoio em metas de hábitos.",
    passos: [
      "Defina de 2 a 4 comportamentos-alvo, descritos de forma objetiva",
      "Escolha fichas ou pontos que possam ser trocados por recompensas combinadas antes",
      "Entregue as fichas logo após o comportamento, de forma imediata e consistente",
      "Combine a tabela de trocas e as recompensas com o paciente",
      "Retire as fichas aos poucos, passando para reforço social e autorregulação",
      "Avalie se o comportamento se mantém depois que o sistema acaba"
    ],
    refs: ["KB72", "SKI53"] }
);

GLOSS.push(
  ["Dessensibilização sistemática", "Técnicas", "Exposição gradual a uma hierarquia de situações temidas, combinada a relaxamento.", "Fobias específicas e medos com estímulo claro.", ["WOLPE58", "WOLPE61"]],
  ["Análise funcional", "Conceitos", "Descrição do que acontece antes e depois de um comportamento, para entender o que o mantém.", "Planejar qualquer intervenção comportamental.", ["MAR01"]],
  ["Reforço positivo", "Conceitos", "Consequência agradável que aumenta a chance de o comportamento se repetir.", "Ensinar ou fortalecer comportamentos novos.", ["SKI53"]],
  ["Modelagem", "Técnicas", "Reforço de aproximações sucessivas até chegar ao comportamento final.", "Quando o comportamento-alvo ainda é difícil para a pessoa.", ["SKI53"]],
  ["Economia de fichas", "Técnicas", "Sistema em que pontos ou fichas são trocados por recompensas combinadas antes.", "Contextos com regras claras e metas comportamentais objetivas.", ["KB72"]]
);
