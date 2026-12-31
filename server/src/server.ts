import mongoose from 'mongoose';
import app from './app.js';
import env from './config/env.js';

async function server() {
  try {
    await mongoose.connect(env.mongodbUri as string);
    console.log('Connected to MongoDB');
    app.listen(env.port, () => {
      console.log(`Server is running on port ${env.port}`);
    });
  } catch (error) {
    await mongoose.connection.close();
    console.error('Not connect to mongodb Error:',error);
  }
}

server();
