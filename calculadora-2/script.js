const display = document.getElementById('display');



// Adiciona o número ou operador clicado ao display
function adicionar(valor) {
  if ((display.value === "0" || display.value === "Erro") && valor !== ".") {
    display.value = valor;   // substitui o 0 inicial
  } else {
    display.value += valor;  // acrescenta ao que já existe
  }
}

// Botão C: volta para 0
function limpar() {
  display.value = "0";
}

// Botão <: apaga o último caractere
function apagar() {
  display.value = display.value.slice(0, -1);
  if (display.value === "") {
    display.value = "0";
  }
}

// Botão =: calcula a conta
function calcular() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Erro";
  }
}