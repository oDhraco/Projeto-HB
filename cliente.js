// IDENTIFICAR FORMULÁRIO PELO LINK

const parametros = new URLSearchParams(window.location.search);
const idFormulario =  parametros.get("id");

const btnCarregarCliente = document.getElementById("btnCarregarCliente");
const mensagemCliente = document.getElementById("mensagemCliente");

const nomeEmpresa = document.getElementById("nomeEmpresa");
const nomeContato = document.getElementById("nomeContato");
const nomeAmostra = document.getElementById("nomeAmostra");

const clienteConexao = document.getElementById("clienteConexao");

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


// VERIFICAR IDENTIFICADOR

if (!idFormulario) {
    mensagemCliente.textContent =
        "Este link não possui um identificador válido"

    btnCarregarCliente.disabled = true;
}

// ===========================================
// DADOS DO CLIENTE E DA PASTA
// ===========================================

let pastaDadosCliente = null;
let clienteCarregado =  null;
let revisaoEmAndamento = null;

// Uma única submissão por cliente, com respostas independentes por amostra.
let hbAmostras = [];
let hbIndiceAmostra = 0;
let hbRascunhos = new Map();
let hbConcluidas = new Set();

/* ===========================================
    HEALTHY BREAD - RASCUNHOS LOCAIS
============================================ */

function hbSalvarRascunhoLocal() {

    if(!clienteCarregado || !hbAmostras.length) {
        return;
    }

    // Guarda os campos da amostra atual.
    hbGuardarAmostra();

    // Identifica o formulário e a versão.
    const versao = revisaoEmAndamento?.proximaVersao ?? 1;

    const chave = `hb-rascunho:${idFormulario}:v${versao}`;

    // Organiza as informações.
    const rascunho = {
        formulario: idFormulario,
        versao: versao,
        atualizadoEm: new Date().toISOString(),
        amostraAtual: hbIndiceAmostra,
        respostas: Object.fromEntries(hbRascunhos),
        concluidas: [...hbConcluidas]
    };

    // Salva no navegador.
    localStorage.setItem(
        chave,
        JSON.stringify(rascunho)
    );
}

/* =====================================
    RECUPERAR RASCUNHO LOCAL
===================================== */

function hbRecuperarRascunhoLocal() {

    if (!clienteCarregado || !hbAmostras.length) {
        return false;
    }

    // Identifica o formulário e a versão.
    const versao = revisaoEmAndamento?.proximaVersao ?? 1;
    const chave = `hb-rascunho:${idFormulario}:v${versao}`;

    // Procura o rascunho no navegador.
    const texto = localStorage.getItem(chave);

    if (!texto) {
        return false;
    }

    // Converte o JSON em objeto.
    let rascunho;

    try {
        rascunho = JSON.parse(texto);
    } catch (erro) {
        console.error("Rascunho inválido:", erro);
        return false;
    }

    // Verifica se pertence ao formulário e à versão.
    if (
        rascunho.formulario !== idFormulario ||
        Number(rascunho.versao) !== Number(versao) ||
        !rascunho.respostas ||
        typeof rascunho.respostas !== "object"
    ) {
        return false;
    }

    // Recupera as respostas das amostras existentes.
    hbRascunhos = new Map(
        hbAmostras.filter(amostra =>
            Object.hasOwn(rascunho.respostas, amostra.id)
        )
        .map(amostra => [
            amostra.id,
            rascunho.respostas[amostra.id]
        ])
    );

    // Recupera quais amostras estavam concluídas.
    hbConcluidas = new Set(
        (Array.isArray(rascunho.concluidas)
            ? rascunho.concluidas
            : []
        ).filter(id =>
            hbAmostras.some(amostra => amostra.id === id)
        )
    );

    // Recupera a amostra que estava aberta.
    const indice = Number.isInteger(rascunho.amostraAtual)
        ? Math.max(
            0,
            Math.min(hbAmostras.length - 1, rascunho.amostraAtual)
        )
        : 0;

    hbRestaurarAmostra(indice);

    return true;
}


/* ==========================================
   SALVAMENTO AUTOMÁTICO - HEALTHY BREAD
========================================== */

// Guarda o temporizador do salvamento.
let hbTemporizadorRascunho = null;


function hbAtualizarStatusRascunho(estado) {

    const indicador = document.getElementById(
        "hbStatusRascunho"
    );

    const texto = document.getElementById(
        "hbStatusRascunhoTexto"
    );

    if (!indicador || !texto) return;

    const mensagens = {
        salvando: "Salvando...",
        salvo: "Rascunho salvo neste navegador",
        recuperado: "Rascunho recuperado",
        erro: "Não foi possível salvar o rascunho"
    };

    if (!mensagens[estado]) return;

    texto.textContent = mensagens[estado];
    indicador.dataset.estado = estado;
    indicador.hidden = false;
}



/* LIMPAR RASCUNHO APÓS ENVIO CONFIRMADO */

function hbLimparRascunhoLocal() {

    // Cancela algum salvamento ainda agendado.
    clearTimeout(hbTemporizadorRascunho);
    hbTemporizadorRascunho = null;

    // Identifica a versão enviada.
    const versao = revisaoEmAndamento?.proximaVersao ?? 1;

    const chave = `hb-rascunho:${idFormulario}:v${versao}`;

    try {
        // Remove somente o rascunho deste formulário.
        localStorage.removeItem(chave);

        const indicador = document.getElementById(
            "hbStatusRascunho"
        );

        if (indicador) {
            indicador.hidden = true;
        }


        console.log(
            "Healthy Bread: rascunho removido após o envio."
        );

    } catch (erro) {
        console.warn(
            "Não foi possível limpar o rascunho:",
            erro
        );
    }
}


// Agenda o salvamento quando o cliente altera um campo.
function hbAgendarSalvamentoAutomatico(evento) {

    // Ignora alterações feitas automaticamente pelo código.
    if (!evento.isTrusted) {
        return;
    }

    // Somente salva depois de carregar o cliente.
    if (!clienteCarregado || !hbAmostras.length) {
        return;
    }


    hbAtualizarStatusRascunho("salvando");


    // Cancela um salvamento anteriormente agendado.
    clearTimeout(hbTemporizadorRascunho);

    // Agenda um novo salvamento.
    hbTemporizadorRascunho = setTimeout(() => {

        try {
            hbSalvarRascunhoLocal();


            hbAtualizarStatusRascunho("salvo");


            console.log(
                "Healthy Bread: rascunho salvo automaticamente."
            );

        } catch (erro) {

            hbAtualizarStatusRascunho("erro");

            console.error(
                "Erro no salvamento automático:",
                erro
            );
        }

    }, 700);
}

// Identifica o formulário técnico.
const hbFormularioRascunho = document.getElementById(
    "formTeste"
);

// Detecta digitação e alterações de seleção.
hbFormularioRascunho.addEventListener(
    "input",
    hbAgendarSalvamentoAutomatico
);

hbFormularioRascunho.addEventListener(
    "change",
    hbAgendarSalvamentoAutomatico
);


function hbIniciarAmostras(cliente) {
    hbAmostras = Array.isArray(cliente.amostras) && cliente.amostras.length
        ? cliente.amostras.map((item, indice) => ({
            id: String(item.id || "a" + (indice + 1)),
            nome: String(item.nome || "Amostra " + (indice + 1)),
            segmento: Object.hasOwn(HB_MODELOS_AVALIACAO, item.segmento) ? item.segmento : "panificacao",
            modeloVersao: Number(item.modeloVersao) || 1
        }))
        : [{ id: "legado", nome: cliente.amostra || "Amostra", segmento: "panificacao", modeloVersao: 1 }];
    hbIndiceAmostra = 0;
    hbRascunhos = new Map();
    hbConcluidas = new Set();
    hbAplicarModeloAtual();
    hbAtualizarPainelAmostras();
}

function hbGuardarAmostra() {
    if (!hbAmostras.length) return;
    hbRascunhos.set(hbAmostras[hbIndiceAmostra].id, coletarRespostas());
}

