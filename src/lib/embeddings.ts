import { embed, embedMany } from "ai";
import { openrouter } from "@openrouter/ai-sdk-provider";

export async function generateEmbedding(text: string) {
    const input = text.replace(/\n/g, " ");

    const { embedding } = await embed({
        model: openrouter.textEmbeddingModel("text-embedding-3-small"),
        value: input
    });

    return embedding;
}

export async function generateEmbeddings(texts: string[]) {
    const input = texts.map((text) => text.replace(/\n/g, " "));

    const { embeddings} = await embedMany ({
        model: openrouter.textEmbeddingModel("text-embedding-3-small"),
        values: input,
    });

    return embeddings;
}