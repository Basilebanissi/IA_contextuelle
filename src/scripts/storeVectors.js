import { ChromaClient } from "chromadb";
import { getEmbedding } from "./embeding.js";

const storeVectors = async (chunks, metadata = {}, collectionName) => {
    try {
        const client = new ChromaClient();
        const ids = [];
        const embeddings = [];

        for (let i = 0; i < chunks.length; i++) {
            const chunk = chunks[i];
            const response = await getEmbedding(chunk);
            embeddings.push(response.flat());
            ids.push(`chunk-${i}`);
        }
        const collection = await client.getOrCreateCollection({ name: collectionName});
        await collection.add({
            ids: ids,
            embeddings: embeddings,
            metadatas: Array(chunks.length).fill(metadata),
            documents: chunks
        });
        console.log("Vectors stored successfully in ChromaDB.");
    } catch (error) {
        console.error("Error storing vectors in ChromaDB:", error);
        throw error;
    }
}

export { storeVectors };
