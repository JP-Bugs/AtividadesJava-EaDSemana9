var salario, aumento, reajustado;

salario = Number(prompt("Digite o salário: R$"));
aumento = Number(prompt("Digite o percentual de aumento (%): "));

reajustado = salario + (salario * aumento / 100);

console.log("O salário reajustado é: R$" + reajustado.toFixed(2));