const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

app.post('/participants', (req,res)=>{
  // guardar en DB - aqui solo echo
  console.log(req.body);
  res.status(201).json({ok:true});
});

app.get('/pokemon/random', async (req,res)=>{
  const id = Math.floor(Math.random()*150)+1;
  const r = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const j = await r.json();
  res.json(j);
});

const PORT = process.env.PORT || 1337;
app.listen(PORT, ()=> console.log('Backend running', PORT));
