import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "*",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // ✅ SAFE BODY READ (NO JSON ERROR EVER)
    const rawBody = await req.text();

    if (!rawBody) {
      return new Response(
        JSON.stringify({ error: "Empty request body" }),
        { status: 400, headers: corsHeaders }
      );
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON" }),
        { status: 400, headers: corsHeaders }
      );
    }

    const { documentType, formData } = body;

    if (!documentType || !formData) {
      return new Response(
        JSON.stringify({ error: "Missing fields" }),
        { status: 400, headers: corsHeaders }
      );
    }

    const openaiKey = Deno.env.get("OPENAI_API_KEY");

    if (!openaiKey) {
      return new Response(
        JSON.stringify({ error: "Missing OpenAI key" }),
        { status: 500, headers: corsHeaders }
      );
    }

    const prompt = `
Generate a professional legal ${documentType} using:

${JSON.stringify(formData, null, 2)}
`;

    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openaiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a legal expert." },
          { role: "user", content: prompt },
        ],
      }),
    });

    const data = await aiRes.json();

    console.log("AI RESPONSE:", data);

    const document =
      data.choices?.[0]?.message?.content || "No document generated";

    return new Response(
      JSON.stringify({ document }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: corsHeaders }
    );
  }
});