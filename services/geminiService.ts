
import { GoogleGenAI } from "@google/genai";
import { BookingDetails } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateConfirmationMessage = async (details: BookingDetails): Promise<string> => {
    const prompt = `
      Eres un asistente virtual para un spa de masajes de lujo llamado "Serenity Flow".
      Tu tono debe ser cálido, profesional y relajante.
      Genera un mensaje de confirmación de cita en español para un cliente.

      Detalles de la cita:
      - Nombre del cliente: ${details.name}
      - Servicio: ${details.service.name}
      - Fecha: ${details.date}
      - Hora: ${details.time}

      El mensaje debe:
      1. Saludar al cliente por su nombre.
      2. Confirmar claramente los detalles de la cita (servicio, fecha y hora).
      3. Mencionar que están emocionados de recibirle.
      4. Dar una recomendación breve, como "llegar 5 minutos antes para relajarse".
      5. Terminar con un saludo cordial del equipo de Serenity Flow.
      
      No incluyas el precio. El mensaje debe ser un solo párrafo de texto plano.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error generating confirmation with Gemini:", error);
        // Fallback message
        return `Hola ${details.name}, su cita para un ${details.service.name} el ${details.date} a las ${details.time} ha sido confirmada. ¡Esperamos verle pronto!`;
    }
};
