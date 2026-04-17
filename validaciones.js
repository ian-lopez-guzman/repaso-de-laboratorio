const formulario = document.getElementById("formulario");
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");
const nota3 = document.getElementById("nota3");
const nota4 = document.getElementById("nota4")
;
formulario.addEventListener("submit"; function(valido){
    valido.preventDefault();
});


const valor1 = nota1.value.trim();
const valor2 = nota2.value.trim();
const valor3 = nota3.value.trim();
const valor4 = nota4.value.trim();

if (valor1 === ''|| valor2 === '' || valor3 === '' || valor4 === '') {

    mesaje.textContent = 'TODOS LOS CAMPOS DEBEN ESTAR LLENOS';
    return false;
}

const Num1 = number(valor1);
const Num2 = number(valor2);
const Num3 = number(valor3);
const Num4 = number(valor4); 


if (isNaN(Num1) || isNaN(Num2) || isNaN(Num3) || isNaN(Num4)) {
    mensaje.textContent = "TODAS LAS NOTAS DEBEN SER NUMEROS";
    return false;
}

if (
    Num1 < 0 || Num1 > 100 ||
    Num2 < 0 || Num2 > 100 ||
    Num3 < 0 || Num3 > 100 ||
    Num4 < 0 || Num4 > 100

){
    mensaje.textContent = "LAS NOTAS DEBEN ESTAR EN EL RANGO DE 0 A 100";
    return false;
}

const promedio = (Num1 + Num2 + Num3 + Num4) / 4;
const promedioTotal = Math.floor(promedio);

let estado = '';
if  (promedioTotal >= 99 && promedioTotal <=100) {
    estado = 'A';
} else if (promedioTotal >= 70) {
    estaod = 'B'
} else if (promedioTotal >= 60) {
    estado = 'C'
} else if (promedioTotal >= 50) {
    estado = 'D'
} else {
    estado = 'E'
}
 
mensaje.textContent = 'El promedio es: ' + promedioTotal + 'Clasificado en: ' + estado;