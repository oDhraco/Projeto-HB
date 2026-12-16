// ELEMENTOS DA INTERFACE

const botaoNovo = document.querySelector(".cabecalho .btn-primario");
const botaoCancelar = document.querySelector(".btn-cancelar");

const telaNovoFormulario = document.querySelector(".tela-novo-formulario");
const indicadores = document.querySelector(".indicadores");
const secaoFormularios = document.querySelector(".secao-formularios");

/* Modelos de avaliação por segmento — versão 1. */
const HB_MODELOS_AVALIACAO = {
    "panificacao": {
        "rotulo": "Panificação",
        "tipos": [
            [
                "Pão francês / Pestana",
                "Pão francês / Pestana"
            ],
            [
                "Pão de forma",
                "Pão de forma"
            ],
            [
                "Pão de hambúrguer",
                "Pão de hambúrguer"
            ],
            [
                "Pão doce",
                "Pão doce"
            ],
            [
                "Outro",
                "Outro"
            ]
        ],
        "receita": [
            {
                "titulo": "Quantidade de farinha",
                "padrao": "farinhaPadrao",
                "teste": "farinhaTeste",
                "unidade": "kg"
            },
            {
                "titulo": "Dosagem do aditivo",
                "padrao": "aditivoPadrao",
                "teste": "aditivoTeste",
                "unidade": "g"
            },
            {
                "titulo": "Aditivo sobre farinha",
                "padrao": "percentualPadrao",
                "teste": "percentualTeste",
                "unidade": "%"
            },
            {
                "titulo": "Tempo de batido/cilindro",
                "padrao": "tempoPadrao",
                "teste": "tempoTeste",
                "unidade": "min"
            },
            {
                "titulo": "Temperatura da massa na saída",
                "padrao": "temperaturaPadrao",
                "teste": "temperaturaTeste",
                "unidade": "°C"
            }
        ],
        "processo": [
            {
                "id": "elasticidade",
                "titulo": "Elasticidade / Extensibilidade",
                "dica": "A massa manteve a extensibilidade durante o preparo?"
            },
            {
                "id": "fermentacao",
                "titulo": "Tolerância à Fermentação",
                "dica": "Como a massa se comportou no tempo de fermentação?"
            },
            {
                "id": "salto",
                "titulo": "Salto de Forno (Crescimento)",
                "dica": "O pão apresentou o crescimento esperado no forno?"
            },
            {
                "id": "pestana",
                "titulo": "Abertura de Pestana",
                "dica": "A abertura do corte ocorreu como esperado?"
            }
        ],
        "produto": [
            {
                "id": "volume",
                "titulo": "Volume Final do Pão",
                "dica": "O volume foi satisfatório?"
            },
            {
                "id": "aparencia",
                "titulo": "Simetria e Aparência Visual",
                "dica": "O pão ficou uniforme?"
            },
            {
                "id": "crocancia",
                "titulo": "Crocância",
                "dica": "A crosta apresentou a crocância desejada?"
            },
            {
                "id": "maciez",
                "titulo": "Maciez e Textura do Miolo",
                "dica": "Como ficou a estrutura interna?"
            },
            {
                "id": "aroma",
                "titulo": "Aroma e Sabor Residual",
                "dica": "O aroma e o sabor ficaram adequados?"
            }
        ],
        "processoDescricao": "Avalie as características da massa durante a produção.",
        "produtoDescricao": "Avalie as características do pão após o forneamento.",
        "shelfDescricao": "Avalie o surgimento de mofo em unidades embaladas, mantidas nas condições previstas no procedimento do teste.",
        "shelfTitulo": "Controle de Shelf-life (quando aplicável)",
        "shelfOpcoes": [
            "Sem Mofo",
            "Início de Focos",
            "Mofado"
        ],
        "responsavel": "Nome do responsável técnico / padeiro"
    },
    "confeitaria": {
        "rotulo": "Confeitaria",
        "tipos": [
            [
                "Bolo",
                "Bolo"
            ],
            [
                "Massa de bolo",
                "Massa de bolo"
            ],
            [
                "Recheio ou cobertura",
                "Recheio ou cobertura"
            ],
            [
                "Doce confeitado",
                "Doce confeitado"
            ],
            [
                "Outro",
                "Outro"
            ]
        ],
        "receita": [
            {
                "titulo": "Quantidade de mistura-base",
                "padrao": "misturaConfeitariaPadrao",
                "teste": "misturaConfeitariaTeste",
                "unidade": "kg"
            },
            {
                "titulo": "Dosagem do ingrediente de teste",
                "padrao": "dosagemConfeitariaPadrao",
                "teste": "dosagemConfeitariaTeste",
                "unidade": "g"
            },
            {
                "titulo": "Ingrediente sobre a base",
                "padrao": "proporcaoConfeitariaPadrao",
                "teste": "proporcaoConfeitariaTeste",
                "unidade": "%"
            },
            {
                "titulo": "Tempo de batimento / mistura",
                "padrao": "tempoConfeitariaPadrao",
                "teste": "tempoConfeitariaTeste",
                "unidade": "min"
            },
            {
                "titulo": "Temperatura após mistura",
                "padrao": "temperaturaConfeitariaPadrao",
                "teste": "temperaturaConfeitariaTeste",
                "unidade": "°C"
            }
        ],
        "processo": [
            {
                "id": "homogeneidadeConfeitaria",
                "titulo": "Homogeneidade da Mistura",
                "dica": "A mistura apresentou distribuição uniforme dos ingredientes?"
            },
            {
                "id": "aeracaoConfeitaria",
                "titulo": "Aeração da Massa",
                "dica": "Houve incorporação de ar adequada ao produto?"
            },
            {
                "id": "estabilidadeConfeitaria",
                "titulo": "Estabilidade da Mistura",
                "dica": "A mistura se manteve estável antes do processamento?"
            },
            {
                "id": "viscosidadeConfeitaria",
                "titulo": "Consistência / Viscosidade",
                "dica": "A fluidez da mistura ficou adequada à aplicação?"
            }
        ],
        "produto": [
            {
                "id": "volumeConfeitaria",
                "titulo": "Volume / Estrutura",
                "dica": "O produto atingiu o volume ou estrutura esperados?"
            },
            {
                "id": "texturaConfeitaria",
                "titulo": "Maciez / Textura",
                "dica": "Como ficou a textura ao cortar e consumir?"
            },
            {
                "id": "umidadeConfeitaria",
                "titulo": "Umidade Percebida",
                "dica": "A umidade ficou compatível com o produto?"
            },
            {
                "id": "uniformidadeConfeitaria",
                "titulo": "Uniformidade Visual",
                "dica": "O acabamento e a aparência ficaram uniformes?"
            },
            {
                "id": "aromaConfeitaria",
                "titulo": "Aroma / Sabor",
                "dica": "O aroma e o sabor ficaram adequados?"
            }
        ],
        "processoDescricao": "Avalie o comportamento da mistura e sua estabilidade durante o preparo.",
        "produtoDescricao": "Avalie textura, estrutura, acabamento e características sensoriais do produto de confeitaria.",
        "shelfDescricao": "Caso o estudo inclua acompanhamento de conservação, registre as condições nos dias previstos. Caso contrário, deixe as opções sem marcar e informe nas observações.",
        "shelfTitulo": "Acompanhamento de Conservação (opcional)",
        "shelfOpcoes": [
            "Sem alteração",
            "Alteração leve",
            "Alteração significativa"
        ],
        "responsavel": "Nome do responsável técnico / confeiteiro"
    },
    "massas": {
        "rotulo": "Massas",
        "tipos": [
            [
                "Massa fresca",
                "Massa fresca"
            ],
            [
                "Massa seca",
                "Massa seca"
            ],
            [
                "Massa recheada",
                "Massa recheada"
            ],
            [
                "Massa para lasanha",
                "Massa para lasanha"
            ],
            [
                "Outro",
                "Outro"
            ]
        ],
        "receita": [
            {
                "titulo": "Quantidade de farinha / base",
                "padrao": "baseMassasPadrao",
                "teste": "baseMassasTeste",
                "unidade": "kg"
            },
            {
                "titulo": "Dosagem do ingrediente de teste",
                "padrao": "dosagemMassasPadrao",
                "teste": "dosagemMassasTeste",
                "unidade": "g"
            },
            {
                "titulo": "Ingrediente sobre a base",
                "padrao": "proporcaoMassasPadrao",
                "teste": "proporcaoMassasTeste",
                "unidade": "%"
            },
            {
                "titulo": "Tempo de mistura / sova",
                "padrao": "tempoMassasPadrao",
                "teste": "tempoMassasTeste",
                "unidade": "min"
            },
            {
                "titulo": "Temperatura da massa",
                "padrao": "temperaturaMassasPadrao",
                "teste": "temperaturaMassasTeste",
                "unidade": "°C"
            }
        ],
        "processo": [
            {
                "id": "elasticidadeMassas",
                "titulo": "Elasticidade / Extensibilidade",
                "dica": "A massa apresentou alongamento e resistência adequados?"
            },
            {
                "id": "laminacaoMassas",
                "titulo": "Laminação / Modelagem",
                "dica": "A massa manteve integridade ao abrir ou modelar?"
            },
            {
                "id": "pegajosidadeMassas",
                "titulo": "Pegajosidade / Manuseio",
                "dica": "Como foi o manuseio e a aderência aos equipamentos?"
            },
            {
                "id": "estabilidadeMassas",
                "titulo": "Estabilidade no Processo",
                "dica": "A massa manteve as características durante o processamento?"
            }
        ],
        "produto": [
            {
                "id": "firmezaMassas",
                "titulo": "Firmeza / Textura",
                "dica": "A textura ficou adequada após o preparo ou cozimento?"
            },
            {
                "id": "cozimentoMassas",
                "titulo": "Comportamento no Cozimento",
                "dica": "Como a massa reagiu à cocção, quando aplicável?"
            },
            {
                "id": "integridadeMassas",
                "titulo": "Integridade / Resistência",
                "dica": "A massa manteve formato e integridade?"
            },
            {
                "id": "aparenciaMassas",
                "titulo": "Aparência / Cor",
                "dica": "A aparência ficou adequada ao produto?"
            },
            {
                "id": "saborMassas",
                "titulo": "Aroma / Sabor",
                "dica": "A avaliação sensorial foi satisfatória?"
            }
        ],
        "processoDescricao": "Avalie manuseio, extensibilidade, modelagem e estabilidade durante a produção da massa.",
        "produtoDescricao": "Avalie textura, integridade, aparência e comportamento no preparo ou cozimento.",
        "shelfDescricao": "Se o protocolo da amostra incluir acompanhamento de conservação, registre as alterações nos dias previstos. Para testes sem shelf-life, deixe em branco.",
        "shelfTitulo": "Acompanhamento de Conservação (opcional)",
        "shelfOpcoes": [
            "Sem alteração",
            "Alteração leve",
            "Alteração significativa"
        ],
        "responsavel": "Nome do responsável técnico"
    },
    "outros": {
        "rotulo": "Outros produtos",
        "tipos": [
            [
                "Outro",
                "Outro"
            ]
        ],
        "receita": [
            {
                "titulo": "Quantidade de ingrediente-base",
                "padrao": "baseOutrosPadrao",
                "teste": "baseOutrosTeste",
                "unidade": "kg"
            },
            {
                "titulo": "Dosagem do ingrediente de teste",
                "padrao": "dosagemOutrosPadrao",
                "teste": "dosagemOutrosTeste",
                "unidade": "g"
            },
            {
                "titulo": "Ingrediente sobre a base",
                "padrao": "proporcaoOutrosPadrao",
                "teste": "proporcaoOutrosTeste",
                "unidade": "%"
            },
            {
                "titulo": "Tempo de processamento",
                "padrao": "tempoOutrosPadrao",
                "teste": "tempoOutrosTeste",
                "unidade": "min"
            },
            {
                "titulo": "Temperatura no processo",
                "padrao": "temperaturaOutrosPadrao",
                "teste": "temperaturaOutrosTeste",
                "unidade": "°C"
            }
        ],
        "processo": [
            {
                "id": "homogeneidadeOutros",
                "titulo": "Homogeneidade",
                "dica": "Os ingredientes ficaram distribuídos de forma uniforme?"
            },
            {
                "id": "consistenciaOutros",
                "titulo": "Consistência no Processo",
                "dica": "A consistência ficou adequada?"
            },
            {
                "id": "manuseioOutros",
                "titulo": "Facilidade de Manuseio",
                "dica": "O produto foi fácil de processar?"
            },
            {
                "id": "estabilidadeOutros",
                "titulo": "Estabilidade durante o Processo",
                "dica": "As características se mantiveram no processamento?"
            }
        ],
        "produto": [
            {
                "id": "aparenciaOutros",
                "titulo": "Aparência / Cor",
                "dica": "O aspecto visual foi satisfatório?"
            },
            {
                "id": "texturaOutros",
                "titulo": "Textura / Estrutura",
                "dica": "Como ficou a textura do produto?"
            },
            {
                "id": "uniformidadeOutros",
                "titulo": "Uniformidade",
                "dica": "O resultado foi uniforme?"
            },
            {
                "id": "saborOutros",
                "titulo": "Aroma / Sabor",
                "dica": "As características sensoriais foram adequadas?"
            }
        ],
        "processoDescricao": "Avalie as características do produto durante o processamento.",
        "produtoDescricao": "Avalie a qualidade percebida e as características do produto final.",
        "shelfDescricao": "Preencha o acompanhamento de conservação somente se ele fizer parte do protocolo desse produto.",
        "shelfTitulo": "Acompanhamento de Conservação (opcional)",
        "shelfOpcoes": [
            "Sem alteração",
            "Alteração leve",
            "Alteração significativa"
        ],
        "responsavel": "Nome do responsável técnico"
    }
};

function hbObterModeloSegmento(chave) {
    return HB_MODELOS_AVALIACAO[chave] || HB_MODELOS_AVALIACAO.panificacao;
}


// ABRIR NOVO FORMULÁRIO

botaoNovo.addEventListener("click", function() {
    telaNovoFormulario.style.display = "block";
});

// CANCELAR E VOLTAR AO PAINEL

botaoCancelar.addEventListener("click", function() {
    telaNovoFormulario.style.display = "none";

    indicadores.style.display = "grid";
    secaoFormularios.style.display = "block";
});

// CONFIGURAÇÃO DA PASTA DE DADOS

let pastaDados = null;

const btnSelecionarPasta = document.getElementById("btnSelecionarPasta");
const statusPasta = document.getElementById("statusPasta");

btnSelecionarPasta.addEventListener("click", async function() {
    try {
        pastaDados = await window.showDirectoryPicker({
            mode: "readwrite"
        });

        // Atualiza as solicitações pendentes
        await atualizarTotalSolicitacoes();

        statusPasta.textContent =
            "Pasta selecionada: " + pastaDados.name;

        console.log("Pasta conectada:", pastaDados.name);
        await carregarClientes();

    } catch (erro) {
        if (erro.name === "AbortError") {
            return;
        }

        console.error("Erro ao selecionar pasta:", erro);
        statusPasta.textContent = "Não foi possível acessar a pasta.";
    }
});

/* ==========================================
   CADASTRO DE VÁRIAS AMOSTRAS POR CLIENTE
========================================== */

const hbListaCadastro = document.getElementById("listaAmostrasCadastro");
const hbAdicionarCadastro = document.getElementById("btnAdicionarAmostra");

function hbAtualizarLinhasAmostras() {
    const linhas = [...hbListaCadastro.querySelectorAll(".hb-linha-amostra-cadastro")];
    linhas.forEach((linha, indice) => {
        const campo = linha.querySelector(".hb-input-amostra");
        campo.setAttribute("aria-label", "Amostra " + (indice + 1));
        linha.querySelector(".hb-select-segmento").setAttribute(
            "aria-label", "Segmento da amostra " + (indice + 1)
        );
        linha.querySelector(".hb-remover-amostra").disabled = linhas.length === 1;
    });
}

