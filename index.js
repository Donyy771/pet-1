import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import medicines from "./src/routes/medicines.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(helmet());
app.use(morgan("tiny"));

app.use("/api/medicines", medicines);

app.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
});