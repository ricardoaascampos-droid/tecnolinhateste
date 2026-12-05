const baseDeDados = [
    {
        titulo: "Grua parada em cima da máquina com cilindro",
        categoria: "Grua",
        palavrasChave: "grua parada cima maquina cilindro master botao x parar ponto inicial tampas quadrado online",
        problema: {
            descricao: "A grua encontra-se imobilizada diretamente sobre a máquina CO16 com o cilindro suspenso, impedindo a continuação automática do ciclo.",
            imagem: "images/gruaco16 (1).jpg"
        },
        passos: [
            {
                texto: "1. Clicar no <b>master</b> no botão da grua.",
                imagens: [
			"images/gruaco16 (3).jpg",
			"images/gruaco16 (4).jpg"
		]
            },
            {
                texto: "2. Clica em <b>X (parar)</b> e <b>ponto inicial</b> (botão do lado direito do X).",
                imagens: ["images/gruaco16 (5).jpg"]
            },
            {
                texto: "3. Coloca a máquina <b>CO16 em manual</b>, clica em <b>SET</b> na máquina, vira a chave para <b>online</b> e abre as <b>tampas da máquina</b> para o cilindro poder entrar.",
                imagens: [
                    "images/gruaco16 (7).jpg",
		    "images/gruaco16 (8).jpg",
		    "images/gruaco16 (9).jpg",
		    "images/gruaco16 (10).jpg",
                ]
            },
            {
                texto: "4. Clica na grua no <b>quadrado</b> para o cilindro entrar e coloca a <b>grua online</b>.",
                imagens: [
                    "images/gruaco16 (11).jpg",
                    "images/gruaco16 (12).jpg",
                    "images/gruaco16 (13).jpg",
                    "images/gruaco16 (14).jpg"
                ]
            }
        ]
    },
    {
        titulo: "Eletrolito demasiado baixo — Sem cilindro",
        categoria: "Eletrolito",
        palavrasChave: "eletrolito baixo sem cilindro manual fg02 sup mancal passador 1150 300 1450 agua online",
        problema: {
            descricao: "Alarme de nível de eletrólito demasiado baixo no ecrã da máquina quando não existe nenhum cilindro carregado no interior.",
            imagem: "images/gruaco16 (8).jpg"
        },
        passos: [
            {
                texto: "1. Coloca a máquina em <b>manual</b> virando a chave para manual. Como podes verificar pelas fotos abaixo, clica na <b>\"Mão\"</b>, de seguida clica em <b>\"FG02\"</b> e no botão debaixo em <b>\"SUP. MANCAL\"</b> para abrir a máquina toda com apenas um clique.",
                imagens: [
                    "images/gruaco16 (9).jpg",
                    "images/gruaco16 (10).jpg"
                ]
            },
            {
                texto: "2. Abre o <b>passador de cima atrás da máquina</b> para recolher todo o banho (o passador deve ficar na direção do tubo para recolher e, quando terminares, deves colocá-lo atravessado para fechar). Verifica o nível total: <b>1150 Lt</b> em \"FG01\" (ELETRÓLITO) e <b>300 Lt</b> em \"FG02\" (CUMAX - valor do lado direito). Na falta de banho, acrescenta água até atingir pelo menos estes níveis.",
                imagens: [
                    "images/gruaco16 (12).jpg",
                    "images/gruaco16 (13).jpg",
                    "images/gruaco16 (14).jpg"
                ]
            }
        ],
        conclusao: "✅ Nível do banho correto (1150 Lt + 300 Lt ≈ 1450 Lt ± 50 Lt). Podes colocar a máquina ONLINE."
    },
    {
        titulo: "Eletrolito demasiado baixo — Com cilindro em curso (não começou)",
        categoria: "Eletrolito",
        palavrasChave: "eletrolito baixo cilindro em curso nao comecou manual passador 1150 300 set start auto",
        problema: {
            descricao: "Alarme de eletrólito baixo com cilindro já posicionado na máquina, mas o ciclo de cobragem ainda não iniciou.",
            imagem: "images/gruaco16 (8).jpg"
        },
        passos: [
            {
                texto: "1. Coloca a máquina em <b>manual</b> virando a chave para manual e abre o <b>passador de cima atrás da máquina</b> para recolher todo o banho (na direção do tubo para recolher; atravessado para fechar). Clica na <b>\"Mão\"</b> para verificar os níveis: <b>1150 Lt</b> em \"FG01\" (ELETRÓLITO) e <b>300 Lt</b> em \"FG02\" (CUMAX, lado direito). Acrescenta água se necessário.",
                imagens: [
                    "images/gruaco16 (12).jpg",
                    "images/gruaco16 (14).jpg"
                ]
            },
            {
                texto: "2. <b>Avançar com o processo:</b> Com o nível do banho correto (1450 Lt ± 50 Lt), apaga os erros, clica no ícone <b>\"cilindro\"</b>, coloca a chave em <b>auto</b>, clica em <b>\"SET\"</b> e depois em <b>\"START\"</b>.",
                imagens: [
                    "images/gruaco16 (11).jpg"
                ]
            }
        ],
        conclusao: "✅ Máquina pronta para retomar o ciclo do cilindro."
    },
    {
        titulo: "Eletrolito demasiado baixo — Com cilindro em curso (parou a meio)",
        categoria: "Eletrolito",
        palavrasChave: "eletrolito baixo cilindro em curso parou desengordurante casa programa remover fn02 passador 1150 300",
        problema: {
            descricao: "A máquina interrompeu o ciclo a meio da cobragem por falta de eletrólito, com o cilindro dentro da tina.",
            imagem: "images/gruaco16 (11).jpg"
        },
        passos: [
            {
                texto: "1. Coloca a <b>máquina do desengordurante em auto</b> para não correres o risco de chamar mais nenhum cilindro. Apaga os erros, clica em <b>ponto inicial</b>, clica em <b>SET</b>, vai ao menu <b>\"CASA\"</b> -> <b>\"PROGRAMA\"</b> e clica no visto para remover o cilindro.",
                imagens: [
                    "images/gruaco16 (11).jpg"
                ]
            },
            {
                texto: "2. Uma vez removido, vira a chave para <b>manual</b> e podes voltar a colocar a chave do desengordurante em <b>online</b>. Volta à máquina <b>CO16</b>, clica em <b>FN02</b>, abre a máquina toda e abre o passador de cima atrás da máquina para recolher o banho (fecha-o atravessado no fim). Verifica na <b>\"Mão\"</b> os níveis (<b>1150 Lt</b> em FG01 e <b>300 Lt</b> em FG02) e acrescenta água se faltar.",
                imagens: [
                    "images/gruaco16 (13).jpg",
                    "images/gruaco16 (14).jpg"
                ]
            }
        ],
        conclusao: "✅ Nível do banho está correto (1450 Lt ± 50 Lt). Podes colocar a máquina ONLINE."
    },
    {
        titulo: "Falha de energia ou ar comprimido",
        categoria: "Processo",
        palavrasChave: "falha energia ar comprimido pneumatica disjuntores caixas protecao sensores pressao",
        problema: {
            descricao: "Paragem súbita por corte de energia ou queda de pressão pneumática; o ícone das caixas de proteção aparece a piscar no ecrã.",
            imagem: "images/co16_valvula_erro.png"
        },
        passos: [
            {
                texto: "1. Verificar imediatamente o <b>enchimento atual</b> e só depois verificar os erros.<br>2. Verificar se as <b>caixas de proteção</b> estão estendidas e se os sensores estão acesos.<br>3. Confirmar no ecrã se a imagem das caixas de proteção está a piscar e verificar a pressão no <b>controlador de pressão</b>.",
                imagens: []
            }
        ]
    },
    {
        titulo: "Dureza alta ou baixa do cobre",
        categoria: "Processo",
        palavrasChave: "dureza alta baixa cobre ah ml durometro 65ah 70ah",
        problema: {
            descricao: "Leitura no durómetro fora da tolerância especificada (cobre demasiado duro ou demasiado macio após retificação).",
            imagem: "images/co16_durometro.png"
        },
        passos: [
            {
                texto: "1. Alterar o valor do <b>(Ah)</b> conforme necessário para obter os valores desejados. <b>Evitar ao máximo mexer nos (ml).</b><br>2. Regra de ajuste: ao <b>subir o valor do Ah</b> (ex: passar de 65Ah para 70Ah), estará a <b>baixar a dureza</b> do cobre. Ao <b>baixar o valor do Ah</b>, estará a <b>subir a dureza</b>.",
                imagens: []
            }
        ]
    },
    {
        titulo: "Verificação do Depósito de Aditivo",
        categoria: "Procedimentos",
        palavrasChave: "deposito aditivo verificar nivel heliocumax",
        problema: {
            descricao: "Nível baixo no depósito doseador de aditivo HelioCuMax GII ou necessidade de reabastecimento preventivo.",
            imagem: "images/co16_deposito.png"
        },
        passos: [
            {
                texto: "Verificar regularmente o nível do depósito de aditivo. Reabastecer respeitando a diluição de <b>1 Litro de HelioCuMax GII</b> para <b>17 Litros de água desmineralizada</b>.",
                imagens: []
            }
        ]
    }
];
