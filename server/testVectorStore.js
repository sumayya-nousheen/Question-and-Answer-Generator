const getVectorIndex = require("./vectorStore");

async function test() {
    const index = await getVectorIndex();

    console.log("Vector Database created successfully!");

    console.log("Index Created:", await index.isIndexCreated());

    const items = await index.listItems();

    console.log("Total Stored Items:", items.length);

    console.log("First Stored Item:", items[0]);
}

test();