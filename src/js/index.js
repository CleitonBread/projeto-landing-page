const imagensPainel = document.querySelectorAll(".imagem-painel");
const setaAvancar = document.getElementById("btn-avancar");
const setaVoltar = document.getElementById("btn-voltar");
let imagemIndice = 0;

function esconderImagens(){
    imagensPainel.forEach(imagem =>{
        imagem.classList.remove("mostrar");
    })
}
function mostrarImagens(){
    imagensPainel[imagemIndice].classList.add("mostrar");
}

setaAvancar.addEventListener("click", function(){
    setaVoltar.classList.remove("final-imagens")
    console.log(setaAvancar)
    //Testa se o contador de imagemIndice é igual ao total de imagens
    const totalDeImagens = imagensPainel.length -1;
    if(imagemIndice === totalDeImagens){
        setaAvancar.classList.add("final-imagens");
        return;
    } 
        
    imagemIndice++;
    esconderImagens();
    mostrarImagens();
    
})

setaVoltar.addEventListener("click", function(){
    setaAvancar.classList.remove("final-imagens");
    if(imagemIndice === 0){
        setaVoltar.classList.add("final-imagens");
        return;
    } 
    imagemIndice--;
    esconderImagens();
    mostrarImagens();
})