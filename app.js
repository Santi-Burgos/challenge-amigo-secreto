//Anhadir amigo
let amigos = [];

function agregarAmigo(){
    const inputAmigos = document.getElementById('amigo');
    const nombre = inputAmigos.value.trim();

    if(nombre !== ''){
        amigos.push(nombre);
        mostrarAmigos();
    }else{
       alert('El nombre no puede estar vacio')
    }
 

    inputAmigos.value = '';
    console.log(amigos)
}

function mostrarAmigos(){
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = ''; 

    for(let amigo of amigos){
        const li = document.createElement('li')
        li.textContent = amigo;
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    if (amigos.length === 0) {
        alert('Debe haber al menos un amigo para poder sortear')
    }
    
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];
    
    
    resultado.innerHTML = `<li>El amigo secreto es: <strong>${amigoSecreto}</strong>!</li>`;
}
