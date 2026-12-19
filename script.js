(() => {
  // 1. Conteúdo completo do curso (8 Módulos x 3 Aulas aprofundadas)
  const COURSE_MODULES = [
    {
      id: 1,
      badge: 'Módulo 01',
      title: 'Neurobiologia Profunda do TDAH',
      time: 'Leitura: 15 min',
      lessons: [
        {
          tab: 'Aula 1.1: O Cérebro TDAH',
          title: 'Como funciona o córtex pré-frontal no TDAH',
          paragraphs: [
            'Para compreender o Transtorno de Déficit de Atenção e Hiperatividade de forma madura, precisamos abandonar a ideia moral de "preguiça" ou "falta de força de vontade" e olhar para a neurobiologia. O cérebro com TDAH apresenta diferenças mensuráveis na maturação e no funcionamento de redes neurais ligadas ao autocontrole e ao planejamento, especialmente no córtex pré-frontal.',
            'O córtex pré-frontal funciona como o maestro de uma orquestra: ele decide o que merece atenção agora, o que deve ser ignorado, qual é a ordem das etapas de um projeto e quando é preciso frear um impulso. No TDAH, a comunicação química nesse maestro ocorre com menor eficiência, exigindo muito mais esforço para manter a estabilidade em tarefas sem recompensa imediata.',
            'Estudos com ressonância magnética funcional mostram ainda uma diferença na relação entre duas grandes redes cerebrais: a Rede Executiva Central (ativa quando estamos focados em uma tarefa) e a Rede de Modo Padrão (ativa quando divagamos). Em cérebros neurotípicos, quando uma liga, a outra desliga. No TDAH, a Rede de Modo Padrão tende a continuar enviando pensamentos paralelos mesmo durante tarefas que exigem concentração.'
          ],
          bullets: [
            'O córtex pré-frontal coordena planejamento, foco, memória de trabalho e freio de impulsos.',
            'A Rede de Modo Padrão explica os devaneios involuntários durante leituras ou reuniões.',
            'O esforço mental gasto por uma pessoa com TDAH para fazer tarefas simples costuma ser muito maior.'
          ],
          callout: {
            title: '💡 Ponto-chave da aula',
            text: 'O TDAH não é um problema de saber o que fazer; é um problema de conseguir executar o que já se sabe no momento necessário.'
          },
          exercise: {
            title: '📝 Exercício prático 1.1',
            text: 'Durante os próximos 2 dias, observe sem se julgar em quais momentos sua mente "foge" mais fácil (ex: tarefas repetitivas, ambientes silenciosos demais ou excesso de abas abertas). Anote 3 padrões.'
          }
        },
        {
          tab: 'Aula 1.2: Dopamina e Motivação',
          title: 'Dopamina, noradrenalina e o sistema de recompensa',
          paragraphs: [
            'Dois neurotransmissores são centrais no TDAH: a dopamina (ligada à motivação, antecipação de recompensa e início da ação) e a noradrenalina (ligada ao estado de alerta e vigilância). No cérebro TDAH, a sinalização dopaminérgica diante de tarefas cotidianas é mais baixa ou menos estável.',
            'Isso gera uma consequência prática enorme: cérebros neurotípicos conseguem iniciar uma tarefa chata pensando na recompensa futura ("vou estudar hoje porque a prova é mês que vem"). Já o cérebro com TDAH tem um sistema de recompensa orientado para o presente — se o retorno está distante, não há sinal químico suficiente para vencer a inércia inicial.',
            'É por isso que o cérebro com TDAH responde ao sistema de motivação baseado em interesse (PINU): Paixão, Interesse, Novidade e Urgência. Quando o prazo está a duas horas de acabar, a adrenalina e a urgência compensam temporariamente a baixa dopamina, e a pessoa finalmente consegue produzir.'
          ],
          bullets: [
            'Dopamina não é só prazer: ela é o combustível químico que permite começar e sustentar ações.',
            'Recompensas distantes no tempo têm pouco efeito motivacional no TDAH.',
            'Criar micro-recompensas imediatas ajuda a "hackear" o início de tarefas difíceis.'
          ],
          callout: {
            title: '💡 Na prática',
            text: 'Em vez de esperar a motivação chegar para começar, crie um gatilho de 5 minutos: diga a si mesmo que só precisa abrir o arquivo e fazer a primeira linha.'
          },
          exercise: {
            title: '📝 Exercício prático 1.2',
            text: 'Escolha uma tarefa que você está adiando há dias. Quebre-a em um primeiro passo ridiculamente pequeno (menos de 3 minutos) e associe a uma recompensa imediata logo após concluir.'
          }
        },
        {
          tab: 'Aula 1.3: Hiperfoco',
          title: 'O paradoxo do hiperfoco: potência e armadilha',
          paragraphs: [
            'Muita gente duvida do diagnóstico quando vê alguém com TDAH passar seis horas seguidas editando um vídeo, jogando, programando ou pesquisando um assunto aleatório sem sequer lembrar de beber água. Esse fenômeno é o hiperfoco.',
            'O hiperfoco acontece porque a atenção no TDAH não é fraca — ela é mal regulada. Quando uma atividade oferece estímulo contínuo, feedback rápido ou alto interesse, o cérebro trava nela e tem extrema dificuldade para desengatar, mesmo quando existem compromissos urgentes esperando.',
            'Aprender a lidar com o hiperfoco significa canalizá-lo para projetos importantes e, ao mesmo tempo, criar alarmes externos físicos para evitar esquecer de comer, dormir ou sair de casa na hora certa.'
          ],
          bullets: [
            'Hiperfoco não contradiz o TDAH; ele confirma a dificuldade de regular a atenção.',
            'Sem pausas programadas, o hiperfoco pode levar à exaustão física no dia seguinte.',
            'Use alarmes fora do alcance da mão para interromper sessões longas.'
          ],
          callout: {
            title: '💡 Atenção ao sono',
            text: 'O hiperfoco noturno é um dos maiores ladrões de sono no TDAH adulto. Defina um alarme de "desligamento" 45 minutos antes de dormir.'
          },
          exercise: {
            title: '📝 Exercício prático 1.3',
            text: 'Liste 2 atividades em que você costuma entrar em hiperfoco e crie uma regra de proteção (ex: alarme sonoro para beber água e encerrar o bloco).'
          }
        }
      ]
    },
    {
      id: 2,
      badge: 'Módulo 02',
      title: 'Diagnóstico, Subtipos e Mascaramento',
      time: 'Leitura: 14 min',
      lessons: [
        {
          tab: 'Aula 2.1: Critérios Clínicos',
          title: 'Como é feito um diagnóstico sério de TDAH',
          paragraphs: [
            'O diagnóstico de TDAH segue critérios médicos internacionais (como o DSM-5-TR e a CID-11) e exige uma investigação cuidadosa da história de vida. Não basta marcar um questionário rápido na internet: o especialista avalia se os sintomas começaram na infância (antes dos 12 anos), se ocorrem em mais de um ambiente (casa, trabalho, escola) e se causam prejuízo real.',
            'Muitos adultos chegam ao consultório dizendo: "Mas eu nunca fui reprovado na escola". Porém, ao olhar mais de perto, percebe-se que estudavam sempre na madrugada anterior à prova, perdiam materiais, esqueciam trabalhos e viviam sob enorme estresse para manter as notas.',
            'Durante a avaliação, o profissional também investiga condições que imitam o TDAH — como privação crônica de sono, apneia, hipotireoidismo, deficiência de vitaminas, depressão, transtorno de ansiedade generalizada ou trauma.'
          ],
          bullets: [
            'Histórico desde a infância é critério fundamental, mesmo quando o diagnóstico ocorre aos 30 ou 40 anos.',
            'A avaliação neuropsicológica pode complementar a investigação clínica.',
            'Descartar causas clínicas e emocionais semelhantes evita diagnósticos apressados.'
          ],
          callout: {
            title: '💡 Preparando a consulta',
            text: 'Antes de ir ao médico, anote exemplos concretos de infância e vida adulta: boletins antigos, relatos de familiares e situações recentes no trabalho.'
          },
          exercise: {
            title: '📝 Exercício prático 2.1',
            text: 'Escreva uma linha do tempo simples com 3 lembranças da sua infância/adolescência ligadas a atenção, organização ou impulsividade.'
          }
        },
        {
          tab: 'Aula 2.2: TDAH em Mulheres',
          title: 'O TDAH invisível: mulheres e mascaramento (masking)',
          paragraphs: [
            'Historicamente, o TDAH foi estudado sobretudo em meninos agitados na sala de aula. Como muitas meninas apresentam o perfil predominantemente desatento — quietas, sonhadoras, tentando agradar professores e colegas — elas passaram décadas sem diagnóstico.',
            'Para esconder a desorganização interna, muitas mulheres desenvolvem o "masking" (mascaramento): passam horas extras revisando tarefas por medo de errar, anotam tudo obsessivamente, assumem perfeccionismo rígido e chegam ao fim do dia emocionalmente esgotadas.',
            'Não é raro que mulheres recebam primeiro diagnósticos de ansiedade ou depressão e só descubram o TDAH na vida adulta, muitas vezes após a maternidade, quando as demandas de gestão da casa e do trabalho aumentam e os mecanismos de compensação entram em colapso.'
          ],
          bullets: [
            'Perfeccionismo exaustivo pode ser uma estratégia de compensação para esconder falhas de memória.',
            'Flutuações hormonais (TPM, pós-parto, perimenopausa) podem intensificar sintomas de desatenção.',
            'Reconhecer o masking reduz a sensação de ser uma "fraude".'
          ],
          callout: {
            title: '💡 Alerta de saúde',
            text: 'Se você precisa de esforço triplo para parecer organizada por fora enquanto se sente em caos por dentro, vale investigar com um especialista.'
          },
          exercise: {
            title: '📝 Exercício prático 2.2',
            text: 'Identifique uma área da sua vida onde você usa perfeccionismo para esconder o medo de esquecer ou errar. Como seria torná-la 20% mais simples?'
          }
        },
        {
          tab: 'Aula 2.3: Comorbidades',
          title: 'TDAH raramente anda sozinho: comorbidades comuns',
          paragraphs: [
            'Na prática clínica, a maioria das pessoas com TDAH apresenta pelo menos uma condição associada (comorbidade). As mais frequentes são transtornos de ansiedade, depressão, distúrbios do sono, transtorno obsessivo-compulsivo, dislexia e traços do espectro autista (TEA).',
            'Entender essa sobreposição é essencial porque tratar apenas a ansiedade sem enxergar o TDAH de base faz a pessoa continuar sofrendo com desorganização; e tratar só o TDAH ignorando uma depressão grave também não resolve o sofrimento.',
            'A boa notícia é que, quando o TDAH é finalmente compreendido e tratado, muitos quadros de ansiedade diminuem naturalmente porque a pessoa deixa de viver apagando incêndios todos os dias.'
          ],
          bullets: [
            'Ansiedade pode surgir como consequência direta de anos de atrasos e esquecimentos.',
            'Privação de sono agrava drasticamente a desatenção no dia seguinte.',
            'Avaliação completa considera o ser humano inteiro, não um sintoma isolado.'
          ],
          callout: {
            title: '💡 Visão integrada',
            text: 'Cuidar do sono, do estresse e da saúde mental global é parte inseparável do manejo do TDAH.'
          },
          exercise: {
            title: '📝 Exercício prático 2.3',
            text: 'Avalie suas últimas 7 noites de sono. Quantas horas você dormiu em média e como sua atenção se comportou nos dias de sono curto?'
          }
        }
      ]
    },
    {
      id: 3,
      badge: 'Módulo 03',
      title: 'Funções Executivas, Tempo e Organização',
      time: 'Leitura: 16 min',
      lessons: [
        {
          tab: 'Aula 3.1: Cegueira Temporal',
          title: 'Tornando o tempo visível para vencer atrasos',
          paragraphs: [
            'Pesquisadores descrevem o TDAH como uma forma de "cegueira temporal" (time blindness). Isso significa que o cérebro tem dificuldade em sentir a passagem do tempo de forma intuitiva. Para muitas pessoas com TDAH, existem apenas duas categorias temporais: "Agora" e "Não agora".',
            'Quando um compromisso é daqui a 40 minutos, o cérebro trata como "não agora" e decide começar mais uma atividade — até faltar 5 minutos para sair. A solução não é tentar "ter mais noção de tempo" de cabeça, mas externalizar o tempo no ambiente.',
            'Relógios analógicos visíveis em vários cômodos, timers regressivos (como o Time Timer), alarmes com nomes específicos ("Hora de calçar o tênis") e adicionar sempre uma margem de segurança de 25% no tempo calculado transformam a relação com horários.'
          ],
          bullets: [
            'Relógios analógicos mostram visualmente o espaço de tempo que resta.',
            'Sempre cronometre tarefas rotineiras (banho, café, deslocamento) uma vez para saber o tempo real.',
            'Use alarme para a hora de se preparar, não apenas para a hora de sair.'
          ],
          callout: {
            title: '💡 Regra da margem real',
            text: 'Se você acha que uma tarefa leva 30 minutos, agende 45 minutos. O otimismo temporal é uma armadilha clássica.'
          },
          exercise: {
            title: '📝 Exercício prático 3.1',
            text: 'Hoje, cronometre exatamente quanto tempo você leva do momento em que acorda até estar pronto para sair. Compare com o tempo que você achava que levava.'
          }
        },
        {
          tab: 'Aula 3.2: Memória Externa',
          title: 'Sistemas de organização que não dependem de memória',
          paragraphs: [
            'O maior erro de quem tem TDAH ao tentar se organizar é adotar sistemas complexos demais — agendas com cinco cores, aplicativos cheios de abas e regras rígidas. Na primeira semana difícil, o sistema é abandonado e vem a culpa.',
            'Um bom sistema para TDAH precisa ter baixíssimo atrito: "se não está à vista, não existe". Chaves devem ter um gancho bem ao lado da porta; remédios ficam próximos à escova de dentes ou à garrafa de água; contas devem estar em débito automático ou com lembrete recorrente.',
            'Em vez de tentar lembrar de tudo na cabeça, adote um único ponto de captura (um bloquinho de bolso ou um aplicativo simples de notas) e revise suas 3 prioridades reais logo pela manhã.'
          ],
          bullets: [
            'Regra dos 3: escolha no máximo 3 tarefas essenciais por dia.',
            'Deixe objetos importantes no "caminho natural" da sua rotina.',
            'Organização visual (caixas transparentes, etiquetas grandes) funciona melhor que gavetas fechadas.'
          ],
          callout: {
            title: '💡 Menos é mais',
            text: 'Um sistema feio e simples que você usa todo dia vale infinitamente mais do que um aplicativo lindo que você abandona em 4 dias.'
          },
          exercise: {
            title: '📝 Exercício prático 3.2',
            text: 'Escolha 1 objeto que você perde com frequência (chaves, óculos, carteira) e crie um "lugar fixo obrigatório" visível para ele hoje mesmo.'
          }
        },
        {
          tab: 'Aula 3.3: Paralisia da Tarefa',
          title: 'Como destravar quando você não consegue começar',
          paragraphs: [
            'A paralisia da tarefa acontece quando o cérebro enxerga um projeto grande como uma montanha sem trilha ("arrumar a casa", "fazer o relatório", "estudar para o concurso"). Diante da sensação de sobrecarga, o sistema nervoso congela e a pessoa vai para o celular buscar alívio rápido.',
            'Para destravar, você precisa reduzir o tamanho da tarefa até que ela não cause ameaça: em vez de "limpar o quarto", defina "juntar 5 peças de roupa". Em vez de "escrever o trabalho", defina "abrir o documento e escrever 3 tópicos ruins".',
            'Outra ferramenta poderosa é o Body Doubling (dupla de foco): trabalhar em silêncio ao lado de um amigo, familiar ou em chamadas de estudo online. A simples presença de outra pessoa ancoreia o foco e reduz a fuga.'
          ],
          bullets: [
            'Quebre tarefas gigantes em micro-ações físicas concretas.',
            'Permita-se fazer um "rascunho feio" inicial para vencer o perfeccionismo.',
            'Use música instrumental sem letra ou ruído marrom para criar um túnel de foco.'
          ],
          callout: {
            title: '💡 Regra dos 10 minutos',
            text: 'Combine com você mesmo: "Vou fazer isso por apenas 10 minutos. Se depois disso eu quiser parar, posso parar." Na maioria das vezes, depois de vencer o atrito inicial, você continua.'
          },
          exercise: {
            title: '📝 Exercício prático 3.3',
            text: 'Pegue a tarefa mais travada da sua semana e escreva os primeiros 3 micro-passos físicos necessários para iniciá-la.'
          }
        }
      ]
    },
    {
      id: 4,
      badge: 'Módulo 04',
      title: 'Regulação Emocional e Autoestima',
      time: 'Leitura: 13 min',
      lessons: [
        {
          tab: 'Aula 4.1: Tempestades Emocionais',
          title: 'Por que as emoções parecem mais intensas no TDAH',
          paragraphs: [
            'Embora os manuais antigos focassem apenas em atenção e agitação, hoje sabemos que a desregulação emocional é uma das partes mais desgastantes do TDAH. Pequenas frustrações — como um trânsito inesperado, uma mudança de planos ou uma crítica no trabalho — podem desencadear raiva, choro ou desânimo desproporcionais em segundos.',
            'Isso ocorre porque o mesmo sistema pré-frontal que filtra distrações também modera a intensidade das respostas emocionais vindas da amígdala cerebral. Quando o filtro está cansado (por estresse ou falta de sono), a emoção chega sem amortecedor.',
            'A boa notícia é que emoções no TDAH costumam subir rápido, mas também passam rápido se não forem alimentadas por decisões impulsivas no calor do momento.'
          ],
          bullets: [
            'Sentir intenso não significa fraqueza; é menor filtragem emocional inicial.',
            'Fome, cansaço e excesso de estímulos sonoros reduzem drasticamente a paciência.',
            'Criar uma pausa física antes de responder evita arrependimentos.'
          ],
          callout: {
            title: '💡 Técnica do Termômetro',
            text: 'Ao sentir a onda emocional subir, diga: "Estou no calor do momento, respondo em 15 minutos". Beba água fria e mude de ambiente.'
          },
          exercise: {
            title: '📝 Exercício prático 4.1',
            text: 'Crie uma frase pronta de pausa para usar em discussões ou mensagens difíceis (ex: "Preciso pensar nisso com calma, te respondo mais tarde").'
          }
        },
        {
          tab: 'Aula 4.2: Sensibilidade à Rejeição',
          title: 'Disforia Sensível à Rejeição (RSD) e relacionamentos',
          paragraphs: [
            'Muitas pessoas com TDAH relatam uma dor emocional quase física diante da percepção de crítica, rejeição ou desapontamento de alguém importante — fenômeno frequentemente chamado de Disforia Sensível à Rejeição (RSD).',
            'Uma resposta curta no WhatsApp ("Ok.") ou um pedido de ajuste no trabalho pode ser interpretado imediatamente pelo cérebro como "eles não gostam mais de mim" ou "eu estraguei tudo". Para se proteger dessa dor, algumas pessoas evitam tentar coisas novas; outras tentam agradar a todos o tempo todo.',
            'Aprender a checar os fatos antes de concluir ("isso é um fato concreto ou uma interpretação do meu medo?") ajuda a acalmar o alarme interno e melhora profundamente os relacionamentos.'
          ],
          bullets: [
            'Diferencie crítica pontual a uma tarefa de rejeição pessoal.',
            'Comunique suas necessidades de clareza a pessoas próximas.',
            'Perguntar com calma ("ficou tudo bem?") evita dias de ruminação mental.'
          ],
          callout: {
            title: '💡 Diálogo saudável',
            text: 'Explicar para parceiros e amigos que você esquece coisas não por desinteresse, mas por memória de trabalho, reduz mágoas dos dois lados.'
          },
          exercise: {
            title: '📝 Exercício prático 4.2',
            text: 'Na próxima vez que interpretar um silêncio ou resposta curta como rejeição, escreva 2 explicações alternativas neutras para a situação.'
          }
        },
        {
          tab: 'Aula 4.3: Reconstruindo a Autoestima',
          title: 'Superando a culpa acumulada ao longo dos anos',
          paragraphs: [
            'Crianças e adultos com TDAH recebem, ao longo da vida, milhares de mensagens negativas a mais do que seus pares: "preste atenção", "você tem potencial mas não se esforça", "de novo esqueceu?". Com o tempo, essas vozes externas viram um crítico interno implacável.',
            'Receber informações corretas sobre o TDAH costuma trazer um alívio enorme — e às vezes um luto pelo tempo perdido. Faz parte do processo acolher sua história com compaixão, entendendo que você sobreviveu até aqui usando as ferramentas que tinha.',
            'Autoestima sustentável no TDAH não vem de virar uma pessoa perfeitamente linear, mas de conhecer seus pontos fortes (criatividade, empatia, pensamento rápido em crises, entusiasmo) e montar apoios para suas vulnerabilidades.'
          ],
          bullets: [
            'Substitua "eu sou um desastre" por "esse método não funcionou para o meu cérebro".',
            'Celebre pequenas vitórias diárias (pagar uma conta, responder um e-mail).',
            'Valorize ambientes e projetos que aproveitam sua criatividade e energia.'
          ],
          callout: {
            title: '💡 Autocompaixão prática',
            text: 'Fale com você mesmo como falaria com um amigo querido que está tentando melhorar com um cérebro neurodivergente.'
          },
          exercise: {
            title: '📝 Exercício prático 4.3',
            text: 'Liste 3 qualidades genuínas suas que têm relação direta com sua forma criativa, intensa ou empática de enxergar o mundo.'
          }
        }
      ]
    },
    {
      id: 5,
      badge: 'Módulo 05',
      title: 'TDAH na Escola e nos Estudos',
      time: 'Leitura: 14 min',
      lessons: [
        {
          tab: 'Aula 5.1: Sala de Aula',
          title: 'Adaptações escolares que realmente ajudam',
          paragraphs: [
            'Em sala de aula, o aluno com TDAH frequentemente sofre por passar horas sentado ouvindo explicações passivas. Pequenas adaptações pedagógicas fazem uma diferença gigantesca sem prejudicar o restante da turma.',
            'Sentar próximo ao professor (longe de janelas e corredores movimentados), receber instruções em etapas curtas e por escrito, ter tempo adicional em avaliações e poder fazer pequenas pausas motoras (como ajudar a entregar folhas) reduzem a agitação e melhoram a aprendizagem.',
            'A punição constante — como retirar o recreio — costuma piorar o comportamento, pois o recreio é justamente o momento em que a criança descarrega energia para conseguir focar no bloco seguinte.'
          ],
          bullets: [
            'Instruções visuais e diretas são mais eficazes que longos discursos verbais.',
            'Avaliações com enunciados curtos evitam erros por desatenção na leitura.',
            'Parceria respeitosa entre família e escola é essencial para o sucesso.'
          ],
          callout: {
            title: '💡 Para professores e pais',
            text: 'Reforçar imediatamente o acerto e o esforço funciona muito melhor do que apontar apenas os erros no fim do bimestre.'
          },
          exercise: {
            title: '📝 Exercício prático 5.1',
            text: 'Se você apoia um estudante com TDAH, liste 2 adaptações simples para conversar com a coordenação pedagógica.'
          }
        },
        {
          tab: 'Aula 5.2: Métodos de Estudo',
          title: 'Estudo ativo para cérebros que se dispersam rápido',
          paragraphs: [
            'Ler um livro ou apostila passivamente por duas horas é quase impossível para quem tem TDAH: os olhos passam pelas linhas enquanto a mente viaja. Para manter a dopamina e a atenção ativas, o estudo precisa ser interativo.',
            'Substitua a leitura passiva por estudo ativo: leia um bloco curto de 10 a 15 minutos, feche o material e tente explicar em voz alta para si mesmo o que acabou de entender; resolva questões logo em seguida; use mapas mentais coloridos e flashcards.',
            'Alterne matérias ou formatos (vídeo curto, resumo escrito, áudio, resolução de exercícios) em blocos de 20 a 25 minutos com pausas curtas de movimento.'
          ],
          bullets: [
            'Explique a matéria em voz alta como se estivesse dando aula.',
            'Questões práticas geram feedback imediato e mantêm o cérebro engajado.',
            'Evite estudar na cama — associe um local específico ao modo de foco.'
          ],
          callout: {
            title: '💡 Leitura guiada',
            text: 'Use uma régua, marcador ou o dedo para acompanhar as linhas durante a leitura. Isso reduz saltos visuais e reler a mesma frase.'
          },
          exercise: {
            title: '📝 Exercício prático 5.2',
            text: 'Faça hoje um bloco de 20 minutos de estudo ativo usando o método: 10 min de leitura + 5 min explicando em voz alta + 5 min de questões.'
          }
        },
        {
          tab: 'Aula 5.3: Provas e Concursos',
          title: 'Estratégias para o dia da prova sem erros bobos',
          paragraphs: [
            'É clássico no TDAH errar questões fáceis na prova por pular a palavra "INCORRETA" ou "EXCETO" no enunciado, ou perder o controle do tempo e ter que chutar o final do cartão-resposta.',
            'Treine um ritual mecânico de leitura: sublinhe ou circule palavras negativas e comandos principais da questão antes de olhar as alternativas. Faça uma primeira passagem resolvendo apenas as questões rápidas e deixe as longas marcadas para a segunda rodada.',
            'Reserve os últimos 15 minutos exclusivamente para passar o gabarito com calma, conferindo linha por linha.'
          ],
          bullets: [
            'Circule palavras-chave ("não", "exceto", "sempre") nos enunciados.',
            'Resolva primeiro o que você domina para ganhar confiança e tempo.',
            'Simule o tempo real da prova antes do dia oficial.'
          ],
          callout: {
            title: '💡 Controle de ritmo',
            text: 'Divida a prova em blocos de 15 questões e confira o relógio apenas ao fim de cada bloco para não gerar ansiedade.'
          },
          exercise: {
            title: '📝 Exercício prático 5.3',
            text: 'No seu próximo simulado ou lista de exercícios, aplique a técnica de circular a palavra principal de cada pergunta antes de responder.'
          }
        }
      ]
    },
    {
      id: 6,
      badge: 'Módulo 06',
      title: 'TDAH no Trabalho, Carreira e Finanças',
      time: 'Leitura: 14 min',
      lessons: [
        {
          tab: 'Aula 6.1: Ambiente Profissional',
          title: 'Produtividade sustentável sem chegar ao burnout',
          paragraphs: [
            'No ambiente corporativo, pessoas com TDAH costumam brilhar em crises, brainstorming, atendimento dinâmico e projetos criativos, mas sofrem em reuniões longas sem pauta, preenchimento de planilhas repetitivas e e-mails acumulados.',
            'Peça combinados claros por escrito após reuniões ("só para confirmar, o prazo é sexta às 17h e os dois itens prioritários são X e Y?"). Use fones com cancelamento de ruído em escritórios abertos e bloqueie horários na agenda como se fossem reuniões para conseguir produzir sem interrupções.',
            'Evite dizer "sim" para tudo no impulso. Antes de aceitar uma nova demanda, olhe sua lista real da semana.'
          ],
          bullets: [
            'Confirme combinados verbais por mensagem ou e-mail curto.',
            'Agrupe tarefas administrativas chatas em um único bloco semanal.',
            'Proteja sua energia evitando múltiplas trocas de contexto ao mesmo tempo.'
          ],
          callout: {
            title: '💡 Comunicação no trabalho',
            text: 'Você não precisa expor seu diagnóstico se não quiser; pode simplesmente dizer: "Eu trabalho muito melhor quando recebo as prioridades por escrito".'
          },
          exercise: {
            title: '📝 Exercício prático 6.1',
            text: 'Bloqueie hoje na sua agenda um período de 60 minutos com notificações desligadas para avançar em uma tarefa estratégica.'
          }
        },
        {
          tab: 'Aula 6.2: Escolha de Carreira',
          title: 'Encontrando trabalhos alinhados ao seu cérebro',
          paragraphs: [
            'Embora qualquer pessoa com TDAH possa atuar em qualquer profissão com as adaptações certas, alguns ambientes exigem menos esforço de compensação. Carreiras com variedade, contato humano, movimento, resolução de problemas reais e metas de curto prazo costumam gerar mais engajamento natural.',
            'Por outro lado, funções altamente burocráticas, isoladas e com prazos anuais abstratos tendem a drenar a energia mais rápido — exigindo sistemas externos mais fortes.',
            'Observar em que tipo de problema você perde a noção do tempo trabalhando é uma bússola valiosa para orientar sua carreira.'
          ],
          bullets: [
            'Variedade e autonomia costumam ser grandes aliados da motivação.',
            'Feedback rápido ajuda o cérebro a manter o senso de progresso.',
            'Adapte o ambiente antes de achar que precisa mudar de área todo ano.'
          ],
          callout: {
            title: '💡 Autoconhecimento profissional',
            text: 'Pergunte-se: "Eu gosto da área em si ou só estou entediado com a parte repetitiva dela?"'
          },
          exercise: {
            title: '📝 Exercício prático 6.2',
            text: 'Anote 3 atividades do seu trabalho que te dão energia e 3 que drenam sua energia. Pense em como automatizar ou delegar uma das drenantes.'
          }
        },
        {
          tab: 'Aula 6.3: Finanças e Impulsividade',
          title: 'Protegendo o dinheiro contra compras por impulso e esquecimentos',
          paragraphs: [
            'A vida financeira é uma das áreas mais sensíveis no TDAH adulto: boletos esquecidos geram juros desnecessários, assinaturas esquecidas continuam cobrando no cartão e compras por impulso funcionam como busca rápida de dopamina em dias estressantes.',
            'A solução não é força de vontade na frente da loja online, mas barreiras de atrito: não deixe o cartão salvo em sites de compra, ative débito automático para contas fixas, crie uma regra de esperar 48 horas antes de qualquer compra não essencial e separe o dinheiro de metas em uma conta diferente da conta do dia a dia.',
            'Faça uma revisão financeira curta de 15 minutos toda segunda-feira com um café ou música agradável para não deixar virar um monstro acumulado.'
          ],
          bullets: [
            'Remova dados do cartão salvos em aplicativos e navegadores.',
            'Regra das 48h: salve no carrinho e só decida dois dias depois.',
            'Automatize contas fixas para eliminar multas por esquecimento.'
          ],
          callout: {
            title: '💡 Dopamina sem gastar',
            text: 'Antes de comprar algo tarde da noite, pergunte: "Eu preciso disso ou estou cansado e buscando alívio?"'
          },
          exercise: {
            title: '📝 Exercício prático 6.3',
            text: 'Abra seu extrato do último mês e cancele hoje 1 assinatura ou serviço recorrente que você nem usa mais.'
          }
        }
      ]
    },
    {
      id: 7,
      badge: 'Módulo 07',
      title: 'Tratamento Baseado em Evidências',
      time: 'Leitura: 15 min',
      lessons: [
        {
          tab: 'Aula 7.1: Psicoterapia e TCC',
          title: 'O papel da Terapia Cognitivo-Comportamental (TCC)',
          paragraphs: [
            'Entre as abordagens psicológicas, a Terapia Cognitivo-Comportamental (TCC) adaptada para TDAH possui forte respaldo científico. Diferente de terapias apenas reflexivas, a TCC para TDAH é prática e estruturada: ela ajuda a identificar crenças autossabotadoras ("não adianta tentar") e a construir habilidades concretas de planejamento.',
            'Na terapia, o paciente aprende a reconhecer seus gatilhos de procrastinação, lidar com a frustração, organizar rotinas realistas e fortalecer a regulação emocional.',
            'Para crianças, o treinamento parental (orientação de pais) é considerado pilar fundamental, ensinando como estruturar limites claros, consistentes e afetivos em casa.'
          ],
          bullets: [
            'TCC foca em ferramentas práticas e mudança de padrões de pensamento.',
            'Orientação de pais transforma o clima familiar para crianças com TDAH.',
            'Psicoeducação é a base: entender o transtorno já é terapêutico.'
          ],
          callout: {
            title: '💡 Dica na busca por terapia',
            text: 'Ao procurar um psicólogo, pergunte se ele tem experiência clínica com TDAH em adultos ou crianças.'
          },
          exercise: {
            title: '📝 Exercício prático 7.1',
            text: 'Observe um pensamento automático negativo que você teve hoje ("eu sempre erro tudo") e reescreva-o de forma realista e justa.'
          }
        },
        {
          tab: 'Aula 7.2: Acompanhamento Médico',
          title: 'Panorama informativo sobre tratamento medicamentoso',
          paragraphs: [
            'Para muitos pacientes com prejuízo moderado a grave, a medicação é uma das intervenções com maior taxa de resposta na medicina psiquiátrica. Ela atua ajustando a disponibilidade de dopamina e noradrenalina nas sinapses cerebrais.',
            'Existem basicamente duas famílias de medicamentos aprovados: os psicoestimulantes (como metilfenidato e lisdexanfetamina) e os não-estimulantes (como atomoxetina, entre outros). A escolha da molécula e da dose é estritamente médica e individualizada.',
            'O acompanhamento regular com o médico permite monitorar benefícios, apetite, sono, pressão arterial e eventuais efeitos colaterais, garantindo segurança e eficácia ao longo do tempo.'
          ],
          bullets: [
            'Nunca use medicação sem prescrição e acompanhamento médico.',
            'Remédio não ensina organização sozinho: ele dá clareza para você aplicar hábitos.',
            'Ajustes de dose nos primeiros meses são normais e esperados.'
          ],
          callout: {
            title: '💡 Informação responsável',
            text: 'Este curso é educativo e nunca substitui a avaliação presencial com seu médico psiquiatra ou neurologista.'
          },
          exercise: {
            title: '📝 Exercício prático 7.2',
            text: 'Se você já faz acompanhamento médico, crie uma nota no celular para registrar semanalmente como estão seu foco, sono e humor para levar na próxima consulta.'
          }
        },
        {
          tab: 'Aula 7.3: Sono, Movimento e Nutrição',
          title: 'Os pilares biológicos que potencializam a atenção',
          paragraphs: [
            'Nenhum sistema de produtividade funciona em um cérebro privado de sono. A falta de sono reduz ainda mais a atividade do córtex pré-frontal — fazendo até pessoas sem TDAH apresentarem sintomas parecidos com o transtorno. Criar um ritual de desaceleração noturna é inegociável.',
            'O exercício físico aeróbico regular (caminhada rápida, corrida, natação, ciclismo, dança) funciona como um regulador natural de dopamina, noradrenalina e serotonina, melhorando humor e foco por horas após o treino.',
            'Na alimentação, incluir proteínas no café da manhã e manter hidratação constante evita picos e quedas bruscas de glicose, que costumam derrubar a energia mental no meio da tarde.'
          ],
          bullets: [
            '20 a 30 minutos de movimento diário já produzem melhora mensurável no foco.',
            'Proteína pela manhã ajuda na síntese de neurotransmissores.',
            'Reduza telas brilhantes pelo menos 45 minutos antes de dormir.'
          ],
          callout: {
            title: '💡 Comece pequeno',
            text: 'Não tente virar atleta amanhã: uma caminhada de 15 minutos ouvindo seu podcast favorito já é um excelente começo.'
          },
          exercise: {
            title: '📝 Exercício prático 7.3',
            text: 'Escolha 1 ajuste biológico para testar por 7 dias: beber 1 copo de água ao acordar + 15 minutos de caminhada ou alongamento.'
          }
        }
      ]
    },
    {
      id: 8,
      badge: 'Módulo 08',
      title: 'Plano de Vida e Rotina Sustentável',
      time: 'Leitura: 13 min',
      lessons: [
        {
          tab: 'Aula 8.1: Higiene Digital',
          title: 'Domando o celular e os ladrões de dopamina',
          paragraphs: [
            'Redes sociais com rolagem infinita e vídeos curtos foram desenhados exatamente para explorar o sistema de recompensa do cérebro — oferecendo novidades a cada 15 segundos. Para o cérebro com TDAH, sair desse ciclo é especialmente difícil.',
            'Não confie apenas na sua força de vontade: desligue todas as notificações não humanas (deixe só ligações e mensagens importantes), tire ícones de redes sociais da tela inicial e use escala de cinza no celular à noite para torná-lo menos hipnótico.',
            'Deixe o carregador do celular fora do quarto ou longe da cama para não começar nem terminar o dia preso à tela.'
          ],
          bullets: [
            'Silencie grupos e notificações de aplicativos de compras e redes sociais.',
            'Use limites de tempo por aplicativo como lembrete visual.',
            'Substitua os primeiros 15 minutos do dia no celular por luz natural e água.'
          ],
          callout: {
            title: '💡 Ambiente digital limpo',
            text: 'Cada notificação interrompe o foco e pode custar até 20 minutos para o cérebro TDAH retomar a linha de raciocínio.'
          },
          exercise: {
            title: '📝 Exercício prático 8.1',
            text: 'Agora mesmo, desative as notificações de 3 aplicativos que mais roubam sua atenção durante o dia.'
          }
        },
        {
          tab: 'Aula 8.2: Casa Amiga do TDAH',
          title: 'Adaptando sua casa para reduzir o estresse diário',
          paragraphs: [
            'Organizar uma casa pensando no TDAH significa projetar os ambientes para como você realmente vive, e não para uma foto de revista. Se você sempre tira o casaco na entrada da sala, coloque um cabideiro ali — em vez de brigar consigo mesmo para levar até o armário do fundo.',
            'Use cestos abertos sem tampa para guardar itens do dia a dia (porque abrir tampa dá preguiça extra ao cérebro), deixe produtos de limpeza fáceis em mais de um cômodo e use etiquetas grandes nas caixas.',
            'Reduzir o excesso de objetos acumulados também reduz a poluição visual, que cansa o cérebro sem que a gente perceba.'
          ],
          bullets: [
            'Adapte o mobiliário ao seu fluxo natural de movimento pela casa.',
            'Menos objetos à vista = menos estímulos competindo pela atenção.',
            'Cestos abertos vencem armários complexos no dia a dia.'
          ],
          callout: {
            title: '💡 Regra do ponto de uso',
            text: 'Guarde as coisas exatamente onde você as usa, mesmo que pareça pouco convencional.'
          },
          exercise: {
            title: '📝 Exercício prático 8.2',
            text: 'Observe um ponto da sua casa onde sempre acumula bagunça. Coloque ali um cesto ou bandeja para conter o fluxo sem esforço.'
          }
        },
        {
          tab: 'Aula 8.3: Plano de 30 Dias',
          title: 'Seu plano de ação realista para os próximos 30 dias',
          paragraphs: [
            'Um erro clássico após aprender muito sobre TDAH é tentar mudar toda a vida na segunda-feira: acordar às 5h, meditar, treinar, organizar todos os armários e ler dois livros. Na quarta-feira vem a exaustão e tudo desmorona.',
            'Construa mudanças em camadas, uma por semana: na Semana 1, cuide apenas do sono e de um lugar fixo para objetos essenciais. Na Semana 2, adote a lista máxima de 3 prioridades por dia. Na Semana 3, insira 15 a 20 minutos de movimento físico. Na Semana 4, revise o que funcionou e ajuste sem culpa.',
            'Lembre-se: consistência imperfeita vence perfeição temporária. Se falhar um dia, apenas retome no dia seguinte sem precisar recomeçar do zero.'
          ],
          bullets: [
            'Semana 1: Sono + lugar fixo para chaves/documentos.',
            'Semana 2: Regra das 3 prioridades diárias.',
            'Semana 3: Movimento físico leve regular.',
            'Semana 4: Revisão gentil e manutenção do que deu certo.'
          ],
          callout: {
            title: '🎉 Parabéns pela jornada!',
            text: 'Você concluiu a leitura do curso Mente em Movimento. Volte a qualquer módulo sempre que quiser revisar ferramentas práticas.'
          },
          exercise: {
            title: '📝 Exercício final 8.3',
            text: 'Escolha UMA única mudança deste curso para começar hoje mesmo e anote em um local visível.'
          }
        }
      ]
    }
  ];

  // 2. Barra de progresso e navbar ao rolar
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;
    navbar.classList.toggle('scrolled', scrollTop > 24);
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 3. Menu Mobile
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((el) => {
    el.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 4. Scroll Reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 5. Contador animado nas estatísticas
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / 1200, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased);
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        statsObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('.stat-number').forEach((el) => statsObserver.observe(el));

  // 6. Sala de Aula Interativa (8 Módulos x 3 Aulas)
  const STORAGE_KEY = 'curso_tdah_modulos_v2';
  let completed = [];
  try {
    completed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    completed = [];
  }

  let currentModuleIdx = 0;
  let currentLessonIdx = 0;

  const moduleNavList = document.getElementById('moduleNavList');
  const readerModuleBadge = document.getElementById('readerModuleBadge');
  const readerTime = document.getElementById('readerTime');
  const readerModuleTitle = document.getElementById('readerModuleTitle');
  const lessonTabs = document.getElementById('lessonTabs');
  const lessonArticle = document.getElementById('lessonArticle');
  const prevLessonBtn = document.getElementById('prevLessonBtn');
  const nextLessonBtn = document.getElementById('nextLessonBtn');
  const completeModuleBtn = document.getElementById('completeModuleBtn');

  const courseProgressText = document.getElementById('courseProgressText');
  const courseProgressFill = document.getElementById('courseProgressFill');
  const heroProgressPct = document.getElementById('heroProgressPct');
  const heroProgressFill = document.getElementById('heroProgressFill');

  const updateProgressBars = () => {
    const total = COURSE_MODULES.length;
    const count = completed.length;
    const pct = Math.round((count / total) * 100);
    courseProgressText.textContent = `${count} de ${total} módulos concluídos`;
    courseProgressFill.style.width = `${pct}%`;
    heroProgressPct.textContent = `${pct}%`;
    heroProgressFill.style.width = `${pct}%`;
  };

  const renderSidebar = () => {
    moduleNavList.innerHTML = '';
    COURSE_MODULES.forEach((mod, idx) => {
      const isDone = completed.includes(mod.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mod-nav-btn${idx === currentModuleIdx ? ' active' : ''}`;
      btn.innerHTML = `
        <span class="mod-nav-meta">
          <span>${mod.badge}</span>
          <span>${isDone ? '✓ Concluído' : '3 aulas'}</span>
        </span>
        <span class="mod-nav-title">${mod.title}</span>
      `;
      btn.addEventListener('click', () => {
        currentModuleIdx = idx;
        currentLessonIdx = 0;
        renderCourse();
      });
      moduleNavList.appendChild(btn);
    });
  };

  const renderReader = () => {
    const mod = COURSE_MODULES[currentModuleIdx];
    const lesson = mod.lessons[currentLessonIdx];
    const isDone = completed.includes(mod.id);

    readerModuleBadge.textContent = mod.badge;
    readerTime.textContent = mod.time;
    readerModuleTitle.textContent = mod.title;

    // Abas das 3 aulas
    lessonTabs.innerHTML = '';
    mod.lessons.forEach((l, lIdx) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `lesson-tab${lIdx === currentLessonIdx ? ' active' : ''}`;
      tab.textContent = l.tab;
      tab.addEventListener('click', () => {
        currentLessonIdx = lIdx;
        renderReader();
      });
      lessonTabs.appendChild(tab);
    });

    // Conteúdo da aula
    const paragraphsHtml = lesson.paragraphs.map((p) => `<p>${p}</p>`).join('');
    const bulletsHtml = lesson.bullets.map((b) => `<li>${b}</li>`).join('');

    lessonArticle.innerHTML = `
      <h4>${lesson.title}</h4>
      ${paragraphsHtml}
      <ul>${bulletsHtml}</ul>
      <div class="callout-box">
        <strong>${lesson.callout.title}</strong>
        <p>${lesson.callout.text}</p>
      </div>
      <div class="exercise-box">
        <strong>${lesson.exercise.title}</strong>
        <p>${lesson.exercise.text}</p>
      </div>
    `;

    // Botões de navegação
    prevLessonBtn.disabled = currentModuleIdx === 0 && currentLessonIdx === 0;
    nextLessonBtn.disabled =
      currentModuleIdx === COURSE_MODULES.length - 1 &&
      currentLessonIdx === mod.lessons.length - 1;

    completeModuleBtn.classList.toggle('completed', isDone);
    completeModuleBtn.textContent = isDone ? '✓ Módulo concluído' : 'Marcar módulo como concluído';
  };

  const renderCourse = () => {
    updateProgressBars();
    renderSidebar();
    renderReader();
  };

  prevLessonBtn.addEventListener('click', () => {
    if (currentLessonIdx > 0) {
      currentLessonIdx--;
    } else if (currentModuleIdx > 0) {
      currentModuleIdx--;
      currentLessonIdx = COURSE_MODULES[currentModuleIdx].lessons.length - 1;
    }
    renderCourse();
  });

  nextLessonBtn.addEventListener('click', () => {
    const mod = COURSE_MODULES[currentModuleIdx];
    if (currentLessonIdx < mod.lessons.length - 1) {
      currentLessonIdx++;
    } else if (currentModuleIdx < COURSE_MODULES.length - 1) {
      currentModuleIdx++;
      currentLessonIdx = 0;
    }
    renderCourse();
  });

  completeModuleBtn.addEventListener('click', () => {
    const modId = COURSE_MODULES[currentModuleIdx].id;
    if (completed.includes(modId)) {
      completed = completed.filter((id) => id !== modId);
    } else {
      completed.push(modId);
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // Ignora caso o navegador bloqueie storage
    }
    renderCourse();
  });

  renderCourse();

  // 7. Cartões Mitos vs Fatos (Flip 3D)
  document.querySelectorAll('.myth-card').forEach((card) => {
    card.addEventListener('click', () => {
      const flipped = card.classList.toggle('flipped');
      card.setAttribute('aria-pressed', String(flipped));
    });
  });

  // 8. FAQ Accordion
  document.querySelectorAll('#faqAccordion .faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // 9. Canvas de partículas neurais interativas no Hero
  const canvas = document.getElementById('neuralCanvas');
  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && ctx && !prefersReduced) {
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };
    const particles = [];
    const COUNT = 48;

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        r: Math.random() * 2 + 1.4
      });
    }

    canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dxMouse = p.x - mouse.x;
        const dyMouse = p.y - mouse.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        if (distMouse < 130) {
          p.x += dxMouse * 0.015;
          p.y += dyMouse * 0.015;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 206, 201, 0.7)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(124, 92, 252, ${(1 - dist / 135) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    };

    animate();
  }
})();
