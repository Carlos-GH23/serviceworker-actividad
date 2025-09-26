// Servicio Worker (SW)
//V3
let idleTimer;

function setIdle() {
    console.log("SW: Ocioso");
    self.clients.matchAll().then(clients => {
        clients.forEach(client => {
            client.postMessage({ state: "Ocioso" });
        });
    });
}

self.addEventListener("install", event => {
    console.log("SW: Instalando...");
});

self.addEventListener("activate", event => {
    console.log("SW: Activado");
});

self.addEventListener("fetch", event => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(setIdle, 5000);
});
