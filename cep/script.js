function consultarCEP() {

    // pega o valor digitado
    const cep = document.getElementById("campoCEP").value;

    // consulta a API
    fetch("https://viacep.com.br/ws/" + cep + "/json/")
        .then(resposta => resposta.json())
        .then(dados => {

            // mostra o resultado na tela
            document.getElementById("textoResultado").innerText =
                "CEP: " + dados.cep + "\n" +
                "Logradouro: " + dados.logradouro + " - " +
                dados.complemento + "\n" +
                "Bairro: " + dados.bairro + "\n" +
                "Cidade: " + dados.localidade + "\n" +
                "Estado: " + dados.uf;

        });
}