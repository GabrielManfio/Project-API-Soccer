import express from 'express';
import router from './routes/routes';
import cors from "cors"

function createApp() {
    const app = express();

app.use(express.json());
app.use("/api", router);

const corsOptions = {
  origin: [" "],
  methods: ["GET", "UPDATE"]
}

  return app 
}


export default createApp;