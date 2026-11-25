// Isso aqui é pra filtrar as buscas
var formBusca = document.getElementById("form-busca"); //Procura o elemente que tem esse id, no caso o form, e armazena na variavel.
if (formBusca) { //O if é necessario aqui, porque o form esta presente em todas as paginas menos na de cadastro, o codigo daria erro.
    var campo = formBusca.querySelector("input"); //Isso vai procurar o primeiro input presente no form, no caso, onde a pessoa busca.
    formBusca.addEventListener("submit", function (e) { //Aqui é disparado apenas quando o botao submit(enter) for apertado
        e.preventDefault(); //Isso é pra impedir que recarregue a pagina
    });
    campo.addEventListener("input", function () { //Agora aqui é toda vez que haver uma alteraçao na escrita
        var termo = campo.value.toLowerCase().trim(); //campo.value é o que foi digitado, tolowercase deixa tudo minusculo, e trim remove os espaços do inicio e final
        var cards = document.querySelectorAll(".noticias article"); //Devolve todos os elementos que combinam com o seletor.
        var achou = 0; //aqui começa um contador para saber quantos noticia combina
        cards.forEach(function (card) { //forEach significa que vai rodar para cada um, nesse caso, o card
            var mostra = card.textContent.toLowerCase().indexOf(termo) !== -1; //card.textcontent pega todo o texto do cartao, bota em minusculo, e o indexof procura o termo, se achou devolve a posiçao, se nao, -1
            card.style.display = mostra ? "" : "none"; // se mostra for verdadeiro use "" se nao "none", none esconde o cartao, e "" deixa o cartao aparecer
            if (mostra) achou++; //se combinou adiciona mais um ao contador
        });
        var aviso = document.getElementById("sem-resultado"); //Procura o paragrafo sem resultado e muda o hidden, se achou>0, hidden vira true e aviso some, se nao, vira false e aparece.
        if (aviso) aviso.hidden = achou > 0;
    });
}
//Parte do cadastro
var formCadastro = document.getElementById("form-cadastro"); //Procura o form do cadastro
if (formCadastro) {
    formCadastro.addEventListener("submit", function (e) {
        e.preventDefault();
        var nome = document.getElementById("nome").value.trim(); 
        var email = document.getElementById("email").value.trim();
        var senha = document.getElementById("senha").value;
        var confirma = document.getElementById("confirma").value;
        var msg = document.getElementById("mensagem");

        msg.className = "erro"; //define a classe como erro, pra aparecer vermelho, ja no css tem essa classe
        if (nome.length < 3) {
            msg.textContent = "O nome precisa ter pelo menos 3 letras.";
        } else if (email.indexOf("@") === -1) {
            msg.textContent = "Digite um e-mail válido.";
        } else if (senha.length < 6) {
            msg.textContent = "A senha precisa ter pelo menos 6 caracteres.";
        } else if (senha !== confirma) {
            msg.textContent = "As senhas não são iguais.";
        } else {
            msg.className = "ok";
            msg.textContent = "Cadastro realizado! Bem-vindo(a), " + nome + ".";
            formCadastro.reset();
        } //Checks para ver se esta tudo certo.
    });
}