hbAdicionarCadastro.addEventListener("click", function () {
    const linha = document.createElement("div");
    linha.className = "hb-linha-amostra-cadastro";
    const campo = document.createElement("input");
    campo.type = "text";
    campo.className = "hb-input-amostra";
    campo.required = true;
    campo.maxLength = 120;
    campo.placeholder = "Ex.: Amostra / lote / produto";
    const segmento = document.createElement("select");
    segmento.className = "hb-select-segmento";
    segmento.required = true;
    for (const [valor, titulo] of [
        ["panificacao", "Panificação"],
        ["confeitaria", "Confeitaria"],
        ["massas", "Massas"],
        ["outros", "Outros produtos"]
    ]) segmento.add(new Option(titulo, valor));
    const remover = document.createElement("button");
    remover.type = "button";
    remover.className = "hb-remover-amostra";
    remover.textContent = "×";
    remover.setAttribute("aria-label", "Remover amostra");
    linha.append(campo, segmento, remover);
    hbListaCadastro.appendChild(linha);
    hbAtualizarLinhasAmostras();
    campo.focus();
});

hbListaCadastro.addEventListener("click", function (evento) {
    if (!evento.target.closest(".hb-remover-amostra")) return;
    const linhas = hbListaCadastro.querySelectorAll(".hb-linha-amostra-cadastro");
    if (linhas.length <= 1) return;
    evento.target.closest(".hb-linha-amostra-cadastro").remove();
    hbAtualizarLinhasAmostras();
});
hbAtualizarLinhasAmostras();

/* SALVAR CADASTRO DO CLIENTE */

const formNovoCliente = document.getElementById("formNovoCliente");

formNovoCliente.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    // Verifica se a pasta foi selecionada
    if (!pastaDados) {
        await window.hbAviso("Primeiro selecione a pasta de armazenamento!", "Pasta não selecionada");
        return;
    }

    // Captura os valores digitados
    const empresa = document.getElementById("empresa").value.trim();
    const contato = document.getElementById("contato").value.trim();
    const nomesAmostras = Array.from(
        document.querySelectorAll("#listaAmostrasCadastro .hb-input-amostra")
    ).map(campo => campo.value.trim());

    if (!nomesAmostras.length || nomesAmostras.some(nome => !nome)) {
        await window.hbAviso("Informe a identificação de todas as amostras.", "Amostras obrigatórias");
        return;
    }

    const segmentosAmostras = Array.from(
        document.querySelectorAll("#listaAmostrasCadastro .hb-select-segmento")
    ).map(campo => campo.value);

    if (segmentosAmostras.length !== nomesAmostras.length ||
        segmentosAmostras.some(chave => !Object.hasOwn(HB_MODELOS_AVALIACAO, chave))) {
        await window.hbAviso("Selecione um segmento válido para cada amostra.", "Segmento obrigatório");
        return;
    }

    const amostras = nomesAmostras.map((nome, indice) => ({
        id: crypto.randomUUID(),
        nome: nome,
        segmento: segmentosAmostras[indice],
        modeloVersao: 1
    }));
    // Mantido para compatibilidade com cadastros e relatórios antigos.
    const amostra = amostras[0].nome;

    // Cria um identificado único
    const id = crypto.randomUUID();

    // Organiza as informações
    const cliente = {
        id: id,
        empresa: empresa,
        contato: contato,
        amostra: amostra,
        amostras: amostras,
        criadoEm: new Date().toISOString(),
        status: "Aguardando resposta"
    };

    try {
        // Acessa a subpasta clientes
        const pastaClientes = await pastaDados.getDirectoryHandle(
            "clientes",
            { create: true }
        );

        
    // ======================================
    // CRIAR JSON COM O NOME DA EMPRESA
    // ======================================

    // Remove caracteres inválidos para nomes no Windows
    const nomeEmpresaArquivo = String(empresa || "Empresa")
        .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/[. ]+$/g, "")
        .slice(0, 60) || "Empresa";

    // Mantém o identificador único no nome
    const nomeArquivoCliente =
        nomeEmpresaArquivo + " - " + id + ".json";

    // Cria o arquivo JSON do cliente
    const arquivo = await pastaClientes.getFileHandle(
        nomeArquivoCliente,
        { create: true }
    );


        // Escreve os dados no arquivo
        const escrita = await arquivo.createWritable();

        await escrita.write(JSON.stringify(cliente, null, 2));
        await escrita.close();
        await carregarClientes();

        await window.hbAviso("Cliente salvo com sucesso!", "Cliente cadastrado");

        console.log("Cliente cadastrado:", cliente);

        formNovoCliente.reset();
        document.querySelectorAll("#listaAmostrasCadastro .hb-linha-amostra-cadastro")
            .forEach((linha, indice) => { if (indice > 0) linha.remove(); });
        hbAtualizarLinhasAmostras();

    } catch (erro) {
        console.error("Erro ao salvar cliente:", erro);
        await window.hbAviso("Não foi possível salvar o cliente.", "Erro ao cadastrar");
    }
});

/* LISTAR CLIENTES SALVOS */

async function carregarClientes() {
    if (!pastaDados) {
        return;
    }

    const lista = document.getElementById("listaFormularios");

    lista.innerHTML = "";

    try {
        const pastaClientes = await pastaDados.getDirectoryHandle("clientes")

        let quantidade = 0;

        for await (const arquivo of pastaClientes.values()) {
            if (arquivo.kind !== "file" || !arquivo.name.endsWith(".json")) {
                continue;
            }

            const conteudo = await arquivo.getFile();
            const texto = await conteudo.text();
            const cliente = JSON.parse(texto);

            const linha = document.createElement("tr");

            // CÉLULA DE SELEÇÃO DO FORMULÁRIO

            const celulaSelecao = document.createElement("td");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "hb-lixeira-item hb-formulario-item";

            //Relaciona a seleção ao ID real do cliente.
            checkbox.dataset.id = cliente.id;
            checkbox.hbCliente = cliente;

            checkbox.setAttribute(
                "aria-label",
                "Selecionar formulário de " + cliente.empresa
            );

            checkbox.addEventListener(
                "change",
                hbAtualizarSelecaoFormularios
            );

            celulaSelecao.appendChild(checkbox);
            linha.appendChild(celulaSelecao);

            
for (const [indice, valor] of [
    cliente.empresa,
    cliente.contato,
    cliente.status
].entries()) {

    const coluna = document.createElement("td");

    if (indice === 2) {

        // Cria a etiqueta do status
        const etiqueta = document.createElement("span");
        etiqueta.className = "status-etiqueta";

        const status = String(valor || "").trim();
        etiqueta.textContent = status || "Não informado";

        if (status === "Respondido") {
            etiqueta.classList.add("status-respondido");

        } else if (status === "Aguardando resposta") {
            etiqueta.classList.add("status-aguardando");

        } else if (status === "Encerrado") {
            etiqueta.classList.add("status-encerrado");
        }

        coluna.appendChild(etiqueta);

    } else {

        coluna.textContent = valor || "";

    }

    linha.appendChild(coluna);
}


            
        // ======================================
        // MENU DE AÇÕES DO CLIENTE
        // ======================================

        const acoes = document.createElement("td");
        acoes.className = "celula-acoes";

        // Botão dos três pontinhos
        const botaoMenu = document.createElement("button");
        botaoMenu.type = "button";
        botaoMenu.className = "btn-menu-acoes";
        botaoMenu.textContent = "⋮";
        botaoMenu.title = "Ações do cliente";
        botaoMenu.setAttribute(
            "aria-label",
            "Ações de " + cliente.empresa
        );
        botaoMenu.setAttribute("aria-haspopup", "menu");
        botaoMenu.setAttribute("aria-expanded", "false");

        // Abrir o menu ao clicar nos pontinhos
        botaoMenu.addEventListener("click", function(evento) {

            evento.stopPropagation();

            // Fecha qualquer outro menu que esteja aberto
            const menuAnterior = document.querySelector(
                ".menu-acoes-flutuante"
            );

            if (menuAnterior) {
                const eraEsteMenu =
                    menuAnterior.botaoOrigem === botaoMenu;

                menuAnterior.dispatchEvent(
                    new Event("fechar-menu-acoes")
                );

                // Clicar novamente fecha o próprio menu
                if (eraEsteMenu) {
                    return;
                }
            }

            // Cria o pequeno menu
            const menu = document.createElement("div");
            menu.className = "menu-acoes-flutuante";
            menu.setAttribute("role", "menu");
            menu.botaoOrigem = botaoMenu;

            botaoMenu.setAttribute("aria-expanded", "true");

            // Função para fechar e limpar eventos
            function fecharMenu() {

                menu.remove();

                botaoMenu.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.removeEventListener(
                    "click",
                    fecharAoClicarFora
                );

                document.removeEventListener(
                    "keydown",
                    fecharComEscape
                );

                document.removeEventListener(
                    "scroll",
                    fecharMenu,
                    true
                );

                window.removeEventListener(
                    "resize",
                    fecharMenu
                );
            }

            // Fecha ao clicar fora
            function fecharAoClicarFora(evento) {
                if (!menu.contains(evento.target)) {
                    fecharMenu();
                }
            }

            // Fecha ao apertar Esc
            function fecharComEscape(evento) {
                if (evento.key === "Escape") {
                    fecharMenu();
                    botaoMenu.focus();
                }
            }

            menu.addEventListener(
                "fechar-menu-acoes",
                fecharMenu
            );

            // Cria uma opção do menu
            function adicionarOpcao(texto, acao, classe = "") {

                const opcao = document.createElement("button");

                opcao.type = "button";
                opcao.className = "item-menu-acoes " + classe;
                opcao.textContent = texto;
                opcao.setAttribute("role", "menuitem");

                opcao.addEventListener("click", function() {

                    fecharMenu();

                    // Executa a função original da ação
                    acao();
                });

                menu.appendChild(opcao);
            }

            // VISUALIZAR CADASTRO
            adicionarOpcao("Visualizar", function() {
                abrirDetalhesCliente(cliente);
            });

            // GERAR LINK
            adicionarOpcao("Gerar Link", function() {
                gerarLinkCliente(cliente);
            });

            // ===================================
            // RESPOSTAS E RELATÓRIOS DO CLIENTE
            // ===================================

            // Opções disponíveis para formulários respondidos
            if (cliente.status === "Respondido") {

                // Abre as respostas técnicas na janela do painel
                adicionarOpcao("Ver Respostas", function() {
                    abrirRespostasCliente(cliente);
                });

                // Abre o PDF registrado em uma nova aba
                adicionarOpcao("Ver PDF", function() {
                    abrirHistoricoPDF(cliente);
                });
            }

            // FECHAR OU REABRIR
            const encerrado = cliente.status === "Encerrado";

            adicionarOpcao(
                encerrado ? "Reabrir" : "Fechar",
                async function() {
                    await alterarStatusFormulario(cliente);
                }
            );

            // EXCLUIR
            adicionarOpcao(
                "Excluir",
                async function() {
                    await excluirFormulario(cliente);
                },
                "item-menu-excluir"
            );

            // Insere o menu diretamente na página,
            // evitando que a tabela corte suas opções
            document.body.appendChild(menu);

            // Posiciona o menu próximo dos três pontinhos
            const posicao = botaoMenu.getBoundingClientRect();

            const larguraMenu = menu.offsetWidth;
            const alturaMenu = menu.offsetHeight;

            const esquerda = Math.max(
                8,
                Math.min(
                    posicao.right - larguraMenu,
                    window.innerWidth - larguraMenu - 8
                )
            );

            let topo = posicao.bottom + 6;

            // Abre para cima se não houver espaço abaixo
            if (
                topo + alturaMenu > window.innerHeight - 8
            ) {
                topo = posicao.top - alturaMenu - 6;
            }

            menu.style.left = esquerda + "px";
            menu.style.top = Math.max(8, topo) + "px";

            // Configura o fechamento automático
            document.addEventListener(
                "click",
                fecharAoClicarFora
            );

            document.addEventListener(
                "keydown",
                fecharComEscape
            );

            document.addEventListener(
                "scroll",
                fecharMenu,
                true
            );

            window.addEventListener(
                "resize",
                fecharMenu
            );

            // Permite navegar pelo menu com o teclado
            const primeiraOpcao = menu.querySelector(
                ".item-menu-acoes"
            );

            if (primeiraOpcao) {
                primeiraOpcao.focus();
            }
        });

        // Insere os três pontinhos na coluna Ações
        acoes.appendChild(botaoMenu);
        linha.appendChild(acoes);


            lista.appendChild(linha);
            quantidade++;
        }

        if (quantidade === 0) {
            lista.innerHTML = `
                <tr>
                    <td colspan="5" class="tabela-vazia">
                        Nenhum formulário cadastrado ainda.
                    </td>
                </tr>
            `;
        }

        // Atualiza o indicador de total
        const totalGeral = document.querySelector(
            ".indicadores .card h2"
        );

        if (totalGeral) {
            totalGeral.textContent = quantidade;
        }

        // Conta os formulários diretamente nas linhas da tabela
        const linhasClientes = lista.querySelectorAll("tr");

        let aguardando = 0;
        let respondidos = 0;

        linhasClientes.forEach(function(linha) {

            const colunas = linha.querySelectorAll("td");

            if (colunas.length < 4) {
                return;
            }

            const status = colunas[3].textContent.trim();

            if (status === "Aguardando resposta") {
                aguardando++;
            }

            if (status === "Respondido") {
                respondidos++;
            }
        });
        
        // Atualiza os cartões
        const indicadorAguardando = document.getElementById(
            "totalAguardando"
        );

        const indicadorRespondidos = document.getElementById(
            "totalRespondidos"
        );

        if (indicadorAguardando) {
            indicadorAguardando.textContent = aguardando;
        }

        if (indicadorRespondidos) {
            indicadorRespondidos.textContent = respondidos;
        }

    } catch (erro) {
        console.error("Erro ao carregar clientes:", erro);
        lista.innerHTML = `
            <tr>
                <td colspan="5" class="tabela-vazia">
                    Não foi possível carregar os cadastros.
                </td>
            </tr>
        `;
    }
}


/* ==========================================
   SELEÇÃO MÚLTIPLA - FORMULÁRIOS RECENTES
========================================== */

function hbAtualizarSelecaoFormularios() {

    const caixas = [
        ...document.querySelectorAll(
            "#listaFormularios .hb-formulario-item"
        )
    ];

    const marcadas = caixas.filter(
        caixa => caixa.checked
    );

    const selecionarTodos = document.getElementById(
        "hbSelecionarTodosFormularios"
    );

    const contador = document.getElementById(
        "hbContadorFormularios"
    );

    // Atualiza o contador.
    contador.textContent =
        `${marcadas.length} de ${caixas.length} selecionados`;

    // Atualiza a caixa Selecionar todos.
    selecionarTodos.checked =
        caixas.length > 0 &&
        marcadas.length === caixas.length;

    // Mostra seleção parcial quando necessário.
    selecionarTodos.indeterminate =
        marcadas.length > 0 &&
        marcadas.length < caixas.length;

    selecionarTodos.disabled = caixas.length === 0;

    // Habilita o botão somente quando houver seleção.
    const botaoLixeira = document.getElementById(
        "hbMoverSelecionadosLixeira"
    );

    if (botaoLixeira) {
        botaoLixeira.disabled = marcadas.length === 0;
    }

    // Destaca as linhas marcadas.
    caixas.forEach(caixa => {

        caixa.closest("tr").classList.toggle(
            "hb-formulario-selecionado",
            caixa.checked
        );
    });
}


/* ==========================================
   EXCLUSÃO EM LOTE - FORMULÁRIOS RECENTES
========================================== */

let hbExclusaoLoteFormulariosEmAndamento = false;

document.getElementById(
    "hbMoverSelecionadosLixeira"
)?.addEventListener("click", async function () {

    // Impede executar duas exclusões simultaneamente.
    if (hbExclusaoLoteFormulariosEmAndamento) {
        return;
    }

    // Localiza os checkboxes marcados.
    const caixas = [
        ...document.querySelectorAll(
            "#listaFormularios .hb-formulario-item:checked"
        )
    ];

    // Recupera os clientes correspondentes.
    const selecionados = caixas
        .map(caixa => caixa.hbCliente)
        .filter(cliente => cliente && cliente.id);

    if (selecionados.length === 0) {
        return;
    }

    if (!pastaDados) {
        await window.hbAviso(
            "Selecione a pasta Dados primeiro.",
            "Pasta não selecionada"
        );
        return;
    }

    hbExclusaoLoteFormulariosEmAndamento = true;
    this.disabled = true;

    try {

        // Uma única confirmação para todos.
        const confirmar = await window.hbConfirmar(
            `Mover ${selecionados.length} formulário(s) para a Lixeira?\n\n` +
            "Os cadastros serão copiados para a pasta excluidos " +
            "antes da remoção dos arquivos originais.",
            "Mover selecionados para a Lixeira"
        );

        if (!confirmar) {
            return;
        }

        let concluidos = 0;
        const falhas = [];

        // Processa os cadastros um de cada vez.
        for (const cliente of selecionados) {

            try {

                await excluirFormulario(cliente, {
                    confirmar: false,
                    atualizar: false,
                    avisar: false
                });

                concluidos++;

            } catch (erro) {

                console.error(
                    "Erro ao mover " + cliente.empresa,
                    erro
                );

                falhas.push(cliente.empresa);
            }
        }

        // Atualiza a tabela somente uma vez.
        await carregarClientes();

        // Monta o resumo da operação.
        let mensagem =
            `${concluidos} de ${selecionados.length} ` +
            "formulário(s) movido(s) para a Lixeira.";

        if (falhas.length > 0) {

            mensagem +=
                `\n\nNão foi possível mover ${falhas.length} ` +
                "formulário(s). Consulte o console para detalhes.";
        }

        await window.hbAviso(
            mensagem,
            falhas.length > 0
                ? "Exclusão parcialmente concluída"
                : "Formulários movidos"
        );

    } finally {

        hbExclusaoLoteFormulariosEmAndamento = false;

        hbAtualizarSelecaoFormularios();
    }
});


