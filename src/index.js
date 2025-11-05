import { extractTextFromPDF } from "./utils/pdfTextExtractor.js";
import { chunkText } from "./utils/chunk.js";
import { ChromaClient } from "chromadb";
import { getEmbedding } from "./scripts/embeding.js";
import { storeVectors } from "./scripts/storeVectors.js";

const chunks = [
    "This is the first chunk of text.",
    "This is the second chunk of text."
];

const metadata = {
    source: "doc_cadre.pdf",
    page : 1,
    author: "John Doe"
};

/*(async ()=>{
    try{
        const ids = [];
        const embeddings = [];
        const client = new ChromaClient();
        for(let i = 0; i < chunks.length; i++){
            const embedding = await getEmbedding(chunks[i]);
            ids.push(`chunk${i}`);
            embeddings.push(embedding.flat());
        }
    //console.log("Successfully created embeddings",embeddings);
        const collection = await client.getOrCreateCollection({name: "contextualaicollection"});
        await collection.add({
            ids : ids,
            embeddings : embeddings,
            metadatas : embeddings.map(()=>metadata),
            documents : chunks,
        })
        console.log("Successfully stored vectors into chromaDB.")
        }catch(e){
            console.log(e)
            throw e;
        }
})()*/

await storeVectors(chunks, metadata, "docs");

