/** 文档加载器 */
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { TextLoader } from "langchain/document_loaders/fs/text";
import { Document } from "@langchain/core/documents";
import * as fs from "fs";
import * as path from "path";

export class DocumentLoader {
  private documentsDir: string;

  constructor(documentsDir: string = "data/documents") {
    this.documentsDir = documentsDir;
  }

  async loadPdfs(): Promise<Document[]> {
    const documents: Document[] = [];
    const files = this.getFiles(".pdf");

    for (const file of files) {
      const loader = new PDFLoader(file);
      const docs = await loader.load();
      documents.push(...docs);
    }

    return documents;
  }

  async loadTexts(): Promise<Document[]> {
    const documents: Document[] = [];
    const files = this.getFiles(".txt");

    for (const file of files) {
      const loader = new TextLoader(file);
      const docs = await loader.load();
      documents.push(...docs);
    }

    return documents;
  }

  async loadAll(): Promise<Document[]> {
    const documents: Document[] = [];
    documents.push(...(await this.loadPdfs()));
    documents.push(...(await this.loadTexts()));
    return documents;
  }

  private getFiles(extension: string): string[] {
    if (!fs.existsSync(this.documentsDir)) {
      return [];
    }

    return fs
      .readdirSync(this.documentsDir)
      .filter((file) => file.endsWith(extension))
      .map((file) => path.join(this.documentsDir, file));
  }
}
