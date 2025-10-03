// Usar a barra para comentar uma linha
//  /*Usar asterisgo e barra para comentar varias linhas



const express = require("express");

//Criar uma instancia do express, que respresenta o aplicatitivo web
const app = express();

// Define o numero da porta onde o servidor escuta requesições
            
const PORT = 8081; // Criação de uma porta

// Inicia o servidor, que fica "escutando" na porta que foi definida anteriormente

app.listen(PORT, ()=>{
    console.log(`Servidpr rodando na porta ${PORT}`);
}); // Esse comando sempre sera a ultima linha do codico