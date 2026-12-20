# Kit Clínico TCC — Pedidos e andamento

Todos os pedidos feitos até agora, com a situação de cada um.
✅ feito · 🧪 feito, falta testar no seu aparelho · ⏳ falta fazer · 👤 depende de você

## v1 (05/11/2026)
- ✅ Prontuário por paciente: sessões (estrutura J. Beck), conceituação, tríade, RPD, seta descendente, AWARE, risco e plano de segurança, evolução
- ✅ Direcionamento: fases do tratamento, protocolos por demanda, próximo passo sugerido, alertas de risco
- ✅ Base de conhecimento com referências: 9 protocolos, 30 técnicas, 13 fichas para imprimir, página de Ética e CFP
- ✅ Tudo criptografado com senha

## Pedidos de 06/11/2026
- ✅ Botão Salvar visível + Ctrl+S → agora **flutuante embaixo à direita**, longe dos botões de excluir
- ✅ Escalas com explicação curta, ＋ para detalhes técnicos, exemplos e referências
- ✅ Responder lembretes → **caixinha à direita** (Atenção, Verificar, Resolvido, Não é problema, Levar para a sessão, **Outros** com campo de texto)
- ✅ Lista “Para abordar com a paciente” (mesmo estilo enxuto)
- ✅ Tudo registrado: histórico de alterações + lixeira com restaurar
- ✅ Seletor de técnicas com **busca**, **＋ Ver todas**, estilo quadradinho
- ✅ Adicionar técnica nova **com referência científica obrigatória** (fica ⚠ e vira pendência até ter a fonte; a IA sugere o embasamento)
- ✅ Trocar senha + **código de recuperação** (redefinir senha esquecida)
- ✅ Enviar fotos e documentos (criptografados), inclusive câmera do celular
- ✅ Assistente de IA na lateral (Claude), com resumo do paciente opcional; chave guardada dentro do cofre
- 🧪 Gravar a sessão + transcrição ao vivo (com registro de consentimento) + resumo da transcrição pela IA
- ✅ Indicador de salvamento **no meio da barra**: ✓ verde / ✗ vermelho / ⟳ âmbar, discreto; toque para ver os detalhes
- ✅ Excluir com **confirmação dupla** em janelas de posições diferentes (botão de excluir troca de lado)
- 🧪 Funcionar no celular (layout responsivo + app instalável/offline – PWA)
- 🧪 Salvar direto no Google Drive (login com Google), com versões diárias e anexos
- ✅ Lembretes mais limpos: uma linha por lembrete, caixinha à direita, campo de texto só em “Outros”
- ✅ Área **📚 Literatura Científica**: as 81 obras do kit (livros, artigos, diretrizes, normas), busca, “citado em”, link para Google Acadêmico, resumo pela IA, e suas próprias referências com fichamento
- ✅ **⚙ Engrenagem de Configurações**: Google Drive, pasta, senha e recuperação, IA, instalar no celular, tema claro/escuro, tamanho do texto, tempo de bloqueio, supervisor padrão
- ✅ Redundância: aparelho (IndexedDB) + cópia no navegador + versões automáticas + Drive + pasta vinculada + backup completo
- 👤 Publicar o kit num endereço https (GitHub Pages) — necessário para celular e login com Google
- 👤 Criar o “Client ID” do Google (Google Cloud Console), uma vez
- 👤 Criar a chave da API da Anthropic para a IA

## Pedidos de 06/11/2026 (tarde)
- ✅ **📅 Agenda**: atendimentos (ligados ao paciente), supervisão, alertas/prazos; dia, hora, duração; repetir semanal/quinzenal/mensal; visão Mês e Próximos 60 dias; situação de cada atendimento (realizado, faltou, desmarcado, remarcado); “📝 Registrar sessão” direto da agenda; “📅 Agendar” no paciente; próximos compromissos na tela inicial
- ✅ **Avisos escalonados** com o kit aberto: discreto → notificação → alerta piscando com som e vibração, repetindo (1 h → 10 min → 3 min) até tocar em **✓ Lembrei**
- ✅ Levar eventos para a **agenda do celular / Google Agenda** (arquivo .ics com vários alarmes, ou link do Google Agenda) — alarmes tocam mesmo com o kit fechado
- ✅ Correção: mensagem da tela de entrada aparecia espremida
- ⏳ Avisos por **e-mail** com o kit fechado (via Google Apps Script na sua conta Google — só horário e código do paciente)
- ⏳ Avisos por **WhatsApp** (precisa de serviço pago, ex.: API oficial do WhatsApp Business/Twilio)
- ⏳ **Alarme escalonado nativo** no celular mesmo com o kit fechado (exige versão aplicativo/APK)

