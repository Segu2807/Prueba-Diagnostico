const nombre = localStorage.getItem('nombre') || 'Invitado';
const edad = localStorage.getItem('edad') || '';
document.getElementById('saludo').innerText = `Hola ${nombre} - ${edad} años`;

async function getRandomPokemon(){
  const id = Math.floor(Math.random()*150)+1;
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await res.json();
  return data;
}

getRandomPokemon().then(data=>{
  renderPokemon(data);
});

function renderPokemon(data){
  document.getElementById('pokemonCard').innerHTML = `
    <img src="${data.sprites.front_default}" alt="${data.name}">
    <h3>${data.name.toUpperCase()}</h3>
    <p><strong>Tipo:</strong> ${data.types.map(t=>t.type.name).join(', ')}</p>
    <p><strong>Altura:</strong> ${data.height / 10} m</p>
    <p><strong>Peso:</strong> ${data.weight / 10} kg</p>
  `;
}

// Botón regresar
document.getElementById('regresar').addEventListener('click', ()=>{
  window.location.href = 'index.html';
});

// Searchbox
document.getElementById('search').addEventListener('keypress', async (e)=>{
  if(e.key === 'Enter'){
    e.preventDefault();
    const q = e.target.value.trim().toLowerCase();
    if(!q) return;
    try{
      const r = await fetch(`https://pokeapi.co/api/v2/pokemon/${q}`);
      const d = await r.json();
      renderPokemon(d);
    }catch(err){
      alert('Pokémon no encontrado');
    }
  }
});

