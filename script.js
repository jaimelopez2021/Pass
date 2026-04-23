const passwordDisplay = document.getElementById('passwordDisplay');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');
const resetBtn = document.getElementById('resetBtn');

// Actualizar texto de longitud
lengthSlider.oninput = function() {
    lengthValue.innerHTML = this.value;
}

function generarClave() {
    const letrasMayus = "ABCDEFGHJKLMNPQRSTUVWXYZ"; 
    const letrasMinus = "abcdefghijkmnopqrstuvwxyz"; 
    const numeros = "23456789"; 
    const simbolos = "!@#$%^&*";
    
    const alfabeto = letrasMayus + letrasMinus + numeros + simbolos;
    let clave = "";
    
    // Generación segura (equivalente a 'secrets' en Python)
    const array = new Uint32Array(parseInt(lengthSlider.value));
    window.crypto.getRandomValues(array);
    
    for (let i = 0; i < array.length; i++) {
        clave += alfabeto[array[i] % alfabeto.length];
    }
    
    passwordDisplay.value = clave;
}

// Botón Copiar
copyBtn.onclick = () => {
    if (passwordDisplay.value) {
        navigator.clipboard.writeText(passwordDisplay.value);
        alert("¡Copiado!");
    }
}

// Botón Borrar
clearBtn.onclick = () => passwordDisplay.value = "";

// Botón Reiniciar
resetBtn.onclick = () => {
    lengthSlider.value = 16;
    lengthValue.innerHTML = 16;
    passwordDisplay.value = "";
}

generateBtn.onclick = generarClave;