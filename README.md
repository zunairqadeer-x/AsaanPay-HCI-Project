# Asaan Pay — HCI Semester Project

**"Sending money should be hard to get wrong, and easy to undo."**

A better version of everyday mobile money transfer in Pakistan — the
famous task people do in apps like JazzCash and Easypaisa — rebuilt
around HCI principles. A student project for the HCI course, GCU
Lahore. Student: Zunair Qadeer, 0050-BS-SP-CS-24 (CSA2). Teacher:
Ma'am Iqra Yousaf.

## Demo only — read this first

Asaan Pay is an independent redesign **concept**. It is not JazzCash,
not Easypaisa, not affiliated with any company, and it copies no
branding, logo or real app screen. No claim is made about any
company's current app. All accounts, names, balances and fees are
demo data. **No real money moves anywhere.** The demo balance and
history live in the visitor's own browser (localStorage) only.

## The idea in one paragraph

One wrong digit sends money to the wrong account; the wrong bill
option gets picked; once sent, it feels final. Asaan Pay designs
those failures out: the recipient's name appears before anything
moves, the amount is shown in figures and in words, one plain
sentence states exactly what is about to happen, bill types are
named in words before any number is typed, and after sending there
is a visible 30-second undo window with a receipt. Slips and
mistakes — the Lecture 3 distinction — each get a different fix,
and the Principles Map screen names the source of every fix.

## Run it

Static site, no build step, no backend:

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

Or open `index.html` in any browser. Demo numbers (the only ones
the demo recognises): `0301 2345 678` — Ahmed Raza;
`0321 7654 321` — Fatima Khan; `0333 1112 233` — Bilal Ahmed.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home: demo balance, quick actions, display settings, demo numbers |
| `send.html` | Send Money, Step 1: number + amount, live name check and amount in words |
| `confirm.html` | Step 2: one-sentence check, press-and-hold + keyboard confirm |
| `done.html` | Step 3: receipt + 30-second undo window (simulated proposal) |
| `bills.html` | Pay a bill: bill types named in words, same check flow |
| `history.html` | History with All / Send / Bill / Undone filters, example rows marked EXAMPLE |
| `principles.html` | Principles Map: classic (slides/book) and current practice, labelled separately |
| `methods.html` | Users, personas, scenarios, methods, evaluation, limits, sources |
| `assets/css/style.css` | All styling: redesigned fintech design system (gradient balance card, quick-action tiles, phone bottom bar, step pills), 44px+ targets, high-contrast and large-text modes |
| `assets/js/app.js` | Demo data, amount in words, balance/history, Urdu + display toggles, header/menu, bottom bar, balance hide/show |
| `assets/js/` | (single script file; page logic lives in each page, commented) |

## Principles (short version)

Classic — course slides and Dix et al.: slips vs mistakes, the four
slip-prevention methods, Norman's gulfs, recognition over recall,
consistency, emotion/affect, the four navigation questions, layout
tools and the greyscale test, Lecture 22 patterns, Book Ch. 7
(learnability, flexibility, robustness) and Ch. 10 (universal
design). Current practice, labelled as such: fee transparency, undo,
progressive disclosure, WCAG 2.2 AA, localisation, no dark patterns.
Full mapping: `principles.html` and the project report.

## Limits

Undo is a simulated design proposal (a real undo needs the
provider's system). Urdu covers menu and main headings only.
No audit of any company's app was performed. No user testing was
run; the report says so. Lecture 4 was never sent, so nothing
from it is used.

## Deploy

Deployed on Vercel from this repository (static site, no build
command). See the project report and the code-details document for
the live link, the deployment steps as run, and the verification
checks.