// AÇÃO DO CHECKBOX SELECIONAR TODOS

document.getElementById(
    "hbSelecionarTodosFormularios"
).addEventListener("change", function () {

    const caixas = document.querySelectorAll(
        "#listaFormularios .hb-formulario-item"
    );

    caixas.forEach(caixa => {
        caixa.checked = this.checked;
    });

    hbAtualizarSelecaoFormularios();
});


/* VISUALIZAR DETALHES DO CLIENTE */

const modalCliente = document.getElementById("modalCliente");

const fecharModal = document.getElementById("fecharModal");
const btnFecharDetalhes = document.getElementById("btnFecharDetalhes");

function abrirDetalhesCliente(cliente) {

    document.getElementById("detalheEmpresa").textContent =
        cliente.empresa || "Não informado";

    document.getElementById("detalheContato").textContent =
        cliente.contato || "Não informado";

    document.getElementById("detalheAmostra").textContent =
        Array.isArray(cliente.amostras) && cliente.amostras.length
            ? cliente.amostras.map(item => item.nome).join(" • ")
            : (cliente.amostra || "Não informado");

    document.getElementById("detalheStatus").textContent =
        cliente.status || "Não informado"

    const data = cliente.criadoEm
        ? new Date(cliente.criadoEm).toLocaleString("pt-BR")
        : "Não informada";

    document.getElementById("detalheData").textContent = data;

    modalCliente.style.display = "flex";
}

/* FECHAR JANELA */

function fecharDetalhesCliente() {
    modalCliente.style.display = "none";
}

fecharModal.addEventListener("click", fecharDetalhesCliente);

btnFecharDetalhes.addEventListener("click", fecharDetalhesCliente);

// Fecha ao clicar fora da janela
modalCliente.addEventListener("click", function(evento) {
    if (evento.target === modalCliente) {
        fecharDetalhesCliente();
    }
});

/* GERAR LINK PERSONALIZADO */

function gerarLinkCliente(cliente) {

    // Verifica se o cliente possui identificador
    if (!cliente.id) {
        window.hbAviso("Este cliente não possui um identificador válido.", "Link indisponível");
        return;
    }

    // Monta o endereço do formulário
    const url = new URL("cliente.html", window.location.href);

    // Adiciona o identificador à URL
    url.searchParams.set("id", cliente.id);

    // Mostra o link gerado
    window.hbMostrarLink(url.toString());
}

/* ALTERAR STATUS DO FORMULÁRIO */

async function alterarStatusFormulario(cliente) {

    if (!pastaDados) {
        await window.hbAviso("Selecione a pasta Dados primeiro.", "Pasta não selecionada");
        return;
    }

    const encerrado = cliente.status === "Encerrado";
    const novoStatus = encerrado ? "Aguardando resposta" : "Encerrado";

    const mensagem = encerrado
        ? `Deseja reabrir o formulário da empresa ${cliente.empresa}?`
        : `Deseja encerrar o formulário da empresa ${cliente.empresa}?`;

    if (!(await window.hbConfirmar(mensagem, "Alterar status do formulário"))) {
        return;
    }

    try {
       
    // Acessa a pasta clientes
    const pastaClientes =
        await pastaDados.getDirectoryHandle("clientes");

    // Localiza o cadastro pelo identificador,
    // independentemente do nome do arquivo
    const resultado = await localizarArquivoCliente(
        pastaClientes,
        cliente.id
    );

    const arquivo = resultado.arquivo;


        // Atualiza as informações
        cliente.status = novoStatus;
        cliente.atualizadoEm = new Date().toISOString();

        // Salva o arquivo atualizado
        const escrita = await arquivo.createWritable();

        await escrita.write(JSON.stringify(cliente, null, 2));
        await escrita.close();

        // Atualiza a tabela
        await carregarClientes();

        await window.hbAviso(
            encerrado
                ? "Formulário reaberto com sucessso!"
                : "Formulário encerrado com sucesso!", "Status atualizado"
        );
    } catch (erro) {
        console.error("Erro ao alterar status:", erro);

        await window.hbAviso(
            "Erro: " + erro.name +
            "\nDetalhes: " + erro.message, "Erro ao alterar status"
        );
    }


    hbAtualizarSelecaoFormularios();

}

/* EXCLUIR FORMULÁRIO COM BACKUP */

async function excluirFormulario(cliente, opcoes = {}) {

    if (!pastaDados) {
        await window.hbAviso("Selecione a pasta Dados priemeiro.", "Pasta não selecionada");
        return;
    }

    
// Na exclusão individual, solicita confirmação.
// Na exclusão em lote, a confirmação será feita uma única vez.

if (opcoes.confirmar !== false) {

    const confirmar = await window.hbConfirmar(
        `Deseja excluir o formulário de ${cliente.empresa}?\n\n` +
        "O cadastro será movido para a pasta excluidos.",
        "Mover para a Lixeira"
    );

    if (!confirmar) {
        return false;
    }
}


    try {
        const pastaClientes =
            await pastaDados.getDirectoryHandle("clientes");

        const pastaExcluidos =
            await pastaDados.getDirectoryHandle(
                "excluidos",
                { create: true }
            );

    // Localiza o cadastro pelo identificador,
    // mesmo que o arquivo tenha o nome da empresa
    const resultado = await localizarArquivoCliente(
        pastaClientes,
        cliente.id
    );

    // Preserva o nome real do arquivo
    const nomeArquivo = resultado.nome;

    // Obtém o arquivo original
    const arquivoOriginal = resultado.arquivo;


        const arquivo = await arquivoOriginal.getFile();
        const conteudoOriginal = await arquivo.text();

        // Confere se o JSON original é válido

        const dadosOriginais = JSON.parse(conteudoOriginal);

        if (dadosOriginais.id !== cliente.id) {
            throw new Error("Identificador do arquvio não confere.");
        }

        // Cria uma cópia na pasta excluidos
        const nomeBackup = cliente.id + "-" + Date.now() + ".json";

        const arquvioBackup =
            await pastaExcluidos.getFileHandle(
                nomeBackup,
                { create: true }
            );

        const escrita = await arquvioBackup.createWritable();

        await escrita.write(conteudoOriginal);
        await escrita.close();

        // Confere se a cópia foi salva corretamente
        const copiaSalva = await arquvioBackup.getFile();
        const conteudoCopia = await copiaSalva.text();

        if (conteudoCopia !== conteudoOriginal) {
            throw new Error("A cópia de segurança não foi validada.");
        }

        // Só remove o original depos da verificação
        await pastaClientes.removeEntry(nomeArquivo)

        
        // Atualiza o painel quando necessário.
        if (opcoes.atualizar !== false) {
            await carregarClientes();
        }

        // Exibe o aviso na exclusão individual.
        if (opcoes.avisar !== false) {
            await window.hbAviso(
                "Formulário movido para excluidos com sucesso!",
                "Movido para a Lixeira"
            );
        }

        return true;


    
        } catch (erro) {

            console.error("Erro ao excluir formulário:", erro);

            // Na exclusão em lote, entrega o erro
            // para a função que controla o grupo.
            if (opcoes.avisar === false) {
                throw erro;
            }

            await window.hbAviso(
                "Não foi possível concluir a exclusão.\n" +
                "Detalhes: " + erro.message,
                "Erro ao excluir"
            );

            return false;
        }

}

/* NAVEGAÇÃO DA LIXEIRA */

const menuLixeira = document.getElementById("menuLixeira");
const telaLixeira = document.getElementById("telaLixeira");
const btnVoltarLixeira = document.getElementById("btnVoltarLixeira");

const cabecalhoPainel = document.querySelector(".cabecalho");
const armazenamento = document.querySelector(".armazenamento");

function abrirLixeira() {
    telaNovoFormulario.style.display = "none";
    indicadores.style.display = "none";
    secaoFormularios.style.display = "none";

    cabecalhoPainel.style.display = "none";
    armazenamento.style.display = "none";

    telaLixeira.style.display = "block";
    carregarLixeira();
}

function voltarPainel() {
    telaLixeira.style.display = "none";
    telaNovoFormulario.style.display = "none";

    cabecalhoPainel.style.display = "flex";
    indicadores.style.display = "grid";
    secaoFormularios.style.display = "block";
    armazenamento.style.display= "flex";
}

menuLixeira.addEventListener("click", function(evento) {
    evento.preventDefault();
    abrirLixeira();
});

btnVoltarLixeira.addEventListener("click", voltarPainel);


/* CARREGAR FORMULÁRIOS EXCLUÍDOS */

async function carregarLixeira() {
    const lista = document.getElementById("listaExcluidos");

    lista.innerHTML = "";

    if (!pastaDados) {
        lista.innerHTML = `
            <tr>
                <td colspan="4" class="tabela-vazia">
                    Selecione a pasta Dados no painel primeiro.
                </td>
            </tr>
        `;
        return;
    }

    try {
        const pastaExcluidos = await pastaDados.getDirectoryHandle(
            "excluidos",
            { create: true }
        );

        let quantidade = 0;

        for await (const arquivo of pastaExcluidos.values()) {
            if (arquivo.kind !== "file" ||
                !arquivo.name.endsWith(".json")) {
                continue;
            }

            const conteudo = await arquivo.getFile();
            const texto = await conteudo.text();
            const cliente = JSON.parse(texto);

            const linha = document.createElement("tr");


            linha.dataset.hbArquivo = arquivo.name;
            linha.dataset.hbId = String(cliente.id);


            for (const valor of [
                cliente.empresa,
                cliente.contato,
                cliente.status
            ]) {
                const coluna = document.createElement("td");
                coluna.textContent = valor || "Não informado";
                linha.appendChild(coluna);
            }

            
const acoes = document.createElement("td");

const grupoBotoes = document.createElement("div");
grupoBotoes.className = "acoes-lixeira-botoes";

// BOTÃO RESTAURAR
const btnRestaurar = document.createElement("button");
btnRestaurar.type = "button";
btnRestaurar.className = "btn-restaurar";
btnRestaurar.textContent = "Restaurar";

btnRestaurar.addEventListener("click", async function() {
    await restaurarFormulario(cliente, arquivo.name);
});

// BOTÃO EXCLUIR DEFINITIVAMENTE
const btnExcluirDefinitivo = document.createElement("button");

btnExcluirDefinitivo.type = "button";
btnExcluirDefinitivo.className = "btn-excluir-definitivo";
btnExcluirDefinitivo.title = "Excluir definitivamente";
btnExcluirDefinitivo.setAttribute(
    "aria-label",
    "Excluir definitivamente"
);

btnExcluirDefinitivo.innerHTML = `
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.9"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <path d="M3 6h18"></path>
        <path d="M8 6V4h8v2"></path>
        <path d="M19 6l-1 14H6L5 6"></path>
        <path d="M10 11v6"></path>
        <path d="M14 11v6"></path>
    </svg>
`;

btnExcluirDefinitivo.addEventListener("click", async function() {
    await excluirDefinitivamenteFormulario(
        cliente,
        arquivo.name
    );
});

// ADICIONAR OS BOTÕES
grupoBotoes.append(
    btnRestaurar,
    btnExcluirDefinitivo
);

acoes.appendChild(grupoBotoes);
linha.appendChild(acoes);
lista.appendChild(linha);


            quantidade++;
        }

        if (quantidade === 0) {
            lista.innerHTML = `
                <tr>
                    <td colspan="4" class="tabela-vazia">
                        Nenhum formulário excluído.
                    </td>
                </tr>
            `;
        }

    } catch (erro) {
        console.error("Erro ao carregar a lixeira:", erro);
        lista.innerHTML = `
            <tr>
                <td colspan="4" class="tabela-vazia">
                    Não foi possível carregar a lixeira.
                </td>
            </tr>
        `;
    }

    
    hbConfigurarSelecaoLixeira();

}


/* ==========================================
   EXCLUIR DEFINITIVAMENTE DA LIXEIRA
========================================== */

async function excluirDefinitivamenteFormulario(
    cliente,
    nomeBackup
) {

    if (!pastaDados || !cliente?.id || !nomeBackup) {
        await window.hbAviso(
            "Não foi possível identificar o cadastro ou a pasta Dados.",
            "Exclusão indisponível"
        );
        return;
    }

    // CONFIRMAÇÃO ANTES DE EXCLUIR
    const confirmou = await window.hbConfirmar(
        `Deseja excluir definitivamente o cadastro de "${cliente.empresa}"?\n\n` +
        "Esta operação não poderá ser desfeita.\n" +
        "O arquivo será removido da Lixeira.",
        "Exclusão permanente"
    );

    if (!confirmou) {
        return;
    }

    try {
        // ACESSAR A PASTA DA LIXEIRA
        const pastaExcluidos =
            await pastaDados.getDirectoryHandle("excluidos");

        // LOCALIZAR O ARQUIVO
        const arquivoBackup =
            await pastaExcluidos.getFileHandle(nomeBackup);

        // CONFERIR O IDENTIFICADOR
        const arquivo = await arquivoBackup.getFile();
        const dados = JSON.parse(await arquivo.text());

        if (dados.id !== cliente.id) {
            throw new Error(
                "O identificador do arquivo não corresponde ao cadastro."
            );
        }

        // EXCLUSÃO DEFINITIVA DO JSON
        await pastaExcluidos.removeEntry(nomeBackup);

        // ATUALIZAR A LIXEIRA
        await carregarLixeira();

        await window.hbAviso(
            "O cadastro foi removido permanentemente da Lixeira.",
            "Exclusão concluída"
        );

    } catch (erro) {

        console.error(
            "Erro na exclusão permanente:",
            erro
        );

        await window.hbAviso(
            "Não foi possível excluir o cadastro.\n\n" +
            erro.message,
            "Erro ao excluir"
        );
    }
}



/* RESTAURAR FORMULÁRIO EXCLUÍDO */

