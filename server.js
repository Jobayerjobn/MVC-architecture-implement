import mongoose from "mongoose";
import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer () {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log('DB connected');
        
        app.listen(PORT, () => {
            console.log(`Server is running port ${PORT}`);

        })

    }catch(err){
        console.error('DateBase is connected', err);
        process.exit(1);


    }
};

startServer();


