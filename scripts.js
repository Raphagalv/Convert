// cotação moeda do dia

const USD = 5.27
const EUR = 6.11
const GBP = 6.95



// obtendo os elementos do form

const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")


// Manipulando o input amount para receber somente numeros
amount.addEventListener("input", () => {
    
    const hasCaracteresRegex = /\D+/g
    amount.value = amount.value.replace(hasCaracteresRegex, "")

})


// Capturando o evento de submit do formulário
form.onsubmit = (event) => {
    event.preventDefault()

    switch(currency.value) {
        case "USD" : convertCurrency(amount.value, USD, "US$")
        break
        case "EUR" : convertCurrency(amount.value, EUR, "€")
        break
        case "GBP" : convertCurrency(amount.value, GBP, "£")
        break
    }
}

// função para converter a moeda

function convertCurrency (amount, price, symbol) {
    try {

        // exibindo a cotação da moeda selecionada
        description.textContent = `${symbol } 1 = ${formatCurrencyBRL(price)}`

        // calcula o total
        let total = amount * price

        if(isNaN(total)) {
            return alert("Por favor, digite o valor corretamente para converter")
        }

        total = formatCurrencyBRL(total).replace("R$", "")
        // exibe o resultado total
        result.textContent = `${total} Reais`

        // aplica a classe e exibe o resultado
        footer.classList.add("show-result")

        // em caso de erro, mantem a configuração padrao, removendo a classe do footer
    } catch (error) {
        console.log(error)
        footer.classList.remove("show-result")
        alert("Nao foi possivel converter. Tente novamente mais tarde")
    }

}

// formata a moeda em real brasileiro
function formatCurrencyBRL(value) {
    // converte para numero para utilizar o tolocalestring para formatar no padrao BRL
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}