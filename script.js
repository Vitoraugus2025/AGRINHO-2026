let contador = 0;

const elemento = document.getElementById("contador");

const intervalo = setInterval(() => {

contador += 15;

elemento.textContent =
contador.toLocaleString("pt-BR");

if(contador >= 10000){
clearInterval(intervalo);
}

}, 10);

function mostrarMensagem(){

document.getElementById("mensagem").innerHTML =

"🌍 O futuro não é algo que simplesmente acontece. Ele é construído pelas escolhas que fazemos hoje. Cada árvore preservada, cada gota de água economizada e cada atitude sustentável contribui para um planeta melhor para todos.";

}

const observer = new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";

}

});

});

document.querySelectorAll(".card,.evento").forEach((el)=>{

el.style.opacity = "0";
el.style.transform = "translateY(40px)";
el.style.transition = "0.8s";

observer.observe(el);

});