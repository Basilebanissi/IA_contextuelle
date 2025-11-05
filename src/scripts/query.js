import { ChromaClient } from "chromadb";

const retrieve = async (embedding, collectionName, limit = 5)=>{
    try{
        
        const client = new ChromaClient();
        const collection = await client.getCollection({name : collectionName});
        const response = await collection.query({
            queryEmbeddings :embedding,
            nResults : limit
        })
        const texts = response.documents[0];
        const metadatas = response.metadatas[0];
        const distances = response.distances[0];
        const results = [];
        for(let i=0; i<texts.length; i++){
            results.push({
                text: texts[i],
                metadata: metadatas[i],
                score: distances[i]
            });
        }
        return results;
    }catch(e){
        console.log(e);
        throw e;
    }
}

export {retrieve};