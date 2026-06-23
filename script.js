function responder(numeroDaPergunta, resultado) {

    const idDaCaixa = 'pergunta-' + numeroDaPergunta;
    const caixa = document.getElementById(idDaCaixa);

    caixa.innerHTML = '';
    const tituloResultado = document.createElement('h2');
    tituloResultado.textContent = resultado;
    caixa.appendChild(tituloResultado);

}

