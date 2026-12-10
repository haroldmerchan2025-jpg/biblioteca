import express from "express";
import cors from "cors";
import "dotenv/config";
import router from "./src/routes/libro.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("api/health", (req, res) => {
    res.json({ status: "servidor funcionando" });
});

app.use("/", router)


app.listen(3000, () => {
    console.log("Servidor iniciado en el puerto 3000");
});