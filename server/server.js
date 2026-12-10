const generateEmbedding = require("./embedding");
const getVectorIndex = require("./vectorStore");
const { searchChunks } = require("./vectorStore");

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");
const multer = require("multer")
const pdfParse = require("pdf-parse");

const upload = multer({
    storage: multer.memoryStorage()
})

const app = express();
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {

    res.send("Question and Answer Generator Backend is Running!");
});


app.post("/search", async (req, res) => {

    const { question } = req.body;

    const questionEmbedding = await generateEmbedding(question);

    const results = await searchChunks(questionEmbedding);

    const context = results
        .map(item => item.item.metadata.text)
        .join("\n\n");

    const chatCompletion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: `You are a helpful study assistant.
                Answer the user's question using only the provided study notes.
                If the answer is not available in the notes, say:
                "This answer is not available in the uploaded PDF."`
            },
            {
                role: "user",
                content: `Study Notes:
                ${context}

                Question: ${question}`
            }
        ],
        model: "openai/gpt-oss-120b"
    });

    const answer = chatCompletion.choices[0].message.content;

    res.json({
        question: question,
        answer: answer
    });

});


function splitTextIntoChunks(text, chunkSize = 1000) {

    const chunks = [];

    for (let i = 0; i < text.length; i += chunkSize) {

        chunks.push(text.slice(i, i + chunkSize));

    }

    return chunks;
}

app.post("/upload", upload.single("pdf"),

    async (req, res) => {

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a PDF file"
            });
        }
        const parser = new pdfParse.PDFParse({
            data: req.file.buffer
        });


        const result = await parser.getText();
        const chunks = splitTextIntoChunks(result.text);
        const embeddings = [];

        for (const chunk of chunks) {
            const embedding = await generateEmbedding(chunk);
            embeddings.push(embedding);
        }

        console.log("Total Embeddings:", embeddings.length);
        await getVectorIndex.saveChunks(chunks, embeddings);

        console.log("Total Chunks:", chunks.length);

        console.log(result.text);

        res.json({
            message: "PDF uploaded and text extracted successfully!",
            fileName: req.file.originalname,
            totalChunks: chunks.length,
            chunks: chunks,
            embeddings: embeddings
        });

    });

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});