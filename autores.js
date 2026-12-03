/* =====================================================================
   Kit Clínico TCC — AUTORES E HISTÓRIA
   Carrega depois de mindfulness.js. Cada autor tem contribuição,
   explicação científica e técnicas associadas. Confira edição e páginas
   na fonte original antes de citar em trabalhos.
   ===================================================================== */

if (!ABORDAGENS.includes("História e autores")) ABORDAGENS.push("História e autores");

Object.assign(REF, {
  HAYES99: "Hayes, S. C., Strosahl, K., & Wilson, K. G. (1999). Acceptance and commitment therapy: An experiential approach to behavior change. Guilford Press. [2. ed. 2012 disponível]"
});

const AUTORES = [
  { id: "autor-wolpe", nome: "Joseph Wolpe (1915–1997)",
    contrib: "Psiquiatra sul-africano, criou a dessensibilização sistemática com base no condicionamento clássico e na inibição recíproca.",
    expl: "Propôs que uma resposta de ansiedade pode ser substituída por uma resposta incompatível, como o relaxamento, quando o estímulo temido é apresentado aos poucos. Estudos posteriores sugeriram que o componente essencial é a exposição repetida sem consequências negativas.",
    tecs: ["dessens", "rmp"], refs: ["WOLPE58", "WOLPE61", "SPG98"] },
  { id: "autor-skinner", nome: "B. F. Skinner (1904–1990)",
    contrib: "Desenvolveu o condicionamento operante e a análise do comportamento, base da terapia comportamental.",
    expl: "Comportamentos são mantidos ou reduzidos pelas consequências que produzem. Reforço positivo aumenta a frequência de um comportamento; a extinção reduz quando a consequência deixa de ocorrer.",
    tecs: ["analfunc", "reforco", "fichas"], refs: ["SKI53"] },
  { id: "autor-kazdin", nome: "Alan Kazdin e Richard Bootzin",
    contrib: "Revisaram de forma crítica a economia de fichas, uma das técnicas da análise do comportamento aplicada.",
    expl: "Avaliaram quando o sistema de fichas produz mudanças e quando o efeito se mantém depois que o sistema é retirado. A retirada gradual e o reforço social favorecem a manutenção.",
    tecs: ["fichas"], refs: ["KB72"] },
  { id: "autor-jacobson", nome: "Neil Jacobson e colaboradores (1996)",
    contrib: "Fizeram uma análise de componentes da terapia cognitiva para depressão e mostraram que a ativação comportamental, sozinha, teve eficácia comparável ao pacote completo.",
    expl: "Sugere que o núcleo de mudança na depressão está em aumentar a atividade e o contato com reforço, não apenas em modificar pensamentos. A ativação comportamental e a análise funcional passaram a ser tratamentos independentes.",
    tecs: ["ab", "analfunc"], refs: ["JAC96", "MAR01"] },
  { id: "autor-martell", nome: "Martell, Addis e Jacobson (2001)",
    contrib: "Sistematizaram a ativação comportamental como tratamento independente para depressão.",
    expl: "Combinam a análise funcional dos comportamentos de esquiva com o planejamento gradual de atividades prazerosas e de domínio.",
    tecs: ["ab", "analfunc"], refs: ["MAR01"] },
  { id: "autor-hayes", nome: "Steven Hayes, Kirk Strosahl e Kelly Wilson (1999)",
    contrib: "Criaram a Terapia de Aceitação e Compromisso (ACT), com base na teoria das molduras relacionais.",
    expl: "A ACT visa aumentar a flexibilidade psicológica: aceitar experiências internas desconfortáveis, desfundir-se dos pensamentos e agir de acordo com valores. A evidência é crescente, mas o campo segue em desenvolvimento.",
    tecs: ["desfusao", "valores"], refs: ["HAYES99"] },
  { id: "autor-kabat", nome: "Jon Kabat-Zinn",
    contrib: "Fundou em 1979 o programa de redução do estresse com base na atenção plena (MBSR), no Stress Reduction Clinic da University of Massachusetts Medical Center.",
    expl: "Programa de oito semanas que combina meditação, consciência corporal e yoga, para pessoas com dor e estresse. É o modelo de referência de práticas de atenção plena em saúde.",
    tecs: ["mindEscaneamento", "mindAtencaoFocada", "mindAutocompaixao"], refs: ["KZ90", "GOY14"] },
  { id: "autor-segal", nome: "Segal, Williams e Teasdale",
    contrib: "Criaram a terapia cognitiva baseada em atenção plena (MBCT), para prevenir recaída em depressão recorrente.",
    expl: "Ensina a perceber sinais precoces de depressão, como ruminação e piloto automático, e a responder com atenção ao presente em vez de seguir os pensamentos depressivos.",
    tecs: ["mindEspaco3", "mindPilotoAuto"], refs: ["SEG02", "TEA00"] },
  { id: "autor-goyal", nome: "Madhav Goyal e colaboradores (2014)",
    contrib: "Meta-análise de programas de meditação para estresse e bem-estar, publicada no JAMA Internal Medicine.",
    expl: "Encontraram evidência moderada de melhora em ansiedade e dor e efeitos pequenos a moderados em depressão e estresse, com estudos ainda limitados. Quando comparada a tratamentos ativos, a meditação não se mostrou superior.",
    tecs: ["mindAval", "mindAtencaoFocada"], refs: ["GOY14"] },
  { id: "autor-holzel", nome: "Britta Hölzel e colaboradores (2011)",
    contrib: "Propuseram quatro mecanismos da atenção plena: regulação da atenção, consciência corporal, regulação emocional e mudança de perspectiva sobre o eu.",
    expl: "Os mecanismos atuam em conjunto, numa lógica de autorregulação aprimorada. Ajudam a orientar pesquisas futuras e intervenções específicas.",
    tecs: ["mindMonitor", "mindAtencaoFocada"], refs: ["HOL11"] },
  { id: "autor-lehrer", nome: "Paul Lehrer e Richard Gevirtz (2014)",
    contrib: "Explicaram como e por que o biofeedback da variabilidade da frequência cardíaca (HRVB) funciona.",
    expl: "Respirar em ritmo lento, em torno de 6 ciclos por minuto, maximiza a arritmia sinusal respiratória (a frequência cardíaca sobe na inspiração e cai na expiração). O mecanismo mais apoiado é o fortalecimento do equilíbrio do barorreflexo; também foi proposta uma via vagal até áreas frontais do cérebro.",
    tecs: ["respLenta"], refs: ["LEH14"] },
  { id: "autor-gerritsen", nome: "Roderik Gerritsen e Guido Band (2018)",
    contrib: "Propuseram o modelo de estimulação vagal respiratória para explicar práticas contemplativas, como meditação e yoga.",
    expl: "Muitas práticas contemplativas regulam a respiração. Essa regulação estimula o nervo vago e altera o equilíbrio autonômico. É um modelo teórico que ainda precisa de testes diretos.",
    tecs: ["respLenta", "mindAtencaoFocada"], refs: ["GER18"] },
  { id: "autor-zaccaro", nome: "Andrea Zaccaro e colaboradores (2018)",
    contrib: "Revisão sistemática sobre correlatos psicofisiológicos da respiração lenta (abaixo de 10 respirações por minuto).",
    expl: "Respiração lenta aumenta a variabilidade da frequência cardíaca e a atividade parassimpática, muda atividade do sistema nervoso central (EEG, com aumento de alfa e redução de teta) e reduz sintomas de ativação, ansiedade e raiva em pessoas saudáveis.",
    tecs: ["respLenta", "suspiro"], refs: ["ZAC18"] },
  { id: "autor-balban", nome: "Balban, Spiegel, Huberman e colaboradores (2023)",
    contrib: "Estudo remoto e randomizado comparando três exercícios de respiração de 5 minutos com meditação mindfulness por um mês.",
    expl: "O suspiro cíclico, com expiração longa, aumentou mais o humor e reduziu mais a frequência respiratória do que a meditação. A ansiedade diminuiu nos dois grupos.",
    tecs: ["suspiro", "quadrada"], refs: ["BAL23"] },
  { id: "autor-meuret", nome: "Alicia Meuret, Thomas Ritz, Walton Roth e colaboradores",
    contrib: "Desenvolveram o treino respiratório assistido por capnometria (CART) para pânico.",
    expl: "Pacientes com pânico costumam ter pCO2 baixo (hipocapnia). O treino com feedback do CO2 expirado tentou corrigir a respiração, e a redução do pânico acompanhou a correção. Estudos posteriores testaram a especificidade desse efeito.",
    tecs: ["treinoCO2"], refs: ["MEU08", "MEU11"] },
  { id: "autor-kim", nome: "Sunyoung Kim, Eileen Wollburg e Walton Roth (2012)",
    contrib: "Ensaio randomizado que comparou treinos para aumentar e para diminuir o CO2 expirado no pânico.",
    expl: "Ambos os treinos reduziram a gravidade do pânico, com efeitos mantidos em 6 meses. O mecanismo ainda não está definido: crenças, exposição às sensações e atenção à respiração lenta podem ser os fatores ativos.",
    tecs: ["treinoCO2"], refs: ["KIM12"] },
  { id: "autor-ley", nome: "Ronald Ley (1985)",
    contrib: "Propôs a teoria da hiperventilação para o ataque de pânico.",
    expl: "Hiperventilação reduz CO2 e provoca sintomas como tontura e falta de ar, que podem ser interpretados como perigo e alimentar o pânico. Essa ideia orientou os treinos respiratórios e segue em debate.",
    tecs: ["treinoCO2"], refs: ["LEY85"] },
  { id: "autor-klein", nome: "Donald Klein (1993)",
    contrib: "Propôs a hipótese do alarme de sufocação, que explica crises de pânico como falsos alarmes de falta de ar.",
    expl: "Um sistema de alarme de sufocação dispara sem perigo real, e a sensação de falta de ar é então interpretada como ameaça. Ajuda a explicar por que a respiração é foco do tratamento do pânico.",
    tecs: ["treinoCO2", "neuro"], refs: ["KLE93"] }
];

TECNICAS.push(...AUTORES.map(a => ({
  id: a.id, nome: "Autor: " + a.nome, ab: "História e autores",
  ind: a.contrib,
  passos: ["Contribuição: " + a.contrib, "Explicação científica: " + a.expl, "Técnicas relacionadas: " + a.tecs.join(", ")],
  refs: a.refs
})));
