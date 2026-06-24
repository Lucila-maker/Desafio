let mensagemHello = ("Boas-Vindas, Mundo!");
console.log(mensagemHello);

let nome = ("Olá, " + "Lucila");
alert(nome);

let questao = ("JavaScript")

let resposta = prompt("Qual a linguagem de programação que você mais gosta?");
alert(`Muito legal! A linguagem que você mais gosta é: ${questao}`);

let valor1 = 100;
let valor2 = 50;

let resultado = prompt("Qual é o valor final somando: " + valor1 + " + " + valor2);
alert("Muito bem! o valor da soma é:" + resultado);

resposta = "verdadeiro"; 

let hipotese = prompt ("Se você multiplicar 4x8 será igual a 32, é Verdadeiro ou Falso? "); 
if(resposta == hipotese.toLocaleLowerCase()){
    alert("Parabéns! O Número é verdadeiro!")
} else {
    alert("Sinto muito! Você errou!")
}