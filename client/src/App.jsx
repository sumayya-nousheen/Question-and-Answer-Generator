import { useState } from "react"

function App() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploadMessage, setUploadMessage] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [isUploaded, setIsUploaded] = useState(false)
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")
  const [isAsking, setIsAsking] = useState(false)

  const handleUpload = async () => {

    if (!selectedFile) {
      return;
    }

    const formData = new FormData();

    formData.append("pdf", selectedFile);

    setIsUploading(true);
    setUploadMessage("");

    try {

      const response = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "PDF upload failed");
      }

      setUploadMessage(data.message);
      setIsUploaded(true);

    } catch (error) {

      setUploadMessage(error.message);

    } finally {

      setIsUploading(false);

    }
  };

  const handleAsk = async () => {

    if (!question.trim()) {
      return;
    }

    setIsAsking(true);
    setAnswer("");

    try {

      const response = await fetch("http://localhost:5000/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: question
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setAnswer(data.answer);

    } catch (error) {

      setAnswer(error.message);

    } finally {

      setIsAsking(false);

    }
  };
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">

        <h1 className="text-2xl font-bold text-blue-800">
          Question & Answer Generator
        </h1>

        <button className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-600">
          Get Started
        </button>

      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 px-5">

        <h1 className="text-5xl font-bold text-gray-900 mb-5">
          Question & Answer Generator
        </h1>



      </section>

      {/* PDF Upload Section */}
      <section className="max-w-3xl mx-auto px-5 pb-16">

        <div className="bg-white border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center shadow-sm">

          <div className="text-5xl mb-4">
            📄
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Upload Your PDF Notes
          </h2>

          <p className="text-gray-500 mb-6">
            Upload your study notes and generate questions and answers using AI.
          </p>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => setSelectedFile(e.target.files[0])}
            className="block w-full text-sm text-gray-600
            file:mr-4 file:py-3 file:px-6
            file:rounded-lg file:border-0
           file:bg-blue-600 file:text-white
          hover:file:bg-blue-700"
          />

          <button
            onClick={handleUpload}
            disabled={!selectedFile || isUploading}
            className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {isUploading ? "Uploading..." : "Upload PDF"}
          </button>

          {uploadMessage && (
            <p className="mt-4 text-sm text-blue-600">
              {uploadMessage}
            </p>
          )}
          {selectedFile && (
            <p className="text-green-600 mt-4">
              Selected File: {selectedFile.name}
            </p>
          )}
          <p className="text-xs text-gray-400 mt-4">
            Only PDF files are allowed.
          </p>

        </div>

      </section>


      {/* Question Section */}
      <section className="max-w-4xl mx-auto px-5 pb-20">

        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border border-gray-100">

          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Ask Questions from Your PDF
          </h2>

          <p className="text-gray-500 mb-6">
            Enter your question below and get an AI-generated answer from your study notes.
          </p>

          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={!isUploaded}
            placeholder="Type your question here..."
            className="w-full min-h-44 border-2 border-gray-200 rounded-xl p-5 text-base outline-none resize-y focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100 disabled:cursor-not-allowed"
            rows="6"
          />

          <button
            onClick={handleAsk}
            disabled={!isUploaded || !question.trim() || isAsking}
            className="w-full mt-6 bg-gradient-to-r from-blue-700 to-indigo-600 text-white font-semibold text-lg py-4 rounded-xl shadow-md hover:from-blue-800 hover:to-indigo-700 transition duration-300 disabled:bg-gray-400 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed"
          >
            {isAsking ? "Generating Answer..." : "✨ Ask Question"}
          </button>

          {answer && (
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">

              <h3 className="text-xl font-bold text-blue-800 mb-4">
                AI Generated Answer
              </h3>

              <p className="text-gray-700 leading-8 whitespace-pre-line">
                {answer}
              </p>

            </div>
          )}

        </div>

      </section>


    </div>
  )
}

export default App