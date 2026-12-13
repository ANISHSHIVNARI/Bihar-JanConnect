# Bihar JanConnect

**An independent prototype exploring a citizen-first grievance and public-service assistant for Bihar.**

Bihar JanConnect helps a citizen organise a public-service concern, see a likely issue category and department, and prepare a clear complaint draft in English or Hindi.

> **Important:** This is an independent learning prototype. It is not an official Government of Bihar portal, is not endorsed by any government department, and does not submit complaints to government systems. Department suggestions are illustrative and must be verified.

## Current prototype

- Responsive citizen-facing interface
- English and Hindi complaint-draft output
- Issue categories for water, roads, electricity, education, health, pensions, and ration/PDS
- Rule-based suggested department
- Copyable complaint draft
- Privacy reminders and clear prototype disclaimers

## Run locally

No build tools are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Select a category, describe a sample issue, and generate a draft.

## Project structure

- `index.html` — page structure and form
- `styles.css` — responsive visual design
- `app.js` — client-side demo logic

## Current limitations

- No AI model or external API is connected; suggestions use simple browser-side rules.
- No user accounts, database, complaint submission, or real tracking.
- The department mapping is indicative, not authoritative.
- The optional contact field is not transmitted or stored by this static demo.

## Responsible development principles

- Do not collect Aadhaar numbers, bank details, passwords, or unnecessary personal data.
- Obtain consent before processing personal information.
- Verify official department names, jurisdiction, and grievance channels before publishing referrals.
- Use only authorised APIs and integrations for any future government-system connection.
- Provide accessible Hindi and English content and a clear route for people who need assistance.

## Roadmap

1. Validate categories and department mapping against authoritative Bihar government sources.
2. Conduct usability testing with citizens in different districts.
3. Add accessible form validation and automated tests.
4. Design a secure backend only after defining consent, retention, security, and data-governance requirements.
5. Explore authorised grievance-system integration; never imply that a prototype submission is an official complaint.

## License

To be decided before public reuse or contributions.