## Pedidos de 06/11/2026 (noite) — Google para usuários leigos
- 🧪 Client ID do Google já embutido (campo nas Configurações continua, já preenchido)
- 🧪 Login com Google só com permissão `drive.file` (o kit só enxerga os arquivos que ele mesmo criou)
- 🧪 Botão “☁ Entrar com Google” na primeira abertura e em ⚙ Configurações › Drive; ao criar a senha depois de entrar, o backup no Drive já liga sozinho
- 🧪 Backup automático na pasta **“Kit TCC - Backups”** (cofre .tcc criptografado + cópia diária + anexos)
- 🧪 Sessão do Google expirada: renova em silêncio; se não der, faixa fina **“↻ Reconectar Google”** (1 toque); nada se perde, tudo continua salvo no aparelho
- 🧪 Publicado em https://psicotom1983.github.io/kit-tcc/

## Pedidos de 15/11/2026
- 🧪 Segurança: senha protegida com **600 mil** repetições (PBKDF2) nos cofres novos; arquivos e backups antigos continuam abrindo
- 🧪 Celular: menu principal virou **barra fixa embaixo** (ícone + nome curto), ao alcance do polegar; ⚙ fica só no topo
- 🧪 Celular: abas do paciente rolam para o lado e a aba aberta aparece sozinha; botão Salvar subiu para não cobrir o menu
- 🧪 Temas: 16 temas (Consultório claro/escuro, Painel de BI, 51 tons de cinza, Colorido, Psicologia, Neurociência, TCC, Psicanálise, Jung, Comportamental, Humanista, Gestalt, Sistêmica, ACT, DBT) + 12 campanhas do mês + "Tema do mês" automático
- 🧪 Botão **Aa**: A− / A+ / Restaurar, alto contraste, ler botões em voz alta (também na tela de senha)
- 🧪 📓 Caderno: anotações livres e notas de áudio (criptografadas, vão para o Drive, lixeira com restaurar)
- 🧪 🎤 Ditado: botão de microfone em todos os campos de texto grandes (paciente, sessões, registros, caderno)

## Pedidos de 18/11/2026
- 🧪 RPD novo em cartões (6 colunas: Situação, Pensamentos, Emoções, Comportamento, Respostas alternativas, Resultado); evidências a favor/contra escondidas no "＋"; emoções com busca ao digitar (exemplos só de emoções agradáveis, para não induzir); foco na pergunta "o que você diria a alguém que você ama?"; ajuda "emoção ou pensamento?"
- 🧪 Temas Café / Terra (escuro), Café com leite (claro) e Fosco escuro
- 🧪 Primeiro acesso: tela de **Boas-vindas** explicando o básico
- 🧪 Botão **Dicas / Ajuda** (❓ no topo): perguntas sobre o programa e sobre o tema (TCC, clínica)
- 🧪 **Psicoeducação** pronta para usar: "emoção x pensamento" (o RPD já leva a ela)
- 🧪 Visual estilo app de compras: tudo em **quadradinhos com ícones**, espaçados, cores calmas e foscas, menos texto na tela
- 🧪 Folha em branco do RPD (impressão) no novo formato de 6 colunas
- ✅ Versão final: **Termos de uso / contrato de aceite** das condições (telas de Boas-vindas e ❓ Ajuda, com checkbox obrigatório e versão registrada)

## Pedidos de 19/11/2026
- 🧪 Campos de texto (sessão e outros): botão **＋ / −** em cada quadrado; fechado mostra só ~2 linhas, ＋ abre o texto inteiro (crescendo junto com o texto), − volta a encolher
- 🧪 Materiais do estágio viraram 11 técnicas novas (continuum, preocupação produtiva, custos da ansiedade, pizza da responsabilidade, checklist de problemas, assertividade, “dia perfeito”, auto-observação, psicoeducação do pânico, metáforas, baralhos), ligadas aos protocolos

