//Conectar com API do Dólar simulado um NO-SQL

fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL').then(resposta=> {
    return resposta.json()
}).then(economia=>{
    console.log(economia)

    document.getElementById('Valordolar').innerHTML = "R$:" + economia.USDBRL.bid
})
