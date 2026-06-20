import os
import json
import random
import logging
from typing import Dict, Any, List
import google.generativeai as genai

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def clean_json_response(text: str) -> str:
    """
    Cleans markdown formatting from the LLM output to extract raw JSON.
    """
    text = text.strip()
    if text.startswith("```json"):
        text = text[7:]
    if text.endswith("```"):
        text = text[:-3]
    return text.strip()

class ContentRepurposer:
    def __init__(self, api_key: str = None):
        self.api_key = api_key or os.getenv("GEMINI_API_KEY")
        self.model = None
        if self.api_key:
            try:
                genai.configure(api_key=self.api_key)
                # gemini-1.5-flash: faster and cheaper than 2.5-flash for structured JSON tasks
                self.model = genai.GenerativeModel(
                    model_name='gemini-1.5-flash',
                    generation_config=genai.types.GenerationConfig(
                        temperature=0.7,        # balanced creativity vs. consistency
                        max_output_tokens=4096, # cap output to prevent Gemini over-generating
                    )
                )
                logger.info("Gemini API successfully configured (gemini-1.5-flash).")
            except Exception as e:
                logger.error(f"Failed to configure Gemini API: {e}")

    def repurpose(self, title: str, text: str, source_type: str, tone: str) -> List[Dict[str, Any]]:
        """
        Repurposes source content into multiple assets.
        Falls back to mock generation if Gemini is not configured or fails.
        """
        if self.model:
            try:
                return self._repurpose_with_gemini(title, text, source_type, tone)
            except Exception as e:
                logger.error(f"Gemini generation failed: {e}. Falling back to mock generator.")
                return self._repurpose_with_mock(title, text, source_type, tone)
        else:
            logger.info("No Gemini API key configured. Generating mock high-fidelity assets.")
            return self._repurpose_with_mock(title, text, source_type, tone)

    def _repurpose_with_gemini(self, title: str, text: str, source_type: str, tone: str) -> List[Dict[str, Any]]:
        prompt = f"""
        You are an elite Content Repurposing Engine AI.
        You take a piece of source content and transform it into 5 optimized assets for different channels:
        1. LinkedIn Post
        2. X (Twitter) Thread
        3. Instagram Reels Script
        4. Newsletter
        5. Blog Outline

        Source Title: {title}
        Source Type: {source_type}
        Target Tone: {tone}
        Source Content:
        \"\"\"{text}\"\"\"

        For EACH of the 5 platforms, you must generate:
        1. The repurposed content (customized to the platform rules: X is a thread of numbered posts, Reels includes visual/audio cues, LinkedIn uses professional hooks and line breaks, Newsletter is personal and editorial, Blog Outline has hierarchical headers).
        2. A Virality Score (0 to 100) and a breakdown of why this score was given (based on hook strength, readability, trend alignment, shares potential).
        3. Monetization Guidance (sponsorship placement ideas, product mentions, or revenue paths tailored to the content).

        You must return the result as a single, valid JSON object with the keys: "linkedin", "twitter", "instagram", "newsletter", "blog_outline".
        Each key should map to an object with:
        - "content": "The actual generated text content"
        - "virality_score": integer (e.g. 85)
        - "virality_breakdown": {{
             "hook": integer,
             "readability": integer,
             "trend_alignment": integer,
             "shares_potential": integer,
             "reasons": ["reason 1", "reason 2"]
          }}
        - "monetization_guidance": {{
             "sponsorship_idea": "Sponsorship placement idea",
             "product_mention": "How to naturally mention a product/service",
             "revenue_paths": ["path 1", "path 2"]
          }}

        Return ONLY raw JSON. Do not include markdown code block formatting (like ```json). Just the raw JSON.
        """
        
        response = self.model.generate_content(prompt)
        cleaned_text = clean_json_response(response.text)
        data = json.loads(cleaned_text)
        
        assets = []
        platforms = ["linkedin", "twitter", "instagram", "newsletter", "blog_outline"]
        for p in platforms:
            if p in data:
                assets.append({
                    "platform": p,
                    "content_text": data[p]["content"],
                    "virality_score": data[p]["virality_score"],
                    "virality_breakdown": data[p]["virality_breakdown"],
                    "monetization_guidance": data[p]["monetization_guidance"]
                })
        return assets

    def _repurpose_with_mock(self, title: str, text: str, source_type: str, tone: str) -> List[Dict[str, Any]]:
        # High-fidelity fallback logic. Parses key sentences from input to make it feel extremely customized.
        sentences = [s.strip() for s in text.replace("\n", " ").split(".") if len(s.strip()) > 15]
        if not sentences:
            sentences = ["This source content provides deep insights on the topic.",
                         "Maximizing reach and efficiency is essential for modern content creators.",
                         "Leveraging AI helps optimize workflow and content repurposing."]
        
        key_point_1 = sentences[0]
        key_point_2 = sentences[1] if len(sentences) > 1 else sentences[0]
        key_point_3 = sentences[2] if len(sentences) > 2 else sentences[0]
        key_point_4 = sentences[3] if len(sentences) > 3 else sentences[0]

        # 1. LinkedIn Post
        li_content = f"""🚀 **Repurposing: The Secret Weapon for Creators** 🚀

Ever feel like you are on a content treadmill? Running fast but staying in the same place?

Here is a major insight from our latest piece: *"{title}"*

Key takeaways:
• **Strategic Shift**: {key_point_1}
• **Efficiency Focus**: {key_point_2}
• **Scale**: {key_point_3}

Why re-create when you can repurpose? 🔄

What is your biggest blocker when adapting content for multiple channels? Let's discuss in the comments!

#ContentStrategy #Marketing #Creators #ContentRepurposing #TriNova"""

        # 2. X Thread
        tw_content = f"""1/ Content creation is broken. Creators spend ~70% of their time reshaping content for different platforms.

Let's dissect the core insights from: "{title}" 🧵👇

2/ First up: {key_point_1}

Without a clear strategy, your messaging gets diluted. 

3/ Secondly: {key_point_2}

The solution isn't working harder. It's building a smarter distribution engine.

4/ Another major takeaway: {key_point_3}

One source. Ten outputs. Infinite leverage.

5/ Finally: {key_point_4}

Adapt the tone. Tailor the length. Win the channel. 

If you found this thread helpful, RT the first tweet and follow for more hacks! 🔄"""

        # 3. Instagram Reels Script
        ig_content = f"""[VISUAL CUE: Host looking stressed at a laptop screen, holding hands to their face. Pop-up text: '70% OF CREATOR TIME WASTED!']
[AUDIO CUE: Tense, dramatic synth beat begins]

HOST: "Did you know that typical creators manage five different platforms, but lose up to eighty percent of their reach just because they aren't adapting the format?"

[VISUAL CUE: Quick cut to the host smiling, holding a phone showing dynamic dashboards]
[AUDIO CUE: Upbeat, energetic transition music]

HOST: "Here is the cheat code from '{title}':"

HOST: "Point one: {key_point_1[:60]}..."
HOST: "Point two: {key_point_2[:60]}..."

[VISUAL CUE: Text on screen: 'WORK SMARTER, NOT HARDER']

HOST: "Stop starting from scratch. Grab our Content Repurposing Guide in the bio!"

[AUDIO CUE: Music fades out with a chime]"""

        # 4. Newsletter
        nl_content = f"""Subject: Reclaiming 80% of your creative time (Inside: {title})

Hey Creator,

We’ve all been there. You spend 10 hours researching, writing, and perfecting a masterpiece. You publish it. It does great.

But then comes the dread. You need to write a LinkedIn post. An X thread. An email. A script. 

Suddenly, your creative energy is drained by formatting chores.

In our latest discussion on "{title}", we broke down how to break this loop.

Here are the three pillars you need to know:
1. **Audience-Aware Adaptation**: You can't copy-paste. LinkedIn wants professional stories; X wants concise hooks.
2. **Virality Scoring**: Score your hooks before you publish. Focus your energy on high-potential assets.
3. **Monetization Alignment**: Build revenue paths into the content itself (e.g. sponsorship slots or product mentions).

As we discussed: "{key_point_1}"

If you want the full breakdown, read the outline below or jump into our dashboard to auto-generate these assets for yourself.

To your growth,
TriNova Team"""

        # 5. Blog Outline
        bo_content = f"""# Comprehensive Guide: Content Repurposing & Distribution

## Introduction
* The fragmentation problem: Why creators fail to scale.
* Core thesis of "{title}".

## Section 1: The Cost of Fragmented Distribution
* Time sinks: Why creators spend 70% of their time editing rather than creating.
* Tone, format, and platform overload.
* *Insight*: {key_point_1}

## Section 2: Building the Repurposing Pipeline
* Ingestion of raw blogs, outlines, and transcripts.
* Tone matching (Tone selected: {tone}).
* *Insight*: {key_point_2}

## Section 3: Measuring Asset Virality and Engagement
* Predictive hook scoring.
* Readability and sharing potential.
* *Insight*: {key_point_3}

## Section 4: Monetization Integration
* Placing sponsorships naturally in social copies.
* Standardized call-to-actions.

## Conclusion & Next Steps
* Action plan for implementation."""

        # Generate scores and breakdowns
        def make_breakdown(base):
            h = min(100, max(50, base + random.randint(-10, 10)))
            r = min(100, max(50, base + random.randint(-8, 12)))
            t = min(100, max(50, base + random.randint(-12, 8)))
            s = min(100, max(50, base + random.randint(-10, 10)))
            avg = int((h + r + t + s) / 4)
            return avg, {
                "hook": h,
                "readability": r,
                "trend_alignment": t,
                "shares_potential": s,
                "reasons": [
                    f"Strong initial hook matching {tone} guidelines.",
                    "High readability score with clear line breaks.",
                    f"Aligned with current trends in {source_type} topics.",
                    "Includes interactive call-to-action to maximize shares."
                ]
            }

        li_score, li_breakdown = make_breakdown(85)
        tw_score, tw_breakdown = make_breakdown(80)
        ig_score, ig_breakdown = make_breakdown(82)
        nl_score, nl_breakdown = make_breakdown(78)
        bo_score, bo_breakdown = make_breakdown(72)

        assets = [
            {
                "platform": "linkedin",
                "content_text": li_content,
                "virality_score": li_score,
                "virality_breakdown": li_breakdown,
                "monetization_guidance": {
                    "sponsorship_idea": f"Insert a 15-second sponsor shout-out for an AI tool or productivity SaaS in the midsection.",
                    "product_mention": "Link to your core course or tool as a solution to the 'content treadmill' problem.",
                    "revenue_paths": ["Newsletter Signups", "Consulting leads via DMs"]
                }
            },
            {
                "platform": "twitter",
                "content_text": tw_content,
                "virality_score": tw_score,
                "virality_breakdown": tw_breakdown,
                "monetization_guidance": {
                    "sponsorship_idea": "Place a sponsored link to a newsletter tool in the 4th tweet of the thread.",
                    "product_mention": "Mention your main repurposing service in the final tweet call-to-action.",
                    "revenue_paths": ["Affiliate commissions", "Gumroad digital product sales"]
                }
            },
            {
                "platform": "instagram",
                "content_text": ig_content,
                "virality_score": ig_score,
                "virality_breakdown": ig_breakdown,
                "monetization_guidance": {
                    "sponsorship_idea": "Visual overlay of sponsor logo during the 'work smarter' segment.",
                    "product_mention": "Verbal mention: 'Get my template link in the bio to save 10 hours this week.'",
                    "revenue_paths": ["Instagram subscriptions", "Brand deals"]
                }
            },
            {
                "platform": "newsletter",
                "content_text": nl_content,
                "virality_score": nl_score,
                "virality_breakdown": nl_breakdown,
                "monetization_guidance": {
                    "sponsorship_idea": "Dedicated header banner sponsor slot + 50-word native ad in the middle of email.",
                    "product_mention": "Promote your 'Creator Engine Pro' subscription tier.",
                    "revenue_paths": ["Paid newsletter sponsorships", "Premium subscribers"]
                }
            },
            {
                "platform": "blog_outline",
                "content_text": bo_content,
                "virality_score": bo_score,
                "virality_breakdown": bo_breakdown,
                "monetization_guidance": {
                    "sponsorship_idea": "Embed sponsored contextual text ads inside H2 sections.",
                    "product_mention": "Add a floating CTA banner promoting your SaaS widget.",
                    "revenue_paths": ["AdSense/Mediavine display ads", "Direct software sponsorships"]
                }
            }
        ]
        return assets