function hbRestaurarAmostra(indice) {
    if (!hbAmostras[indice]) return;
    hbIndiceAmostra = indice;
    hbAplicarModeloAtual();
    const formulario = document.getElementById("formTeste");
    formulario.reset();
    // Reset também dos campos condicionais e avaliações em rádio.
    const outro = document.getElementById("tipoProduto");
    if (outro) outro.dispatchEvent(new Event("change", { bubbles: true }));
    const valores = hbRascunhos.get(hbAmostras[indice].id);
    if (valores) preencherFormularioComRespostas(valores);
    etapaAtual = 0;
    mostrarEtapa();
    hbAtualizarPainelAmostras();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function hbAtualizarPainelAmostras() {
    if (!hbAmostras.length) return;
    const atual = hbAmostras[hbIndiceAmostra];
    const painel = document.getElementById("hbPainelAmostras");
    painel.hidden = hbAmostras.length < 2;
    nomeAmostra.textContent = hbAmostras.length < 2
        ? atual.nome : atual.nome + " (" + (hbIndiceAmostra + 1) + " de " + hbAmostras.length + ")";
    document.getElementById("hbTituloAmostra").textContent = atual.nome;
    document.getElementById("hbContagemAmostras").textContent =
        hbConcluidas.size + " de " + hbAmostras.length + " concluídas";
    const lista = document.getElementById("hbListaAmostras");
    lista.replaceChildren();
    hbAmostras.forEach((item, indice) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "hb-aba-amostra";
        botao.textContent = (indice + 1) + ". " + item.nome +
            " · " + hbObterModeloSegmento(item.segmento).rotulo +
            (hbConcluidas.has(item.id) ? " ✓" : "");
        if (indice === hbIndiceAmostra) botao.classList.add("ativo");
        botao.setAttribute("aria-pressed", String(indice === hbIndiceAmostra));
        botao.addEventListener("click", () => {
            if (indice === hbIndiceAmostra) return;
            hbGuardarAmostra();
            hbRestaurarAmostra(indice);
        });
        lista.appendChild(botao);
    });
    if (typeof btnFinalizarTeste !== "undefined" && btnFinalizarTeste) {
        const faltantes = hbAmostras.filter(item => !hbConcluidas.has(item.id)).length;
        btnFinalizarTeste.textContent = hbAmostras.length === 1 ? "Finalizar Teste"
            : faltantes <= 1 ? "Concluir e enviar avaliações" : "Concluir esta amostra";
    }
}

function hbPrepararRevisaoAmostras(revisao) {
    if (hbAmostras.length < 2 || !Array.isArray(revisao.amostrasRespostasAnteriores)) {
        return preencherFormularioComRespostas(revisao.respostasAnteriores);
    }
    hbRascunhos = new Map();
    hbConcluidas = new Set();
    for (const item of revisao.amostrasRespostasAnteriores) {
        if (!hbAmostras.some(amostra => amostra.id === item.id)) continue;
        hbRascunhos.set(item.id, item.respostas || {});
        hbConcluidas.add(item.id);
    }
    hbRestaurarAmostra(0);
    return Object.keys(revisao.respostasAnteriores || {}).length;
}

function hbRespostasParaSalvar() {
    hbGuardarAmostra();
    if (hbConcluidas.size !== hbAmostras.length) {
        throw new Error("Conclua as cinco etapas de todas as amostras antes de enviar.");
    }
    return hbAmostras.map(item => ({
        id: item.id,
        nome: item.nome,
        segmento: item.segmento,
        modeloVersao: item.modeloVersao,
        respostas: hbRascunhos.get(item.id) || {}
    }));
}



// CARREGAR INFORMAÇÕES DO CLIENTE

btnCarregarCliente.addEventListener("click", async function() {

    if (!idFormulario) {
        return;
    }

    try {
        // Solicita a pasta Dados
        pastaDadosCliente = await window.showDirectoryPicker({
            mode: "readwrite"
        });

        // Procura a pasta clientes
        const pastaClientes = await pastaDadosCliente.getDirectoryHandle(
            "clientes"
        );

        
// Localiza o cadastro pelo ID, mesmo com nome da empresa
const resultadoCliente = await localizarArquivoClienteFormulario(
    pastaClientes,
    idFormulario
);

const arquivoCliente = resultadoCliente.arquivo;


        // Lê o arquivo
        const arquivo = await arquivoCliente.getFile();
        const texto = await arquivo.text();

        const cliente = JSON.parse(texto);
        

        
// Confere o identificador
if (cliente.id !== idFormulario) {
    throw new Error("Identificador não corresponde ao cadastro.");
}


        // Guarda o cliente identificado
        clienteCarregado = cliente;
        hbIniciarAmostras(cliente);

        // Preenche os dados antes de verificar o status
        nomeEmpresa.textContent = cliente.empresa || "—";
        nomeContato.textContent = cliente.contato || "—";
        nomeAmostra.textContent = hbAmostras.length > 1
            ? hbAmostras[0].nome + " (1 de " + hbAmostras.length + ")"
            : (cliente.amostra || "—");



/* ======================================
   VERIFICAR DISPONIBILIDADE DO FORMULÁRIO
====================================== */

// Bloqueia formulários encerrados pelo comercial

if (cliente.status === "Encerrado") {
    mensagemCliente.textContent =
        "Este formulário está encerrado pela Healthy Bread.";

    document.getElementById("formularioTecnico").hidden = true;
    document.getElementById("formularioTecnico").style.display = "none";

    return;
}


if (cliente.status === "Respondido") {

    mensagemCliente.textContent =
        "Este formulário já foi enviado com sucesso. " +
        "Se precisar corrigir alguma informação, " +
        "utilize o botão Solicitar edição abaixo.";

    // Mantém o formulário protegido contra alterações
    const formulario = document.getElementById("formularioTecnico");

    formulario.hidden = true;
    formulario.style.display = "none";

    // Cria o botão somente uma vez
    let botaoSolicitar = document.getElementById(
        "btnAbrirSolicitacaoEdicao"
    );

    if (!botaoSolicitar) {

        botaoSolicitar = document.createElement("button");
        botaoSolicitar.type = "button";
        botaoSolicitar.id = "btnAbrirSolicitacaoEdicao";
        botaoSolicitar.textContent = "Solicitar edição";

        
        // Abre a janela de solicitação de edição
        botaoSolicitar.addEventListener("click", function() {

            const modal = document.getElementById(
                "modalSolicitarEdicao"
            );

            if (!modal) {
                alert("Janela de solicitação não encontrada.");
                return;
            }

            modal.hidden = false;

            const campoMotivo = document.getElementById(
                "motivoSolicitacaoEdicao"
            );

            if (campoMotivo) {
                campoMotivo.focus();
            }

        });

        

        botaoSolicitar.style.backgroundColor = "#003D68";
        botaoSolicitar.style.color = "#FFFFFF";
        botaoSolicitar.style.border = "none";
        botaoSolicitar.style.borderRadius = "8px";
        botaoSolicitar.style.padding = "12px 22px";
        botaoSolicitar.style.marginTop = "18px";
        botaoSolicitar.style.fontSize = "14px";
        botaoSolicitar.style.fontWeight = "600";
        botaoSolicitar.style.cursor = "pointer";

        // Insere o botão logo após a mensagem
        mensagemCliente.insertAdjacentElement(
            "afterend",
            botaoSolicitar
        );
    }


    // ======================================
    // VERIFICAR SE EXISTE REVISÃO AUTORIZADA
    // ======================================

    try {

        const revisaoDisponivel =
            await prepararRevisaoAutorizada(cliente.id);

        if (revisaoDisponivel) {

            // Esconde Solicitar edição enquanto
            // existe uma revisão autorizada
            botaoSolicitar.style.display = "none";

            let botaoRevisar = document.getElementById(
                "btnRevisarFormulario"
            );

            if (!botaoRevisar) {

                botaoRevisar = document.createElement("button");
                botaoRevisar.type = "button";
                botaoRevisar.id = "btnRevisarFormulario";

                botaoRevisar.style.backgroundColor = "#003D68";
                botaoRevisar.style.color = "#FFFFFF";
                botaoRevisar.style.border = "none";
                botaoRevisar.style.borderRadius = "8px";
                botaoRevisar.style.padding = "12px 22px";
                botaoRevisar.style.marginTop = "18px";
                botaoRevisar.style.fontSize = "14px";
                botaoRevisar.style.fontWeight = "600";
                botaoRevisar.style.cursor = "pointer";

                mensagemCliente.insertAdjacentElement(
                    "afterend",
                    botaoRevisar
                );

                
                // Recupera as respostas da versão anterior
                // sem liberar o envio ainda
                botaoRevisar.addEventListener(
                    "click",
                    async function() {

                        botaoRevisar.disabled = true;
                        botaoRevisar.textContent =
                            "Preparando revisão...";

                        try {

                            // Confere novamente a autorização
                            const revisao =
                                await prepararRevisaoAutorizada(
                                    cliente.id
                                );


                            // Guarda os dados da revisão autorizada
                            revisaoEmAndamento = revisao;


                            // Preenche os campos existentes
                            const quantidade =
                                hbPrepararRevisaoAmostras(revisao);

                            
                                // Mostra o formulário para a revisão autorizada
                                const formulario =
                                    document.getElementById("formularioTecnico");

                                if (!formulario) {
                                    throw new Error("Formulário técnico não encontrado.");
                                }

                                // Exibe os campos recuperados da versão anterior
                                formulario.hidden = false;
                                formulario.style.display = "";

                                // Esconde o botão enquanto a revisão está aberta
                                botaoRevisar.style.display = "none";

                                mensagemCliente.textContent =
                                    "Revisão autorizada - Versão " +
                                    revisao.proximaVersao +
                                    ". Confira as respostas e altere somente " +
                                    "as informações necessárias.";


                            alert(
                                "Versão " +
                                revisao.proximaVersao +
                                " preparada com sucesso!\n\n" +
                                quantidade +
                                " campos recuperados.\n\n" +
                                "As respostas originais continuam " +
                                "preservadas.\n\n" +
                                "A edição ainda não foi liberada."
                            );

                        } catch (erro) {

                            console.error(
                                "Erro ao preparar revisão:",
                                erro
                            );

                            alert(
                                "Não foi possível preparar a revisão.\n\n" +
                                erro.message
                            );

                        } finally {

                            botaoRevisar.disabled = false;

                            botaoRevisar.textContent =
                                "Revisar formulário - Versão " +
                                revisaoDisponivel.proximaVersao;

                        }

                    }
                );

            }

            botaoRevisar.textContent =
                "Revisar formulário - Versão " +
                revisaoDisponivel.proximaVersao;

            mensagemCliente.textContent =
                "A Healthy Bread autorizou uma revisão. " +
                "Sua próxima versão será a Versão " +
                revisaoDisponivel.proximaVersao + ".";

        }

    } catch (erro) {

        // Sem revisão disponível, mantém o botão
        // Solicitar edição e o formulário bloqueado
        console.info(
            "Revisão não disponível:",
            erro.message
        );

    }


    return;
}



// Bloqueia formulários que já foram respondidos
if (cliente.status === "Respondido") {

    mensagemCliente.textContent =
        "Este teste já foi enviado com sucesso. " +
        "Caso precise alterar alguma informação, " +
        "entre em contato com a equipe comercial da Healthy Bread.";

    document.getElementById("formularioTecnico").hidden = true;
    document.getElementById("formularioTecnico").style.display = "none";

    return;
}

        mensagemCliente.textContent =
            "Identificação carregada com sucesso!";

        // Esconde a área de conexão
        clienteConexao.style.display = "none";

        // Recupera automaticamente o rascunho salvo.
        try {
            const recuperado = hbRecuperarRascunhoLocal();

            if (recuperado) {

                hbAtualizarStatusRascunho("recuperado");

                mensagemCliente.textContent =
                    "Identificação carregada! " +
                    "Seu rascunho foi recuperado automaticamente.";

                console.log(
                    "Healthy Bread: rascunho recuperado."
                );
            }
        } catch (erro) {
            console.error(
                "Erro ao recuperar rascunho:",
                erro
            );
        }

    } catch (erro) {

        if (erro.name === "AbortError") {
            return;
        }

        console.error("Erro ao carregar formulário:", erro);

        mensagemCliente.textContent =
            "Não foi possível localizar o formulário. " +
            "Confira o link e a pasta selecionada.";
    }
});

