const baseDeDados = [
    {
        titulo: "Grua com cilindro presa na máquina",
        categoria: "Grua",
        palavrasChave: "grua cilindro presa preso maquina q-trac aperto mao manual online master ponto inicial",
        problema: {
            descricao: "A grua encontra-se bloqueada sobre a máquina CS01 com o cilindro preso, impedindo o desbloqueio no Q-Trac.",
            imagem: "images/cs01 (1).jpg"
        },
        passos: [
            {
                texto: "1. <b>Verificar aperto no Q-Trac:</b> Dirija-se à máquina e toque no ícone da <b>mão</b> (em baixo no ecrã) para verificar se o símbolo de aperto dos cilindros está ativo. Se não estiver ativo, avance para o passo seguinte.",
                imagens: [
                    "images/cs01 (2).jpg",
                    "images/cs01 (3).jpg"
                ]
            },
            {
                texto: "2. <b>Ativar aperto na máquina:</b><br>• Rode a chave para <b>Manual</b>.<br>• Pressione o botão de <b>apertar o cilindro</b> (assinalado a amarelo) até a luz acender.<br>• Rode novamente a chave para <b>Online</b>.",
                imagens: [
                    "images/cs01 (4).jpg"
                ]
            },
            {
                texto: "3. <b>Libertar a grua no Master:</b> Vá ao computador (Master), clique no <b>ícone da grua</b> em baixo no ecrã. No painel da grua, clique primeiro no <b>X</b> (limpar erro) e depois no botão de <b>Ponto Inicial</b>.",
                imagens: [
                    "images/cs01 (5).jpg",
                    "images/cs01 (6).jpg",
                    "images/cs01 (7).jpg"
                ]
            },
            {
                texto: "4. <b>Reiniciar painel físico da grua:</b><br>• Rode a chave para <b>Manual</b> e aguarde uns segundos.<br>• Rode novamente para <b>Online</b>.",
                imagens: []
            }
        ],
        conclusao: "✅ Grua desbloqueada e pronta a retomar o ciclo."
    },
    {
        titulo: "Grua não vai buscar o cilindro",
        categoria: "Sequencia",
        palavrasChave: "grua nao vai buscar cilindro master sequencia operacoes estacao controlo disquete save carro descarga gancho ponto inicial",
        problema: {
            descricao: "O ciclo terminou na CS01, mas a grua não avança para recolher o cilindro devido a erro na sequência de operações ou carro de descarga indisponível.",
            imagem: "images/cs01 (8).jpg"
        },
        passos: [
            {
                texto: "1. <b>Validar sequência no MASTER:</b> Selecione a máquina <b>CS01</b> e clique no botão no canto inferior direito para abrir a sequência de operações. Se existir erro na <b>estação de controlo</b>, remova o visto dessa opção na lista, carregue na <b>disquete</b> e depois em <b>Save</b>.",
                imagens: [
                    "images/cs01 (9).jpg",
                    "images/cs01 (10).jpg"
                ]
            },
            {
                texto: "2. <b>Verificar o estado do carro de descarga:</b> Confirme no MASTER se o carro de destino está no estado <b>Carro sem cilindro (vazio)</b>. Caso esteja bloqueado, confirme fisicamente que o carro está vazio, clique nele no MASTER e apague a sequência associada para o libertar.",
                imagens: [
                    "images/cs01 (11).jpg"
                ]
            },
            {
                texto: "3. <b>Verificar ponto inicial e extrair cilindro:</b> Confirme no ecrã se a máquina está no <b>ponto inicial</b> (contornado a amarelo). Se a posição estiver correta e o cilindro não for libertado automaticamente, pressione o <b>ícone do gancho</b> (assinalado a vermelho) para forçar a extração.",
                imagens: [
                    "images/cs01 (12).jpg"
                ]
            }
        ],
        conclusao: "✅ Sequência validada e cilindro libertado para recolha."
    },
    {
        titulo: "Identificação dos estados dos carros e ícones no MASTER",
        categoria: "Procedimentos",
        palavrasChave: "estados carros cilindro laranja cinzento vazio mao verde mao vermelha polegar",
        problema: {
            descricao: "Guia visual de consulta rápida para interpretar as cores dos cilindros e os símbolos de mão por baixo dos carros no ecrã MASTER.",
            imagem: "images/cs01 (11).jpg"
        },
        passos: [
            {
                texto: "<b>Estados dos carros:</b><br>• <b>Carro com cilindro colorido (laranja):</b> Cilindro já programado ou com processo terminado.<br>• <b>Carro com cilindro a cinzento:</b> Carro sem cilindro ou ocupado por um cilindro ainda por programar.<br>• <b>Carro sem cilindro (vazio):</b> Lugar reservado para um cilindro que está atualmente em operação na máquina.",
                imagens: []
            },
            {
                texto: "<b>Significado dos ícones (mãos) por baixo do carro:</b><br>• <b>Mão verde (polegar para cima):</b> O cilindro concluiu com sucesso toda a sequência de operações.<br>• <b>Mão vermelha (polegar para baixo):</b> Alerta — ocorreu falha na leitura da grua ao recolher o cilindro ou erro numa operação.",
                imagens: []
            }
        ],
        conclusao: "ℹ️ Regra: Para descarregar, o carro de destino tem de estar vazio."
    }
];
