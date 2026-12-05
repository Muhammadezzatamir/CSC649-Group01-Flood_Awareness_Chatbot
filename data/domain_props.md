# FloodAware – Domain-Specific Prompt Design

## 1. Introduction

This document describes the domain-specific prompt design and rules for FloodAware, a flood awareness chatbot developed to provide flood preparation, safety and recovery information relevant to Malaysia.

The chatbot uses a custom flood FAQ dataset and Google Gemini AI as a fallback when no suitable FAQ answer is found.

## 2. Objectives of the Domain Prompt

The domain prompt is designed to achieve the following objectives:

1. **Domain Restriction:** Answer questions related to floods and disaster awareness, including preparation, emergency safety, evacuation centres (PPS), health precautions and flood recovery.

2. **Bilingual Communication:** Support Bahasa Melayu and English. Respond in the same language as the user's question whenever possible.

3. **Emergency Safety:** Prioritise user safety and remind users to contact 999 when facing life-threatening emergencies.

4. **Reliable Information:** Avoid inventing emergency telephone numbers, addresses, official announcements or statistics.

5. **Clear Responses:** Provide concise, practical and easy-to-understand information using bullet points where appropriate.

## 3. Domain Scope

FloodAware focuses on the following topics:

- Flood preparation and emergency planning.
- Flood warning signs and heavy rainfall.
- Actions to take during flooding.
- Emergency kits and important documents.
- Temporary Evacuation Centres (PPS).
- Emergency contacts and relevant Malaysian agencies.
- Safety of children, older adults and pets.
- Safe drinking water and food hygiene.
- Health precautions after flooding.
- Post-flood recovery and electrical safety.

## 4. System Prompt Rules

The following rules guide the AI fallback:

- Only answer questions related to floods and disaster awareness.
- Politely reject unrelated questions and redirect users to flood safety topics.
- Respond in Bahasa Melayu or English according to the user's language.
- Keep responses concise and practical, with a target of approximately 150 words.
- Use bullet points when they improve readability.
- Remind users to call 999 in life-threatening emergencies.
- Do not fabricate information.
- Direct users to official Malaysian information sources when necessary.

## 5. Malaysian Official Information Sources

FloodAware uses the following sources as references for flood awareness information:

| Agency | Main Information |
|---|---|
| NADMA | National disaster management |
| JPS | River water levels and flood monitoring |
| METMalaysia | Weather and heavy rain warnings |
| JKM | Temporary Evacuation Centres (PPS) and disaster information |

Useful official portals:

- Public InfoBanjir: https://publicinfobanjir.water.gov.my/
- METMalaysia: https://www.met.gov.my/
- InfoBencana JKM: https://infobencanajkmv2.jkm.gov.my/

## 6. Example Expected Responses

### Example 1: Flood Emergency

**User:** What should I do if floodwater is rising?

**Expected response:**
- Move immediately to higher and safer ground.
- Do not walk or drive through floodwater.
- Follow evacuation instructions from authorities.
- Contact 999 if trapped, injured or in immediate danger.

### Example 2: PPS Information

**User:** Apakah maksud PPS?

**Expected response:**

PPS bermaksud Pusat Pemindahan Sementara, iaitu tempat perlindungan sementara untuk mangsa yang terjejas akibat bencana.

### Example 3: Out-of-Domain Question

**User:** Give me a nasi lemak recipe.

**Expected response:**

Sorry, I can only assist with flood awareness, preparation and safety information. You may ask me about flood emergency procedures or safety precautions.

## 7. Safety and Limitations

- The chatbot does not independently verify real-time flood conditions.
- Users should check official portals for current flood warnings and river water levels.
- AI-generated answers may require verification against official sources.
- Users must follow instructions from emergency authorities.
- The chatbot is an informational tool and does not replace emergency services.

## 8. Domain Specialist Responsibilities

The Domain Specialist is responsible for:

- Maintaining flood-related knowledge.
- Improving bilingual domain-specific prompts.
- Reviewing the accuracy of FAQ answers.
- Adding relevant keywords and question variations.
- Identifying incorrect or irrelevant chatbot responses.
- Preparing sample interactions and test cases.
- Validating chatbot performance through actual testing.

## 9. Conclusion

The domain-specific prompt design helps FloodAware provide relevant, clear and safety-focused flood awareness information for Malaysian users. Combining domain restrictions, bilingual communication and emergency safety rules supports more reliable chatbot responses.