require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function testModel(modelName) {
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: 'hello',
    });
    console.log(`${modelName}: SUCCESS - ${response.text}`);
  } catch (error) {
    console.log(`${modelName}: FAILED - ${error.message}`);
  }
}

async function run() {
  await testModel('gemini-2.5-flash-8b');
  await testModel('gemini-3.5-flash');
  await testModel('gemini-3.0-pro');
}
run();
