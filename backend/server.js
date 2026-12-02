require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');

const port = Number(process.env.PORT) || 5001;

const startServer = async () => {
  await connectDB();

  app.listen(port, () => {
    console.log(`Backend server listening on port ${port}`);
  });
};

startServer().catch((error) => {
  console.error(`Backend startup failed: ${error.message}`);
  process.exitCode = 1;
});
