const TelegramBot = require('node-telegram-bot-api')
const dotenv = require('dotenv')
const axios = require('axios');

// Method 1
// We have to protect the token to we save the token in the system variable
// Using setx BOT_TOKEN "tokenhere"
// after we can access that token
// console.log("This is token ",process.env.BOT_TOKEN);
// console.log("This is token ",process.env);

// Method 2
// We can use another method which is easy to manage and work on it , that is dotenv module
// just use npm install dotenv
// after that you have to make .env file at root level

dotenv.config(); // This will read every variable written in .env file and parse it and load it in the environment variable for you
// console.log("This is Telegram token ", process.env.TELEGRAM_TOKEN);

// in nodejs version 20+ we dont need to add require just use commond, node --env-file .env index.js

const bot = new TelegramBot(process.env.TELEGRAM_TOKEN , {polling : true});

bot.onText(/\/start/ , (option)=>{
    console.log("message received on the bot ", option);
    
    bot.sendMessage(option.chat.id , "Hello, I am a Shadow Bot. I am here to help you with your queries. please type /help to know more about me.");
});

// now i want some joke from api that is https request for that we will use famous library that is axios

bot.onText(/\/joke/ , async(option) =>{
    const response = await axios.get('https://official-joke-api.appspot.com/random_joke');

    console.log(response.data);

    const setup = response.data.setup;
    const punchline = response.data.punchline;

    bot.sendMessage(option.chat.id , setup);
    bot.sendMessage(option.chat.id , punchline);
    

})

bot.onText(/\/help/ , async(option) =>{

    bot.sendMessage(option.chat.id , "/joke - to get random jokes");
    

})