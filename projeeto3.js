function avaliarNota() {
    let entrada = document.getElementById('inputNota').value;
    let caixaResultado = document.getElementById('resultado');
    let nota = Number(entrada);

    // Validação
    if (entrada === '' || isNaN(nota) || nota < 0 || nota > 20) {
        caixaResultado.textContent = 'Nota inválida, introduza outro número!';
        caixaResultado.style.color = '#721c24';
        caixaResultado.style.backgroundColor = '#f8d7da';
    } 
    else if (nota < 10) {
        caixaResultado.textContent = 'Reprovado';
        caixaResultado.style.color = '#721c24';
        caixaResultado.style.backgroundColor = '#f8d7da';
    } 
    else if (nota < 14) {
        caixaResultado.textContent = 'Suficiente';
        caixaResultado.style.color = '#856404';
        caixaResultado.style.backgroundColor = '#fff3cd';
    } 
    else if (nota < 18) {
        caixaResultado.textContent = 'Bom';
        caixaResultado.style.color = '#004085';
        caixaResultado.style.backgroundColor = '#cce5ff';
    } 
    else {
        caixaResultado.textContent = 'Muito Bom';
        caixaResultado.style.color = '#155724';
        caixaResultado.style.backgroundColor = '#d4edda';
    }
}

