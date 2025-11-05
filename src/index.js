import { extractTextFromPDF } from "./utils/pdfTextExtractor.js";
import { chunkText } from "./utils/chunk.js";
import { ChromaClient } from "chromadb";
import { getEmbedding } from "./scripts/embeding.js";
import { storeVectors } from "./scripts/storeVectors.js";
import { retrieve } from "./scripts/query.js";
import { generateAnswerWithContext } from "./scripts/generateAnswerWithContext.js";
const fs = "./data/Procedure_administrative_pour_payer_la_CFE.pdf";

/*const text = await extractTextFromPDF(fs);
console.log("Extracted Text:", text.substring(0, 500)); // Affiche les 500 premiers caractères pour vérification   
const chunks = chunkText(text, 100, 10);
console.log("Text Chunks:", chunks[0]); // Affiche les 2 premiers chunks pour vérification
const metadata = { source: fs };
const collectionName = "documents";
await storeVectors(chunks, metadata, collectionName);*/

const queryText = "Comment payer la CFE ?";
const queryEmbeddingResponse = await getEmbedding(queryText);
const queryEmbedding = queryEmbeddingResponse.flat();
const collectionName = "documents";
const results = await retrieve([queryEmbedding], collectionName, 3);
console.log("Query Results:", results);
//const contextChunks = results.map(result => ({ text: result.text, metadata: result.metadata }));
const answer = await generateAnswerWithContext(queryText, results);
console.log("Generated Answer:", answer);