// ========================================
// NAVEGAÇÃO DO FORMULÁRIO TÉCNICO
//=========================================

const etapasFormulario = document.querySelectorAll(".etapa-formulario");

const btnAvancarEtapa = document.getElementById("btnAvancarEtapa");
const btnVoltarEtapa = document.getElementById("btnVoltarEtapa");
const btnFinalizarTeste = document.getElementById("btnFinalizarTeste");

const textoEtapaAtual = document.getElementById("etapaAtual");
const textoPorcentagem = document.getElementById("porcentagemProgresso");
const barraProgresso = document.getElementById("progressoPreenchido")

let etapaAtual = 0;

const totalEtapas = etapasFormulario.length;

/* MOSTRAR ETAPA ATUAL */


function mostrarEtapa() {

    // Mostrar somente a etapa selecionada
    etapasFormulario.forEach(function(etapa, indice) {
        etapa.classList.toggle("ativa", indice === etapaAtual);
    });

    // Calcular a porcentagem
    const porcentagem = Math.round(
        ((etapaAtual + 1) / totalEtapas) * 100
    );

    // Atualizar os textos
    const indicadorEtapa = document.getElementById("etapaAtual");
    const indicadorPorcentagem = document.getElementById("porcentagemProgresso");
    const indicadorBarra = document.getElementById("progressoPreenchido");

    if (indicadorEtapa) {
        indicadorEtapa.textContent =
            `Etapa ${etapaAtual + 1} de ${totalEtapas}`;
    }

    if (indicadorPorcentagem) {
        indicadorPorcentagem.textContent = porcentagem + "%";
    }

    if (indicadorBarra) {
        indicadorBarra.style.width = porcentagem + "%";
    }

    // Controlar os botões
    btnVoltarEtapa.disabled = etapaAtual === 0;

    const ultimaEtapa = etapaAtual === totalEtapas - 1;

    btnAvancarEtapa.hidden = ultimaEtapa;
    btnFinalizarTeste.hidden = !ultimaEtapa;
}


// VALIDAR PS CAMPOS DA ETAPA ATUAL

function validarEtapa() {

    const etapa = etapasFormulario[etapaAtual];

    const campos = etapa.querySelectorAll(
        "input, select, textarea"
    );

    for (const campo of campos) {

        if (campo.disabled || campo.closest("[hidden]")) {
            continue;
        }

        if (!campo.checkValidity()) {
            campo.reportValidity();
            return false;
        }
    }

    return true;
}

// AVANÇAR

btnAvancarEtapa.addEventListener("click", function() {

    if (!validarEtapa()) {
        return;
    }

    if (etapaAtual < totalEtapas - 1) {
        etapaAtual++;
        mostrarEtapa();
    }
});

// VOLTAR

btnVoltarEtapa.addEventListener("click", function() {

    if (etapaAtual > 0) {
        etapaAtual--;
        mostrarEtapa();
    }
});

// INICIAR NA PRIMEIRA ETAPA

mostrarEtapa();

//=====================================
// CAMPO CONDICIONAL: OUTRO PRODUTO
//=====================================

const tipoProduto = document.getElementById("tipoProduto");
const campoOutroProduto = document.getElementById("campoOutroProduto");
const outroProduto = document.getElementById("outroProduto");

tipoProduto.addEventListener("change", function() {

    const mostrarOutro = tipoProduto.value === "Outro";

    campoOutroProduto.hidden = !mostrarOutro;

    outroProduto.required = mostrarOutro;

    if(!mostrarOutro) {
        outroProduto.value = "";
    }
})


/* ======================================
   FINALIZAR E SALVAR O TESTE
====================================== */

