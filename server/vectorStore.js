const path = require("path");

let index;

async function getVectorIndex() {

    const { LocalIndex } = await import("vectra");

    index = new LocalIndex(
        path.join(__dirname, "vector-index")
    );

    if (!(await index.isIndexCreated())) {
        await index.createIndex({
            version: 1
        });
    }

    return index;
}
async function saveChunks(chunks, embeddings) {

    const index = await getVectorIndex();

    for (let i = 0; i < chunks.length; i++) {

        await index.insertItem({
            vector: embeddings[i],
            metadata: {
                text: chunks[i],
                chunkIndex: i
            }
        });

    }

    console.log("All chunks saved in Vector Database!");
}
async function searchChunks(questionEmbedding) {

    const index = await getVectorIndex();

    const results = await index.queryItems(
        questionEmbedding,
        "",
        3
    );
    return results;
}

module.exports = getVectorIndex;
module.exports.saveChunks = saveChunks;
module.exports.searchChunks = searchChunks;