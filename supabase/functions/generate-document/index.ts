import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// ✅ Complaint Formatter
function generateComplaint(data: any) {
  const today = new Date(data.date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return `
To  
${data.otherPartyName || "The Manager"}  
${data.otherPartyAddress || "[Company Address]"}  

Date: ${today}  

Subject: ${data.subject || "Complaint regarding issue"}  

Respected Sir/Madam,  

I, ${data.partyName}, residing at ${data.partyAddress || "[Your Address]"}, would like to bring to your attention that ${data.details}.  

Despite my previous requests, the issue remains unresolved. This has caused me significant inconvenience and hardship.  

I kindly request you to take immediate action to resolve this matter at the earliest.  

If the issue is not addressed promptly, I may be compelled to take appropriate legal action.  

Thanking you.  

Yours sincerely,  
${data.partyName}  
${data.partyAddress || ""}
`;
}

serve(async (req) => {
  // ✅ Handle CORS
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { documentType, formData } = body;

    let document = "";

    // ✅ Route based on type
    if (documentType === "complaint") {
      document = generateComplaint(formData);
    } else {
      document = `
--- ${documentType.toUpperCase()} DOCUMENT ---

Name: ${formData.partyName}
Address: ${formData.partyAddress}

Details:
${formData.details}

Date: ${formData.date}
      `;
    }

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
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});