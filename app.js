// ESTRUTURAS DE DECISAO
// IF E ELSE 

// OPERADORES DE COMPARACAO
// == IGUAL === ESTRITAMENTE IGUAL
// let a = 10 // number
// let b = "10" // string 

// !== estritamente diferente != diferente
// > maior que < menor que >= maior ou igual <= menor ou igual

// if (a != b) {
//     console.log("Diferente");
    
// } else {
//     console.log("Igual");
    
// }

// let valor1 = 30 
// let valor2 = 20

// if (valor1 > valor2) {
//     console.log("valor 1 é maior que valor 2");

// } else {
//     console.log("valor 2 é maior que valor 1");

// }


// let ano = 2014 
// let idade = 2026 - ano 

// if (idade >= 16) {
//     console.log("A pessoa pode votar")

// } else {
//     console.log("A pessoa não pode votar")

// }

// let senha = Number(prompt("Digite sua senha: "))

// if (senha === 1234) {
//     alert("ACESSO PERMITIDO")

// } else {
//     alert("ACESSO NEGADO")
// }


// let quantidadeMacas = 10 

// if (quantidadeMacas >= 12) {
//     console.log(`A quantidade de maças foi de ${quantidadeMacas} e o valor total é de R$ ${quantidadeMacas * 0.25}`);
    
// } else {
//     console.log(`A quantidade de maças foi de ${quantidadeMacas} e o valor total é de R$ ${quantidadeMacas * 0.30}`);

// }




// let altura = 1.70
// let genero = "feminino" 

// if(genero === "feminino") {
//     let pesoideal = (62.1  *  altura) - 44.7
//     console.log(`peso ideal: ${pesoideal.toFixed(2)}`);

// } else {
//      let pesoideal = (72.7  *  altura) - 58
//     console.log(`peso ideal: ${pesoideal.toFixed(2)}`);
// }


// operador && as duas partes precisam ser satisfeitas 

// operador || uma das partes precisa ser satisfeita



// // EXERCICIO 1 : Escreva	 um	 programa	 para	 ler	 2	 valores	 (considere	 que	 	 não	 serão	informados	valores	iguais)	e	escrever	o	maior	deles.

// let valor1 = 10
// let valor2 = 20 

// if (valor1 > valor2) {
//     console.log(`O valor 1 é maior que o valor 2`);
// } else {
//     console.log(`O valor 2 é maior que o valor 1`);
// }

// // // EXERCICIO 2: Escreva	 um	 programa	 para	 ler	 o	 ano	 de	 nascimento	 de	 uma	 pessoa	 e	
// // escrever	 uma	 mensagem	 que	 diga	 se	 ela	 poderá	 ou	 não	 votar	 este	 ano	
// // (não	é	necessário	considerar	o	mês	em	que	ela	nasceu).

// let ano = 1998 
// let idade = 2026 - ano

// if (idade >= 16) {
//     console.log("A pessoa pode votar")
// } else {
//     console.log("A pessoa não pode votar")
// }


// // // EXERCICIO 3: Escreva	 um	 programa	 que	 verifique	 a	 validade	 de	 uma	 senha	 fornecida	
// // pelo	 usuário.	 A	 senha	 válida	 é	 o	 número	 1234.	Devem	 ser	impressas	 as	
// // seguintes	mensagens:	

// // ACESSO	PERMITIDO	caso	a	senha	seja	válida.	
// // ACESSO	NEGADO	caso	a	senha	seja	inválida.


// let senha = 1234

// if (senha === 1234) {
//     console.log("ACESSO PERMITIDO")

// } else {
//     console.log("ACESSO NEGADO")
// }

// // // EXERCICIO 4: As	maçãs	 custam	 R$	 0,30	 cada	 se	 forem	 compradas	menos	 do	 que	 uma	
// // dúzia,	 e	 R$	 0,25	 se	 forem	 compradas	 pelo	 menos	 doze.	 Escreva	 um	
// // programa	 que	 leia	 o	 número	 de	 maçãs	 compradas,	 calcule	 e	 escreva	 o	
// // valor	total	da	compra.

// let quantidadeMacas = 14

// if (quantidadeMacas >= 12) {
//     console.log(`A quantidade de maças foi de ${quantidadeMacas} e o valor total é de R$ ${quantidadeMacas * 0.25}`)
// } else {
//     console.log(`A quantidade de maças foi de ${quantidadeMacas} e o valor total é de R$ ${quantidadeMacas * 0.30}`)
// }

// // // EXERCICIO. 5  Tendo	 como	 entrada	 a	 altura	 e	 o	 sexo	 (codificado	 da	 seguinte	 forma:	
// // 1:feminino	 	 2:masculino)	 de	 uma	 pessoa,	 construa	 um	 programa	 que	
// // calcule	e	imprima	seu	peso	ideal,	utilizando	as	seguintes	
// // Fórmulas:	
// // - para	homens:	(72.7	*	Altura)	– 58	
// // - para	mulheres:	(62.1	*	Altura)	– 44.7


// let altura = 1.75
// let genero = "feminino"

// if (genero === "feminino") {
//     let pesoideal = (62.1 * altura) - 44.7
//     console.log(`peso ideal: ${pesoideal.toFixed(2)}`)
// } else {
//     let pesoideal = (72.7 * altura) - 58
//     console.log(`peso ideal: ${pesoideal.toFixed(2)}`)
// }   


// Alternativa mais elegante para o if/else principal:
let vogais = ['a', 'e', 'i', 'o', 'u'];

if (vogais.includes(letra)) {
    resultado.innerText = "A letra '" + letra + "' é uma VOGAL.";
} else {
    resultado.innerText = "A letra '" + letra + "' é uma CONSOANTE.";
}