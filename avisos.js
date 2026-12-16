
/* ==========================================
   HEALTHY BREAD - SISTEMA DE AVISOS
========================================== */

(function () {
    "use strict";

    function abrirJanela(titulo, mensagem, confirmar = false) {

        return new Promise((resolver) => {

            const janela = document.createElement("dialog");
            janela.className = "hb-dialogo";

            const conteudo = document.createElement("div");
            conteudo.className = "hb-dialogo-conteudo";

            // TÍTULO
            const tituloElemento = document.createElement("h2");
            tituloElemento.className = "hb-dialogo-titulo";
            tituloElemento.textContent = titulo;

            // MENSAGEM
            const texto = document.createElement("p");
            texto.className = "hb-dialogo-mensagem";
            texto.textContent = String(mensagem);

            // ÁREA DOS BOTÕES
            const acoes = document.createElement("div");
            acoes.className = "hb-dialogo-acoes";

            // BOTÃO CANCELAR
            if (confirmar) {

                const cancelar = document.createElement("button");
                cancelar.type = "button";

                cancelar.className =
                    "hb-dialogo-botao hb-dialogo-botao-secundario";

                cancelar.textContent = "Cancelar";

                cancelar.addEventListener("click", () => {
                    janela.close("cancelar");
                });

                acoes.appendChild(cancelar);
            }

            // BOTÃO PRINCIPAL
            const principal = document.createElement("button");
            principal.type = "button";

            principal.className =
                "hb-dialogo-botao hb-dialogo-botao-primario";

            principal.textContent = confirmar
                ? "Confirmar"
                : "Entendido";

            principal.addEventListener("click", () => {
                janela.close("confirmar");
            });

            acoes.appendChild(principal);

            conteudo.append(
                tituloElemento,
                texto,
                acoes
            );

            janela.appendChild(conteudo);
            document.body.appendChild(janela);

            // FECHAMENTO E RESULTADO
            janela.addEventListener("close", () => {

                const confirmou =
                    janela.returnValue === "confirmar";

                janela.remove();

                resolver(confirmar ? confirmou : undefined);

            }, { once: true });

            janela.showModal();
            principal.focus();
        });
    }

    // AVISOS SIMPLES
    window.hbAviso = function (
        mensagem,
        titulo = "Aviso"
    ) {
        return abrirJanela(titulo, mensagem, false);
    };

    // CONFIRMAÇÃO DE AÇÕES
    window.hbConfirmar = function (
        mensagem,
        titulo = "Confirmar ação"
    ) {
        return abrirJanela(titulo, mensagem, true);
    };


    // JANELA PERSONALIZADA PARA COPIAR LINKS

    window.hbMostrarLink = function (endereco) {

        return new Promise((resolver) => {

            const janela = document.createElement("dialog");
            janela.className = "hb-dialogo";

            const conteudo = document.createElement("div");
            conteudo.className = "hb-dialogo-conteudo";

            const titulo = document.createElement("h2");
            titulo.className = "hb-dialogo-titulo";
            titulo.textContent = "Link do formulário";

            const descricao = document.createElement("p");
            descricao.className = "hb-dialogo-mensagem";
            descricao.textContent =
                "Copie o endereço do formulário do cliente.";

            const campo = document.createElement("input");
            campo.type = "text";
            campo.readOnly = true;
            campo.value = String(endereco);
            campo.className = "hb-dialogo-link";
            campo.setAttribute(
                "aria-label",
                "Endereço do formulário"
            );

            const status = document.createElement("p");
            status.className = "hb-dialogo-status";
            status.setAttribute("aria-live", "polite");

            const acoes = document.createElement("div");
            acoes.className = "hb-dialogo-acoes";

            const fechar = document.createElement("button");
            fechar.type = "button";
            fechar.className =
                "hb-dialogo-botao hb-dialogo-botao-secundario";
            fechar.textContent = "Fechar";

            fechar.addEventListener("click", () => {
                janela.close();
            });

            const copiar = document.createElement("button");
            copiar.type = "button";
            copiar.className =
                "hb-dialogo-botao hb-dialogo-botao-primario";
            copiar.textContent = "Copiar link";

            copiar.addEventListener("click", async () => {

                try {
                    if (!navigator.clipboard?.writeText) {
                        throw new Error("Cópia indisponível");
                    }

                    await navigator.clipboard.writeText(
                        campo.value
                    );

                    status.textContent =
                        "Link copiado com sucesso!";

                    copiar.textContent = "Copiado!";

                } catch (erro) {

                    campo.focus();
                    campo.select();

                    status.textContent =
                        "Pressione Ctrl+C para copiar o link.";
                }
            });

            acoes.append(fechar, copiar);

            conteudo.append(
                titulo,
                descricao,
                campo,
                status,
                acoes
            );

            janela.appendChild(conteudo);
            document.body.appendChild(janela);

            janela.addEventListener("close", () => {
                janela.remove();
                resolver();
            }, { once: true });

            janela.showModal();
        });
    };

})();
