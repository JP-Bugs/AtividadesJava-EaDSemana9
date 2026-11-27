var horas, minutos, segundos;

segundos = Number(prompt("Digite o tempo em segundos (s): "));

horas = Math.floor(segundos/3600);
minutos = Math.floor((segundos % 3600) / 60);
segundos %= 60;

console.log("O resultado de tempo convertido é: " + horas + "h " + minutos + "min " + segundos + "s");