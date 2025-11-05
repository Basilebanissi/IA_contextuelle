import { extractTextFromPDF } from "./utils/pdfTextExtractor.js";
import fs from "fs";
import path from "path";
import { chunkText } from "./utils/chunk.js";

extractTextFromPDF("data/doc_cadre.pdf")
  .then((text) => {
    const chunks = chunkText(text, 500, 50);
    console.log("Extracted Chunks:", chunks);
    }).catch((error) => {
    console.error("Error extracting text from PDF:", error);
  });

