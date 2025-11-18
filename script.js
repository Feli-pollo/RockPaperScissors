console.log("Hola mundo")

// GUARDA LA OPCION ELEGIDA POR LA COMPUTADORA
function getComputerChoice(){
    // DECLARA LA VARIABLE DONDE ALMACENA LA RESPUESTA
    const numRandom = Math.floor(Math.random()*3);
    let computerChoice;
    if (numRandom === 0 ){computerChoice = "Rock"
    }else if(numRandom === 1 ){computerChoice = "Paper"
    }else computerChoice = "Scissors";
    return computerChoice;
}