formTeste.addEventListener("submit", async function(evento) {

    evento.preventDefault();

    // Verifica os campos obrigatórios da etapa atual
    if (!validarEtapa()) {
        return;
    }

    // Confere se a identificação foi carregada
    if (!pastaDadosCliente || !clienteCarregado) {
        alert("Carregue a identificação do cliente primeiro.");
        return;
    }

    // Em cadastros com várias amostras, a última etapa conclui uma amostra.
    // Os arquivos só são gravados após a conclusão de todas as amostras.
    if (hbAmostras.length > 1) {
        hbGuardarAmostra();
        hbConcluidas.add(hbAmostras[hbIndiceAmostra].id);
        const proxima = hbAmostras.findIndex(item => !hbConcluidas.has(item.id));
        if (proxima !== -1) {
            hbRestaurarAmostra(proxima);
            mensagemCliente.textContent = "Amostra concluída nesta página. " +
                "Preencha as demais; o envio será realizado somente ao final.";
            return;
        }
        hbAtualizarPainelAmostras();
        const confirmarEnvio = await window.hbConfirmar(
            "Você concluiu as avaliações das " + hbAmostras.length +
            " amostras. Deseja enviar todas agora?\n\n" +
            "Depois do envio, alterações exigirão autorização da Healthy Bread.",
            "Enviar todas as amostras"
        );
        if (!confirmarEnvio) return;
    }

    // Impede dois cliques durante o salvamento
    const botaoFinalizar =
        document.getElementById("btnFinalizarTeste");

    botaoFinalizar.disabled = true;

    try {

        
            // ======================================
            // SALVAMENTO ORIGINAL OU REVISÃO
            // ======================================

            let nomeArquivo;

            if (revisaoEmAndamento !== null) {

                // Revisão autorizada: salva uma nova versão
                // A função revalida a autorização antes de gravar.
                nomeArquivo = await salvarRevisaoJSON();

            } else {

                // Primeiro envio: mantém o funcionamento original
                nomeArquivo = await salvarRespostasJSON();

                // Atualiza o cadastro para Respondido
                await atualizarStatusRespondido();

            }

            hbLimparRascunhoLocal();

        
            // ======================================
            // CONFIRMAÇÃO DO ENVIO
            // ======================================

            if (revisaoEmAndamento !== null) {

                alert(
                    "Versão " +
                    revisaoEmAndamento.proximaVersao +
                    " enviada com sucesso!\n\n" +
                    "Sua revisão foi registrada pela Healthy Bread.\n" +
                    "As versões anteriores foram preservadas."
                );

            } else {

                await window.hbAviso(
                    "As respostas foram registradas com sucesso pela Healthy",
                    "Teste finalizado!"
                );

            }


        // Esconde o formulário após o envio
        const formularioTecnico =
            document.getElementById("formularioTecnico");

        formularioTecnico.hidden = true;
        formularioTecnico.style.display = "none";

        // Impede um novo envio nesta página
        formTeste.reset();

        console.log("Arquivo salvo:", nomeArquivo);

    } catch (erro) {

        console.error("Erro ao salvar o teste:", erro);

        await window.hbAviso(
            "Não foi possível salvar o teste.\n\n" + erro.message,
            "Erro ao salvar"
        );

        // Permite tentar novamente se ocorrer um erro
        botaoFinalizar.disabled = false;
    }

});



// ======================================
// ETAPA 3 - AVALIAÇÃO EM PROCESSO
// ======================================

const avaliacoesProcesso = document.getElementById(
    "avaliacoesProcesso"
);

const atributosProcesso = HB_MODELOS_AVALIACAO.panificacao.processo;

/* CRIAR CAMPO DE AVALIAÇÃO COM BOTÕES */

function criarCampoNota(id, nome, titulo) {

    const grupo = document.createElement("div");
    grupo.className = "grupo-nota";

    // Título da avaliação
    const label = document.createElement("label");
    label.textContent = titulo;

    // Área onde ficarão os cinco botões
    const opcoes = document.createElement("div");
    opcoes.className = "opcoes-nota";
    opcoes.setAttribute("role", "group");
    opcoes.setAttribute("aria-label", titulo);

    // Criar os botões de 1 a 5
    for (let nota = 1; nota <= 5; nota++) {

        const opcao = document.createElement("label");
        opcao.className = "opcao-nota";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = nome;
        input.value = nota;
        input.id = id + "_" + nota;

        const numero = document.createElement("span");
        numero.textContent = nota;

        opcao.appendChild(input);
        opcao.appendChild(numero);

        opcoes.appendChild(opcao);
    }

    // Montar o grupo completo
    grupo.appendChild(label);
    grupo.appendChild(opcoes);

    return grupo;
}



// CRIAR CARTÕES DE AVALIAÇÃO

function criarAvaliacoesProcesso(atributos = atributosProcesso) {

    atributos.forEach(function(atributo) {

        const card = document.createElement("div");
        card.className = "card-avaliacao";

        const titulo = document.createElement("h4");
        titulo.textContent = atributo.titulo;

        const dica = document.createElement("p");
        dica.className = "dica-avaliacao";
        dica.textContent = atributo.dica;

        const grupoPadrao = criarCampoNota(
            atributo.id + "Padrao",
            atributo.id + "Padrao",
            "Padrão atual"
        );

        const grupoTeste = criarCampoNota(
            atributo.id + "Teste",
            atributo.id + "Teste",
            "Amostra Healthy Bread"
        );

        const campoObservacao = document.createElement("div");
        campoObservacao.className = "campo-teste";

        const labelObservacao = document.createElement("label");
        labelObservacao.htmlFor = "observacao" + atributo.id;
        labelObservacao.textContent = "Observações técnicas";

        const textarea = document.createElement("textarea");
        textarea.id = "observacao" + atributo.id;
        textarea.name = "observacao" + atributo.id;
        textarea.rows = 3;
        textarea.placeholder = "Descreva suas observações...";

        campoObservacao.appendChild(labelObservacao);
        campoObservacao.appendChild(textarea);

        card.appendChild(titulo);
        card.appendChild(dica);
        card.appendChild(grupoPadrao);
        card.appendChild(grupoTeste);
        card.appendChild(campoObservacao);

        avaliacoesProcesso.appendChild(card);
    });
}


// INICIALIZAR AS AVALIAÇÕES

if (avaliacoesProcesso) {
    criarAvaliacoesProcesso();
}


// ======================================
// ETAPA 4 - PRODUTO ACABADO
// ======================================

const avaliacoesProduto = document.getElementById(
    "avaliacoesProduto"
);

const atributosProduto = HB_MODELOS_AVALIACAO.panificacao.produto;


// GERAR OS CARTÕES

function criarAvaliacoesProduto(atributos = atributosProduto) {

    atributos.forEach(function(atributo) {

        const card = document.createElement("div");
        card.className = "card-avaliacao";

        const titulo = document.createElement("h4");
        titulo.textContent = atributo.titulo;

        const dica = document.createElement("p");
        dica.className = "dica-avaliacao";
        dica.textContent = atributo.dica;

        // NOTA DA RECEITA PADRÃO

        const notaPadrao = criarCampoNota(
            atributo.id + "Padrao",
            atributo.id + "Padrao",
            "Padrão atual"
        );

        // NOTA DA AMOSTRA HEALTHY BREAD

        const notaTeste = criarCampoNota(
            atributo.id + "Teste",
            atributo.id + "Teste",
            "Amostra Healthy Bread"
        );

        // OBSERVAÇÕES

        const campoObservacao = document.createElement("div");
        campoObservacao.className = "campo-teste";

        const label = document.createElement("label");
        label.htmlFor = "observacao" + atributo.id;
        label.textContent = "Observações técnicas";

        const textarea = document.createElement("textarea");
        textarea.id = "observacao" + atributo.id;
        textarea.name = "observacao" + atributo.id;
        textarea.rows = 3;
        textarea.placeholder = "Descreva suas observações...";

        campoObservacao.appendChild(label);
        campoObservacao.appendChild(textarea);

        // MONTAR CARTÃO

        card.appendChild(titulo);
        card.appendChild(dica);
        card.appendChild(notaPadrao);
        card.appendChild(notaTeste);
        card.appendChild(campoObservacao);

        avaliacoesProduto.appendChild(card);
    });
}


// INICIALIZAR A ETAPA 4

if (avaliacoesProduto) {
    criarAvaliacoesProduto();
}


