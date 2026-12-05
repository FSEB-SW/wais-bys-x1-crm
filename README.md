# Amanda's CRM

[Português](README.pt-BR.md)

A small CRM for a small real estate office: five agents, one boss, and Amanda, the sales assistant who hands out the leads and chases every call back.

> **Teaching version. Do not use with real data.** Every name, phone number and listing here is fictional.

## What it does

- **Pipeline**: leads by stage, from new to closed.
- **Leads**: search, filter by stage, see who owns each lead and when it was last contacted.
- **New lead** and **lead detail**: contact data, stage, notes, linked listing and reminders.
- **Listings**: the office's listings, with status and how many leads are interested.
- **Reminders**: every visit and every call back, grouped by day.
- English and Portuguese interface.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## What this version does not have yet

This is the version that "works on my laptop". It runs on one computer, and that is all. Three things are missing before a team can use it:

1. **Where the code lives**: version history and changes reviewed before they go in.
2. **Where it runs**: a server, so the agents open it on their phones.
3. **Who gets in**: a real login, so each agent sees only her own leads. Today, the "I am" menu is just a menu: anyone picks anyone, and everyone sees everything.

## Course and videos

This repository is the running example of the Win the AI Shift course and channel. Each lesson that changes the CRM gets a tag here, frozen after the lesson is reviewed, so you can compare one step with the next.

| # | Tag | Lesson | What the CRM gets | Status |
|---|---|---|---|---|
| 1 | `m1-a4` | M1.4 · Run Amanda's CRM on your computer | v0, this version | Draft (`rascunho-m1-a4`) |
| 2 | `m1-a6` | M1.5 and M1.6 · One page before any code | Spec and project memory | Coming |
| 3 | `m2-*` | M2 · Wall 1: keep your code safe | GitHub, branches, pull requests | Coming |
| 4 | `m3-*` | M3 · The AI that doesn't forget | Structured memory, pipeline by PR | Coming |
| 5 | `m4-*` | M4 · Wall 2: put it on a server | Test and live versions, roll back | Coming |
| 6 | `m5-*` | M5 · Wall 3: login and permissions | Each agent sees only her own leads | Coming |
| 7 | `m6-*` | M6 · Quality you can audit | Tests and automatic review | Coming |

Video 1, "She Built a CRM With Claude Code in a Weekend. Then Hit 3 Walls": [wintheaishift.com/v/v1](https://wintheaishift.com/v/v1) (English) and [wintheaishift.com/pt/v/v1](https://wintheaishift.com/pt/v/v1) (Portuguese), with the free PDF "The 3-wall checklist".

## License

Code under the [MIT license](LICENSE). The Win the AI Shift name and brand are not covered by it: see [TRADEMARKS.md](TRADEMARKS.md).

Win the AI Shift™ · by FESB
