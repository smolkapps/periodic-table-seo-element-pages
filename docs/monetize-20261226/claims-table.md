# Claims to check against the staged and live product

Check each claim against the staged build, not against this table's wording alone. Mark each row proven, unproven, or false.

| Claim | Where it would appear | Source to check |
|---|---|---|
| The site covers all 118 elements | Homepage, about, llms.txt | Count cells / element pages |
| No account is required | Homepage, about, privacy | Use the site without signing in |
| Study notes and quiz progress stay on the device | Homepage, about, privacy, study footer | Privacy page and Saved export |
| Printable worksheets exist | Homepage feature card, about, study practice | Open `/study/#/practice?worksheet=1` |
| Student worksheet pages print without answers; the answer key is separate | Worksheet view copy | Open worksheet, confirm answers hidden until Show answer key; Print student pages omits the key; Print with answer key starts the key on a later page |
| New Set keeps the worksheet open and advances the set | Worksheet view | Open worksheet, click New Set, confirm the worksheet stays and the URL still has worksheet=1 |
| Quizzes give answer explanations | Homepage, quiz | Answer one question |
| Electron shells and orbitals can be switched | Homepage, oxygen study view | Toggle Bohr / orbitals |
| Compare puts two or three elements side by side | Compare page | `/compare/?ids=iron,gold,oxygen` |
| The product is free | About page | About copy; no checkout button |
| Reference sources include IUPAC and NIST | Footer, element pages | Footer links and oxygen sources |
| The homepage video is Google DeepMind's demo, credited, with Tom Lehrer's song | Homepage | Video credit text and Play video |
| 23 language routes exist for the reference pages | Sitemap | `/es/` and hreflang |
| The study lab itself is the English study app | `/study/` | Study UI language |
| There is no paid classroom pack and no checkout | Whole site | Search for buy/price/Stripe |

Do not treat marketing drafts as proven until the live page matches them.
