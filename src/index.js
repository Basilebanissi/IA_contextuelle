import { extractTextFromPDF } from "./utils/pdfTextExtractor.js";
import { chunkText } from "./utils/chunk.js";
import { getEmbedding } from "./scripts/embeding.js";

extractTextFromPDF("data/doc_cadre.pdf")
  .then((text) => {
    const chunks = chunkText(text, 500, 50);
    console.log("Text chunks:", chunks[0]);
    getEmbedding(chunks[0]).then((embedding) => {
      console.log("Embedding for first chunk:", embedding);
    });
    }).catch((error) => {
    console.error("Error extracting text from PDF:", error);
  });

