const valAuto = document.getElementById('valAuto');
const engSel = document.getElementById('engSel');   
const plazoSel = document.getElementById('plazoSel'); 
const btnCalc = document.getElementById('btnCalc'); 
const btnLimp = document.getElementById('btnLimp'); 

const pIniOut = document.getElementById('pIniOut');   
const totFinOut = document.getElementById('totFinOut'); 
const pMenOut = document.getElementById('pMenOut');   

const INTERES = 0.45; 

function calcular() {
    const vAuto = parseFloat(valAuto.value);
    const eng = parseFloat(engSel.value) || 0.10; 
    const plazo = parseInt(plazoSel.value) || 12; 
    
    if (isNaN(vAuto) || vAuto <= 0) {
        alert("Ingresa un valor de auto válido.");
        limpiarRes();
        return;
    }

    const pIni = vAuto * eng;
    const aFinSinInt = vAuto - pIni;
    const interes = aFinSinInt * INTERES;
    const totFin = aFinSinInt + interes;
    const pMen = totFin / plazo;

    pIniOut.textContent = pIni.toFixed(2);
    totFinOut.textContent = totFin.toFixed(2);
    pMenOut.textContent = pMen.toFixed(2);
}

function limpiarTodo() {
    valAuto.value = '';
    engSel.value = '0.10'; 
    plazoSel.value = '12';
    limpiarRes();
}

function limpiarRes() {
    pIniOut.textContent = '';
    totFinOut.textContent = '';
    pMenOut.textContent = '';
}

btnCalc.addEventListener('click', calcular);
btnLimp.addEventListener('click', limpiarTodo);