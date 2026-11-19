import express, {json} from "express"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config();

import authRoutes from "./routes/auth_route.js"

const app = express();

app.use(json());
app.use(cors());

app.use(authRoutes);

app.listen(4567, () => {
    console.log("Aplicação rodando na porta 4567");
    
})