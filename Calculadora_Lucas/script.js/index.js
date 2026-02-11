// Importa a variável 'visor' do arquivo de variáveis para podermos manipular o texto dele.
import { visor, keys} from "./variaveis.js";

// Seleciona todos os botões e adiciona um "ouvinte de eventos" para cada um deles.
document.querySelectorAll('.botao').forEach((charKeys) => {
    charKeys.addEventListener('click', function () {
        
        // Se o botão clicado tiver o ID 'equal', chamamos a função de calcular.
        if (charKeys.id === 'equal') {
            calcular();
        } 
        
        // Se o botão for o de limpar (pelo ID ou pelo texto 'C').
        else if (charKeys.id === 'btn-limpar' || charKeys.textContent === 'C') {
            visor.value = ""; // Define o valor do visor como vazio.
        } 
        
        // Se o botão tiver o atributo 'data-number' (números e operadores como +, -, *, /).
        else if (charKeys.dataset.number) {
            const valueKey = charKeys.dataset.number; // Pega o valor .
            visor.value += valueKey; // Adiciona esse valor ao que já estava no visor .
        }
    });
});

// Função que gerencia as entradas vindas do teclado físico do computador.
function keybord(ev) {
    ev.preventDefault() // Previne o comportamento padrão (como rolar a página) ao pressionar teclas.

    // Verifica se a tecla pressionada está na lista de teclas permitidas (números e operadores).
    if (keys.includes(ev.key)) {
        visor.value += ev.key // Adiciona o caractere da tecla ao visor.
        return;
    }

    // Verifica se a tecla pressionada é o 'Backspace' para apagar o último caractere.
    if (ev.key === "Backspace") {
        visor.value = visor.value.slice(0, -1); // Remove o último caractere da string no visor.
        return;
    }

    // Verifica se a tecla pressionada é o 'Enter' para realizar o cálculo.
    if (ev.key === "Enter") {
        calcular(); // Chama a função que processa a conta matemática.
        return;
    }
}


// Função responsável por transformar a string do visor em um cálculo real.
function calcular() {
    

    try {
        // Só tenta calcular se o visor não estiver vazio.
        if (visor.value !== "") {
            /* 
               A função eval() do JavaScript lê uma string
               e a executa como código matemático real, retornando o resultado.
            */
            visor.value = eval(visor.value)

            
        }
    } catch (error) {
        /* 
           O bloco 'catch' captura erros. Se o usuário digitar algo que não faz sentido 
           matemático (ex: "5++"), o visor mostrará "Erro".
        */
        visor.value = "Erro";

        // Limpa a mensagem de erro após 1,5 segundos para o usuário tentar de novo
        setTimeout(() => {
            visor.value = "";
        }, 1500);
        
    }

}

// Adiciona um ouvinte de evento ao visor para detectar quando uma tecla é pressionada.
visor.addEventListener(`keydown`, keybord)
