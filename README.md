# Priyanshu Singh — Portfolio

Personal portfolio for the **AWS Student Builder Challenge**, in an Indian pop-art style.
Next.js (static export), React and Tailwind, in `site/`. No backend. Hosted on AWS Amplify Hosting.

## Highlights
- **Try to break my agent**: an in-browser miniature of a multi-agent support pipeline (guardrails, ownership checks, human approval).
- **Lattu hub**: a spinning top with the sections orbiting it. Flick it to spin it faster.
- About and Skills make an entrance as you scroll to them; a marigold trail follows the cursor.
- Every animation is switched off under reduced motion.

## Run locally
```bash
cd site
npm install
npm run dev
# open http://localhost:3000
```

## Deploy (AWS Amplify Hosting)
`amplify.yml` builds `site/` and serves the static export in `site/out`. Each push to `main` redeploys.

## Structure
```
amplify.yml               Amplify build settings
site/app/page.tsx         page markup and content
site/app/globals.css      theme, motifs and animations
site/components/          LattuHub, AgentDemo, motifs, motion/ (PopIn, CountUp, MarigoldTrail)
docs/superpowers/         design notes and plans
```
