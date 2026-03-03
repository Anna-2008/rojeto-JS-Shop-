function calcularCheckout() {
  // Captura os dados dos inputs
  let preco = document.getElementById('inputPreco').value;
  let qtd = document.getElementById('inputQtd').value;
  let cupom = document.getElementById('inputCupom').value;

  // Explicação técnica:
  // O preço é convertido de string para número decimal (float) usando parseFloat().
  // O parseFloat() garante que valores como "125.50" sejam interpretados corretamente como 125.50.
  preco = parseFloat(preco);  // Converte a string para número com decimais
  
  // A quantidade é convertida de string para número inteiro usando parseInt().
  // O parseInt() é importante para garantir que a quantidade seja tratada como número inteiro, sem casas decimais.
  qtd = parseInt(qtd);        // Converte a string para número inteiro

  // O cupom é uma string que representa um valor booleano ("true" ou "false").
  // O valor do cupom é convertido para booleano, verificando se o valor da string é igual a "true".
  // Caso contrário, será convertido para false.
  cupom = (cupom === "true"); // Converte a string "true"/"false" para booleano

  // Validação de erro: Caso o preço ou a quantidade sejam inválidos
  if (isNaN(preco) || isNaN(qtd)) {
    document.getElementById('resultado').innerHTML = "<span style='color: red;'>Erro: Preço ou Quantidade inválidos.</span>";
    return;
  }

  // Calculando o subtotal
  let subtotal = preco * qtd;

  // Aplica 10% de desconto se o cupom for verdadeiro
  if (cupom) {
    subtotal = subtotal * 0.9;  // Aplica 10% de desconto
  }

  // Exibindo o total formatado como moeda
  let total = subtotal.toFixed(2);

  // Exibindo o resultado
  document.getElementById('resultado').innerHTML = `<span style="color: #00aaff;">TOTAL FINAL: R$ ${total}</span>`;
}