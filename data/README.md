# FloodAware – Flood Awareness Dataset

## 1. Dataset Description

The `flood_faq.json` file is a custom dataset developed for the FloodAware chatbot. It provides flood awareness, preparation and safety information relevant to Malaysia.

The final dataset uses English as its only supported language, as agreed by the project team.

The dataset contains 35 FAQ entries covering flood-related questions, emergency safety guidance, greetings and thank-you responses.

It also includes common English spelling mistakes, informal expressions and alternative question variations to improve keyword recognition.

## 2. Dataset Structure

Each JSON entry contains the following fields:

| Field | Description |
|---|---|
| `id` | Unique identifier for each FAQ entry |
| `keywords` | Keywords and phrases used to recognise user questions |
| `title` | Title displayed with the answer |
| `points` | List of information or safety instructions |
| `text` | Direct response for greetings and thank-you messages |

The chatbot uses the `keywords` field to identify relevant user questions and retrieves the corresponding answer.

## 3. Dataset Categories

The dataset covers the following flood awareness topics:

1. Heavy rain and causes of flash floods.
2. Flood warning applications.
3. Flood-risk areas.
4. Emergency contacts (999).
5. Temporary Evacuation Centres (PPS).
6. Flood monitoring and river water levels.
7. Rainfall observations and weather warnings.
8. Emergency kits and important documents.
9. Vehicle and pet safety.
10. Children and older adults' safety.
11. Electrical safety.
12. Safe drinking water and food safety.
13. Health precautions after floods.
14. Evacuation procedures.
15. Safety measures after floodwater recedes.

## 4. English Language Support

The final dataset uses English for both user queries and chatbot FAQ responses.

The dataset includes different question structures and informal English expressions to improve recognition.

Examples:

| Standard Question | Alternative Expression |
|---|---|
| What should I do? | What shud I do? |
| My house might get flooded. | My hous might get floded. |
| What should I pack? | What stuff do I need? |
| What does PPS mean? | What's PPS? |
| Can I go home? | Can I go back home now? |

These variations help the chatbot recognise different ways users may express the same flood-related question.

## 5. Keyword Matching and Preprocessing

The chatbot uses keyword-based matching to identify the most relevant FAQ entry.

The matching process includes:

1. Convert user messages to lowercase.
2. Compare the message against keywords stored in the dataset.
3. Use whole-word matching for short keywords.
4. Allow prefix matching for longer keywords.
5. Count matching keywords for each FAQ entry.
6. Select the entry with the highest matching score.
7. Return a fallback response when no FAQ keyword matches.

The dataset includes common informal expressions, abbreviations and spelling variations.

Examples:

- `flooded` and `floded`
- `house` and `hous`
- `should` and `shud`
- `thank you` and `thx`
- `what should I do` and `what shud I do`

These variations improve the chatbot's ability to recognise informal English queries.

## 6. Emergency Response Information

The dataset includes important flood safety instructions, such as:

- Move to higher and safer ground when floodwater rises.
- Avoid walking or driving through floodwater.
- Follow evacuation instructions from local authorities.
- Switch off the main electricity only when it is safe.
- Contact 999 if trapped, injured or facing immediate danger.

## 7. Data Sources

Flood awareness information is compiled and summarised using Malaysian official information sources:

- NADMA – National Disaster Management Agency.
- JPS – Department of Irrigation and Drainage.
- METMalaysia – Malaysian Meteorological Department.
- JKM – Department of Social Welfare.

Official information portals:

- Public InfoBanjir: https://publicinfobanjir.water.gov.my/
- METMalaysia: https://www.met.gov.my/
- InfoBencana JKM: https://infobencanajkmv2.jkm.gov.my/

## 8. Dataset Limitations

The dataset has several limitations:

- Keyword matching may not recognise every possible question variation.
- Informal expressions and spelling mistakes are recognised only when relevant keywords are included.
- Questions without a matching FAQ entry may receive a generic fallback response or be forwarded to the Google Gemini AI fallback, if configured.
- The dataset does not independently provide live flood conditions or real-time river monitoring information.
- The chatbot's responses depend on the accuracy and coverage of the available FAQ entries.

## 9. Dataset Maintenance

The Domain Specialist is responsible for:

- Reviewing flood-related information.
- Maintaining accurate FAQ answers.
- Adding relevant questions and English keyword variations.
- Including common spelling mistakes and informal expressions.
- Identifying duplicate or overlapping keywords.
- Testing chatbot responses for accuracy and relevance.
- Documenting successful and unsuccessful chatbot interactions.

The dataset should be updated carefully to maintain compatibility with the chatbot's existing JSON structure and keyword-matching implementation.

## 10. Conclusion

The FloodAware dataset provides English-language flood awareness, preparation and safety information for users in Malaysia.

By including common English spelling mistakes, informal expressions and alternative question variations, the dataset aims to improve the chatbot's ability to recognise different user queries.

Continuous dataset maintenance and chatbot testing are necessary to improve response accuracy, relevance and reliability.