function formatDate() {
    const now = new Date();
    return now.toLocaleDateString("es-ES") + " " +
        now.toLocaleTimeString("es-ES", { hour12: false }) + ":" +
        now.getMilliseconds();
}

function logState(state) {
    const tbody = document.getElementById("logTable");
    const row = document.createElement("tr");
    row.innerHTML = `<td>${state} ✅</td><td>${formatDate()}</td>`;
    tbody.appendChild(row);
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").then(registration => {
        logState("Registrando/Instalando");

        registration.addEventListener("updatefound", () => {
            logState("Instalando (updatefound)");
            const newWorker = registration.installing;

            newWorker.addEventListener("statechange", () => {
                logState("Estado → " + newWorker.state);
            });
        });

        if (navigator.serviceWorker.controller) {
            logState("Activo (controlando la página)");
        }

        navigator.serviceWorker.addEventListener("message", event => {
            logState(event.data.state);
        });

    }).catch(err => {
        console.error("Error registrando SW:", err);
    });
}
