const listaDeAmigos = new Set();

function renderLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    listaDeAmigos.forEach(n => {
        const li = document.createElement("li");
        li.textContent = n;
        lista.appendChild(li);
    });

    // mostrar la lista solo si hay amigos
    lista.style.display = listaDeAmigos.size === 0 ? "none" : "block";
}

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();
    if (!nombre) {
        alert("Ingrese un nombre valido")
        return
    }; // evita vacíos

    if (!listaDeAmigos.has(nombre)) {
        listaDeAmigos.add(nombre);
    }

    renderLista();

    input.value = "";
    input.focus();
}

function sortearAmigo() {
    const amigosArray = [...listaDeAmigos];
    if (amigosArray.length === 0) return;

    const randomIndex = Math.floor(Math.random() * amigosArray.length);
    const elegido = amigosArray[randomIndex];

    // mostrar en resultado
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // limpiar anterior
    const li = document.createElement("li");
    li.textContent = `🎉 El elegido es: ${elegido}`;
    resultado.appendChild(li);

    // ocultar toda la lista de amigos
    document.getElementById("listaAmigos").style.display = "none";
}