async function restaurarFormulario(cliente, nomeBackup) {

    if (!pastaDados || !cliente.id) {
        await window.hbAviso("Pasta ou cadastro inválido.", "Cadastro inválido");
        return;
    }

    const confirmar = await window.hbConfirmar(
        `Deseja restaurar o formulário de ${cliente.empresa}?`, "Restaurar formulário"
    );

    if (!confirmar) {
        return;
    }

    try {
        const pastaExcluidos =
            await pastaDados.getDirectoryHandle("excluidos");

        const pastaClientes =
            await pastaDados.getDirectoryHandle(
                "clientes",
                { create: true }
            );

        // Lê o backup
        const arquivoBackup =
            await pastaExcluidos.getFileHandle(nomeBackup);

        const backup = await arquivoBackup.getFile();
        const texto = await backup.text();

        const dados = JSON.parse(texto);

        if (dados.id !== cliente.id) {
            throw new Error("Identificador não confere.");
        }

       
    // ======================================
    // VERIFICAR SE O CADASTRO JÁ EXISTE
    // ======================================

    
    // ======================================
    // NOME DO ARQUIVO AO RESTAURAR
    // ======================================

    // Remove caracteres inválidos para o Windows
    const nomeEmpresaRestaurada = String(
        cliente.empresa || "Empresa"
    )
        .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/[. ]+$/g, "")
        .slice(0, 60) || "Empresa";

    // Monta o nome com empresa e identificador
    const nomeOriginal =
        nomeEmpresaRestaurada + " - " +
        cliente.id + ".json";


    // Procura qualquer cadastro ativo com o mesmo ID,
    // independentemente do nome do arquivo
    let arquivoExistente = false;

    for await (const [nome, entrada] of pastaClientes.entries()) {

        if (entrada.kind !== "file") {
            continue;
        }

        if (!nome.toLowerCase().endsWith(".json")) {
            continue;
        }

        const arquivoAtual = await entrada.getFile();
        const textoAtual = await arquivoAtual.text();

        let cadastroAtual;

        try {
            cadastroAtual = JSON.parse(textoAtual);
        } catch (erro) {
            continue;
        }

        if (cadastroAtual.id === cliente.id) {
            arquivoExistente = true;
            break;
        }
    }

    // Impede restaurar um cadastro duplicado
    if (arquivoExistente) {

        await window.hbAviso(
            "Já existe um cadastro ativo com esse identificador. " +
            "A restauração foi cancelada.", "Restauração cancelada"
        );

        return;
    }


        // Cria o arquivo restaurado
        const arquivoRestaurado =
            await pastaClientes.getFileHandle(
                nomeOriginal,
                { create: true }
            );

        const escrita = await arquivoRestaurado.createWritable();

        await escrita.write(texto);
        await escrita.close();

        // Confere se os dados foram restaurados
        const verificacao = await arquivoRestaurado.getFile();
        const textoRestaurado = await verificacao.text();

        if (textoRestaurado !== texto) {
            throw new Error("Falha na verificação da restauração.");
        }

        // Remove o backup da Lixeira
        await pastaExcluidos.removeEntry(nomeBackup);

        // Atualiza as duas listas
        await carregarLixeira();
        await carregarClientes();

        await window.hbAviso("Formulário restaurado com sucesso!", "Formulário restaurado");

    } catch (erro) {
        console.error("Erro ao restaurar:", erro);

        await window.hbAviso(
            "Não foi possível restaurar o formulário.\n" +
            erro.message, "Erro ao restaurar"
        );
    }
}


/* ======================================
   LOCALIZAR CADASTRO PELO IDENTIFICADOR
====================================== */

async function localizarArquivoCliente(pastaClientes, idCliente) {

    // Primeiro procura o formato antigo: ID.json
    const nomeAntigo = idCliente + ".json";

    try {
        const arquivo = await pastaClientes.getFileHandle(nomeAntigo);

        return {
            nome: nomeAntigo,
            arquivo: arquivo
        };

    } catch (erro) {

        if (erro.name !== "NotFoundError") {
            throw erro;
        }
    }

    // Depois procura entre os arquivos com nome da empresa
    for await (const [nome, arquivo] of pastaClientes.entries()) {

        if (arquivo.kind !== "file") {
            continue;
        }

        if (!nome.toLowerCase().endsWith(".json")) {
            continue;
        }

        // Confere o identificador dentro do JSON
        const conteudo = await arquivo.getFile();
        const texto = await conteudo.text();
        let cadastro;

        try {
            cadastro = JSON.parse(texto);
        } catch (erro) {
            // Ignora arquivos que não são JSONs válidos
            continue;
        }

        if (cadastro.id === idCliente) {

            return {
                nome: nome,
                arquivo: arquivo
            };
        }
    }

    throw new Error(
        "Não foi encontrado um cadastro com esse identificador."
    );
}


/* ======================================
   RELATÓRIO ATUAL DO PAINEL COMERCIAL
====================================== */

let relatorioAtual = null;


/* ======================================
   CARREGAR RESPOSTAS REAIS DO CLIENTE
====================================== */

/* Permite consultar/gerar PDF de cada amostra, preservando a versão do teste. */
function hbMontarSeletorResultados(cliente, avaliacoes, selecionado, registro, corpo) {
    if (avaliacoes.length < 2) return;
    const area = document.createElement("div");
    area.className = "hb-relatorio-amostras";
    const titulo = document.createElement("strong");
    titulo.textContent = "Escolha a amostra para visualizar ou gerar PDF:";
    const lista = document.createElement("div");
    lista.className = "hb-relatorio-amostras-lista";
    avaliacoes.forEach((item, indice) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "hb-relatorio-amostra-btn";
        botao.textContent = (indice + 1) + ". " + item.nome;
        botao.setAttribute("aria-pressed", String(indice === selecionado));
        if (indice === selecionado) botao.classList.add("ativo");
        botao.addEventListener("click", () => abrirRespostasCliente(cliente, indice, registro));
        lista.appendChild(botao);
    });
    area.append(titulo, lista);
    corpo.appendChild(area);
}

async function abrirRespostasCliente(cliente, indiceAmostra = 0, registroEmMemoria = null) {

        relatorioAtual = null;

    // Verifica se a pasta Dados está conectada
    if (!pastaDados) {
        await window.hbAviso("Selecione a pasta Dados primeiro.", "Pasta não selecionada");
        return;
    }

    try {

        // Abre a pasta de respostas
        const pastaRespostas =
            await pastaDados.getDirectoryHandle("respostas");

        let respostaEncontrada = registroEmMemoria;

        // Procura o JSON correspondente ao cliente
        if (!registroEmMemoria) for await (const [nome, entrada] of pastaRespostas.entries()) {

            if (entrada.kind !== "file") {
                continue;
            }

            if (!nome.toLowerCase().endsWith(".json")) {
                continue;
            }

            const arquivo = await entrada.getFile();

            let registro;

            try {
                registro = JSON.parse(await arquivo.text());
            } catch (erro) {
                continue;
            }

            // Confere o identificador do formulário
            if (registro.idFormulario === cliente.id) {

                // Mantém a versão mais recente encontrada
                if (
                    !respostaEncontrada ||
                    Number(registro.versao) >
                    Number(respostaEncontrada.versao)
                ) {
                    respostaEncontrada = registro;
                }
            }
        }

        // Caso não exista uma resposta para o cliente
        if (!respostaEncontrada) {
            await window.hbAviso(
                "Nenhuma resposta foi encontrada para " +
                "este formulário.", "Nenhuma resposta"
            );
            return;
        }

        // ======================================
        // EXIBIR RESPOSTAS NA JANELA DO PAINEL
        // ======================================

        
        // Formato novo: avaliações independentes. Formato antigo: uma única amostra.
        const avaliacoes = Array.isArray(respostaEncontrada.amostrasRespostas) &&
            respostaEncontrada.amostrasRespostas.length
            ? respostaEncontrada.amostrasRespostas
            : [{ id: "legado", nome: cliente.amostra || "Amostra", respostas: respostaEncontrada.respostas || {} }];

        const indice = Math.max(0, Math.min(indiceAmostra, avaliacoes.length - 1));
        const selecionada = avaliacoes[indice];
        const nomeAmostraAtual = selecionada.nome || "Amostra " + (indice + 1);
        const respostas = selecionada.respostas || {};
        const registroAmostra = Array.isArray(cliente.amostras)
            ? cliente.amostras.find(item => item.id === selecionada.id) : null;
        const chaveModelo = selecionada.segmento || registroAmostra?.segmento ||
            respostas.segmentoAvaliacao || respostaEncontrada.segmento || "panificacao";
        const modeloRelatorio = hbObterModeloSegmento(chaveModelo);

        relatorioAtual = {
            idFormulario: cliente.id,
            empresa: cliente.empresa,
            amostra: nomeAmostraAtual,
            segmento: modeloRelatorio.rotulo,
            amostraId: String(selecionada.id || "a" + (indice + 1)),
            multiamostra: avaliacoes.length > 1,
            versao: Number(respostaEncontrada.versao),
            enviadoEm: respostaEncontrada.enviadoEm
        };

        // Identificação do cliente
        document.getElementById("resultadoEmpresa").textContent =
            cliente.empresa || "Não informado";

        document.getElementById("resultadoContato").textContent =
            cliente.contato || "Não informado";

        document.getElementById("resultadoAmostra").textContent =
            nomeAmostraAtual;

        document.getElementById("resultadoVersao").textContent =
            respostaEncontrada.versao || 1;

        // Área que receberá as respostas
        const corpo = document.getElementById("resultadosCorpo");
        
        // Limpa os resultados do cliente anterior
        corpo.replaceChildren();
        hbMontarSeletorResultados(cliente, avaliacoes, indice, respostaEncontrada, corpo);

        // Cria a primeira seção
        const secao = document.createElement("section");
        secao.className = "resultado-secao";

        const titulo = document.createElement("h3");
        titulo.textContent = "1. Identificação do Teste";

        secao.appendChild(titulo)

        // Função auxiliar para criar linhas
        function adicionarLinha(rotulo, valor) {

            const linha = document.createElement("div");
            linha.className = "resultado-linha";

            const nomeCampo = document.createElement("span")
            nomeCampo.textContent = rotulo;

            const valorCampo = document.createElement("strong");
            valorCampo.textContent = valor || "Não informado";

            linha.appendChild(nomeCampo);
            linha.appendChild(valorCampo);

            secao.appendChild(linha);
        }

        // Informações da primeira etapa
        adicionarLinha("Segmento de avaliação", modeloRelatorio.rotulo);
        adicionarLinha(
                "Data do teste",
                respostas.dataTeste
        );

        adicionarLinha(
            "Tipo de produto",
            respostas.tipoProduto
        );

        // Mostra a descrição somente quando for Outro
        if (respostas.tipoProduto === "Outro") {
            adicionarLinha(
                "Produto informado",
                respostas.outroProduto
            );
        }

        corpo.appendChild(secao);

        
        // ======================================
        // 2. COMPARAÇÃO DAS RECEITAS
        // ======================================

        const secaoReceitas = document.createElement("section");
        secaoReceitas.className = "resultado-secao";

        const tituloReceitas = document.createElement("h3");
        tituloReceitas.textContent = "2. Comparação das Receitas";

        secaoReceitas.appendChild(tituloReceitas);

        const tabelaReceitas = document.createElement("table");
        tabelaReceitas.className = "tabela-resultados-receita";

        // Cabeçalho da tabela
        const cabecalhoReceitas = document.createElement("thead");
        const linhaCabecalho = document.createElement("tr");

        ["Parâmetro", "Receita Padrão", "Healthy Bread"].forEach(
            function(texto) {
                const th = document.createElement("th");
                th.textContent = texto;
                linhaCabecalho.appendChild(th);
            }
        );

        cabecalhoReceitas.appendChild(linhaCabecalho);
        tabelaReceitas.appendChild(cabecalhoReceitas);

        // Corpo da tabela
        const corpoTabela = document.createElement("tbody");

        const parametrosReceitas = modeloRelatorio.receita.map(parametro => [
            parametro.titulo,
            parametro.padrao,
            parametro.teste,
            parametro.unidade
        ]);

        parametrosReceitas.forEach(function(parametro) {

            const [rotulo, campoPadrao, campoTeste, unidade] = parametro;

            const linha = document.createElement("tr");

            const celulaParametro = document.createElement("td");
            celulaParametro.textContent = rotulo;

            const celulaPadrao = document.createElement("td");
            celulaPadrao.dataset.label = "Receita Padrão";
            celulaPadrao.textContent =
                respostas[campoPadrao] !== "" &&
                respostas[campoPadrao] !== undefined
                    ? respostas[campoPadrao] + " " + unidade
                    : "Não informado";

            const celulaTeste = document.createElement("td");
            celulaTeste.dataset.label = "Healthy Bread";
            celulaTeste.textContent =
                respostas[campoTeste] !== "" &&
                respostas[campoTeste] !== undefined
                    ? respostas[campoTeste] + " " + unidade
                    : "Não informado";

            linha.appendChild(celulaParametro);
            linha.appendChild(celulaPadrao);
            linha.appendChild(celulaTeste);

            corpoTabela.appendChild(linha);
        });

        tabelaReceitas.appendChild(corpoTabela);
        secaoReceitas.appendChild(tabelaReceitas);

        // Adiciona a segunda seção à janela
        corpo.appendChild(secaoReceitas);

        
        // ======================================
        // 3. AVALIAÇÃO EM PROCESSO
        // ======================================

        const secaoProcesso = document.createElement("section");
        secaoProcesso.className = "resultado-secao";

        const tituloProcesso = document.createElement("h3");
        tituloProcesso.textContent = "3. Avaliação em Processo";

        secaoProcesso.appendChild(tituloProcesso);

        // Características avaliadas no formulário
        const atributosProcesso = modeloRelatorio.processo.map(atributo => ({
            titulo: atributo.titulo,
            padrao: atributo.id + "Padrao",
            teste: atributo.id + "Teste",
            observacao: "observacao" + atributo.id
        }));

        // Cria cada cartão de avaliação
        atributosProcesso.forEach(function(atributo) {

            const card = document.createElement("div");
            card.className = "resultado-card-avaliacao";

            const titulo = document.createElement("h4");
            titulo.textContent = atributo.titulo;

            card.appendChild(titulo);

            // Área das duas notas
            const notas = document.createElement("div");
            notas.className = "resultado-notas";

            function criarNota(rotulo, campo) {

                const grupo = document.createElement("div");
                grupo.className = "resultado-nota-grupo";

                const label = document.createElement("span");
                label.textContent = rotulo;

                const valor = document.createElement("strong");

                const nota = respostas[campo];

                valor.textContent =
                    nota !== undefined && nota !== ""
                        ? nota + " / 5"
                        : "Não informado";

                grupo.appendChild(label);
                grupo.appendChild(valor);

                return grupo;
            }

            notas.appendChild(
                criarNota("Padrão atual", atributo.padrao)
            );

            notas.appendChild(
                criarNota("Healthy Bread", atributo.teste)
            );

            card.appendChild(notas);

            // Observações técnicas
            const observacoes = document.createElement("div");
            observacoes.className = "resultado-observacao";

            const labelObservacao = document.createElement("span");
            labelObservacao.textContent = "Observações técnicas";

            const textoObservacao = document.createElement("p");

            textoObservacao.textContent =
                respostas[atributo.observacao] || "Nenhuma observação registrada.";

            observacoes.appendChild(labelObservacao);
            observacoes.appendChild(textoObservacao);

            card.appendChild(observacoes);

            secaoProcesso.appendChild(card);
        });

        // Adiciona a terceira seção à janela
        corpo.appendChild(secaoProcesso);

        
        // ======================================
        // 4. AVALIAÇÃO DO PRODUTO ACABADO
        // ======================================

        const secaoProduto = document.createElement("section");
        secaoProduto.className = "resultado-secao";

        const tituloProduto = document.createElement("h3");
        tituloProduto.textContent = "4. Avaliação do Produto Acabado";

        secaoProduto.appendChild(tituloProduto);

        // Características avaliadas no produto final
        const atributosProdutoFinal = modeloRelatorio.produto.map(atributo => ({
            titulo: atributo.titulo,
            padrao: atributo.id + "Padrao",
            teste: atributo.id + "Teste",
            observacao: "observacao" + atributo.id
        }));

        // Criar os cinco cartões
        atributosProdutoFinal.forEach(function(atributo) {

            const card = document.createElement("div");
            card.className = "resultado-card-avaliacao";

            const titulo = document.createElement("h4");
            titulo.textContent = atributo.titulo;

            card.appendChild(titulo);

            // Área das notas
            const notas = document.createElement("div");
            notas.className = "resultado-notas";

            // Nota do produto padrão
            const grupoPadrao = document.createElement("div");
            grupoPadrao.className = "resultado-nota-grupo";

            const labelPadrao = document.createElement("span");
            labelPadrao.textContent = "Padrão atual";

            const valorPadrao = document.createElement("strong");

            const notaPadrao = respostas[atributo.padrao];

            valorPadrao.textContent =
                notaPadrao !== undefined && notaPadrao !== ""
                    ? notaPadrao + " / 5"
                    : "Não informado";

            grupoPadrao.appendChild(labelPadrao);
            grupoPadrao.appendChild(valorPadrao);

            // Nota da amostra Healthy Bread
            const grupoTeste = document.createElement("div");
            grupoTeste.className = "resultado-nota-grupo";

            const labelTeste = document.createElement("span");
            labelTeste.textContent = "Healthy Bread";

            const valorTeste = document.createElement("strong");

            const notaTeste = respostas[atributo.teste];

            valorTeste.textContent =
                notaTeste !== undefined && notaTeste !== ""
                    ? notaTeste + " / 5"
                    : "Não informado";

            grupoTeste.appendChild(labelTeste);
            grupoTeste.appendChild(valorTeste);

            // Adicionar as duas notas
            notas.appendChild(grupoPadrao);
            notas.appendChild(grupoTeste);

            card.appendChild(notas);

            // Observações técnicas
            const observacoes = document.createElement("div");
            observacoes.className = "resultado-observacao";

            const labelObservacao = document.createElement("span");
            labelObservacao.textContent = "Observações técnicas";

            const textoObservacao = document.createElement("p");
            textoObservacao.textContent =
                respostas[atributo.observacao] ||
                "Nenhuma observação registrada.";

            observacoes.appendChild(labelObservacao);
            observacoes.appendChild(textoObservacao);

            card.appendChild(observacoes);

            secaoProduto.appendChild(card);
        });

        // Adiciona a quarta seção à janela
        corpo.appendChild(secaoProduto);

        
        // ======================================
        // 5. SHELF-LIFE E PARECER TÉCNICO
        // ======================================

        const secaoShelf = document.createElement("section");
        secaoShelf.className = "resultado-secao";

        const tituloShelf = document.createElement("h3");
        tituloShelf.textContent = "5. Shelf-life e Parecer Técnico";
        secaoShelf.appendChild(tituloShelf);

        // SUBTÍTULO DE ACOMPANHAMENTO
        const subtituloShelf = document.createElement("h4");
        subtituloShelf.className = "resultado-subtitulo";
        subtituloShelf.textContent = modeloRelatorio.shelfTitulo;

        secaoShelf.appendChild(subtituloShelf);

        // CONTAINER DOS QUATRO DIAS
        const listaDias = document.createElement("div");
        listaDias.className = "resultado-lista-shelf";

        const diasShelf = [
            ["Dia 05", "shelfDia05"],
            ["Dia 10", "shelfDia10"],
            ["Dia 15", "shelfDia15"],
            ["Dia 20", "shelfDia20"]
        ];

        diasShelf.forEach(function(dia) {

            const [rotulo, campo] = dia;

            const card = document.createElement("div");
            card.className = "resultado-card-shelf";

            const tituloDia = document.createElement("span");
            tituloDia.textContent = rotulo;

            const valorDia = document.createElement("strong");

            const valor = respostas[campo];

            valorDia.textContent =
                valor !== undefined && valor !== ""
                    ? valor
                    : "Não informado";

            card.appendChild(tituloDia);
            card.appendChild(valorDia);

            listaDias.appendChild(card);
        });

        secaoShelf.appendChild(listaDias);

        // PARECER TÉCNICO
        const subtituloParecer = document.createElement("h4");
        subtituloParecer.className = "resultado-subtitulo";
        subtituloParecer.textContent = "Parecer do Responsável Técnico";

        secaoShelf.appendChild(subtituloParecer);

        // Função auxiliar para mostrar cada informação
        function adicionarLinhaParecer(rotulo, valor) {

            const linha = document.createElement("div");
            linha.className = "resultado-linha";

            const nomeCampo = document.createElement("span");
            nomeCampo.textContent = rotulo;

            const valorCampo = document.createElement("strong");
            valorCampo.textContent =
                valor !== undefined && valor !== ""
                    ? valor
                    : "Não informado";

            linha.appendChild(nomeCampo);
            linha.appendChild(valorCampo);

            secaoShelf.appendChild(linha);
        }

        adicionarLinhaParecer(
            "Resultado do teste",
            respostas.parecerTecnico
        );

        adicionarLinhaParecer(
            "Comentários gerais / Ajustes necessários",
            respostas.comentariosGerais
        );

        adicionarLinhaParecer(
            modeloRelatorio.responsavel,
            respostas.responsavelTecnico
        );

        // ADICIONA A QUINTA SEÇÃO À JANELA
        corpo.appendChild(secaoShelf);


        // Abre a janela
        document.getElementById("modalResultados").hidden = false;

    } catch (erro) {

        console.error("Erro ao carregar respostas:", erro);

        await window.hbAviso(
            "Não foi possível carregar as respostas.\n\n" +
            erro.message, "Erro ao carregar respostas"
        );
    }
}


