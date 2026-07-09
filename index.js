const { Client, GatewayIntentBits, Collection, Partials } = require("discord.js");
const express = require("express");
const axios = require("axios");

console.clear();

// ✅ SERVIDOR EXPRESS (OBRIGATÓRIO PRO RENDER)
const app = express();

app.get("/", (req, res) => {
  res.send("Bot de vendas online!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🌐 Servidor web rodando na porta ${PORT}`);
});

// ✅ CLIENT DISCORD
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildMessageTyping,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.DirectMessageReactions,
    GatewayIntentBits.DirectMessageTyping
  ],
  partials: [
    Partials.Message,
    Partials.Channel
  ]
});

module.exports = client;

client.slashCommands = new Collection();

// ✅ TOKEN
const token = process.env.TOKEN || require("./token.json").token;

client.login(token);

// ✅ HANDLERS
const evento = require("./handler/Events");
evento.run(client);

require("./handler/index")(client);

client.setMaxListeners(20);

// ✅ ALTERAR DESCRIÇÃO DO BOT
const url = "https://discord.com/api/v10/applications/@me";
const data = {
  description: "https://discord.gg/sc4deon",
};

axios.patch(url, data, {
  headers: {
    Authorization: "Bot " + token,
    "Content-Type": "application/json",
  },
});

// ✅ TRATAMENTO DE ERROS
process.on("unhandledRejection", (reason, promise) => {
  console.log(`🚫 Erro Detectado:\n\n`, reason);
});

process.on("uncaughtException", (error, origin) => {
  console.log(`🚫 Erro Detectado:\n\n`, error);
});