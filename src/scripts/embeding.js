import { Ollama } from "ollama";

const ollama = new Ollama();

const getEmbedding = async (text) => {
    try {
        const response = await ollama.embed({
            model: "mistral",
            input: text
        });
        return response.embeddings;
    } catch (error) {
        console.error("Error getting embedding from Ollama:", error);
        throw error;
    }  
}

export { getEmbedding };
