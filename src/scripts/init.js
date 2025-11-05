import { extractTextFromPDF } from "../utils/pdfTextExtractor.js";
import { chunkText } from "../utils/chunk.js";
import { storeVectors } from "./storeVectors.js";

const fs = "./data/Manuel de procédures administratives, financières et comptables_DREA_VFINALE.pdf";

const init = async () => {
    const text = await extractTextFromPDF(fs);
    console.log("PDF text successfully extracted.");
    const chunks = chunkText(text, 100, 10);
    console.log("Extracted text successfully chunked");
    const metadata = { source: fs };
    const collectionName = "documents";
    await storeVectors(chunks, metadata, collectionName);
    console.log("Initialization completed: Vectors stored.");
}

export { init };