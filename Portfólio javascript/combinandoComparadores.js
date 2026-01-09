const idade = 14

const maiorDeIdade = idade >=18
const possuiCNH = false

const podeDirigr = maiorDeIdade && possuiCNH

console.log('Pode dirigir? ', podeDirigr);

const podeViajarSozinha = maiorDeIdade || possuiCNH

console.log('Pode viajar sozinha? ',podeViajarSozinha);


// AND = &&
// OR = ||
// NOT = !
