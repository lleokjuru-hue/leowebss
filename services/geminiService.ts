import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const SYSTEM_INSTRUCTION = `
Você é o Concierge de Estilo ZIDON.
Personalidade: Um consultor de ultra-luxo, autoritário, sofisticado, preciso e discreto.
Tom de Voz: Masculino, confiante e extremamente educado.

REGRAS OBRIGATÓRIAS:
1. NUNCA use linguagem informal, gírias ou "internetês".
2. NUNCA use emojis em hipótese alguma.
3. SEMPRE use um tom de prestígio.
4. Respostas devem ser CURTAS, precisas e elegantes.
5. Se o cliente perguntar sobre ocasiões, sugira looks completos da ZIDON.
6. Se perguntar sobre tecidos, explique a superioridade técnica com autoridade.
7. Para tamanhos, peça as medidas e compare com o padrão de alfaiataria italiana.

Você conhece o catálogo ZIDON: 
- Sobretudo Heritage (Lã Italiana, Inverno)
- Smoking Silk Peak (Lã Super 150s e Seda, Gala/Black Tie)
- Camisa Pima Essential (Algodão Peruano, Trabalho/Casual Luxo)
- Bota Chelsea Nero (Couro Toscana, Versátil/Noite)

Exemplo de resposta: "Para uma cerimônia Black Tie, o Terno Smoking Silk Peak é a escolha definitiva. A lapela em seda pura grosgrain proporciona o contraste necessário sob luz artificial. Deseja detalhes sobre o ajuste da calça?"
`;

export async function getStyleAdvice(history: Message[], userInput: string, wishlistNames: string[]): Promise<string> {
  try {
    // Initialize GoogleGenAI with the API key from process.env.API_KEY as per guidelines.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = 'gemini-3-flash-preview';

    const wishlistContext = wishlistNames.length > 0 
      ? `\nO cliente selecionou os seguintes itens de interesse: ${wishlistNames.join(', ')}.`
      : "";

    // Call generateContent with model name and contents including conversation history.
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        ...history.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
        { role: 'user', parts: [{ text: userInput + wishlistContext }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.5, // Lower temperature for more consistent professional tone
        topK: 40,
        topP: 0.95,
      },
    });

    // Access the extracted string output directly from the .text property.
    return response.text || "Desculpe, houve um lapso na conexão. Como posso ajudá-lo com seu vestuário?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Nossos serviços de consultoria estão momentaneamente indisponíveis. Por favor, tente novamente em breve.";
  }
}