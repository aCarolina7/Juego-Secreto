let numeroSecreto = 0;
let intentos=0;
let listaNumerosSorteados=[];
let numeroMaximo=10;

function asignarTextoElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
}

function verificarIntento(){
    /*
    alert("Click desde el botón");
    let numeroDeUsuario = document.querySelector("input")
    */

    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);

    /*
    console.log(typeof(numeroDeUsuario));
    console.log(numeroDeUsuario);
    console.log(typeof(numeroSecreto));
    console.log(numeroDeUsuario===numeroSecreto);
    */
    //console.log(numeroSecreto);
    //console.log(intentos);  

    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento("p",`Acertaste el número en ${intentos} ${(intentos===1) ? "vez":"veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");

    } else {
        if (numeroDeUsuario>numeroSecreto){
            asignarTextoElemento("p", "Número secreto es menor");
        } else {
            asignarTextoElemento("p","Número secreto es mayor");
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    /*
    let valorCaja= document.querySelector("#valorUsuario");
    valorCaja.value="";
    */
   document.querySelector("#valorUsuario").value="";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("p","Ya se sortearon todos los numeros posibles, Fin de partida!");
    }else{
        //si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }

}

function condicionesIniciales() {
    asignarTextoElemento("h1","Juego: Número secreto!");
    asignarTextoElemento("p",`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos=1;
}

function reiniciarJuego() {
    //1- limpiar caja
    limpiarCaja();
    //2- mensaje de inicio, intervalo de numeros
    //3- generar el numero aleatorio
    //4- inicializar el numero de juegos
    condicionesIniciales();
    //5- apagar boton nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled","true");
}

condicionesIniciales();