/* ======================================
   CONTROLE DA JANELA DE RESULTADOS
====================================== */

// Fecha a janela de resultados
function fecharJanelaResultados() {

    const modal = document.getElementById(
        "modalResultados"
    );

    if (modal) {
        modal.hidden = true;
    }
}

// Conecta os botões de fechamento
function configurarBotoesResultados() {

    const botaoX = document.getElementById(
        "btnFecharResultados"
    );

    const botaoFechar = document.getElementById(
        "btnFecharResultadosRodape"
    );

    // Botão X do cabeçalho
    if (botaoX) {
        botaoX.addEventListener(
            "click",
            fecharJanelaResultados
        );
    }

    // Botão Fechar do rodapé
    if (botaoFechar) {
        botaoFechar.addEventListener(
            "click",
            fecharJanelaResultados
        );
    }
}

// Aguarda a estrutura HTML estar disponível
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        configurarBotoesResultados
    );

} else {

    configurarBotoesResultados();

}



// Aguarda o carregamento do HTML

/* ======================================
   GERAR PDF PELA IMPRESSÃO DO EDGE
====================================== */

function configurarBotaoPDF() {

    const botao = document.getElementById("btnGerarPDF");

    if (!botao) {
        console.error("Botão Gerar PDF não encontrado.");
        return;
    }

    // Evita configurar o botão duas vezes
    if (botao.dataset.pdfConfigurado === "sim") {
        return;
    }

    botao.dataset.pdfConfigurado = "sim";

    botao.addEventListener("click", function() {

        const modal = document.getElementById(
            "modalResultados"
        );

        // Verifica se a janela de resultados está aberta
        if (!modal || modal.hidden) {

            window.hbAviso(
                "Abra as respostas de um cliente primeiro.", "Respostas não abertas"
            );

            return;
        }

        // Abre a impressão do Microsoft Edge
        window.print();

    });
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        configurarBotaoPDF
    );

} else {

    configurarBotaoPDF();

}


/* ======================================
   TESTE DO NOVO PDF COM TEXTO NATIVO
====================================== */

function testarPDFNativo() {

    // Verifica se a biblioteca foi carregada
    if (!window.jspdf || !window.jspdf.jsPDF) {
        window.hbAviso("A biblioteca jsPDF não foi carregada.", "Biblioteca indisponível");
        return;
    }

    // Verifica se os resultados estão abertos
    const modal = document.getElementById("modalResultados");

    if (!modal || modal.hidden) {
        window.hbAviso("Abra as respostas de um cliente primeiro.", "Respostas não abertas");
        return;
    }

    // Inicia um documento A4
    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
    });

    // Cores da Healthy Bread
    const verde = [40, 91, 62];
    const cinza = [100, 115, 105];

    // Faixa verde do cabeçalho
    pdf.setFillColor(...verde);
    pdf.rect(0, 0, 210, 35, "F");

    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.text("HEALTHY BREAD | RELATORIO TECNICO", 15, 14);

    pdf.setFontSize(18);
    pdf.text("Resultados do Teste", 15, 25);

    // Busca os dados reais da janela
    const empresa = document.getElementById(
        "resultadoEmpresa"
    ).textContent;

    const contato = document.getElementById(
        "resultadoContato"
    ).textContent;

    const amostra = document.getElementById(
        "resultadoAmostra"
    ).textContent;

    const versao = document.getElementById(
        "resultadoVersao"
    ).textContent;

    // Área de identificação
    pdf.setFillColor(245, 248, 245);
    pdf.roundedRect(12, 45, 186, 68, 3, 3, "F");

    pdf.setFontSize(10);

    function escreverCampo(rotulo, valor, x, y) {

        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(...cinza);
        pdf.text(rotulo, x, y);

        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(...verde);

        // Quebra textos longos em linhas
        const linhas = pdf.splitTextToSize(
            String(valor || "Não informado"),
            78
        );

        pdf.text(linhas.slice(0, 2), x, y + 7);
    }

    escreverCampo("Empresa", empresa, 20, 57);
    escreverCampo("Contato", contato, 112, 57);
    escreverCampo("Amostra", amostra, 20, 87);
    escreverCampo("Versao", versao, 112, 87);

    // Primeira seção do relatório
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(...verde);
    pdf.setFontSize(14);
    pdf.text("1. Identificacao do Teste", 15, 130);

    pdf.setDrawColor(220, 230, 222);
    pdf.line(15, 136, 195, 136);

    // Recupera os campos exibidos na primeira seção
    const secaoIdentificacao = modal.querySelector(
        ".resultado-secao"
    );

    if (secaoIdentificacao) {

        const linhas = secaoIdentificacao.querySelectorAll(
            ".resultado-linha"
        );

        let y = 148;

        linhas.forEach(function(linha) {

            const rotulo = linha.querySelector("span");
            const valor = linha.querySelector("strong");

            if (!rotulo || !valor) {
                return;
            }

            pdf.setFontSize(10);

            pdf.setFont("helvetica", "normal");
            pdf.setTextColor(...cinza);
            pdf.text(rotulo.textContent, 18, y);

            pdf.setFont("helvetica", "bold");
            pdf.setTextColor(38, 61, 45);
            pdf.text(valor.textContent, 190, y, {
                align: "right"
            });

            y += 12;
        });
    }

    // Rodapé do relatório
    pdf.setDrawColor(220, 230, 222);
    pdf.line(15, 277, 195, 277);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(...cinza);
    pdf.text("Healthy Bread | Teste de PDF nativo", 15, 284);
    pdf.text("Pagina 1", 195, 284, {
        align: "right"
    });

    // Baixa o documento de teste
    pdf.save("Healthy-Bread-Teste-PDF-Nativo.pdf");
}


/* ======================================
   REGISTRAR PDF NO ARMAZENAMENTO LOCAL
====================================== */

// Limpa caracteres inválidos para nomes de arquivos
function limparNomeRegistroPDF(texto) {

    return String(texto || "Nao informado")
        .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/[. ]+$/g, "")
        .slice(0, 50) || "Nao informado";
}


// Configura o botão Registrar PDF
function configurarRegistroPDF() {

    const botao = document.getElementById(
        "btnRegistrarPDF"
    );

    if (!botao) {
        console.error("Botão Registrar PDF não encontrado.");
        return;
    }

    botao.addEventListener("click", async function() {

        // Confere se a pasta Dados está conectada
        if (!pastaDados) {
            await window.hbAviso("Selecione a pasta Dados primeiro.", "Pasta não selecionada");
            return;
        }

        // Confere se existe um relatório aberto
        if (!relatorioAtual || !relatorioAtual.idFormulario) {
            await window.hbAviso("Abra as respostas de um cliente primeiro.", "Respostas não abertas");
            return;
        }

        // Guarda a identificação para evitar confusões
        const relatorio = { ...relatorioAtual };

        const versao = Number(relatorio.versao);

        if (!Number.isInteger(versao) || versao < 1) {
            await window.hbAviso("A versão do relatório é inválida.", "Versão inválida");
            return;
        }

        // Verifica se o navegador permite selecionar arquivos
        if (!window.showOpenFilePicker) {
            await window.hbAviso(
                "Seu navegador não permite selecionar " +
                "arquivos por este método.", "Recurso indisponível"
            );
            return;
        }

        try {

            // Abre a seleção de arquivos PDF
            const arquivos = await window.showOpenFilePicker({
                multiple: false,
                types: [
                    {
                        description: "Documento PDF",
                        accept: {
                            "application/pdf": [".pdf"]
                        }
                    }
                ]
            });

            if (!arquivos.length) {
                return;
            }

            const arquivoSelecionado =
                await arquivos[0].getFile();

            // Confere se o arquivo parece ser um PDF
            const assinatura = await arquivoSelecionado
                .slice(0, 5)
                .text();

            if (
                !arquivoSelecionado.name.toLowerCase().endsWith(".pdf") ||
                assinatura !== "%PDF-"
            ) {
                throw new Error(
                    "O arquivo selecionado não parece ser um PDF válido."
                );
            }

            if (arquivoSelecionado.size === 0) {
                throw new Error("O arquivo selecionado está vazio.");
            }

            // Monta o nome definitivo do relatório
            const empresa = limparNomeRegistroPDF(
                relatorio.empresa
            );

            const amostra = limparNomeRegistroPDF(
                relatorio.amostra
            );

            const identificador = relatorio.idFormulario;

            
    // Data de registro no formato DD-MM-AAAA
    const agora = new Date();

    const dia = String(agora.getDate()).padStart(2, "0");
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const ano = agora.getFullYear();

    const dataRegistro = dia + "-" + mes + "-" + ano;

    // PDFs antigos preservam o nome; novos PDFs usam um ID por amostra.
    const sufixoRelatorio = relatorio.multiamostra
        ? identificador + "_a" + relatorio.amostraId + "_v" + versao + ".pdf"
        : identificador + "_v" + versao + ".pdf";
    const nomeArquivo =
        empresa + " - " + amostra + " - " + dataRegistro + " - " +
        sufixoRelatorio;


            // Solicita confirmação antes de registrar
            const confirmar = await window.hbConfirmar(
                "Deseja registrar este PDF?\n\n" +
                "Empresa: " + relatorio.empresa + "\n" +
                "Amostra: " + relatorio.amostra + "\n" +
                "Versão: " + versao + "\n\n" +
                "Arquivo escolhido: " +
                arquivoSelecionado.name, "Registrar PDF"
            );

            if (!confirmar) {
                return;
            }

            botao.disabled = true;
            botao.textContent = "Registrando...";

            // Acessa a pasta relatorios
            const pastaRelatorios =
                await pastaDados.getDirectoryHandle(
                    "relatorios",
                    { create: true }
                );

            
    // ==========================================
    // IMPEDE DUPLICAR PDF DA MESMA VERSÃO
    // ==========================================

    const finalEsperado = sufixoRelatorio;

    // Verifica todos os PDFs da pasta,
    // independentemente da data no nome.
    for await (const [nomeExistente, entrada] of
        pastaRelatorios.entries()) {

        if (entrada.kind !== "file") {
            continue;
        }

        if (
            nomeExistente.toLowerCase().endsWith(
                finalEsperado.toLowerCase()
            )
        ) {
            throw new Error(
                "Já existe um PDF registrado para " +
                "este formulário na versão " +
                versao + ".\n\n" +
                "Não é permitido registrar a mesma " +
                "versão duas vezes."
            );
        }
    }


            // Cria o arquivo na pasta relatorios
            const arquivoDestino =
                await pastaRelatorios.getFileHandle(
                    nomeArquivo,
                    { create: true }
                );

            const escrita = await arquivoDestino.createWritable();

            try {

                // Copia o conteúdo do PDF selecionado
                await escrita.write(
                    await arquivoSelecionado.arrayBuffer()
                );

                await escrita.close();

            } catch (erro) {

                await escrita.abort().catch(function() {});
                throw erro;
            }

            await window.hbAviso(
                "PDF registrado com sucesso!\n\n" +
                "Arquivo: " + nomeArquivo + "\n\n" +
                "Pasta: Dados\\relatorios", "PDF registrado"
            );

            console.log(
                "Relatório PDF registrado:",
                nomeArquivo
            );

        } catch (erro) {

            // Cancelamento da seleção não é um erro
            if (erro.name === "AbortError") {
                return;
            }

            console.error("Erro ao registrar PDF:", erro);

            await window.hbAviso(
                "Não foi possível registrar o PDF.\n\n" +
                erro.message, "Erro ao registrar PDF"
            );

        } finally {

            botao.disabled = false;
            botao.textContent = "Registrar PDF";
        }
    });
}


// Inicializa o botão quando o HTML estiver pronto
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        configurarRegistroPDF
    );

} else {

    configurarRegistroPDF();

}


/* ======================================
   LOCALIZAR E ABRIR PDF DO CLIENTE
====================================== */

