// Exporta a referência do campo de entrada (input) onde os números aparecem
export const visor = document.querySelector('.visor');

// Exporta a referência do botão de igual (=) através do ID definido no HTML
export const btnIgual = document.querySelector('#equal');

// Exporta a referência do botão de limpar (C) através do ID definido no HTML
export const btnLimpar = document.querySelector('#btn-limpar');

// Exporta uma lista contendo todos os elementos que possuem a classe 'botao'
export const botoes = document.querySelectorAll('.botao');

// Lista de caracteres que podem ser usados.
export const keys = [`(`, `)`, `+`, `-`, `.`, `/`, `*`,`0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`]