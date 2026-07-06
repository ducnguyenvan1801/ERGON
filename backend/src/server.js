// ERGON - Server Entry Point

const app = require('./app');
const config = require('./config');

app.listen(config.port, () => {
  console.log(`⚡ Ergon API running at http://localhost:${config.port}`);
  console.log(`   Environment: ${config.nodeEnv}`);
});
