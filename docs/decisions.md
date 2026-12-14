# Decisions

One line per decision, with the reason why. To change a decision, open a pull request that edits this file first.

1. Login from a proven library, never homemade. Why: a homemade login is the easiest door to break, and a proven library has already been attacked and fixed by thousands of people.
2. Keys never in the code. Why: the code goes to GitHub and runs in the browser, so anyone who reads it can copy the key and run up the office's bill; keys live in environment variables, in a `.env` file that Git ignores.
3. Each agent sees only her own leads. Why: leads are each agent's income and the clients' personal data; if one agent sees another's leads, clients get called twice and the office loses their trust.

This prototype has no login yet (see "Limits of this version" in `CLAUDE.md`). Decisions 1 and 3 apply from the first change that touches login or access, and no change may make them harder to apply.
