import { extractTextFromPDF } from "./utils/pdfTextExtractor.js";

extractTextFromPDF("data/doc_cadre.pdf")
  .then((text) => {
    console.log("Extracted Text:\n", text);
    }).catch((error) => {
    console.error("Error extracting text from PDF:", error);
  });