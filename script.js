const pasos = [...document.querySelectorAll(".step")];
        const ant = document.querySelector("#ant");
        const sig = document.querySelector("#sig");
        let actual = 0;

        function mostrar(i) {
            actual = i;
            pasos.forEach((p, n) => p.classList.toggle("on", n === i));
            document.querySelector("#cont").textContent = "Paso " + (i + 1) + " de " + pasos.length;
            document.querySelector("#tit").textContent = pasos[i].dataset.t;
            document.querySelector("#prog").style.width = ((i + 1) / pasos.length * 100) + "%";
            ant.disabled = i === 0;
            sig.disabled = i === pasos.length - 1;
            sig.textContent = i === pasos.length - 1 ? "Guía completada" : "Siguiente";
            window.scrollTo({ top: 0 });
        }

        ant.addEventListener("click", () => mostrar(actual - 1));
        sig.addEventListener("click", () => mostrar(actual + 1));
        mostrar(0);

