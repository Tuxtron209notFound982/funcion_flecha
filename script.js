const nombre = document.querySelector("#nombre");
const boton = document.querySelector("#btnSaludar");
const limpiar = document.querySelector("#btnLimpiar");
const resultado = document.querySelector("#resultado");

const saludar = (persona) => {
    return `¡Hola, ${persona}! Bienvenido al sistema.`;
};

const procesar = (callback) => {
    callback();
};

const esperar = (persona) => {
    return new Promise((resolve, reject) => {
        window.setTimeout(() => {
            if (persona.trim() !== "") {
                resolve(saludar(persona.trim()));
            } else {
                reject("Por favor, ingrese su nombre.");
            }
        }, 2000);
    });
};

boton.addEventListener("click", () => {
    procesar(() => {
        resultado.textContent = "Procesando solicitud...";
        boton.disabled = true;

        esperar(nombre.value)
            .then((mensaje) => {
                resultado.textContent = mensaje;
            })
            .catch((error) => {
                resultado.textContent = error;
            })
            .finally(() => {
                console.log("Proceso finalizado");
                boton.disabled = false;
            });
    });
});

limpiar.addEventListener("click", () => {
    nombre.value = "";
    resultado.textContent = "Aquí aparecerá el mensaje...";
    nombre.focus();
});
