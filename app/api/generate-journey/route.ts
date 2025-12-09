import OpenAI from "openai";
import { NextRequest } from "next/server";

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("Missing OPENAI_API_KEY environment variable");
}

const client = new OpenAI({
  apiKey,
});

// Fallback journey in case the API call or JSON parsing fails
const fallbackJourney = {
  leftColumnCards: [
    {
      id: 1,
      goal: "Get ready before you leave",
      title: "Pack essentials for your dorm/apartment",
      dueDate: "Aug 28",
      timeEstimate: "30–60 mins",
      summary:
        "Make sure you have the basics you’ll need for your first few days, so you’re not scrambling to buy everything right after landing.",
      steps: [
        "1. List your must-haves. Write down things like toiletries, a few days of clothes, medication, chargers, and important documents.",
        "2. Group items by category. Pack similar items together so it’s easier to find what you need when you arrive.",
        "3. Keep a small ‘arrival’ bag. Prepare one small bag or backpack with the things you’ll need immediately on your first day.",
      ],
      socialInsights:
        "Most students said they felt a lot calmer when they packed a small set of essentials first, rather than trying to bring everything. Many mentioned that having an ‘arrival’ bag made the first night in their new place feel less chaotic.",
      variant: "task" as const,
      rotation: -1 as const,
    },
    {
      id: 2,
      goal: "Process your emotions about leaving",
      title: 'Capture a few "goodbye" photos',
      dueDate: "Aug 30",
      timeEstimate: "15–30 mins",
      summary:
        "Take a moment to appreciate the people and places you’re leaving. It can make the transition feel more intentional and less abrupt.",
      steps: [
        "1. Choose a few meaningful spots. Think of places you’ll miss — a café, your neighborhood, your school, or a favorite street.",
        "2. Take photos or short videos. Capture small details that matter to you, not just the ‘pretty’ shots.",
        "3. Add a short note. For each place or person, write one sentence about what you’ll remember most.",
      ],
      socialInsights:
        "Most newcomers said that creating small ‘goodbye rituals’ helped them feel more grounded during the move. They often looked back at these photos when they felt homesick and said it reminded them why their decision to move was meaningful.",
      variant: "suggested" as const,
      rotation: 1 as const,
    },
  ],
  rightColumnCards: [
    {
      id: 7,
      goal: "Organize important logistics",
      title: "Prepare your important documents folder",
      dueDate: "Aug 28",
      timeEstimate: "20–40 mins",
      summary:
        "Having all your key documents in one place makes airport check-in, housing, and school or work onboarding much smoother.",
      steps: [
        "1. Gather documents. Collect your passport, visa documents, I-20 or DS-2019 (if applicable), admission or offer letters, and health or vaccination records.",
        "2. Create physical and digital copies. Scan or photograph each document and store them in a secure cloud folder, in addition to the physical copies.",
        "3. Use a simple folder system. Use one small folder or envelope for travel, and another for things you’ll only need after arrival, so nothing gets mixed up.",
      ],
      socialInsights:
        "Most newcomers said they didn’t realize how often they would be asked for the same documents in the first few weeks. Those who organized everything into one folder early felt less stressed and more confident in appointments and check-ins.",
      variant: "task" as const,
      rotation: 1 as const,
    },
    {
      id: 8,
      goal: "Set up life in the U.S.",
      title: "Prepare opening a U.S. bank account",
      dueDate: "Aug 30",
      timeEstimate: "30–45 mins",
      summary:
        "Thinking ahead about your bank setup makes it easier to pay rent, manage everyday expenses, and avoid extra fees.",
      steps: [
        "1. Check what documents you’ll need. Look up typical requirements like passport, I-20, visa, proof of address, or school enrollment letter.",
        "2. Compare a few banks. Read basic information on student or newcomer-friendly accounts, focusing on fees and ATM access near your campus or neighborhood.",
        "3. Make a simple plan. Decide which bank you’ll try first and note what you’ll bring so opening an account becomes a quick task after you arrive.",
      ],
      socialInsights:
        "Most students said they felt less overwhelmed when they had at least one ‘first choice’ bank in mind before arriving. Many also shared that understanding basic fees ahead of time helped them avoid surprise charges in their first months.",
      variant: "task" as const,
      rotation: -1 as const,
    },
  ],
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const answers = body.answers;

    if (!answers) {
      return new Response(JSON.stringify({ error: "Missing answers" }), {
        status: 400,
      });
    }

    const systemPrompt = `
You are Bri, an assistant that creates a personalized journey for a newcomer moving to the U.S.

You ALWAYS respond with a single valid JSON object and nothing else.
The JSON MUST have this shape:

{
  "leftColumnCards": ActionCard[],
  "rightColumnCards": ActionCard[]
}

Where each ActionCard has:

- id: number
- goal: string
- title: string
- dueDate: string
- timeEstimate: string
- summary: string // write more than 2 sentences
- steps: string[]
- socialInsights: string // write more than 3 sentences
- variant: "task" | "suggested"
- rotation: 1 | -1

Follow the tone and field rules described earlier, and tailor everything to the user.
`;

    const userPrompt = `
User profile (JSON):

${JSON.stringify(answers, null, 2)}

Create ONLY the journey JSON now.
`;

    let journey = fallbackJourney;

    try {
      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        max_tokens: 900,
        temperature: 0.7,
      });

      const raw = completion.choices[0].message?.content ?? "";
      console.log("RAW MODEL OUTPUT:", raw);

      const start = raw.indexOf("{");
      const end = raw.lastIndexOf("}");
      if (start !== -1 && end !== -1) {
        const jsonString = raw.slice(start, end + 1);
        const parsed = JSON.parse(jsonString);
        journey = parsed;
      } else {
        console.warn("No JSON object found in model output, using fallback.");
      }
    } catch (modelError) {
      console.error(
        "Error while calling OpenAI or parsing JSON, using fallback:",
        modelError
      );
    }

    return new Response(JSON.stringify(journey), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("API Error in generate-journey route:", err);
    // Even if something unexpected happens, still return fallback instead of 500
    return new Response(JSON.stringify(fallbackJourney), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
}