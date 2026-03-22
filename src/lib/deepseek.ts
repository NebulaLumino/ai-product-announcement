import OpenAI from "openai";
const deepseek = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });

export async function generateProductAnnouncement(params: {
  productName: string; whatsNew: string; keyBenefits: string; targetAudience: string; launchDate: string; cta: string;
}): Promise<string> {
  const prompt = `You are an expert product marketing manager. Generate a complete multi-channel product announcement package for:

**Product Name:** ${params.productName}
**What's New:** ${params.whatsNew}
**Key Benefits:** ${params.keyBenefits}
**Target Audience:** ${params.targetAudience}
**Launch Date:** ${params.launchDate}
**CTA:** ${params.cta}

Generate announcements for all channels:
1. **Launch Email** — compelling subject line, preview text, body with benefits, CTA button
2. **In-App Notification** — short push notification copy (under 50 chars title, 100 chars body)
3. **Twitter/X Post** — punchy 280-char announcement with 1-2 relevant hashtags
4. **LinkedIn Post** — professional announcement, 150-200 words, professional tone
5. **Instagram Caption** — visual-first copy, emojis, hashtags
6. **Press Release** — formal PR announcement format for media
7. **Changelog Entry** — developer/user-friendly release note format

Format as clean markdown with ## headers. Make each channel's copy distinct and platform-native.`;

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat", messages: [{ role: "user", content: prompt }],
    temperature: 0.7, max_tokens: 3000,
  });
  return response.choices[0].message.content ?? "No output generated.";
}
