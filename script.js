// A variável 'key' está correta
const key = "57b6c0143cc1ed4392faa732ef211976";

function colocarNaTela(dados) {
  console.log(dados);
  document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name;
  document.querySelector(".temp").innerHTML =
    Math.floor(dados.main.temp) + "°C";

  // CORREÇÃO: Trocado ".descricao" por ".nublado"
  // Note: querySelector pega o *primeiro* item que acha com a classe.
  document.querySelector(".nublado").innerHTML = dados.weather[0].description;

  // CORREÇÃO: Trocado ".icone" por ".img-previsao"
  document.querySelector(".img-previsao").src =
    "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";
}

async function buscarCidade(cidade) {
  let dados = await fetch(
    "https://api.openweathermap.org/data/2.5/weather?q=" +
      cidade +
      "&appid=" +
      key + // CORREÇÃO: Trocado "chave" por "key"
      "&lang=pt_br" +
      "&units=metric"
  ).then((resposta) => resposta.json());

  colocarNaTela(dados);
}

function cliqueiNoBotao() {
  // CORREÇÃO: Trocado ".input-cidade" por ".imput-cidade"
  let cidade = document.querySelector(".imput-cidade").value;

  buscarCidade(cidade);
}