/* ==========================================
   APLICAR MODELO ESPECÍFICO A CADA AMOSTRA
   Mantém nomes/campos do modelo antigo de panificação.
========================================== */
function hbAplicarModeloAtual() {
    const amostra = hbAmostras[hbIndiceAmostra];
    if (!amostra) return;
    const modelo = hbObterModeloSegmento(amostra.segmento);
    const rotulo = document.getElementById("hbModeloVisivel");
    if (rotulo) {
        rotulo.hidden = false;
        rotulo.textContent = "Modelo de avaliação: " + modelo.rotulo;
    }

    const seletorProduto = document.getElementById("tipoProduto");
    seletorProduto.replaceChildren(new Option("Selecione uma opção", ""));
    for (const [valor, titulo] of modelo.tipos) {
        seletorProduto.add(new Option(titulo, valor));
    }
    // Conserva uma seleção antiga, se o registro de revisão a utilizar.
    if (modelo === HB_MODELOS_AVALIACAO.panificacao) {
        const antigo = new Option("Pão de Hambúrguer (registro antigo)", "Pão de Hambúrguer");
        // A opção principal já preserva esse valor.
        if (![...seletorProduto.options].some(opcao => opcao.value === antigo.value)) {
            seletorProduto.add(antigo);
        }
    }

    const corpo = document.querySelector(".tabela-receita tbody");
    corpo.replaceChildren();
    for (const parametro of modelo.receita) {
        const linha = document.createElement("tr");
        const rotuloParametro = document.createElement("td");
        rotuloParametro.textContent = parametro.titulo + " (" + parametro.unidade + ")";
        linha.appendChild(rotuloParametro);
        for (const [chave, titulo] of [
            [parametro.padrao, "Receita Padrão"],
            [parametro.teste, "Healthy Bread"]
        ]) {
            const celula = document.createElement("td");
            celula.dataset.label = titulo;
            const campo = document.createElement("input");
            campo.type = "number";
            campo.name = chave;
            if (!chave.toLowerCase().includes("temperatura")) campo.min = "0";
            campo.step = "any";
            campo.placeholder = parametro.unidade;
            campo.setAttribute("aria-label", parametro.titulo + " - " + titulo);
            celula.appendChild(campo);
            linha.appendChild(celula);
        }
        corpo.appendChild(linha);
    }

    avaliacoesProcesso.replaceChildren();
    criarAvaliacoesProcesso(modelo.processo);
    avaliacoesProduto.replaceChildren();
    criarAvaliacoesProduto(modelo.produto);

    const etapas = document.querySelectorAll(".etapa-formulario");
    const descricaoNotas = " Utilize notas de 1 a 5: 1 = Muito Ruim, 3 = Regular e 5 = Excelente.";
    etapas[2].querySelector(".descricao-etapa").textContent = modelo.processoDescricao + descricaoNotas;
    etapas[3].querySelector(".descricao-etapa").textContent = modelo.produtoDescricao + descricaoNotas;
    etapas[4].querySelector(".descricao-etapa").textContent = modelo.shelfDescricao;
    document.querySelector(".secao-shelf-life h4").textContent = modelo.shelfTitulo;
    document.querySelector('label[for="responsavelTecnico"]').textContent = modelo.responsavel;

    // As opções são opcionais, mas devem refletir o protocolo do segmento.
    document.querySelectorAll(".card-shelf-life").forEach((card) => {
        card.querySelectorAll("label").forEach((label, indice) => {
            const radio = label.querySelector('input[type="radio"]');
            if (radio) {
                radio.value = modelo.shelfOpcoes[indice];
                label.replaceChildren(radio, document.createTextNode(" " + modelo.shelfOpcoes[indice]));
            }
        });
    });
    seletorProduto.dispatchEvent(new Event("change", { bubbles: true }));
}



/* ======================================
   REUNIR RESPOSTAS DAS CINCO ETAPAS
====================================== */

function coletarRespostas() {

    // Localiza o formulário técnico
    const formulario = document.getElementById("formTeste");

    // Reúne os campos preenchidos
    const dados = new FormData(formulario);

    // Objeto que armazenará as respostas
    const respostas = {};

    // Percorre os campos do formulário
    for (const [campo, valor] of dados.entries()) {
        respostas[campo] = valor;
    }

    // Salva o segmento junto das respostas para preservar o contexto do relatório.
    if (hbAmostras[hbIndiceAmostra]) {
        respostas.segmentoAvaliacao = hbAmostras[hbIndiceAmostra].segmento;
    }
    // Devolve todas as respostas reunidas
    return respostas;
}


/* ======================================
   LIMPAR NOME DOS ARQUIVOS JSON
====================================== */

function limparNomeArquivo(texto) {

    return String(texto || "Nao informado")
        .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/[. ]+$/g, "")
        .slice(0, 50) || "Nao informado";
}



/* ======================================
   SALVAR RESPOSTAS EM ARQUIVO JSON
====================================== */

async function salvarRespostasJSON() {

    // Confere se a pasta e o cliente foram carregados
    if (!pastaDadosCliente || !clienteCarregado) {
        throw new Error(
            "É necessário carregar a identificação do cliente."
        );
    }

    
    // ======================================
    // CONFERIR STATUS ANTES DE SALVAR
    // ======================================

    // Abre a pasta dos cadastros
    const pastaClientesVerificacao =
        await pastaDadosCliente.getDirectoryHandle("clientes");

    
    // Localiza o cadastro pelo ID,
    // independentemente do nome do arquivo
    const resultadoVerificacao =
        await localizarArquivoClienteFormulario(
            pastaClientesVerificacao,
            clienteCarregado.id
        );

    const arquivoCadastroVerificacao =
        resultadoVerificacao.arquivo;

    // Lê a versão mais recente do cadastro
    const arquivoAtualVerificacao =
        await arquivoCadastroVerificacao.getFile();

    const cadastroAtualVerificacao = JSON.parse(
        await arquivoAtualVerificacao.text()
    );

    // Confirma que o identificador é o mesmo
    if (cadastroAtualVerificacao.id !== clienteCarregado.id) {
        throw new Error(
            "O cadastro não corresponde a este formulário."
        );
    }

    // Impede o salvamento se já foi respondido ou encerrado
    if (
        cadastroAtualVerificacao.status === "Respondido" ||
        cadastroAtualVerificacao.status === "Encerrado"
    ) {
        throw new Error(
            "Este formulário não está disponível para novos envios."
        );
    }


    // Acessa a pasta respostas
    const pastaRespostas =
        await pastaDadosCliente.getDirectoryHandle(
            "respostas",
            { create: true }
        );

    // ====================================
    // CRIAR NOME ORGANIZADO DO ARQUIVO
    // ====================================

    // Recupera o nome da empresa e da amostra
    const empresa = limparNomeArquivo(
        clienteCarregado.empresa
    );

    const amostra = limparNomeArquivo(
        clienteCarregado.amostra
    );

    // Utiliza o ID completo para evitar nomes repetidos
    const identificador = clienteCarregado.id;

    // Monta o nome final
    const nomeArquivo =
        empresa + " - " +
        amostra + " - " +
        identificador + "_v1.json";

    // Impede sobrescrever respostas anteriores
    try {
        await pastaRespostas.getFileHandle(nomeArquivo);

        throw new Error(
            "Este formulário já possui uma resposta salva."
        );

    } catch (erro) {

        if (erro.name !== "NotFoundError") {
            throw erro;
        }
    }

    // Monta o conteúdo do arquivo
    const registro = {
        idFormulario: clienteCarregado.id,
        versao: 1,
        enviadoEm: new Date().toISOString(),
        segmento: hbAmostras.length === 1 ? hbAmostras[0].segmento : "multiplos",
        modeloFormularioVersao: 1,
        respostas: hbAmostras.length > 1
            ? hbRespostasParaSalvar()[0].respostas : coletarRespostas(),
        ...(hbAmostras.length > 1 ? { amostrasRespostas: hbRespostasParaSalvar() } : {})
    };

    // Cria o arquivo
    const arquivo = await pastaRespostas.getFileHandle(
        nomeArquivo,
        { create: true }
    );

    // Escreve as respostas
    const escrita = await arquivo.createWritable();

    await escrita.write(
        JSON.stringify(registro, null, 2)
    );

    await escrita.close();

    return nomeArquivo;
}


