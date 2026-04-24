
async function traerElementos() {
    const nombre = document.getElementById("nombre").value.toLowerCase();
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}/`);
    const data = await res.json();
    const tipo1 = data.types[0]?.type.name || "";
    const tipo2 = data.types[1]?.type.name || "";
    document.getElementById("nombrePokemon").innerHTML = data.name;
    document.getElementById("idPokemon").innerHTML = "Id: " + data.id;
    document.getElementById("imagenPokemon").src = data.sprites.other["official-artwork"].front_default;
    document.getElementById("tipo1").innerHTML = "tipo/s: " + tipo1;
    document.getElementById("tipo2").innerHTML = tipo2 ? "y " + tipo2 : "";
    document.getElementById("peso").innerHTML = "Peso: " +data.weight / 10 + " kg";
    document.getElementById("altura").innerHTML = "Altura: " +data.height / 10 + " m";
}

async function infoPokemon() {
    document.querySelector(".fondoPokemon").classList.add("activo");
    try {
        await traerElementos();
    } catch {
        document.getElementById("nombrePokemon").innerHTML = "Pokemon no encontrado";
        establecerError();
    }
}


function establecerError() {
    document.getElementById("idPokemon").innerHTML = "";
    document.getElementById("imagenPokemon").src = "";
    document.getElementById("tipo1").innerHTML = "";
    document.getElementById("tipo2").innerHTML = "";
    document.getElementById("peso").innerHTML = "";
    document.getElementById("altura").innerHTML = "";
}