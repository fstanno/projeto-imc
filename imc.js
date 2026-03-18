function calcularIMC(peso, altura) {
	// errado
	const imc = peso / altura * altura;

    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    return "Obesidade";
}

console.log(calcularIMC(70, 1.75));