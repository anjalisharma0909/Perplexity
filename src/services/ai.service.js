import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GOOGLE_API_KEY
});

export async function testAi() {
    model.invoke("What is the capital of INDIA?")
        .then((response) => {
            console.log(response.content);
        })
        .catch((error) => {
            console.log(error);
        });
}