## Pedidos de 19/11/2026 (noite) — bibliografia
- 🧪 Área 🎓 Estudo: 🗂 Estudos de casos (7 casos fictícios didáticos) e 📖 Glossário (termos, técnicas, distorções, com referências)
- 🧪 Técnicas com 💬 Exemplo e 📖 Onde estudar (livro, capítulo e páginas do sumário)
- 🧪 DCC guiado por perguntas; ⬇ puxar situações dos RPDs; 🃏 cartão de enfrentamento para imprimir
- 🧪 Casos parecidos no Direcionamento do paciente
- 🧪 Técnicas de outras áreas: yoga, metas SMART, PDCA, SWOT, 5W2H, matriz de prioridades
- 🧪 Painel extra do glossário (fora do kit): claude.ai/artifact/Y2umJ8VBQf2JHpM9rnz6ay
- 🧪 Lidos: raiva (protocolo novo), ACT (Saban, Tirch), DSM-5-TR (seções nos protocolos), Stahl (glossário de medicamentos), slides (matriz de decisão, GUT, lapso x recaída). 🧪 Minicursos e livros escaneados (sumários por OCR) lidos. Baralhos usados só como referência de uso (produtos com direitos autorais)
- 🧪 Todas as técnicas com 💬 exemplo e/ou 📖 onde estudar (inclui OCR dos livros escaneados e minicursos)
- 🧪 Psicologia Familiar Sistêmica: técnicas, conceitos e glossário (com referências)
- 🧪 Genograma (aba 🌳 Família): ferramenta para montar o genograma do paciente (símbolos padrão, relações) e imprimir

## Pedidos de 22/11/2026
- 🧪 **Página inicial** (tela de entrada do kit) com todos os botões em quadradinhos: Pacientes, Agenda, Protocolos, Técnicas, Caderno, Estudo, Literatura, Ética, Dados, Configurações
- 🧪 Na página inicial: boas-vindas curtas, "o que é o kit" e acesso à Ajuda
- 🧪 **Pesquisa geral** no kit (busca em técnicas, protocolos, glossário, casos e literatura de psicologia)
- 🧪 Topo: trocar o botão **Aa** por dois — **🎨 Temas** (paleta de pintor colorida: temas e estilo) e **♿ Acessibilidade** (tamanho, alto contraste, ler botões)
- 🧪 **Menu lateral flutuante** (computador): sempre visível ao rolar a tela, com botão para recolher/abrir (só ícones quando recolhido)
- 🧪 Estilo Painel BI refeito: todas as telas com indicadores no topo e listas em quadrados (cartões com ícone)
- 🧪 Celular: menu de baixo com Início, Pacientes, Agenda, Protocolos, Técnicas, Caderno e Estudo; Literatura, Ética, Dados e Configurações ficam nos quadradinhos do Início

## Pedidos de 23/11/2026
- 🧪 🎨 Temas: cartões de prévia que dá pra **arrastar** para o lado (deslizar) e escolher tocando, agrupados por categoria
- 🧪 🎨 Temas: botão **✨ Criar/Editar meu tema** (escolher as próprias cores: fundo, cartões, destaque, texto, + foto de fundo) — feito junto com o tema Emoções (29/11)
- 🧪 Sessão: **Resumo da sessão** movido para o topo, logo abaixo da data

## Pedidos de 29/11/2026
- ✅ Tela mais limpa: juntou os botões em 3 — **Técnicas e Protocolos**, **Estudos e Anotações** (Estudo + Caderno) e **Literatura e Ética CFP** — cada um com abas por dentro
- 🧪 Tema **Emoções** (inspirado em Divertidamente) + botão **✨ Criar/Editar meu tema** (🎨 Temas): cores próprias (fundo, cartões, destaque, texto) e foto de fundo opcional, só neste aparelho
- 🧪 **⚙ Configurações → 🔔 Avisos por e-mail/WhatsApp com o kit fechado**: robô grátis (Google Apps Script, código pronto pra copiar/baixar dentro do Kit) que avisa sozinho na hora certa; WhatsApp precisa de Twilio (serviço pago) — ver `avisos.js` e o botão "Ver/copiar o código do robô"
- 🧪 **👤 Acesso do paciente** (aba 🪪 Cadastro): gera link + senha pra paciente preencher check-in curto (humor + o que aconteceu) em `paciente.html`, fora do prontuário; terapeuta importa o arquivo `.ficha` recebido e pode levar pra "Para abordar"
- 👤 **Alarme nativo (APK)**: não dá pra gerar aqui no chat (precisa de Android Studio no seu PC) — guia passo a passo em `ALARME-NATIVO.md`

## Pedidos de 19/12/2026
- 🧪 🎨 Temas: cartões de prévia arrastáveis (deslizar e tocar para escolher)
- 🧪 Sessão: Resumo da sessão movido para logo abaixo da data
- (revisão) Termos de uso / contrato de aceite confirmados como já prontos (sem pendência)

## Ideias para depois
- ⏳ Transcrição de gravações já feitas (sem ser ao vivo) — adiado por enquanto (precisa de um serviço pago de voz-pra-texto, ex.: Whisper)
