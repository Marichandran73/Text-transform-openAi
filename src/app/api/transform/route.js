import OpenAI from "openai";

function buildInstruction(mode, target, tone) {
  const base =
    "You are a helpful writing assistant. Be clear and concise. Responses must be easily reusable. Do not add extra commentary.";

  if (mode === "summarize") {
    return `${base} Summarize the given text into at least 5 bullet points.`;
  } else if (mode === "rewrite") {
    return `${base} Rewrite the given text in a ${tone || "simple"} tone while preserving the meaning.`;
  } else {
    return `${base} Translate the given statement to ${target}. Do not change any names or product mentions.`;
  }
}

export async function POST(req) {
  try {
    const { input, mode, target, tone } = await req.json();
    const cleanInput = input ? input.trim() : "";

    if (!cleanInput) {
      return Response.json({ error: "Input value required" }, { status: 400 });
    }
    console.log("process.env.OPENAI_API_KEY",process.env.OPENAI_API_KEY);
    

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const aiResponse = await client.responses.create({
      model: "gpt-5-nano",
      instructions: buildInstruction(mode, target, tone),
      input: cleanInput,
    });

    return Response.json({ output: aiResponse.output_text || "" });
  } catch (err) {
  console.error("FULL ERROR:", err);
  return Response.json(
    { error: err.message || "Server error" },
    { status: 500 }
  );
}
}
