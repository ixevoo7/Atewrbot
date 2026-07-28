const mineflayer = require('mineflayer');

function createBot() {
  const bot = mineflayer.createBot({
    host: 'SouguerCraft.aternos.me', // 
    port: 43463,                         // 
    username: 'AFK_Bot_247'              // 
  });

  bot.on('spawn', () => {
    console.log('Bot successfully joined!');
  });

  bot.on('end', () => {
    console.log('Disconnected, reconnecting in 10s...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => {
    console.log('Error:', err);
  });
}

createBot();
