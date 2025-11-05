import pdfParser from "pdf-parser";
import fs from "fs";

const extractTextFromPDF = (filePath) => {
  return new Promise((resolve, reject) => {
    pdfParser.pdf2json(filePath, (error, pdfData) => {
      if (error) {
        return reject(error);
      }
        let textContent = "";
        pdfData.formImage.Pages.forEach((page) => {
          page.Texts.forEach((text) => {
            text.R.forEach((run) => {  
                textContent += decodeURIComponent(run.T) + " ";
            });
            textContent += "\n";
          });
            textContent += "\n";
        });
        resolve(textContent);
    });
  });
}

export { extractTextFromPDF };