/* ======================================
   ATUALIZAR STATUS PARA RESPONDIDO
====================================== */

async function atualizarStatusRespondido() {

    // Confere se a pasta e o cliente estão carregados
    if (!pastaDadosCliente || !clienteCarregado) {
        throw new Error(
            "Identificação do cliente não carregada."
        );
    }

    // Acessa a pasta clientes
    const pastaClientes =
        await pastaDadosCliente.getDirectoryHandle("clientes");

    
    // Localiza o cadastro pelo identificador,
    // mesmo quando o arquivo tem o nome da empresa
    const resultadoCliente =
        await localizarArquivoClienteFormulario(
            pastaClientes,
            clienteCarregado.id
        );

    // Obtém o arquivo correto
    const arquivoCliente = resultadoCliente.arquivo;


    // Lê os dados atualizados do cadastro
    const arquivo = await arquivoCliente.getFile();
    const texto = await arquivo.text();
    const cadastro = JSON.parse(texto);

    // Não altera um cadastro encerrado
    if (cadastro.status === "Encerrado") {
        throw new Error(
            "Este formulário foi encerrado pelo comercial."
        );
    }

    // Atualiza somente os campos necessários
    cadastro.status = "Respondido";
    cadastro.respondidoEm = new Date().toISOString();

    // Grava o JSON atualizado
    const escrita = await arquivoCliente.createWritable();

    await escrita.write(
        JSON.stringify(cadastro, null, 2)
    );

    await escrita.close();

    // Atualiza também os dados mantidos em memória
    clienteCarregado = cadastro;
}


/* ======================================
   LOCALIZAR ARQUIVO DO CLIENTE PELO ID
====================================== */

async function localizarArquivoClienteFormulario(pastaClientes, idCliente) {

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

    // Se não encontrar, procura entre os JSONs da pasta
    for await (const [nome, entrada] of pastaClientes.entries()) {

        if (entrada.kind !== "file") {
            continue;
        }

        if (!nome.toLowerCase().endsWith(".json")) {
            continue;
        }

        const arquivo = await entrada.getFile();
        let cadastro;

        try {
            cadastro = JSON.parse(await arquivo.text());
        } catch (erro) {
            continue;
        }

        // O identificador dentro do JSON é a referência
        if (cadastro.id === idCliente) {

            return {
                nome: nome,
                arquivo: entrada
            };
        }
    }

    throw new Error(
        "Não foi encontrado um cadastro com esse identificador."
    );
}


/* ==========================================
   FECHAR JANELA DE SOLICITAÇÃO DE EDIÇÃO
========================================== */

function configurarFechamentoSolicitacaoEdicao() {

    const modal = document.getElementById(
        "modalSolicitarEdicao"
    );

    const botaoX = document.getElementById(
        "btnFecharSolicitacao"
    );

    const botaoCancelar = document.getElementById(
        "btnCancelarSolicitacao"
    );

    if (!modal || !botaoX || !botaoCancelar) {
        console.error(
            "Elementos da janela de solicitação não encontrados."
        );
        return;
    }

    // Evita configurar os eventos duas vezes
    if (modal.dataset.fechamentoConfigurado === "sim") {
        return;
    }

    modal.dataset.fechamentoConfigurado = "sim";

    function fecharSolicitacao() {
        modal.hidden = true;
    }

    // Botão X
    botaoX.addEventListener(
        "click",
        fecharSolicitacao
    );

    // Botão Cancelar
    botaoCancelar.addEventListener(
        "click",
        fecharSolicitacao
    );

    // Clique fora da janela
    modal.addEventListener("click", function(evento) {

        if (evento.target === modal) {
            fecharSolicitacao();
        }

    });

    // Tecla Escape
    document.addEventListener("keydown", function(evento) {

        if (
            evento.key === "Escape" &&
            !modal.hidden
        ) {
            fecharSolicitacao();
        }

    });
}

/* INICIALIZA OS BOTÕES DA JANELA */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        configurarFechamentoSolicitacaoEdicao
    );

} else {

    configurarFechamentoSolicitacaoEdicao();

}

/* ================================
    VALIDAR SOLICITAÇÃO 
=============================== */

function configurarEnvioSolicitacaoEdicao() {

    const botaoEnviar = document.getElementById(
        "btnEnviarSolicitacao"
    );

    const campoMotivo = document.getElementById(
        "motivoSolicitacaoEdicao"
    );

    if (!botaoEnviar || !campoMotivo) {
        console.error(
            "Elementos de envio da solicitação não encontrados."
        );
        return;
    }

    // Evita configurar o clique duas vezes
    if (botaoEnviar.dataset.configurado === "sim") {
        return;
    }

    botaoEnviar.dataset.configurado = "sim";

    
botaoEnviar.addEventListener("click", async function() {

    const motivo = campoMotivo.value.trim();

    // Verifica o motivo
    if (motivo.length < 10) {
        alert(
            motivo.length === 0
                ? "Informe o motivo da solicitação."
                : "Descreva o motivo com pelo menos 10 caracteres."
        );
        campoMotivo.focus();
        return;
    }

    // Verifica a pasta e o cliente identificado
    if (
        !pastaDadosCliente ||
        !clienteCarregado ||
        !clienteCarregado.id
    ) {
        alert(
            "Não foi possível identificar o formulário. " +
            "Selecione a pasta Dados e carregue o cliente."
        );
        return;
    }

    // Confere se o cadastro corresponde ao link
    if (clienteCarregado.id !== idFormulario) {
        alert("O cadastro não corresponde ao formulário.");
        return;
    }

    botaoEnviar.disabled = true;
    botaoEnviar.textContent = "Enviando...";

    try {

        // Confere novamente o status mais recente
        const pastaClientes =
            await pastaDadosCliente.getDirectoryHandle("clientes");

        const resultadoCliente =
            await localizarArquivoClienteFormulario(
                pastaClientes,
                idFormulario
            );

        const arquivoCliente =
            await resultadoCliente.arquivo.getFile();

        const clienteAtual =
            JSON.parse(await arquivoCliente.text());

        if (
            clienteAtual.id !== idFormulario ||
            clienteAtual.status !== "Respondido"
        ) {
            throw new Error(
                "Este formulário não está disponível " +
                "para solicitação de edição."
            );
        }

        // Acessa ou cria a pasta de solicitações
        const pastaSolicitacoes =
            await pastaDadosCliente.getDirectoryHandle(
                "solicitacoes",
                { create: true }
            );

        // Impede pedidos pendentes duplicados
        for await (const entrada of pastaSolicitacoes.values()) {

            if (
                entrada.kind !== "file" ||
                !entrada.name.toLowerCase().endsWith(".json")
            ) {
                continue;
            }

            const arquivo = await entrada.getFile();
            const pedido = JSON.parse(await arquivo.text());

            if (
                pedido.idFormulario === idFormulario &&
                pedido.status === "Pendente"
            ) {
                throw new Error(
                    "Já existe uma solicitação de edição " +
                    "pendente para este formulário."
                );
            }
        }


        // Identifica a versão atual do formulário
        const versaoAtual =
            await consultarUltimaVersaoRespostas(idFormulario);

        if (versaoAtual < 1) {
            throw new Error(
                "Não foram encontradas respostas anteriores " +
                "para este formulário."
            );
        }


        
        const solicitacao = {
            id: crypto.randomUUID(),
            idFormulario: clienteAtual.id,
            empresa: clienteAtual.empresa,
            contato: clienteAtual.contato,
            amostra: clienteAtual.amostra,
            versaoAtual: versaoAtual,
            proximaVersao: versaoAtual + 1,
            motivo: motivo,
            solicitadoEm: new Date().toISOString(),
            status: "Pendente"
        };


        
        // Nome seguro para arquivos do Windows
        const nomeEmpresaArquivo = String(
            solicitacao.empresa || "Empresa"
        )
            .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
            .trim()
            .slice(0, 50) || "Empresa";

        // Data e horário da solicitação
        const dataSolicitacao = new Date(
            solicitacao.solicitadoEm
        );

        const doisDigitos = numero =>
            String(numero).padStart(2, "0");

        const dataArquivo =
            doisDigitos(dataSolicitacao.getDate()) + "-" +
            doisDigitos(dataSolicitacao.getMonth() + 1) + "-" +
            dataSolicitacao.getFullYear();

        const horaArquivo =
            doisDigitos(dataSolicitacao.getHours()) + "h" +
            doisDigitos(dataSolicitacao.getMinutes());

        // Empresa + data + horário + ID único
        const nomeArquivo =
            nomeEmpresaArquivo + " - " +
            dataArquivo + " - " +
            horaArquivo + " - " +
            solicitacao.id + ".json";


        // Cria o arquivo da solicitação
        const destino =
            await pastaSolicitacoes.getFileHandle(
                nomeArquivo,
                { create: true }
            );

        const gravacao = await destino.createWritable();

        await gravacao.write(
            JSON.stringify(solicitacao, null, 2)
        );

        await gravacao.close();

        // Fecha a janela após salvar com sucesso
        document.getElementById(
            "modalSolicitarEdicao"
        ).hidden = true;

        campoMotivo.value = "";

        alert(
            "Solicitação enviada com sucesso!\n\n" +
            "A equipe comercial deverá analisar " +
            "e autorizar a edição."
        );

    } catch (erro) {

        console.error(
            "Erro ao registrar solicitação:",
            erro
        );

        alert(
            "Não foi possível enviar a solicitação.\n\n" +
            erro.message
        );

    } finally {

        botaoEnviar.disabled = false;
        botaoEnviar.textContent = "Enviar solicitação";

    }

});

}

