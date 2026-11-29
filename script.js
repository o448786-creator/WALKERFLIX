document.addEventListener("DOMContentLoaded",()=>{

const modalFilme=document.getElementById("modalFilme");
const modalSerie=document.getElementById("modalSerie");
const playerFilme=document.getElementById("playerFilme");
const playerSerie=document.getElementById("playerSerie");
const tituloFilme=document.getElementById("tituloFilme");
const tituloSerie=document.getElementById("tituloSerie");
const formBusca=document.getElementById("formBusca");
const inputBusca=document.getElementById("inputBusca");
const resultadoBusca=document.getElementById("resultadoBusca");
const resultados=document.getElementById("resultados");

function youtubeEmbed(videoId){
    if(!videoId)return "";
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
}

document.querySelectorAll(".filme").forEach(card=>{
    card.addEventListener("click",()=>{
        const titulo=card.dataset.titulo||"Vídeo";
        const videoId=card.dataset.video;
        if(!videoId||videoId==="COLOQUE_O_ID_DO_YOUTUBE_AQUI"){
            alert("Adicione o ID do vídeo do YouTube neste filme.");
            return;
        }
        tituloFilme.textContent=titulo;
        playerFilme.src=youtubeEmbed(videoId);
        modalFilme.classList.add("ativo");
    });
});

document.querySelectorAll(".serie").forEach(card=>{
    card.addEventListener("click",()=>{
        const serie=card.dataset.serie;
        const titulos={classroom:"Classroom of the Elite",deathnote:"Death Note",ultraman:"Ultraman"};
        tituloSerie.textContent=titulos[serie]||"Série";
        modalSerie.classList.add("ativo");
        playerSerie.src="";
        document.querySelectorAll(".episodio").forEach(b=>b.classList.remove("ativo"));
    });
});

document.querySelectorAll(".episodio").forEach(botao=>{
    botao.addEventListener("click",()=>{
        const videoId=botao.dataset.video;
        if(!videoId||videoId.includes("COLOQUE_ID")){
            alert("Adicione o ID do vídeo do YouTube neste episódio.");
            return;
        }
        document.querySelectorAll(".episodio").forEach(b=>b.classList.remove("ativo"));
        botao.classList.add("ativo");
        playerSerie.src=youtubeEmbed(videoId);
    });
});

function fechar(){
    modalFilme.classList.remove("ativo");
    modalSerie.classList.remove("ativo");
    playerFilme.src="";
    playerSerie.src="";
}

document.querySelectorAll(".fechar").forEach(b=>b.addEventListener("click",fechar));

[modalFilme,modalSerie].forEach(modal=>{
    modal.addEventListener("click",e=>{
        if(e.target===modal)fechar();
    });
});

document.addEventListener("keydown",e=>{
    if(e.key==="Escape")fechar();
});

formBusca.addEventListener("submit",e=>{
    e.preventDefault();
    const termo=inputBusca.value.trim().toLowerCase();
    resultados.innerHTML="";
    if(!termo){
        resultadoBusca.classList.remove("ativo");
        return;
    }
    let encontrados=0;
    document.querySelectorAll(".card").forEach(card=>{
        const titulo=card.querySelector("h3")?.textContent.toLowerCase();
        if(titulo&&titulo.includes(termo)){
            const clone=card.cloneNode(true);
            resultados.appendChild(clone);
            encontrados++;
        }
    });
    if(encontrados===0)resultados.innerHTML='<p style="color:#888;">Nenhum resultado encontrado.</p>';
    resultadoBusca.classList.add("ativo");
    window.scrollTo({top:resultadoBusca.offsetTop-80,behavior:"smooth"});
});

inputBusca.addEventListener("input",()=>{
    if(inputBusca.value.trim()==="")resultadoBusca.classList.remove("ativo");
});

document.getElementById("botaoBanner").addEventListener("click",()=>{
    document.getElementById("series").scrollIntoView({behavior:"smooth"});
});

});