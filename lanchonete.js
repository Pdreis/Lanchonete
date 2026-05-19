let cliente = prompt("Digite o seu nome")
const lanchonete = "Comilões"
const produto = prompt("Escolha o seu pedido. Você prefere um X-bacon ou apenas o X-tudo?")
let nomeProduto;
let precoUnitário;
const quantidade = Number(prompt("Defina a quantidade"))


switch(produto){
    case "X-bacon":
        nomeProduto = "X-bacon"
        precoUnitário = 25
        break;
    case "X-tudo":
        nomeProduto = "X-tudo"
        precoUnitário = 30
        break
    default:
        console.log("Opção inválida")
}
let valorTotal = precoUnitário * quantidade
console.log(lanchonete)
console.log("Cliente: " + cliente)
console.log("Produto: " + nomeProduto)
console.log("Preço unitário: R$25")
console.log("Quantidade: " + quantidade)
console.log("Total da compra: " + valorTotal)
console.log("Pedido realizado com sucesso")
console.log("Obrigado pela preferência")