const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const aceite = document.getElementById("aceite");

    const radioSelecionado =
        document.querySelector('input[name="contato"]:checked');

    if(nome.length < 3){
        alert("Digite um nome válido.");
        return;
    }

    if(!radioSelecionado){
        alert("Selecione uma forma de contato.");
        return;
    }

    if(!aceite.checked){
        alert("Você deve aceitar o compartilhamento dos dados.");
        return;
    }

    if(mensagem.length < 10){
        alert("A mensagem deve ter pelo menos 10 caracteres.");
        return;
    }

    alert("Formulário enviado com sucesso!");

    formulario.reset();
});
function verificar(respostaCorreta) {
    let escolha = event.target.innerText;

    if (parseInt(escolha) === respostaCorreta) {
        alert("Parabéns! Você acertou.");
    } else {
        alert("Resposta errada. Tente novamente.");
    }
}