async function abrirPDFCliente(cliente) {

    // Confere a conexão com a pasta Dados
    if (!pastaDados) {
        await window.hbAviso("Selecione a pasta Dados primeiro.", "Pasta não selecionada");
        return;
    }

    if (!cliente || !cliente.id) {
        await window.hbAviso("Não foi possível identificar o cliente.", "Cliente não identificado");
        return;
    }

    // Abre uma aba durante o clique do usuário,
    // evitando bloqueio de pop-ups após operações assíncronas
    const abaPDF = window.open("", "_blank");

    if (!abaPDF) {
        await window.hbAviso(
            "O navegador bloqueou a nova aba. " +
            "Permita pop-ups para o sistema.", "Nova aba bloqueada"
        );
        return;
    }

    // Mensagem enquanto localiza o PDF
    abaPDF.document.title = "Abrindo relatório";
    abaPDF.document.body.textContent =
        "Localizando relatório PDF...";

    let enderecoPDF = null;

    try {

        // Acessa a pasta relatorios
        const pastaRelatorios =
            await pastaDados.getDirectoryHandle("relatorios");

        let relatorioEncontrado = null;

        // Percorre os PDFs registrados
        for await (const [nome, entrada] of pastaRelatorios.entries()) {

            if (entrada.kind !== "file") {
                continue;
            }

            if (!nome.toLowerCase().endsWith(".pdf")) {
                continue;
            }

            // Procura o ID do formulário no nome do PDF
            const identificador = cliente.id + "_v";

            const posicao = nome.lastIndexOf(identificador);

            if (posicao === -1) {
                continue;
            }

            // Extrai a versão do nome do arquivo
            const textoVersao = nome.slice(
                posicao + identificador.length
            );

            const resultado = textoVersao.match(
                /^(\d+)\.pdf$/i
            );

            if (!resultado) {
                continue;
            }

            const versao = Number(resultado[1]);

            // Mantém a versão mais recente
            if (
                !relatorioEncontrado ||
                versao > relatorioEncontrado.versao
            ) {
                relatorioEncontrado = {
                    nome: nome,
                    versao: versao,
                    arquivo: entrada
                };
            }
        }

        if (!relatorioEncontrado) {
            throw new Error(
                "Nenhum PDF registrado foi encontrado " +
                "para este formulário."
            );
        }

        // Lê o PDF do armazenamento local
        const arquivoPDF =
            await relatorioEncontrado.arquivo.getFile();

        // Cria um endereço temporário para o navegador
        const arquivoBlob = new Blob(
            [await arquivoPDF.arrayBuffer()],
            { type: "application/pdf" }
        );

        enderecoPDF = URL.createObjectURL(arquivoBlob);

        // Abre o documento na aba criada
        abaPDF.location.replace(enderecoPDF);

        // Libera o endereço temporário quando a aba
        // deixar de precisar dele
        // A liberação imediata pode impedir a abertura,
        // por isso será feita ao fechar o painel.
        if (!window.enderecosPDFTemporarios) {
            window.enderecosPDFTemporarios = [];
        }

        window.enderecosPDFTemporarios.push(enderecoPDF);

    } catch (erro) {

        console.error("Erro ao abrir PDF:", erro);

        abaPDF.close();

        await window.hbAviso(
            "Não foi possível abrir o relatório.\n\n" +
            erro.message, "Erro ao abrir PDF"
        );
    }
}


/* ==========================================
   HISTÓRICO DE RELATÓRIOS PDF
========================================== */

async function abrirHistoricoPDF(cliente) {

    if (!pastaDados) {
        await window.hbAviso("Selecione a pasta Dados primeiro.", "Pasta não selecionada");
        return;
    }

    if (!cliente || !cliente.id) {
        await window.hbAviso("Cliente não identificado.", "Cliente não identificado");
        return;
    }

    const modal = document.getElementById("modalHistoricoPDF");
    const lista = document.getElementById("historicoListaPDF");
    const empresa = document.getElementById("historicoEmpresa");
    const amostra = document.getElementById("historicoAmostra");

    if (!modal || !lista || !empresa || !amostra) {
        await window.hbAviso("A janela de histórico não foi encontrada no HTML.", "Janela indisponível");
        return;
    }

    // Identificação do cliente
    empresa.textContent = cliente.empresa || "—";
    amostra.textContent = Array.isArray(cliente.amostras) && cliente.amostras.length > 1
        ? cliente.amostras.length + " amostras"
        : (cliente.amostra || "—");

    lista.replaceChildren();

    const carregando = document.createElement("p");
    carregando.className = "historico-vazio";
    carregando.textContent = "Procurando relatórios registrados...";

    lista.appendChild(carregando);

    // Exibe a janela
    modal.hidden = false;

    try {

        const pastaRelatorios =
            await pastaDados.getDirectoryHandle("relatorios");

        const relatorios = [];

        // Procura os PDFs do formulário
        for await (const [nome, entrada] of pastaRelatorios.entries()) {

            if (entrada.kind !== "file") {
                continue;
            }

            const posicao = nome.lastIndexOf(cliente.id + "_");
            if (posicao === -1) continue;
            const parteFinal = nome.slice(posicao + cliente.id.length);
            const resultadoNovo = parteFinal.match(/^_a([a-zA-Z0-9-]+)_v(\d+)\.pdf$/i);
            const resultadoAntigo = parteFinal.match(/^_v(\d+)\.pdf$/i);
            if (!resultadoNovo && !resultadoAntigo) continue;

            const idAmostra = resultadoNovo ? resultadoNovo[1] : null;
            const amostraCadastro = Array.isArray(cliente.amostras)
                ? cliente.amostras.find(item => item.id === idAmostra)
                : null;
            const arquivoPDF = await entrada.getFile();
            relatorios.push({
                nome: nome,
                versao: Number(resultadoNovo ? resultadoNovo[2] : resultadoAntigo[1]),
                amostra: amostraCadastro?.nome || (idAmostra ? "Amostra registrada" : (cliente.amostra || "Amostra")),
                arquivo: entrada,
                ultimaModificacao: arquivoPDF.lastModified
            });

        }

        // Organiza da versão mais recente para a mais antiga
        relatorios.sort((a, b) => b.versao - a.versao);

        lista.replaceChildren();

        if (relatorios.length === 0) {

            const vazio = document.createElement("p");
            vazio.className = "historico-vazio";
            vazio.textContent =
                "Nenhum relatório PDF registrado para este formulário.";

            lista.appendChild(vazio);
            return;
        }

        // Cria um cartão para cada PDF
        relatorios.forEach((relatorio, indice) => {

            const item = document.createElement("div");
            item.className = "historico-item";

            if (indice === 0) {
                item.classList.add("historico-item-recente");
            }

            const informacoes = document.createElement("div");
            informacoes.className = "historico-item-info";

            const titulo = document.createElement("strong");
            titulo.textContent = "Versão " + relatorio.versao + " — " + relatorio.amostra;

            const descricao = document.createElement("span");

            
// Procura a data DD-MM-AAAA no nome do PDF
const dataNoNome = relatorio.nome.match(
    / - (\d{2})-(\d{2})-(\d{4}) - /
);

let textoData;

if (dataNoNome) {

    // PDF novo: data gravada no nome
    textoData =
        dataNoNome[1] + "/" +
        dataNoNome[2] + "/" +
        dataNoNome[3];

    textoData = "Registrado em " + textoData;

} else {

    // PDF antigo: usa a última modificação do arquivo
    const dataArquivo = new Date(
        relatorio.ultimaModificacao
    );

    textoData = "Arquivo modificado em " +
        dataArquivo.toLocaleDateString("pt-BR");
}

descricao.textContent =
    textoData +
    (indice === 0 ? " • Mais recente" : "");


            informacoes.appendChild(titulo);
            informacoes.appendChild(descricao);

            const botao = document.createElement("button");
            botao.type = "button";
            botao.className = "btn-abrir-versao";
            botao.textContent = "Abrir PDF";

            botao.addEventListener("click", function() {
                abrirVersaoHistoricoPDF(relatorio);
            });

            item.appendChild(informacoes);
            item.appendChild(botao);

            lista.appendChild(item);
        });

    } catch (erro) {

        console.error("Erro ao carregar histórico:", erro);

        lista.replaceChildren();

        const mensagem = document.createElement("p");
        mensagem.className = "historico-vazio";
        mensagem.textContent =
            "Não foi possível carregar os relatórios: " +
            erro.message;

        lista.appendChild(mensagem);
    }
}

/* ==========================================
   ABRIR UMA VERSÃO ESPECÍFICA
========================================== */

async function abrirVersaoHistoricoPDF(relatorio) {

    // Criar a aba imediatamente durante o clique
    const aba = window.open("", "_blank");

    if (!aba) {
        await window.hbAviso("Permita a abertura de novas abas no Edge.", "Nova aba bloqueada");
        return;
    }

    aba.document.title = "Relatório PDF";
    aba.document.body.textContent = "Abrindo PDF...";

    try {

        const arquivo = await relatorio.arquivo.getFile();

        const blob = new Blob(
            [await arquivo.arrayBuffer()],
            { type: "application/pdf" }
        );

        const endereco = URL.createObjectURL(blob);

        // Mantém o endereço temporário válido
        if (!window.enderecosPDFTemporarios) {
            window.enderecosPDFTemporarios = [];
        }

        window.enderecosPDFTemporarios.push(endereco);

        aba.location.replace(endereco);

    } catch (erro) {

        console.error("Erro ao abrir versão do PDF:", erro);

        aba.close();

        await window.hbAviso("Não foi possível abrir o PDF: " + erro.message, "Erro ao abrir PDF");
    }
}

/* ==========================================
   FECHAR HISTÓRICO
========================================== */

function configurarFechamentoHistoricoPDF() {

    const modal = document.getElementById("modalHistoricoPDF");

    const botaoX =
        document.getElementById("btnFecharHistoricoPDF");

    const botaoRodape =
        document.getElementById("btnFecharHistoricoRodape");

    if (!modal || !botaoX || !botaoRodape) {
        return;
    }

    function fecharHistorico() {
        modal.hidden = true;
    }

    botaoX.addEventListener("click", fecharHistorico);
    botaoRodape.addEventListener("click", fecharHistorico);

    // Fecha ao clicar no fundo escurecido
    modal.addEventListener("click", function(evento) {
        if (evento.target === modal) {
            fecharHistorico();
        }
    });

    // Fecha com a tecla Escape
    document.addEventListener("keydown", function(evento) {
        if (evento.key === "Escape" && !modal.hidden) {
            fecharHistorico();
        }
    });
}

/* INICIALIZA OS BOTÕES DE FECHAMENTO */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        configurarFechamentoHistoricoPDF
    );

} else {

    configurarFechamentoHistoricoPDF();

}


/* ==========================================
   CONTADOR DE SOLICITAÇÕES DE EDIÇÃO
========================================== */

async function atualizarTotalSolicitacoes() {

    const contador = document.getElementById(
        "totalSolicitacoes"
    );

    if (!contador) {
        console.error(
            "Indicador totalSolicitacoes não encontrado."
        );
        return;
    }

    // Só consulta os arquivos se a pasta Dados
    // estiver conectada ao painel comercial.
    if (!pastaDados) {
        contador.textContent = "0";
        return;
    }

    contador.textContent = "...";

    try {

        let pastaSolicitacoes;

        try {

            pastaSolicitacoes =
                await pastaDados.getDirectoryHandle(
                    "solicitacoes"
                );

        } catch (erro) {

            // A pasta ainda não existe:
            // significa que não há pedidos registrados.
            if (erro.name === "NotFoundError") {
                contador.textContent = "0";
                return;
            }

            throw erro;
        }

        let totalPendentes = 0;

        // Percorre os arquivos JSON das solicitações
        for await (const entrada of
            pastaSolicitacoes.values()) {

            if (
                entrada.kind !== "file" ||
                !entrada.name.toLowerCase().endsWith(".json")
            ) {
                continue;
            }

            try {

                const arquivo = await entrada.getFile();

                const solicitacao = JSON.parse(
                    await arquivo.text()
                );

                if (solicitacao.status === "Pendente") {
                    totalPendentes++;
                }

            } catch (erroArquivo) {

                // Um arquivo com problema não impede
                // a leitura das outras solicitações.
                console.warn(
                    "Não foi possível ler a solicitação:",
                    entrada.name,
                    erroArquivo
                );
            }
        }

        // Atualiza o cartão do painel
        contador.textContent = totalPendentes;

        console.log(
            "Solicitações de edição pendentes:",
            totalPendentes
        );

    } catch (erro) {

        console.error(
            "Erro ao contar solicitações:",
            erro
        );

        // Evita mostrar um zero incorreto
        // quando houve falha na leitura.
        contador.textContent = "—";
    }
}


/* ==========================================
   JANELA DE SOLICITAÇÕES DE EDIÇÃO
   PAINEL COMERCIAL
========================================== */

async function abrirJanelaSolicitacoes() {

    const modal = document.getElementById(
        "modalSolicitacoes"
    );

    const lista = document.getElementById(
        "listaSolicitacoes"
    );

    if (!modal || !lista) {
        console.error(
            "Janela de solicitações não encontrada."
        );
        return;
    }

    if (!pastaDados) {
        await window.hbAviso("Selecione a pasta Dados primeiro.", "Pasta não selecionada");
        return;
    }

    modal.hidden = false;

    lista.replaceChildren();

    const carregando = document.createElement("p");
    carregando.className = "solicitacoes-vazio";
    carregando.textContent = "Carregando solicitações...";

    lista.appendChild(carregando);

    try {

        let pastaSolicitacoes;

        try {
            pastaSolicitacoes =
                await pastaDados.getDirectoryHandle(
                    "solicitacoes"
                );
        } catch (erro) {

            if (erro.name === "NotFoundError") {
                lista.replaceChildren();

                const vazio = document.createElement("p");
                vazio.className = "solicitacoes-vazio";
                vazio.textContent =
                    "Nenhuma solicitação registrada.";

                lista.appendChild(vazio);
                return;
            }

            throw erro;
        }

        const solicitacoes = [];

        // Lê os arquivos JSON da pasta
        for await (const entrada of
            pastaSolicitacoes.values()) {

            if (
                entrada.kind !== "file" ||
                !entrada.name.toLowerCase().endsWith(".json")
            ) {
                continue;
            }

            try {

                const arquivo = await entrada.getFile();
                const pedido = JSON.parse(await arquivo.text());

                // Exibe apenas os pedidos pendentes
                if (
                    pedido.status === "Pendente" &&
                    pedido.idFormulario
                ) {
                    solicitacoes.push(pedido);
                }

            } catch (erroArquivo) {

                console.warn(
                    "Solicitação inválida:",
                    entrada.name,
                    erroArquivo
                );
            }
        }

        // Mais recentes primeiro
        solicitacoes.sort((a, b) =>
            new Date(b.solicitadoEm) -
            new Date(a.solicitadoEm)
        );

        lista.replaceChildren();

        if (solicitacoes.length === 0) {

            const vazio = document.createElement("p");
            vazio.className = "solicitacoes-vazio";
            vazio.textContent =
                "Nenhuma solicitação de edição pendente.";

            lista.appendChild(vazio);
            return;
        }

        // Monta um cartão para cada solicitação
        solicitacoes.forEach(function(pedido) {

            const item = document.createElement("div");
            item.className = "solicitacao-item";

            // CABEÇALHO
            const cabecalho = document.createElement("div");
            cabecalho.className =
                "solicitacao-item-cabecalho";

            const empresa = document.createElement("strong");
            empresa.textContent = pedido.empresa || "—";

            const status = document.createElement("span");
            status.className = "solicitacao-status";
            status.textContent = "Pendente";

            cabecalho.appendChild(empresa);
            cabecalho.appendChild(status);

            // AMOSTRA
            const amostra = document.createElement("p");
            amostra.className = "solicitacao-amostra";
            amostra.textContent =
                "Amostra: " + (pedido.amostra || "—");

            // MOTIVO
            const motivo = document.createElement("div");
            motivo.className = "solicitacao-motivo";

            const tituloMotivo = document.createElement("strong");
            tituloMotivo.textContent = "Motivo da solicitação";

            const textoMotivo = document.createElement("p");
            textoMotivo.textContent = pedido.motivo || "—";

            motivo.appendChild(tituloMotivo);
            motivo.appendChild(textoMotivo);

            // DATA
            const data = document.createElement("p");
            data.className = "solicitacao-data";

            const dataPedido = new Date(pedido.solicitadoEm);

            data.textContent =
                "Solicitado em " +
                (
                    Number.isNaN(dataPedido.getTime())
                        ? "data não informada"
                        : dataPedido.toLocaleString("pt-BR")
                );

            // MONTA O CARTÃO
            item.appendChild(cabecalho);
            item.appendChild(amostra);
            item.appendChild(motivo);
            item.appendChild(data);


            // ======================================
            // BOTÕES DE ANÁLISE COMERCIAL
            // ======================================

            const acoes = document.createElement("div");
            acoes.className = "solicitacao-acoes";

            const btnRecusar = document.createElement("button");
            btnRecusar.type = "button";
            btnRecusar.className = "btn-recusar-solicitacao";
            btnRecusar.textContent = "Recusar";

            const btnAutorizar = document.createElement("button");
            btnAutorizar.type = "button";
            btnAutorizar.className = "btn-autorizar-solicitacao";
            btnAutorizar.textContent = "Autorizar edição";

           
btnRecusar.addEventListener("click", async function() {

    btnRecusar.disabled = true;

    try {
        await recusarSolicitacaoEdicao(pedido);
    } finally {
        btnRecusar.disabled = false;
    }

});


            
btnAutorizar.addEventListener("click", async function() {

    btnAutorizar.disabled = true;

    try {
        await autorizarSolicitacaoEdicao(pedido);
    } finally {
        btnAutorizar.disabled = false;
    }

});


            acoes.appendChild(btnRecusar);
            acoes.appendChild(btnAutorizar);

            item.appendChild(acoes);


            lista.appendChild(item);

        });

    } catch (erro) {

        console.error(
            "Erro ao carregar solicitações:",
            erro
        );

        lista.replaceChildren();

        const mensagem = document.createElement("p");
        mensagem.className = "solicitacoes-vazio";
        mensagem.textContent =
            "Não foi possível carregar as solicitações: " +
            erro.message;

        lista.appendChild(mensagem);
    }
}

