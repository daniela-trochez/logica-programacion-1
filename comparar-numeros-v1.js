
const prompt = require('prompt-sync')();

let numeros= [];


for (let i = 0; numeros.length <3; i++ ){

    let num = Number(prompt(`Ingrese el número ${i+1}. :  `));

    if (isNaN(num)){
        console.log("Numero invalido");
        i--;
        continue
    }

    numeros.push(num);
}
console.log(numeros)  

// ordenar de menor a mayor
numeros.sort((a,b) => a-b);
console.log(`- Ordenar de Menor a Mayor: ${numeros}`);

// ordenar de mayor a menor 
let mayorAmenor = [...numeros].reverse();
console.log(`-Ordenar de Mayor a menor: ${mayorAmenor}`);

// número del centro 
let numCentro;

if (numeros.length % 2=== 0){ // si  el arreglo cantidad de elemetos en mumero par, saldrian dos numeros del cento
    let medio1 = numeros[numeros.length /2];
    let medio2 = numeros[(numeros.length /2)-1];
    numCentro = `${medio1}, ${medio2}`
}else{
    let mitad = numeros[Math.floor(numeros.length / 2)];
    numCentro = mitad
}
console.log(`-El número del centro es : ${numCentro}`)

// si todos son iguales 
let numIguales = numeros.every(n => n === numeros[0]);

if(numIguales){

    console.log("-Todos son iguales ")
}







