const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Introduzca la nota del alumno: ', (nota) => {
    console.log('La nota es:', nota);

    if (nota >= 90) {
        console.log("Excelente.");
    }else if(nota >= 75 && nota<=89){
        console.log("Bien.");
    }else if(nota >= 60 && nota<=74){
        console.log("Suficiente.");
    }else if(nota<60){
        console.log("No aprueba.");
    }

    rl.close();

    console.log("Fin del programa...")
});
