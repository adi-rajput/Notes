import express from "express"
import connectDB from "./src/config/db.config.js";
import NotesRoutes from "./src/routes/notes.routes.js"
import cors from "cors"

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

const PORT = 3000;

const server = async()=>{
    try {
        await app.listen(PORT,()=>{
            console.log(`Server is running on ${PORT}`);
        })
        connectDB();
    } catch (error) {
        console.log(error);
    }
}

app.use("/api",NotesRoutes)

server();