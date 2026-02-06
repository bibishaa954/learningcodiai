import { GoogleGenAI } from "@google/genai";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
const ai = new GoogleGenAI({ apiKey });

const Learning = () => {
  const [userRequest, setUserRequest] = useState("");
  const [topic, setTopic] = useState("");
  const [messages, setMessages] = useState([]); // ✅ STORE CHAT

  const handleRequest = async () => {
    if (!topic) {
      return console.log("Select topic first");
    }
    if (!userRequest || userRequest.trim() === "") {
      return console.log("type your question");
    }

    localStorage.setItem("topic", JSON.stringify(topic));
    const currentRequest = userRequest.trim();
    setUserRequest("");
 const prompt = `
You are an expert ${topic} educator with 10+ years of teaching experience.
Respond to this user request: "${currentRequest}"
If the user is making casual conversation or greeting, respond naturally and conversationally.
For educational requests, provide a clear, structured response following this exact format:

OUTPUT FORMAT REQUIREMENTS:
- Return ONLY valid JSON with no additional text outside the JSON structure.
- Output must be an array containing exactly 1 object.
- The object MUST strictly follow this schema:

{
  "summary": "A concise 4-word headline summary from user question if question is one or two word use your intellegence and make it 4 word",
  "answer": "Your complete response here following the three-part structure below"
}

RESPONSE RULES:
1. "summary" must always be a short, exactly 4-word headline that give user understand what the question is also you can add ... also .
   Example: "DOM and VDOM in javascript"
2. "answer" must always contain three labeled sections in plain text:

EXPLANATION:
Step-by-step breakdown with simple language, assuming no prior knowledge.

EXAMPLE:
A practical, working example with input/output. Use readable text without markdown.

SUMMARY:
A detailed overview covering:
- What (definition)
- When (use cases)
- Where (context/environment)
- Why (benefits/importance)
- How (key methods/approaches)

FORMATTING RULES:
- Use plain text only (no markdown symbols like **, ##, or \`\`\`).
- Separate sections with clear headings.
- Use line breaks for readability.
- Ensure the response directly answers "${currentRequest}".

Remember: The entire response must strictly follow the JSON schema with both "summary" and "answer".`;
   

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      let cleanedResponse = response.text
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();

      const aiData = JSON.parse(cleanedResponse);
      const aiItem = Array.isArray(aiData) ? aiData[0] : aiData;

      // ✅ ADD TO CHAT UI
      setMessages((prev) => [
        ...prev,
        { type: "question", text: currentRequest },
        { type: "answer", summary: aiItem.summary, text: aiItem.answer },
      ]);
    } catch (error) {
      console.log(error, "Error to connect with AI");
    }
  };

  return (
    <>
      <Navbar />

      {/* SUBJECT SELECT */}
      <div className="flex items-center gap-4 p-6">
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 text-white text-sm rounded-xl px-4 py-2.5 focus:border-red-500 outline-none transition-all"
        >
          <option value="" disabled>
            Select Subject
          </option>
          <option value="JavaScript">JavaScript</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
          <option value="HTML/CSS">HTML/CSS</option>
          <option value="Machine Learning">Machine Learning</option>
        </select>
      </div>

      {/* CHAT DISPLAY */}
      <div className="px-6 space-y-4 max-w-3xl mx-auto">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-4 rounded-2xl text-sm whitespace-pre-line ${
              msg.type === "question"
                ? "bg-white text-black ml-auto max-w-[80%]"
                : "bg-zinc-800 text-white max-w-[80%]"
            }`}
          >
            {msg.type === "answer" && (
              <div className="text-red-400 font-bold mb-2">{msg.summary}</div>
            )}
            {msg.text}
          </div>
        ))}
      </div>

      {/* INPUT AREA */}
      <div className="p-6 bg-zinc-900/40 border-t border-zinc-800 mt-6">
        <div className="relative flex items-end gap-2 max-w-3xl mx-auto">
          <textarea
            value={userRequest}
            onChange={(e) => setUserRequest(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" &&
              !e.shiftKey &&
              (e.preventDefault(), handleRequest())
            }
            placeholder="Ask a technical question..."
            rows={1}
            className="flex-1 bg-white border border-zinc-300 rounded-2xl px-5 py-4 text-sm focus:border-red-500/50 outline-none resize-none transition-all placeholder:text-zinc-400 overflow-hidden"
          />
          <button
            onClick={handleRequest}
            className="bg-white text-black h-[52px] px-8 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all"
          >
            Send
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Learning;
