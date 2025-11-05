import pdfParser from "pdf-parser";
import fs from "fs";

const extractTextFromPDF = (filePath) => {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, (err, data) => {
            if (err) {
                return reject("Une erreur lors de la lecture du document pdf s'est produite :",err);
            }
            pdfParser.pdf2json(data, (error, pdfData) => {
                if (error) {
                    return reject("Une erreur lors de l'extraction du texte du document pdf s'est produite :",error);
                }
            const extractedText = pdfData.pages.map(page =>
                page.texts.map(text => text.text.trim()).join(' ')
            ).join(' ');
            resolve(extractedText);
            });
        });
    });
} 
export { extractTextFromPDF };