/* INICIALIZA A VALIDAÇÃO */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        configurarEnvioSolicitacaoEdicao
    );

} else {

    configurarEnvioSolicitacaoEdicao();

}


/* ==========================================
   CONSULTAR AUTORIZAÇÃO DE EDIÇÃO
========================================== */

async function consultarAutorizacaoEdicao(idCliente) {

    if (!pastaDadosCliente || !idCliente) {
        throw new Error(
            "A pasta Dados ou o formulário não foi identificado."
        );
    }

    let pastaSolicitacoes;

    try {

        pastaSolicitacoes =
            await pastaDadosCliente.getDirectoryHandle(
                "solicitacoes"
            );

    } catch (erro) {

        if (erro.name === "NotFoundError") {
            return null;
        }

        throw erro;
    }

    const autorizacoes = [];

    for await (const entrada of pastaSolicitacoes.values()) {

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

            if (
                pedido.idFormulario === idCliente &&
                pedido.status === "Autorizada" &&
                pedido.decisao === "Autorizada" &&
                pedido.decididoEm
            ) {
                autorizacoes.push(pedido);
            }

        } catch (erroArquivo) {

            console.warn(
                "Não foi possível ler uma solicitação:",
                entrada.name,
                erroArquivo
            );
        }
    }

    if (autorizacoes.length === 0) {
        return null;
    }

    // Retorna a autorização mais recente
    autorizacoes.sort((a, b) =>
        (Date.parse(b.decididoEm) || 0) -
        (Date.parse(a.decididoEm) || 0)
    );

    return autorizacoes[0];
}


/* ==========================================
   CONSULTAR VERSÕES DAS RESPOSTAS
========================================== */

async function consultarUltimaVersaoRespostas(idCliente) {

    if (!pastaDadosCliente || !idCliente) {
        throw new Error(
            "Selecione a pasta Dados e identifique o formulário."
        );
    }

    let pastaRespostas;

    try {
        pastaRespostas =
            await pastaDadosCliente.getDirectoryHandle(
                "respostas"
            );
    } catch (erro) {
        if (erro.name === "NotFoundError") {
            return 0;
        }

        throw erro;
    }

    let ultimaVersao = 0;

    for await (const entrada of pastaRespostas.values()) {

        if (
            entrada.kind !== "file" ||
            !entrada.name.toLowerCase().endsWith(".json")
        ) {
            continue;
        }

        // Considera o conteúdo do JSON, não somente
        // o nome do arquivo.
        const arquivo = await entrada.getFile();
        const registro = JSON.parse(await arquivo.text());

        if (registro.idFormulario !== idCliente) {
            continue;
        }

        const versao = Number(registro.versao);

        if (
            Number.isInteger(versao) &&
            versao > ultimaVersao
        ) {
            ultimaVersao = versao;
        }
    }

    return ultimaVersao;
}


/* ==========================================
   VERIFICAR USO DA AUTORIZAÇÃO
========================================== */

async function verificarAutorizacaoDisponivel(idCliente) {

    const autorizacao =
        await consultarAutorizacaoEdicao(idCliente);

    if (!autorizacao) {
        return null;
    }

    const ultimaVersao =
        await consultarUltimaVersaoRespostas(idCliente);

    if (ultimaVersao < 1) {
        return null;
    }

    // Consulta as respostas para identificar se
    // essa autorização já foi utilizada.
    const pastaRespostas =
        await pastaDadosCliente.getDirectoryHandle(
            "respostas"
        );

    for await (const entrada of pastaRespostas.values()) {

        if (
            entrada.kind !== "file" ||
            !entrada.name.toLowerCase().endsWith(".json")
        ) {
            continue;
        }

        const arquivo = await entrada.getFile();
        const registro = JSON.parse(await arquivo.text());

        if (
            registro.idFormulario === idCliente &&
            registro.idAutorizacao === autorizacao.id
        ) {
            return null;
        }
    }

    return {
        idAutorizacao: autorizacao.id,
        versaoAnterior: ultimaVersao,
        proximaVersao: ultimaVersao + 1
    };
}


/* ==========================================
   CARREGAR ÚLTIMAS RESPOSTAS DO FORMULÁRIO
   PREPARAÇÃO PARA REVISÃO
========================================== */

async function carregarUltimasRespostas(idCliente) {

    if (!pastaDadosCliente || !idCliente) {
        throw new Error(
            "Selecione a pasta Dados e identifique o formulário."
        );
    }

    const pastaRespostas =
        await pastaDadosCliente.getDirectoryHandle("respostas");

    let respostaMaisRecente = null;

    // Procura todas as versões deste formulário
    for await (const entrada of pastaRespostas.values()) {

        if (
            entrada.kind !== "file" ||
            !entrada.name.toLowerCase().endsWith(".json")
        ) {
            continue;
        }

        try {

            const arquivo = await entrada.getFile();

            const registro = JSON.parse(
                await arquivo.text()
            );

            if (registro.idFormulario !== idCliente) {
                continue;
            }

            const versao = Number(registro.versao);

            if (
                !Number.isInteger(versao) ||
                versao < 1 ||
                !registro.respostas ||
                typeof registro.respostas !== "object" ||
                Array.isArray(registro.respostas)
            ) {
                continue;
            }

            if (
                !respostaMaisRecente ||
                versao > Number(respostaMaisRecente.versao)
            ) {
                respostaMaisRecente = registro;
            }

        } catch (erro) {

            console.warn(
                "Não foi possível ler o arquivo:",
                entrada.name,
                erro
            );

        }
    }

    return respostaMaisRecente;
}


/* ==========================================
   PREENCHER FORMULÁRIO COM RESPOSTAS ANTERIORES
   PREPARAÇÃO PARA A VERSÃO 2
========================================== */

