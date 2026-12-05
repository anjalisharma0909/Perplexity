import 'dotenv/config';
import app from './src/app.js';
import connectDB from './src/config/database.js';
import { testAi } from "./src/services/ai.service.js";

const port = process.env.PORT || 3000;

testAi();
 
connectDB()
   
  .catch((error) => {
    console.error('Failed to connect to the database:', error);
    process.exit(1);
  });

  app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });


  