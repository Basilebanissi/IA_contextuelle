import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { getEmbedding } from "./scripts/embeding.js";
import { retrieve } from "./scripts/query.js";
import { generateAnswerWithContext } from "./scripts/generateAnswerWithContext.js";
import { init } from "./scripts/init.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const collectionName = "documents";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.post("/api/query", async (req, res) => {
    try {
        console.log("Received /api/query request with body:", req.body);
        const { question } = req.body;
        const queryEmbeddingResponse = await getEmbedding(question);
        const queryEmbedding = queryEmbeddingResponse.flat();
        const results = await retrieve([queryEmbedding], collectionName, 3);
        const answer = await generateAnswerWithContext(question, results);
        res.json({ answer: answer.response, sources: results });
    } catch (error) {
        console.error("Error handling /api/query:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

init().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}).catch((error) => {
    console.error("Error during initialization:", error);
});
