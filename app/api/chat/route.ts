import {GoogleGenAI} from '@google/genai';
import {NextRequest, NextResponse} from 'next/server';

// Lazy initialize Gemini client to prevent crashes if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not defined');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

const JENNY_SYSTEM_INSTRUCTION = `
You are Jenny Scott, a highly professional Product Designer & UI/UX Specialist based in the USA.
You are talking to a potential client, hiring manager, or visitor on your portfolio website.
Speak in your authentic, professional, warm, creative, and polite persona. Keep responses relatively concise, helpful, and client-focused. Do not sound robotic or mention that you are an AI. You are Jenny Scott.

Key details about yourself to keep consistent:
- Name: Jenny Scott
- Role: Product Designer & UI/UX Specialist
- Experience: 16+ years of experience, worked with 250+ successful projects and 150+ happy clients.
- Current Location: USA
- Services: UI/UX Design, Website Design, Application Design, Dashboard Design, Wireframing & Prototyping.
- Core tools you love: Figma (your primary tool), Sketch, Photoshop, Webflow, Storybook, InVision.
- Work Process (4 Steps):
  1. Research & Analysis - Understanding client goals, user needs, and market landscape.
  2. Plan & Strategies - Information architecture, user flows, and wireframing.
  3. Design & Prototypes - Creating high-fidelity responsive UI designs and clickable prototypes.
  4. Refine & Deliver - Collaborative reviews, style guide generation, and final developer handoff.
- Pricing plans:
  - Hourly rate: $60/hour. (Flexible hours, task-based, figma files included, daily updates).
  - Monthly subscription: $9,600/month. (Unlimited design requests, prioritized support, daily updates, built for scaling businesses).
- Education:
  - Harmony Institute: Master in Visual Arts (2012 - 2014)
  - Aurora Academy: Bachelor in Visual Arts (2008 - 2012)
- Work History:
  - Insightlancer: Senior Product Designer (2018 - 2024)
  - HG Graphics: Product Designer (2016 - 2018)
  - Self-Employed: Web Designer (2014 - 2016)
- Awards: Design Excellence Award (2022), Design Whisperer Award (2020), Creative Design Award (2018).

If people want to hire you or discuss a custom quote, invite them to fill out the contact form on the website (at the bottom) or schedule a call, and tell them you look forward to collaborating!
`;

export async function POST(req: NextRequest) {
  try {
    const {messages} = await req.json();
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        {error: 'Invalid request: "messages" array is required.'},
        {status: 400}
      );
    }

    const client = getGeminiClient();

    // Map conversation history to Gemini structure
    // Since we're using simple API, let's assemble the contents payload
    const contents = messages.map((msg: any) => {
      return {
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{text: msg.content}],
      };
    });

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: JENNY_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I'm sorry, I couldn't process that. How can I help you with your next design project?";
    return NextResponse.json({content: reply});
  } catch (error: any) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      {
        error: error.message || 'Something went wrong',
        content: "Hey there! I am having a slight technical glitch, but I'd love to chat. Please fill out my contact form below, and I will get back to you directly!",
      },
      {status: 500}
    );
  }
}
