const generateEmbedding = require("./embedding");

async function test() {
    const text = "JavaScript is a programming language.";

    const embedding = await generateEmbedding(text);

    console.log("Embedding:", embedding);
    console.log("Vector Length:", embedding.length);
}

test();