import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db-config";
import { documents } from "@/lib/db-schema";
import { generateEmbeddings } from "@/lib/embeddings";
import { chunkContent } from "@/lib/chunking";

export const runtime = "nodejs";

// ✅ FIXED: use require instead of import


export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("pdf") as File;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    let extractedText = "";

    // Try pdf-parse-fork first (faster and more accurate)
    try {
      const pdfParse = require("pdf-parse-fork");
      const data = await pdfParse(buffer, {
        max: 0, // Parse all pages
      });
      extractedText = data.text;
    } catch (pdfParseError: any) {
      console.log("pdf-parse-fork failed, trying pdf2json...", pdfParseError.message);
      
      // Fallback to pdf2json for corrupted/problematic PDFs
      const PDFParser = require("pdf2json");
      const pdfParser = new PDFParser();
      
      extractedText = await new Promise((resolve, reject) => {
        pdfParser.on("pdfParser_dataError", (errData: any) => {
          reject(new Error(errData.parserError));
        });
        
        pdfParser.on("pdfParser_dataReady", () => {
          const text = pdfParser.getRawTextContent();
          resolve(text);
        });
        
        pdfParser.parseBuffer(buffer);
      });
    }

    if (!extractedText || extractedText.trim() === "") {
      return NextResponse.json(
        { success: false, error: "No text found in PDF" },
        { status: 400 }
      );
    }

    const chunks = await chunkContent(extractedText);
    const embeddings = await generateEmbeddings(chunks);

    const records = chunks.map((chunk, index) => ({
      content: chunk,
      embedding: embeddings[index],
    }));

    await db.insert(documents).values(records);

    return NextResponse.json({
      success: true,
      message: `Created ${records.length} searchable chunks`,
    });
  } catch (error: any) {
    console.error("PDF Processing Error:", error);
    
    // Provide more specific error messages
    let errorMessage = "Failed to process PDF";
    
    if (error.message?.includes("XRef") || error.details?.includes("XRef")) {
      errorMessage = "PDF file appears to be corrupted or uses an unsupported format. Please try a different PDF or re-save it.";
    } else if (error.message?.includes("Invalid PDF")) {
      errorMessage = "Invalid PDF file. Please ensure the file is a valid PDF document.";
    } else if (error.message) {
      errorMessage = `PDF processing failed: ${error.message}`;
    }
    
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
