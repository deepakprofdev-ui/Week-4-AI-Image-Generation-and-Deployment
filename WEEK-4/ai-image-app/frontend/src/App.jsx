import { useState } from "react";
import "./App.css";

function App() {
    const [prompt, setPrompt] = useState("");
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const generateImage = async () => {
        if (!prompt) return alert("Please enter a prompt!");
        setLoading(true);
        setImage(null);

        try {
            const response = await fetch("http://localhost:5000/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });

            const data = await response.json();
            if (data.image) setImage(`data:image/png;base64,${data.image}`);
            else alert("Image generation failed. Check backend logs.");
        } catch (error) {
            console.error(error);
            alert("Error connecting to backend");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h1>🖼️ AI Image Generator</h1>

            <input
                type="text"
                placeholder="Enter your prompt here..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
            />

            <button onClick={generateImage}>
                {loading ? "Generating..." : "Generate Image"}
            </button>

            {image && <img src={image} alt="Generated AI" />}
        </div>
    );
}

export default App;
