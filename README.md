# ☕ Java Interview Prep

An interactive website with the most-asked Java interview questions for Indian service-based companies (TCS, Infosys, Wipro, Accenture, Cognizant, HCL, Tech Mahindra).

**Live site:** https://madmaxxffx.github.io/java-interview-prep/

## Features
- 74 questions across 12 sections with detailed answers and code examples
- Live search and topic filters
- "Mark as mastered" progress tracking (saved in browser localStorage)
- MUST-PREP badges on the most frequently asked questions
- Company-wise focus areas and interview process guide
- Must-write coding programs (Fibonacci, primes, sorting, patterns, etc.)

## Running locally
Just serve the folder with any static server:

```sh
python3 -m http.server 8090
```

Then open http://localhost:8090

## Structure
- `index.html` — app shell
- `styles.css` — styling
- `app.js` — rendering, search, progress logic
- `data-1.js` … `data-7.js` — question bank content (one or more sections per file)