/* ==========================================
   BOTÕES DA JANELA DE SOLICITAÇÕES
========================================== */

function configurarJanelaSolicitacoes() {

    const modal = document.getElementById(
        "modalSolicitacoes"
    );

    const botaoAbrir = document.getElementById(
        "btnAbrirSolicitacoes"
    );

    const botaoX = document.getElementById(
        "btnFecharModalSolicitacoes"
    );

    const botaoFechar = document.getElementById(
        "btnFecharSolicitacoesRodape"
    );

    if (!modal || !botaoAbrir || !botaoX || !botaoFechar) {
        console.error(
            "Elementos da janela de solicitações não encontrados."
        );
        return;
    }

    // Evita cadastrar os eventos duas vezes
    if (modal.dataset.configurado === "sim") {
        return;
    }

    modal.dataset.configurado = "sim";

    function fecharJanela() {
        modal.hidden = true;
    }

    botaoAbrir.addEventListener(
        "click",
        abrirJanelaSolicitacoes
    );

    botaoX.addEventListener("click", fecharJanela);

    botaoFechar.addEventListener("click", fecharJanela);

    // Fecha ao clicar fora da janela
    modal.addEventListener("click", function(evento) {

        if (evento.target === modal) {
            fecharJanela();
        }
    });

    // Fecha com Escape
    document.addEventListener("keydown", function(evento) {

        if (evento.key === "Escape" && !modal.hidden) {
            fecharJanela();
        }
    });
}

/* INICIALIZA A JANELA */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        configurarJanelaSolicitacoes
    );

} else {

    configurarJanelaSolicitacoes();

}


/* ==========================================
   RECUSAR SOLICITAÇÃO DE EDIÇÃO
========================================== */

async function recusarSolicitacaoEdicao(pedido) {

    if (!pastaDados) {
        await window.hbAviso("Selecione a pasta Dados primeiro.", "Pasta não selecionada");
        return;
    }

    if (!pedido || !pedido.id || !pedido.idFormulario) {
        await window.hbAviso("Solicitação não identificada.", "Solicitação não identificada");
        return;
    }

    const confirmar = await window.hbConfirmar(
        "Deseja realmente recusar esta solicitação?\n\n" +
        "Empresa: " + (pedido.empresa || "—") + "\n" +
        "Amostra: " + (pedido.amostra || "—") + "\n\n" +
        "O formulário permanecerá bloqueado.", "Recusar solicitação"
    );

    if (!confirmar) {
        return;
    }

    try {

        const pastaSolicitacoes =
            await pastaDados.getDirectoryHandle("solicitacoes");

        // Localiza o pedido pelo ID interno, sem depender
        // de um nome específico de arquivo.
        let arquivoEncontrado = null;

        for await (const entrada of pastaSolicitacoes.values()) {

            if (
                entrada.kind !== "file" ||
                !entrada.name.toLowerCase().endsWith(".json")
            ) {
                continue;
            }

            const arquivo = await entrada.getFile();
            const registro = JSON.parse(await arquivo.text());

            if (
                registro.id === pedido.id &&
                registro.idFormulario === pedido.idFormulario
            ) {
                arquivoEncontrado = {
                    entrada,
                    registro
                };

                break;
            }
        }

        if (!arquivoEncontrado) {
            throw new Error(
                "A solicitação não foi encontrada."
            );
        }

        // Impede alterar um pedido já analisado
        if (arquivoEncontrado.registro.status !== "Pendente") {
            throw new Error(
                "Esta solicitação já foi analisada."
            );
        }

        // Registra a decisão preservando os outros dados
        const registroAtualizado = {
            ...arquivoEncontrado.registro,
            status: "Recusada",
            decididoEm: new Date().toISOString(),
            decisao: "Recusada"
        };

        const gravacao =
            await arquivoEncontrado.entrada.createWritable();

        await gravacao.write(
            JSON.stringify(registroAtualizado, null, 2)
        );

        await gravacao.close();

        // Atualiza o indicador e a lista de solicitações
        await atualizarTotalSolicitacoes();
        await abrirJanelaSolicitacoes();

        await window.hbAviso(
            "Solicitação recusada com sucesso!\n\n" +
            "O formulário permanece bloqueado.", "Solicitação recusada"
        );

    } catch (erro) {

        console.error(
            "Erro ao recusar solicitação:",
            erro
        );

        await window.hbAviso(
            "Não foi possível recusar a solicitação.\n\n" +
            erro.message, "Erro ao recusar solicitação"
        );
    }
}


/* ==========================================
   AUTORIZAR SOLICITAÇÃO DE EDIÇÃO
========================================== */

async function autorizarSolicitacaoEdicao(pedido) {

    if (!pastaDados) {
        await window.hbAviso("Selecione a pasta Dados primeiro.", "Pasta não selecionada");
        return;
    }

    if (!pedido || !pedido.id || !pedido.idFormulario) {
        await window.hbAviso("Solicitação não identificada.", "Solicitação não identificada");
        return;
    }

    const confirmar = await window.hbConfirmar(
        "Deseja autorizar esta solicitação?\n\n" +
        "Empresa: " + (pedido.empresa || "—") + "\n" +
        "Amostra: " + (pedido.amostra || "—") + "\n\n" +
        "A decisão será registrada.\n" +
        "O formulário ainda NÃO será desbloqueado.", "Autorizar edição"
    );

    if (!confirmar) {
        return;
    }

    try {

        const pastaSolicitacoes =
            await pastaDados.getDirectoryHandle("solicitacoes");

        let arquivoEncontrado = null;

        // Localiza a solicitação pelo seu ID
        for await (const entrada of pastaSolicitacoes.values()) {

            if (
                entrada.kind !== "file" ||
                !entrada.name.toLowerCase().endsWith(".json")
            ) {
                continue;
            }

            let registro;

            try {
                const arquivo = await entrada.getFile();
                registro = JSON.parse(await arquivo.text());
            } catch (erroArquivo) {
                console.warn(
                    "Não foi possível ler:",
                    entrada.name,
                    erroArquivo
                );
                continue;
            }

            if (
                registro.id === pedido.id &&
                registro.idFormulario === pedido.idFormulario
            ) {
                arquivoEncontrado = {
                    entrada: entrada,
                    registro: registro
                };

                break;
            }
        }

        if (!arquivoEncontrado) {
            throw new Error(
                "A solicitação não foi encontrada."
            );
        }

        // Só autoriza pedidos que continuam pendentes
        if (arquivoEncontrado.registro.status !== "Pendente") {
            throw new Error(
                "Esta solicitação já foi analisada."
            );
        }

        // Registra a decisão sem modificar o formulário
        const registroAtualizado = {
            ...arquivoEncontrado.registro,
            status: "Autorizada",
            decisao: "Autorizada",
            decididoEm: new Date().toISOString()
        };

        const gravacao =
            await arquivoEncontrado.entrada.createWritable();

        await gravacao.write(
            JSON.stringify(registroAtualizado, null, 2)
        );

        await gravacao.close();

        // Atualiza o contador e a lista
        await atualizarTotalSolicitacoes();
        await abrirJanelaSolicitacoes();

        await window.hbAviso(
            "Solicitação autorizada com sucesso!\n\n" +
            "A autorização foi registrada.\n" +
            "O formulário permanece bloqueado até " +
            "implementarmos a nova versão.", "Solicitação autorizada"
        );

    } catch (erro) {

        console.error(
            "Erro ao autorizar solicitação:",
            erro
        );

        await window.hbAviso(
            "Não foi possível autorizar a solicitação.\n\n" +
            erro.message, "Erro ao autorizar edição"
        );
    }
}


/* ==========================================
   EXCLUSÃO NO HISTÓRICO DE SOLICITAÇÕES
   Cópia em Dados/solicitacoes_excluidas
========================================== */

let hbRemocaoSolicitacoesEmAndamento = false;

