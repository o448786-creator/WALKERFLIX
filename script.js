"use strict";


/* =========================================
   BANNER PRINCIPAL
========================================= */

const filmesDestaque = [
    {
        imagem: "Um Lugar para Recomeçar.jpeg",
        titulo: "Um Lugar para Recomeçar",
        desc: "Um drama emocionante sobre segundas chances."
    },

    {
        imagem: "Jester A morte sorri.jpeg",
        titulo: "Jester: A Morte Sorri",
        desc: "Uma figura mascarada transforma o Halloween em suspense."
    }
];

let indiceBanner = 0;


function mudarBanner() {

    const banner =
        document.getElementById("meuBanner");

    const titulo =
        document.getElementById("tituloBanner");

    const descricao =
        document.getElementById("descBanner");

    if (!banner || !titulo || !descricao) {
        return;
    }

    const filme =
        filmesDestaque[indiceBanner];

    banner.style.backgroundImage =
        `linear-gradient(to top, black, transparent),
        url("${filme.imagem}")`;

    titulo.textContent =
        filme.titulo;

    descricao.textContent =
        filme.desc;

    indiceBanner =
        (indiceBanner + 1) %
        filmesDestaque.length;
}


mudarBanner();

setInterval(mudarBanner, 5000);



/* =========================================
   BOTÃO DO BANNER
========================================= */

const bannerAssistir =
    document.getElementById("bannerAssistir");

if (bannerAssistir) {

    bannerAssistir.addEventListener("click", () => {

        const conteudo =
            document.getElementById("conteudo-filmes");

        if (conteudo) {

            conteudo.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}



/* =========================================
   BUSCA
========================================= */

const inputBusca =
    document.getElementById("inputBusca");

const formBusca =
    document.getElementById("formBusca");


function pesquisarConteudo() {

    if (!inputBusca) {
        return;
    }

    const termo =
        inputBusca.value
            .trim()
            .toLocaleLowerCase("pt-BR");


    const categorias =
        document.querySelectorAll(
            "#conteudo-filmes .categoria"
        );


    let totalResultados = 0;


    categorias.forEach(categoria => {

        const cards =
            categoria.querySelectorAll(
                ".container"
            );

        let resultadosCategoria = 0;


        cards.forEach(card => {

            const titulo =
                card.querySelector("h3");

            const nome =
                titulo
                    ? titulo.textContent
                        .toLocaleLowerCase("pt-BR")
                    : "";

            const encontrou =
                nome.includes(termo);

            card.style.display =
                encontrou ? "" : "none";

            if (encontrou) {

                resultadosCategoria++;

                totalResultados++;

            }

        });


        const tituloCategoria =
            categoria.querySelector(
                ".titulo-categoria"
            );

        if (tituloCategoria) {

            tituloCategoria.style.display =
                resultadosCategoria > 0
                    ? ""
                    : "none";

        }

    });


    const semResultados =
        document.getElementById(
            "semResultados"
        );


    if (semResultados) {

        semResultados.hidden =
            termo === ""
                ? true
                : totalResultados === 0;

    }

}


if (formBusca) {

    formBusca.addEventListener(
        "submit",
        evento => {

            evento.preventDefault();

            pesquisarConteudo();

        }
    );

}


if (inputBusca) {

    inputBusca.addEventListener(
        "input",
        pesquisarConteudo
    );

}



/* =========================================
   ABRIR MODAIS
========================================= */

function abrirEpisodios(idModal) {

    const modal =
        document.getElementById(idModal);

    if (!modal) {

        console.error(
            "Modal não encontrado:",
            idModal
        );

        return;
    }


    document
        .querySelectorAll(".modal.aberto")
        .forEach(outro => {

            if (outro !== modal) {

                fecharModal(outro);

            }

        });


    modal.classList.add("aberto");

    modal.setAttribute(
        "aria-hidden",
        "false"
    );

}


document
    .querySelectorAll("[data-abrir-serie]")
    .forEach(botao => {

        botao.addEventListener(
            "click",
            () => {

                abrirEpisodios(
                    botao.dataset.abrirSerie
                );

            }
        );

    });



/* =========================================
   FECHAR MODAL
========================================= */

function fecharModal(modal) {

    if (!modal) {
        return;
    }


    modal
        .querySelectorAll("video")
        .forEach(video => {

            video.pause();

            video.removeAttribute("src");

            video.load();

        });


    modal.classList.remove("aberto");

    modal.setAttribute(
        "aria-hidden",
        "true"
    );


    const mensagem =
        modal.querySelector(
            ".mensagem-player"
        );

    if (mensagem) {

        mensagem.textContent = "";

    }

}


function fecharEpisodios(idModal) {

    fecharModal(
        document.getElementById(idModal)
    );

}



document
    .querySelectorAll("[data-fechar-serie]")
    .forEach(botao => {

        botao.addEventListener(
            "click",
            () => {

                fecharModal(
                    botao.closest(".modal")
                );

            }
        );

    });



/* =========================================
   FECHAR CLICANDO FORA
========================================= */

document
    .querySelectorAll(".modal")
    .forEach(modal => {

        modal.setAttribute(
            "aria-hidden",
            "true"
        );


        modal.addEventListener(
            "click",
            evento => {

                if (
                    evento.target === modal
                ) {

                    fecharModal(modal);

                }

            }
        );

    });



/* =========================================
   ESC
========================================= */

document.addEventListener(
    "keydown",
    evento => {

        if (
            evento.key === "Escape"
        ) {

            document
                .querySelectorAll(
                    ".modal.aberto"
                )
                .forEach(modal => {

                    fecharModal(modal);

                });

        }

    }
);



/* =========================================
   REPRODUZIR EPISÓDIOS
========================================= */

document
    .querySelectorAll(
        "[data-video][data-player]"
    )
    .forEach(botao => {

        botao.addEventListener(
            "click",
            async () => {

                const idPlayer =
                    botao.dataset.player;

                const arquivoVideo =
                    botao.dataset.video;

                const modal =
                    botao.closest(".modal");


                const player =
                    document.getElementById(
                        idPlayer
                    );


                const mensagem =
                    modal
                        ? modal.querySelector(
                            ".mensagem-player"
                        )
                        : null;


                if (
                    !player ||
                    !arquivoVideo
                ) {

                    if (mensagem) {

                        mensagem.textContent =
                            "Não foi possível encontrar o player.";

                    }

                    return;

                }


                if (
                    !modal ||
                    !modal.classList.contains(
                        "aberto"
                    )
                ) {

                    return;

                }


                if (mensagem) {

                    mensagem.textContent =
                        "Carregando episódio...";

                }


                player.pause();

                player.src =
                    arquivoVideo;

                player.load();


                try {

                    await player.play();

                    if (mensagem) {

                        mensagem.textContent =
                            "";

                    }

                }

                catch (erro) {

                    console.error(
                        "Erro ao reproduzir vídeo:",
                        erro
                    );


                    if (mensagem) {

                        mensagem.textContent =
                            "Não foi possível iniciar o vídeo. Verifique o link MP4.";

                    }

                }

            }

        );

    });



/* =========================================
   ERRO DO PLAYER
========================================= */

document
    .querySelectorAll(".player-serie")
    .forEach(player => {

        player.addEventListener(
            "error",
            () => {

                const modal =
                    player.closest(".modal");

                const mensagem =
                    modal
                        ? modal.querySelector(
                            ".mensagem-player"
                        )
                        : null;


                if (mensagem) {

                    mensagem.textContent =
                        "Erro ao carregar o vídeo. Confira o link MP4.";

                }

            }
        );

    });