function preencherFormularioComRespostas(respostas) {

    const formulario = document.getElementById(
        "formularioTecnico"
    );

    if (!formulario) {
        throw new Error(
            "Formulário técnico não encontrado."
        );
    }

    if (
        !respostas ||
        typeof respostas !== "object" ||
        Array.isArray(respostas)
    ) {
        throw new Error(
            "As respostas anteriores são inválidas."
        );
    }

    let camposPreenchidos = 0;

    // Percorre os campos já existentes no formulário
    
    for (const campo of formulario.querySelectorAll("input, select, textarea")) {


        if (!campo.name) {
            continue;
        }

        if (!Object.prototype.hasOwnProperty.call(
            respostas,
            campo.name
        )) {
            continue;
        }

        const valor = respostas[campo.name];

        if (valor === null || valor === undefined) {
            continue;
        }

        // Recupera seleções de rádio e checkbox
        if (
            campo.type === "radio" ||
            campo.type === "checkbox"
        ) {

            campo.checked = Array.isArray(valor)
                ? valor.map(String).includes(campo.value)
                : String(valor) === campo.value;

            if (campo.checked) {
                camposPreenchidos++;
            }

            continue;
        }

        // Não modifica botões nem campos de arquivo
        if (
            campo.type === "submit" ||
            campo.type === "button" ||
            campo.type === "file" ||
            campo.type === "hidden"
        ) {
            continue;
        }

        // Recupera textos, datas, números e seleções
        campo.value = String(valor);

        // Notifica eventuais regras visuais existentes
        campo.dispatchEvent(
            new Event("change", { bubbles: true })
        );

        camposPreenchidos++;
    }

    console.log(
        "Campos recuperados para revisão:",
        camposPreenchidos
    );

    return camposPreenchidos;
}


/* ==========================================
   PREPARAR REVISÃO AUTORIZADA
   SOMENTE CONSULTA - NÃO ALTERA ARQUIVOS
========================================== */

async function prepararRevisaoAutorizada(idCliente) {

    if (!pastaDadosCliente || !idCliente) {
        throw new Error(
            "Selecione a pasta Dados e identifique o formulário."
        );
    }

    // Confere o cadastro mais recente
    const pastaClientes =
        await pastaDadosCliente.getDirectoryHandle("clientes");

    const resultadoCliente =
        await localizarArquivoClienteFormulario(
            pastaClientes,
            idCliente
        );

    const arquivoCliente =
        await resultadoCliente.arquivo.getFile();

    const cadastro = JSON.parse(
        await arquivoCliente.text()
    );

    if (cadastro.id !== idCliente) {
        throw new Error(
            "O cadastro não corresponde ao formulário."
        );
    }

    if (cadastro.status !== "Respondido") {
        throw new Error(
            "O formulário não está no status Respondido."
        );
    }

    // Recupera a última resposta enviada
    const ultimaResposta =
        await carregarUltimasRespostas(idCliente);

    if (!ultimaResposta) {
        throw new Error(
            "Não foram encontradas respostas anteriores."
        );
    }

    // Verifica a última autorização registrada
    const autorizacao =
        await consultarAutorizacaoEdicao(idCliente);

    if (!autorizacao) {
        throw new Error(
            "Não existe autorização de edição disponível."
        );
    }

    const dataAutorizacao = Date.parse(
        autorizacao.decididoEm
    );

    const dataUltimaResposta = Date.parse(
        ultimaResposta.enviadoEm
    );

    if (
        !Number.isFinite(dataAutorizacao) ||
        !Number.isFinite(dataUltimaResposta)
    ) {
        throw new Error(
            "Não foi possível validar as datas da revisão."
        );
    }

    // A autorização precisa ser posterior
    // à última resposta enviada.
    if (dataAutorizacao <= dataUltimaResposta) {
        throw new Error(
            "Esta autorização é anterior ou igual " +
            "à última resposta enviada."
        );
    }

    // Não permite reutilizar a mesma autorização
    const autorizacaoDisponivel =
        await verificarAutorizacaoDisponivel(idCliente);

    if (
        !autorizacaoDisponivel ||
        autorizacaoDisponivel.idAutorizacao !== autorizacao.id
    ) {
        throw new Error(
            "Esta autorização já foi utilizada " +
            "ou não está disponível."
        );
    }

    return {
        idFormulario: idCliente,
        idAutorizacao: autorizacao.id,
        versaoAnterior: Number(ultimaResposta.versao),
        proximaVersao: Number(ultimaResposta.versao) + 1,
        respostasAnteriores: ultimaResposta.respostas,
        amostrasRespostasAnteriores: ultimaResposta.amostrasRespostas || null
    };
}


/* ==========================================
   SALVAR REVISÃO AUTORIZADA
   VERSÃO 2, 3, 4...
========================================== */

async function salvarRevisaoJSON() {

    if (!pastaDadosCliente || !clienteCarregado) {
        throw new Error(
            "É necessário carregar a identificação do cliente."
        );
    }

    const idCliente = clienteCarregado.id;

    // Revalida o cadastro, a autorização e a versão
    const revisao = await prepararRevisaoAutorizada(
        idCliente
    );

    const versao = revisao.proximaVersao;

    if (!Number.isInteger(versao) || versao < 2) {
        throw new Error(
            "A versão da revisão é inválida."
        );
    }

    // Acessa a pasta de respostas
    const pastaRespostas =
        await pastaDadosCliente.getDirectoryHandle(
            "respostas"
        );

    // Impede reutilizar a versão ou a autorização
    for await (const entrada of pastaRespostas.values()) {

        if (
            entrada.kind !== "file" ||
            !entrada.name.toLowerCase().endsWith(".json")
        ) {
            continue;
        }

        const arquivoExistente = await entrada.getFile();

        const registroExistente = JSON.parse(
            await arquivoExistente.text()
        );

        if (registroExistente.idFormulario !== idCliente) {
            continue;
        }

        if (Number(registroExistente.versao) === versao) {
            throw new Error(
                "A Versão " + versao +
                " já existe para este formulário."
            );
        }

        if (
            registroExistente.idAutorizacao ===
            revisao.idAutorizacao
        ) {
            throw new Error(
                "Esta autorização já foi utilizada."
            );
        }
    }

    // Prepara o nome do arquivo
    const empresa = limparNomeArquivo(
        clienteCarregado.empresa
    );

    const amostra = limparNomeArquivo(
        clienteCarregado.amostra
    );

    const nomeArquivo =
        empresa + " - " +
        amostra + " - " +
        idCliente + "_v" +
        versao + ".json";

    // Confere se o nome já existe
    try {

        await pastaRespostas.getFileHandle(nomeArquivo);

        throw new Error(
            "O arquivo da Versão " +
            versao + " já existe."
        );

    } catch (erro) {

        if (erro.name !== "NotFoundError") {
            throw erro;
        }
    }

    // Monta o registro da nova versão
    const registro = {
        idFormulario: idCliente,
        versao: versao,
        idAutorizacao: revisao.idAutorizacao,
        versaoAnterior: revisao.versaoAnterior,
        enviadoEm: new Date().toISOString(),
        segmento: hbAmostras.length === 1 ? hbAmostras[0].segmento : "multiplos",
        modeloFormularioVersao: 1,
        respostas: hbAmostras.length > 1
            ? hbRespostasParaSalvar()[0].respostas : coletarRespostas(),
        ...(hbAmostras.length > 1 ? { amostrasRespostas: hbRespostasParaSalvar() } : {})
    };

    // Grava em um novo arquivo JSON
    const arquivoDestino =
        await pastaRespostas.getFileHandle(
            nomeArquivo,
            { create: true }
        );

    const escrita = await arquivoDestino.createWritable();

    await escrita.write(
        JSON.stringify(registro, null, 2)
    );

    await escrita.close();

    return nomeArquivo;
}

/* ==========================================
   ROLAGEM AUTOMÁTICA ENTRE ETAPAS
   HEALTHY BREAD
========================================== */

function configurarRolagemAutomatica() {

    const etapas = document.querySelectorAll(
        ".etapa-formulario"
    );

    if (!etapas.length) return;

    const observador = new MutationObserver((alteracoes) => {

        const mudouEtapa = alteracoes.some((alteracao) => {

            const etapa = alteracao.target;

            const estavaAtiva = (
                alteracao.oldValue || ""
            ).split(/\s+/).includes("ativa");

            return (
                etapa.classList.contains("ativa") &&
                !estavaAtiva
            );
        });

        if (!mudouEtapa) return;

        const reduzirMovimento = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reduzirMovimento ? "instant" : "smooth"
        });
    });

    etapas.forEach((etapa) => {
        observador.observe(etapa, {
            attributes: true,
            attributeFilter: ["class"],
            attributeOldValue: true
        });
    });

}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        configurarRolagemAutomatica,
        { once: true }
    );
} else {
    configurarRolagemAutomatica();
}
