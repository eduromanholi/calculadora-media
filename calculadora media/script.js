function somar(){ 
    var val1 = parseFloat(document.getElementById('val1').value) 
    var val2 = parseFloat(document.getElementById('val2').value) 
    document.getElementById('result').textContent =  val1 + val2; 

    var val2 = parseFloat(document.getElementById('val3').value) 
    document.getElementById('result').textContent =  val1 + val2 + val3; 
    const visor = document.getElementById('visor');
} 

function subtrair(){ 
    var val1 = parseFloat(document.getElementById('val1').value) 
    var val2 = parseFloat(document.getElementById('val2').value) 
    document.getElementById('result').textContent =  val1 - val2;
    var val2 = parseFloat(document.getElementById('val3').value) 
    document.getElementById('result').textContent =  val1 - val2 - val3;
    const visor = document.getElementById('visor');
}  

function dividir(){ 
    var val1 = parseFloat(document.getElementById('val1').value) 
    var val2 = parseFloat(document.getElementById('val2').value) 
    document.getElementById('result').textContent =  val1 / val2;
    var val2 = parseFloat(document.getElementById('val3').value) 
    document.getElementById('result').textContent =  val1 / val2 / val3;
    const visor = document.getElementById('visor');
} 

function multiplicar(){ 
    var val1 = parseFloat(document.getElementById('val1').value) 
    var val2 = parseFloat(document.getElementById('val2').value) 
    document.getElementById('result').textContent =  val1 * val2;
    var val3 = parseFloat(document.getElementById('val3').value) 
    document.getElementById('result').textContent =  val1 * val2 * val3;
    const visor = document.getElementById('visor');
}         

function media(){ 
    var val1 = parseFloat(document.getElementById('val1').value) 
    var val2 = parseFloat(document.getElementById('val2').value) 
    document.getElementById('result').textContent =  val1 * val2;
    var val2 = parseFloat(document.getElementById('val3').value) 
    document.getElementById('result').textContent =  val1 * val2 * val3; 
    const visor = document.getElementById('visor');
} 
function visor(){
visor.value = resultado;
    numeroAtual = resultado;
    numeroAnterior = '';
    operador = ''
}