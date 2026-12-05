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

## License

Code under the [MIT license](LICENSE). The Win the AI Shift name and brand are not covered by it: see [TRADEMARKS.md](TRADEMARKS.md).

Win the AI Shift™ · by FESB
