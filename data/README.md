# FloodAware – Flood Awareness Dataset

## 1. Dataset Description

The `flood_faq.json` file is a custom dataset developed for the FloodAware chatbot. It provides flood awareness, preparation and safety information relevant to Malaysia.

The dataset supports two languages:
- Bahasa Melayu
- English

It contains 66 entries, including bilingual flood-related FAQ entries, emergency action guidance, greetings and thank-you responses.

## 2. Dataset Structure

Each JSON entry contains the following fields:

| Field | Description |
|---|---|
| `id` | Unique identifier for each entry |
| `keywords` | Keywords and phrases used to recognise user questions |
| `title` | Title displayed with the answer |
| `points` | List of information or safety instructions |
| `text` | Direct response for greetings and thank-you messages |

The chatbot uses the `keywords` field to identify relevant user questions and retrieves the corresponding answer.

## 3. Dataset Categories

The dataset covers the following flood awareness topics:

1. Heavy rain and causes of flash floods
2. Flood warning applications
3. Flood-risk areas
4. Emergency contacts (999)
5. Temporary Evacuation Centres (PPS)
6. Flood monitoring and river water levels
7. Rainfall observations and weather warnings
8. Emergency kits and important documents
9. Vehicle and pet safety
10. Children and older adults' safety
11. Electrical safety
12. Safe drinking water and food safety
13. Health precautions after floods
14. Evacuation procedures
15. Safety measures after floodwater recedes

## 4. Bilingual Support

The dataset provides separate English and Bahasa Melayu entries.

Examples:

| English | Bahasa Melayu |
|---|---|
| What can cause flash floods? | Apakah yang boleh menyebabkan banjir kilat? |
| What does PPS mean? | Apakah maksud PPS? |
| What should I pack in an emergency kit? | Apakah yang perlu dimasukkan ke dalam beg kecemasan? |

This allows the chatbot to recognise questions in both languages and return answers in the corresponding language.

## 5. Keyword Matching and Preprocessing

The chatbot uses keyword-based matching to identify the most relevant FAQ entry.

The preprocessing and matching process includes:

1. Convert user messages to lowercase.
2. Compare the message against the keywords stored in the dataset.
3. Use word-boundary matching for short keywords.
4. Allow prefix matching for longer keywords to support certain Malay word variations.
5. Count matching keywords and select the entry with the highest matching score.

The dataset also includes common informal expressions, abbreviations and spelling variations to improve intent recognition.

Examples:
- `banjir` and `banjr`
- `air dah naik` and `air dh naik`
- `rumah saya` and `rumah sy`
- `flooded` and `floded`
- `house` and `hous`

These variations help the chatbot recognise different ways users may type their questions.

## 6. Emergency Response Information

The dataset includes important flood safety instructions, such as:

- Move to higher and safer ground when floodwater rises.
- Avoid walking or driving through floodwater.
- Follow evacuation instructions from local authorities.
- Switch off the main electricity only when it is safe.
- Contact 999 if trapped, injured or facing immediate danger.

## 7. Data Sources

The flood awareness information was compiled and summarised using the following official Malaysian information sources, as referenced in the project's FAQ material:

- NADMA – National Disaster Management Agency.
- JPS – Department of Irrigation and Drainage (Public InfoBanjir).
- METMalaysia – Malaysian Meteorological Department.
- JKM – Department of Social Welfare (PPS and disaster information).

Additional references include:
- Public InfoBanjir: https://publicinfobanjir.water.gov.my/
- METMalaysia: https://www.met.gov.my/
- InfoBencana JKM: https://infobencanajkmv2.jkm.gov.my/

## 8. Dataset Limitations

- Keyword matching may not recognise every possible wording or spelling variation.
- Informal language and typos are recognised only when relevant variations are included in the dataset.
- The FAQ dataset does not independently provide live flood status or real-time river monitoring.
- Questions without a matching FAQ entry may be forwarded to the Google Gemini AI fallback, if configured.

## 9. Dataset Maintenance

The Domain Specialist is responsible for:
- Reviewing flood-related information.
- Adding new questions and relevant keywords.
- Improving bilingual answers.
- Identifying duplicate or overlapping keywords.
- Testing chatbot responses for accuracy and relevance.

The dataset should be updated carefully to maintain compatibility with the chatbot's existing JSON structure and keyword-matching implementation.