function hbCriarBotaoExcluirHistorico(rotulo, classe) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "hb-excluir-historico " + classe;
    botao.title = rotulo;
    botao.setAttribute("aria-label", rotulo);

    // SVG fixo: não utiliza conteúdo de cliente.
    botao.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="1.8" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
            <path d="M3 6h18"></path>
            <path d="M8 6V4h8v2"></path>
            <path d="M19 6l-1 14H6L5 6"></path>
            <path d="M10 11v6"></path>
            <path d="M14 11v6"></path>
        </svg>
    `;

    return botao;
}

async function hbRemoverHistoricoSolicitacoes(
    entradas,
    nomeEmpresa,
    excluirEmpresa,
    chaveExpandida = null
) {
    if (hbRemocaoSolicitacoesEmAndamento) return;

    if (!pastaDados || !Array.isArray(entradas) || !entradas.length) {
        await window.hbAviso(
            "Não foi possível identificar as solicitações selecionadas.",
            "Exclusão indisponível"
        );
        return;
    }

    hbRemocaoSolicitacoesEmAndamento = true;

    try {
        const total = entradas.length;
        const pendentes = entradas.filter(e =>
            e.registro?.status === "Pendente"
        ).length;
        const autorizadas = entradas.filter(e =>
            e.registro?.status === "Autorizada"
        ).length;

        let descricao = excluirEmpresa
            ? `Remover do histórico todas as ${total} ` +
              `${total === 1 ? "solicitação" : "solicitações"} de "${nomeEmpresa}"?`
            : `Remover esta solicitação de "${nomeEmpresa}" do histórico?`;

        descricao += "\n\nOs cadastros, respostas e PDFs serão preservados.";
        descricao += "\nUma cópia dos JSONs ficará em Dados/solicitacoes_excluidas.";

        if (pendentes) {
            descricao += `\n\nAtenção: ${pendentes} ` +
                `${pendentes === 1 ? "pedido está pendente" : "pedidos estão pendentes"}.` +
                " Removê-los cancela a análise e permite uma nova solicitação.";
        }
        if (autorizadas) {
            descricao += `\n\nAtenção: ${autorizadas} ` +
                `${autorizadas === 1 ? "pedido está autorizado" : "pedidos estão autorizados"}.` +
                " Removê-los pode interromper revisões ainda não concluídas.";
        }

        const confirmou = await window.hbConfirmar(
            descricao,
            excluirEmpresa ? "Remover histórico da empresa" : "Remover solicitação"
        );
        if (!confirmou) return;

        const pastaSolicitacoes =
            await pastaDados.getDirectoryHandle("solicitacoes");
        const pastaBackup =
            await pastaDados.getDirectoryHandle(
                "solicitacoes_excluidas", { create: true }
            );

        let removidas = 0;
        const falhas = [];

        for (const entrada of entradas) {
            try {
                const registroExibido = entrada.registro;
                const nomeArquivo = entrada.nomeArquivo;

                if (
                    !nomeArquivo ||
                    !registroExibido?.id ||
                    !registroExibido?.idFormulario
                ) {
                    throw new Error("Registro sem identificação segura.");
                }

                const handle =
                    await pastaSolicitacoes.getFileHandle(nomeArquivo);
                const arquivo = await handle.getFile();
                const textoOriginal = await arquivo.text();
                const registroAtual = JSON.parse(textoOriginal);

                // Não apaga um arquivo substituído ou diferente do exibido.
                if (
                    registroAtual.id !== registroExibido.id ||
                    registroAtual.idFormulario !== registroExibido.idFormulario ||
                    registroAtual.status !== registroExibido.status
                ) {
                    throw new Error("O pedido foi alterado. Atualize a lista.");
                }

                const nomeBackup =
                    "Solicitacao-" + crypto.randomUUID() + ".json";
                const destino = await pastaBackup.getFileHandle(
                    nomeBackup, { create: true }
                );
                const escrita = await destino.createWritable();
                await escrita.write(textoOriginal);
                await escrita.close();

                const copia = await destino.getFile();
                const textoCopia = await copia.text();

                if (textoCopia !== textoOriginal) {
                    throw new Error("Falha ao conferir a cópia de segurança.");
                }

                // Remove o original somente após verificar o backup.
                await pastaSolicitacoes.removeEntry(nomeArquivo);
                removidas++;

            } catch (erro) {
                console.error(
                    "Falha ao remover solicitação:",
                    entrada.nomeArquivo,
                    erro
                );
                falhas.push(erro.message);
            }
        }

        await atualizarTotalSolicitacoes();
        await abrirHistoricoSolicitacoes(chaveExpandida);

        let mensagem = `${removidas} ` +
            (removidas === 1 ? "solicitação removida" : "solicitações removidas") +
            " do histórico.";

        if (falhas.length) {
            mensagem += `\n\n${falhas.length} ` +
                (falhas.length === 1 ? "não foi removida" : "não foram removidas") +
                ". Consulte o Console para os detalhes.";
        }

        await window.hbAviso(
            mensagem,
            falhas.length ? "Exclusão parcialmente concluída" : "Histórico atualizado"
        );

    } catch (erro) {
        console.error("Erro na remoção do histórico:", erro);
        await window.hbAviso(
            "Não foi possível atualizar o histórico.\n\n" + erro.message,
            "Erro ao remover solicitações"
        );
    } finally {
        hbRemocaoSolicitacoesEmAndamento = false;
    }
}

/* ==========================================
   HISTÓRICO DE SOLICITAÇÕES POR EMPRESA
========================================== */

async function abrirHistoricoSolicitacoes(chaveExpandida = null) {

    if (!pastaDados) {
        await window.hbAviso("Selecione a pasta Dados primeiro.", "Pasta não selecionada");
        return;
    }

    const modal = document.getElementById(
        "modalHistoricoSolicitacoes"
    );

    const lista = document.getElementById(
        "listaEmpresasSolicitacoes"
    );

    if (!modal || !lista) {
        await window.hbAviso("Janela de histórico não encontrada.", "Janela indisponível");
        return;
    }

    modal.hidden = false;

    const mensagem = document.createElement("p");
    mensagem.className = "historico-solicitacoes-vazio";
    mensagem.textContent = "Carregando histórico...";

    lista.replaceChildren(mensagem);

    try {

        let pastaSolicitacoes;

        try {
            pastaSolicitacoes =
                await pastaDados.getDirectoryHandle(
                    "solicitacoes"
                );
        } catch (erro) {
            if (erro.name === "NotFoundError") {
                mensagem.textContent =
                    "Nenhuma solicitação registrada.";
                return;
            }
            throw erro;
        }

        const grupos = new Map();

        // Lê todos os registros, não apenas pendentes
        for await (const entrada of
            pastaSolicitacoes.values()) {

            if (
                entrada.kind !== "file" ||
                !entrada.name.toLowerCase().endsWith(".json")
            ) {
                continue;
            }

            try {

                const arquivo = await entrada.getFile();

                const pedido = JSON.parse(
                    await arquivo.text()
                );

                if (!pedido.idFormulario) {
                    continue;
                }

                const empresa = String(
                    pedido.empresa || "Empresa não informada"
                ).trim();

                // Agrupa pelo nome da empresa
                const chave = empresa.toLocaleLowerCase("pt-BR");

                if (!grupos.has(chave)) {
                    grupos.set(chave, {
                        nome: empresa,
                        chave: chave,
                        pedidos: []
                    });
                }

                // Guarda também o nome real do arquivo, para remover
                // exatamente o pedido selecionado (sem depender da empresa).
                grupos.get(chave).pedidos.push({
                    registro: pedido,
                    nomeArquivo: entrada.name
                });

            } catch (erroArquivo) {

                console.warn(
                    "Não foi possível ler a solicitação:",
                    entrada.name,
                    erroArquivo
                );
            }
        }

        lista.replaceChildren();

        if (grupos.size === 0) {

            const vazio = document.createElement("p");
            vazio.className = "historico-solicitacoes-vazio";
            vazio.textContent =
                "Nenhuma solicitação encontrada.";

            lista.appendChild(vazio);
            return;
        }

        // Organiza empresas em ordem alfabética
        const empresas = Array.from(grupos.values());

        empresas.sort((a, b) =>
            a.nome.localeCompare(b.nome, "pt-BR")
        );

        // Monta um cartão por empresa
        empresas.forEach(function(grupo) {

            // Pedidos mais recentes primeiro
            grupo.pedidos.sort((a, b) =>
                (Date.parse(b.registro.solicitadoEm) || 0) -
                (Date.parse(a.registro.solicitadoEm) || 0)
            );

            const caixa = document.createElement("div");
            caixa.className = "historico-empresa";

            const botao = document.createElement("button");
            botao.type = "button";
            botao.className = "historico-empresa-botao";
            botao.setAttribute("aria-expanded", "false");

            const identificacao = document.createElement("div");
            identificacao.className = "historico-empresa-nome";

            const nome = document.createElement("strong");
            nome.textContent = grupo.nome;

            const quantidade = document.createElement("span");

            quantidade.textContent =
                grupo.pedidos.length +
                (grupo.pedidos.length === 1
                    ? " solicitação"
                    : " solicitações");

            identificacao.appendChild(nome);
            identificacao.appendChild(quantidade);

            const seta = document.createElement("span");
            seta.className = "historico-empresa-seta";
            seta.textContent = "⌄";
            seta.setAttribute("aria-hidden", "true");

            botao.appendChild(identificacao);
            botao.appendChild(seta);

            // O botão de apagar é irmão do botão de expansão, para
            // evitar botões aninhados e cliques involuntários.
            const cabecalhoEmpresa = document.createElement("div");
            cabecalhoEmpresa.className = "historico-empresa-cabecalho";

            const btnExcluirEmpresa = hbCriarBotaoExcluirHistorico(
                "Excluir todas as solicitações de " + grupo.nome,
                "hb-excluir-historico-empresa"
            );

            btnExcluirEmpresa.addEventListener("click", async function() {
                await hbRemoverHistoricoSolicitacoes(
                    grupo.pedidos,
                    grupo.nome,
                    true,
                    null
                );
            });

            cabecalhoEmpresa.append(botao, btnExcluirEmpresa);

            const detalhes = document.createElement("div");
            detalhes.className = "historico-empresa-pedidos";
            detalhes.hidden = true;

            // Solicitações desta empresa
            grupo.pedidos.forEach(function(entradaPedido) {

                const pedido = entradaPedido.registro;

                const item = document.createElement("div");
                item.className = "historico-pedido";

                const topo = document.createElement("div");
                topo.className = "historico-pedido-topo";

                const data = document.createElement("span");
                data.className = "historico-pedido-data";

                const dataOriginal = new Date(
                    pedido.solicitadoEm
                );

                data.textContent = Number.isNaN(
                    dataOriginal.getTime()
                )
                    ? "Data não informada"
                    : dataOriginal.toLocaleString("pt-BR");

                const status = document.createElement("span");
                status.className = "historico-pedido-status";

                const situacao = String(
                    pedido.status || "Não informado"
                );

                status.textContent = situacao;

                if (situacao === "Pendente") {
                    status.classList.add("pendente");
                } else if (situacao === "Autorizada") {
                    status.classList.add("autorizada");
                } else if (situacao === "Recusada") {
                    status.classList.add("recusada");
                }

                const topoAcoes = document.createElement("div");
                topoAcoes.className = "hb-historico-pedido-acoes";

                const btnExcluirPedido = hbCriarBotaoExcluirHistorico(
                    "Excluir somente esta solicitação",
                    "hb-excluir-historico-pedido"
                );

                // Registros antigos sem ID não podem ser identificados
                // com segurança para exclusão individual.
                if (!pedido.id || !pedido.idFormulario) {
                    btnExcluirPedido.disabled = true;
                    btnExcluirPedido.title =
                        "Solicitação sem identificador para exclusão segura";
                } else {
                    btnExcluirPedido.addEventListener("click", async function() {
                        await hbRemoverHistoricoSolicitacoes(
                            [entradaPedido],
                            pedido.empresa || "Empresa não informada",
                            false,
                            grupo.chave
                        );
                    });
                }

                topoAcoes.append(status, btnExcluirPedido);
                topo.append(data, topoAcoes);

                const amostra = document.createElement("span");
                amostra.className = "historico-pedido-amostra";

                amostra.textContent =
                    "Amostra: " + (pedido.amostra || "—");

                const motivo = document.createElement("p");
                motivo.className = "historico-pedido-motivo";
                motivo.textContent =
                    pedido.motivo || "Motivo não informado.";

                item.appendChild(topo);
                item.appendChild(amostra);
                item.appendChild(motivo);

                // Exibe também a data da decisão, se houver
                if (pedido.decididoEm) {

                    const decisao = document.createElement("span");
                    decisao.className = "historico-pedido-data";

                    const dataDecisao = new Date(
                        pedido.decididoEm
                    );

                    decisao.textContent =
                        "Decisão em " +
                        (
                            Number.isNaN(dataDecisao.getTime())
                                ? "data não informada"
                                : dataDecisao.toLocaleString("pt-BR")
                        );

                    item.appendChild(decisao);
                }

                detalhes.appendChild(item);
            });

            // Expande ou recolhe as solicitações
            botao.addEventListener("click", function() {

                const abrir = detalhes.hidden;

                detalhes.hidden = !abrir;

                botao.setAttribute(
                    "aria-expanded",
                    String(abrir)
                );

                seta.textContent = abrir ? "⌃" : "⌄";
            });

            // Mantém a empresa expandida após apagar apenas um pedido.
            if (chaveExpandida === grupo.chave) {
                detalhes.hidden = false;
                botao.setAttribute("aria-expanded", "true");
                seta.textContent = "⌃";
            }

            caixa.appendChild(cabecalhoEmpresa);
            caixa.appendChild(detalhes);

            lista.appendChild(caixa);
        });

    } catch (erro) {

        console.error(
            "Erro ao carregar histórico de solicitações:",
            erro
        );

        const falha = document.createElement("p");
        falha.className = "historico-solicitacoes-vazio";

        falha.textContent =
            "Não foi possível carregar o histórico: " +
            erro.message;

        lista.replaceChildren(falha);
    }
}

/* ==========================================
   CONECTAR MENU E BOTÕES DO HISTÓRICO
========================================== */

function configurarHistoricoSolicitacoes() {

    const menu = document.getElementById(
        "menuSolicitacoes"
    );

    const modal = document.getElementById(
        "modalHistoricoSolicitacoes"
    );

    const botaoX = document.getElementById(
        "btnFecharHistoricoSolicitacoes"
    );

    const botaoRodape = document.getElementById(
        "btnFecharHistoricoSolicitacoesRodape"
    );

    if (!menu || !modal || !botaoX || !botaoRodape) {
        console.error(
            "Elementos do histórico de solicitações não encontrados."
        );
        return;
    }

    // Evita configurar os eventos duas vezes
    if (modal.dataset.configurado === "sim") {
        return;
    }

    modal.dataset.configurado = "sim";

    menu.addEventListener("click", function(evento) {

        evento.preventDefault();

        abrirHistoricoSolicitacoes();
    });

    function fechar() {
        modal.hidden = true;
    }

    botaoX.addEventListener("click", fechar);

    botaoRodape.addEventListener("click", fechar);

    modal.addEventListener("click", function(evento) {

        if (evento.target === modal) {
            fechar();
        }
    });

    document.addEventListener("keydown", function(evento) {

        if (evento.key === "Escape" && !modal.hidden) {
            fechar();
        }
    });
}

/* INICIALIZA O HISTÓRICO */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        configurarHistoricoSolicitacoes
    );

} else {

    configurarHistoricoSolicitacoes();

}

/* ==========================================
   HEALTHY BREAD - SELEÇÃO EM LOTE NA LIXEIRA
========================================== */

let hbLixeiraOcupada = false;

function hbAtualizarSelecaoLixeira() {
    const lista = document.getElementById("listaExcluidos");
    const caixas = [...lista.querySelectorAll(".hb-lixeira-item")];
    const marcadas = caixas.filter(caixa => caixa.checked).length;
    const todos = lista.closest("table")?.querySelector(".hb-lixeira-todos");
    const barra = document.getElementById("hbLixeiraBarra");

    if (todos) {
        todos.checked = caixas.length > 0 && marcadas === caixas.length;
        todos.indeterminate = marcadas > 0 && marcadas < caixas.length;
        todos.disabled = hbLixeiraOcupada || caixas.length === 0;
    }

    if (barra) {
        barra.querySelector(".hb-lixeira-contador").textContent =
            `${marcadas} de ${caixas.length} selecionados`;
        barra.querySelectorAll("button").forEach(botao => {
            botao.disabled = hbLixeiraOcupada || marcadas === 0;
        });
    }

    caixas.forEach(caixa => {
        caixa.disabled = hbLixeiraOcupada;
        caixa.closest("tr").classList.toggle(
            "hb-lixeira-selecionada", caixa.checked
        );
    });
}

function hbConfigurarSelecaoLixeira() {
    const lista = document.getElementById("listaExcluidos");
    const tabela = lista?.closest("table");
    const cabecalho = tabela?.querySelector("thead tr");
    if (!lista || !tabela || !cabecalho) return;

    if (!cabecalho.querySelector(".hb-lixeira-cabecalho")) {
        const th = document.createElement("th");
        th.className = "hb-lixeira-cabecalho";
        const todos = document.createElement("input");
        todos.type = "checkbox";
        todos.className = "hb-lixeira-todos";
        todos.setAttribute("aria-label", "Selecionar todos da Lixeira");
        todos.addEventListener("change", () => {
            lista.querySelectorAll(".hb-lixeira-item").forEach(caixa => {
                caixa.checked = todos.checked;
            });
            hbAtualizarSelecaoLixeira();
        });
        th.appendChild(todos);
        cabecalho.prepend(th);
    }

    if (!document.getElementById("hbLixeiraBarra")) {
        const barra = document.createElement("div");
        barra.id = "hbLixeiraBarra";
        barra.className = "hb-lixeira-barra";
        const contador = document.createElement("span");
        contador.className = "hb-lixeira-contador";
        contador.setAttribute("aria-live", "polite");

        for (const [texto, tipo, classe] of [
            ["Restaurar selecionados", "restaurar", "hb-lixeira-restaurar"],
            ["Excluir selecionados", "excluir", "hb-lixeira-excluir"]
        ]) {
            const botao = document.createElement("button");
            botao.type = "button";
            botao.className = classe;
            botao.textContent = texto;
            botao.addEventListener("click", () => hbExecutarLoteLixeira(tipo));
            barra.appendChild(botao);
        }

        barra.prepend(contador);
        tabela.insertAdjacentElement("beforebegin", barra);
    }

    lista.querySelectorAll("tr[data-hb-arquivo]").forEach(linha => {
        if (linha.querySelector(".hb-lixeira-item")) return;
        const td = document.createElement("td");
        td.className = "hb-lixeira-celula";
        const caixa = document.createElement("input");
        caixa.type = "checkbox";
        caixa.className = "hb-lixeira-item";
        caixa.setAttribute("aria-label", `Selecionar ${linha.cells[0]?.textContent || "cadastro"}`);
        caixa.addEventListener("change", hbAtualizarSelecaoLixeira);
        td.appendChild(caixa);
        linha.prepend(td);
    });

    lista.querySelectorAll('td[colspan="4"]').forEach(td => td.colSpan = 5);
    hbAtualizarSelecaoLixeira();
}

async function hbExecutarLoteLixeira(tipo) {
    if (hbLixeiraOcupada || !pastaDados) return;
    const lista = document.getElementById("listaExcluidos");
    const selecionados = [...lista.querySelectorAll(".hb-lixeira-item:checked")]
        .map(caixa => ({
            arquivo: caixa.closest("tr").dataset.hbArquivo,
            id: caixa.closest("tr").dataset.hbId
        }));
    if (!selecionados.length) return;

    if (typeof window.hbConfirmar !== "function" ||
        typeof window.hbAviso !== "function") {
        console.error("Carregue avisos.js antes de usar ações em lote.");
        return;
    }

    const excluir = tipo === "excluir";
    const aceitou = await window.hbConfirmar(
        excluir
            ? `Excluir permanentemente ${selecionados.length} cadastro(s)?\n\nSomente os JSONs da Lixeira serão apagados. Esta ação não pode ser desfeita pelo sistema.`
            : `Restaurar ${selecionados.length} cadastro(s) selecionado(s)?`,
        excluir ? "Exclusão permanente em lote" : "Restauração em lote"
    );
    if (!aceitou) return;

    hbLixeiraOcupada = true;
    hbAtualizarSelecaoLixeira();
    let concluidos = 0;
    const falhas = [];

    try {
        const lixeira = await pastaDados.getDirectoryHandle("excluidos");
        const clientes = excluir ? null :
            await pastaDados.getDirectoryHandle("clientes", { create: true });
        const idsAtivos = new Set();

        if (clientes) {
            for await (const entrada of clientes.values()) {
                if (entrada.kind !== "file" || !entrada.name.endsWith(".json")) continue;
                try {
                    const dados = JSON.parse(await (await entrada.getFile()).text());
                    if (dados.id) idsAtivos.add(dados.id);
                } catch (erro) {
                    console.warn("Cadastro não legível:", entrada.name, erro);
                }
            }
        }

        for (const item of selecionados) {
            try {
                const origem = await lixeira.getFileHandle(item.arquivo);
                const texto = await (await origem.getFile()).text();
                const dados = JSON.parse(texto);
                if (!dados.id || dados.id !== item.id) {
                    throw new Error("Identificador do arquivo não confere");
                }

                if (!excluir) {
                    if (idsAtivos.has(dados.id)) {
                        throw new Error("Cadastro com este ID já está ativo");
                    }
                    const empresa = String(dados.empresa || "Empresa")
                        .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
                        .replace(/\s+/g, " ").trim()
                        .replace(/[. ]+$/g, "").slice(0, 60) || "Empresa";
                    const nomeDestino = `${empresa} - ${dados.id}.json`;

                    // Não permite sobrescrever um arquivo existente.
                    try {
                        await clientes.getFileHandle(nomeDestino);
                        throw new Error("Arquivo de destino já existe");
                    } catch (erro) {
                        if (erro.name !== "NotFoundError") throw erro;
                    }

                    const destino = await clientes.getFileHandle(
                        nomeDestino, { create: true }
                    );
                    let verificado = false;
                    try {
                        const escrita = await destino.createWritable();
                        await escrita.write(texto);
                        await escrita.close();
                        verificado = await (await destino.getFile()).text() === texto;
                        if (!verificado) throw new Error("Falha ao verificar cópia");
                        idsAtivos.add(dados.id);
                        await lixeira.removeEntry(item.arquivo);
                    } catch (erro) {
                        // Mantém o backup. Só limpa cópia incompleta.
                        if (!verificado) {
                            try { await clientes.removeEntry(nomeDestino); } catch (_) {}
                        }
                        throw erro;
                    }
                } else {
                    await lixeira.removeEntry(item.arquivo);
                }
                concluidos++;
            } catch (erro) {
                console.error("Falha no cadastro", item.arquivo, erro);
                falhas.push(`${item.arquivo}: ${erro.message}`);
            }
        }
    } catch (erro) {
        falhas.push(`Erro geral: ${erro.message}`);
        console.error("Erro na operação em lote:", erro);
    } finally {
        hbLixeiraOcupada = false;
        try {
            await carregarLixeira();
            await carregarClientes();
        } catch (erro) {
            console.error("Erro ao atualizar listas:", erro);
        }
        hbAtualizarSelecaoLixeira();
    }

    await window.hbAviso(
        `${concluidos} cadastro(s) ${excluir ? "excluído(s)" : "restaurado(s)"}.` +
        (falhas.length ? `\n${falhas.length} falha(s). Consulte o Console (F12) para detalhes.` : ""),
        falhas.length ? "Operação parcialmente concluída" : "Operação concluída"
    );
}