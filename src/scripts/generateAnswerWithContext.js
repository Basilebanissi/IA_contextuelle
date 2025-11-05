import axios from "axios";

const generateAnswerWithContext = async (question, contextChunks) => {
    try {
        const prompt = `Tu est un assistant IA qui aide les utilisateurs en répondant à leurs questions en utilisant le contexte fourni. Utilise uniquement les informations présentes dans le contexte pour formuler ta réponse. Si la réponse n'est pas dans le contexte, répond par "Désolé, je n'ai pas cette information.".
        Voici le contexte :\n\n${contextChunks.map((chunk, index) => `Chunk ${index + 1}:\n${chunk.text}\n`).join('\n')}\n\nQuestion : ${question}\n\nRéponse :`;
        const response = await axios.post('http://localhost:11434/api/generate', {
            model: 'mistral',
            prompt: prompt,
            stream : false
        });
        return response.data;
    } catch (error) {
        console.error("Error generating answer:", error);
        throw error;
    }
}

export { generateAnswerWithContext };