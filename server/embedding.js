let extractor;

async function generateEmbedding(text) {

    if (!extractor) {
        const { pipeline } = await import("@huggingface/transformers");

        extractor = await pipeline(
            "feature-extraction",
            "onnx-community/all-MiniLM-L6-v2-ONNX"
        );
    }

    const output = await extractor(text, {
        pooling: "mean",
        normalize: true
    });

    return Array.from(output.data);
}

module.exports = generateEmbedding;