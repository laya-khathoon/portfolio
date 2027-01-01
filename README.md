# Laya Khathoon | Portfolio

My personal portfolio as a Computer Science student, sharing the machine learning and AI projects I am building, my technical interests and my internships.

**[View portfolio](https://laya-khathoon.github.io/portfolio/)**

## Overview

The current portfolio is a set of static pages (home, about, achievements,
gallery, contact) with a cream-and-dark colour palette, large typography and
navigation links to Work, Hackathons, Learning, Expertise, About and Connect.
Every page is plain HTML with one stylesheet and one script, so it opens from
the filesystem or GitHub Pages with no build step.

### Features

- `sitemap.xml` lists every page with a `lastmod` date, so a search engine can tell which pages changed.

- Project cards with descriptions, real live-app screenshots where available, and links to source code.
- A near-top Download Resume button with a current one-page PDF. The website copy omits phone number and location.
- Skills, dated internships, hackathon participation and learning milestones.
- Responsive layouts for smaller screens.
- Staged intro animations, scroll-reveal effects, a scrolling skills strip and hover effects.
- Reduced-motion support and visible keyboard-focus styles, plus a skip link on the homepage.
- Direct links to GitHub and LinkedIn.
- A contact page that points at those links instead of a form: there is no
  mailbox behind the site, and a form that cannot deliver a message would
  quietly lose it.

## Projects and milestones

The homepage separates deployed apps from in-progress builds:

- FirstJob Agent, PageSage, Customer Churn Prediction, Neural Network Studio and AgentForge have app and code links.
- Layalabs Forge Agent is a built VS Code coding-agent extension, submitted to Forge-a-thon (Round 1). It has a code link only, since it runs locally.
- AgentForge is a separate Python agent with 22 tools, a live hosted demo and 348 automated tests.
- Student Performance Analysis, MindScribe and the planned deepfake-audio work are listed under More Projects.
- Pharmacy Management System is a live Flask + MySQL group project (Vercel + TiDB Cloud) with app and code links.

Hackathons have their own section: Code for a Billion (submitted), Forge-a-thon (Round 1 submitted, no result announced yet), FOSSEE Winter Internship eSim screening task (submitted, results expected 28 November 2026), and KANZ AI Training Hackathon II (upcoming, seat confirmed for January 2027).

Learning separates the completed One Million Prompters course and the completed Walmart Advanced Software Engineering simulation on Forage from enrollment in YUVA AI for All. A simulation is not employment.

FirstJob Agent, PageSage and Customer Churn Prediction use cropped screenshots of their live app interfaces, captured without personal data. The Forge Agent uses a labelled text panel rather than a simulated screenshot. Free-hosted demos may sleep between visits.

## Built with

- HTML
- CSS
- Vanilla JavaScript

The current page keeps its styles and scripts inside `index.html`. It does not require a framework, package installation, build step or backend.

## Run locally

Clone the repository:

```bash
git clone https://github.com/laya-khathoon/portfolio.git
cd portfolio
```

Open `index.html` in a browser, or open the folder in VS Code and use Live Server.

## Deployment

The site is published with GitHub Pages from the `main` branch, root folder, at
https://laya-khathoon.github.io/portfolio/. HTTPS is enforced. Pushing to `main`
publishes; there is no build step and no workflow file, because every page is
plain HTML, CSS and JavaScript.

Two older branches are kept for reference: `redesign-preview` and
`backup-before-new-design`. Neither is published.

## Repository structure

```text
portfolio/
├── index.html          # Current single-page portfolio, styles and scripts
├── README.md
├── 1-firstjob-screen.webp      # Project screenshots used by the cards
├── 2-pagesage-screen.webp
├── 3-churn-screen.webp
├── 1-4-neuralnetwork-screen.webp
├── 5-agentforge-screen.webp
├── 4-Laya-Khathoon-V-Resume.pdf # The file the Download Resume button serves
├── about.html          # Earlier multi-page version
├── achievements.html   # Earlier multi-page version
├── gallery.html        # Earlier multi-page version
├── contact.html        # Earlier multi-page version
├── css/style.css       # Styles used by the earlier pages
├── js/script.js        # Scripts used by the earlier pages
└── assets/images/      # SVG assets used by the earlier pages
```

The earlier pages remain in the repository, but the current homepage navigates between sections of `index.html`.

## Accessibility

- `prefers-reduced-motion` is honoured: the intro, scroll-reveal and skills strip
  stop animating when the visitor asks for less motion.
- Keyboard focus is visible on links and buttons through `:focus-visible` styles.
- Each inner page starts with a skip link, so the first Tab goes past the menu
  and straight to the content.
- The page you are on is marked with `aria-current="page"` in the menu and
  underlined, so the menu says where you are instead of relying on memory.
- Jumping to a section leaves room above the heading for the sticky header
  (`scroll-margin-top`), so a heading never lands underneath it.
- Interactive elements carry `aria` labels, and every screenshot has alt text.
- Body text and headings keep a contrast ratio above 4.5:1 against their
  background.

## Customize

Edit `index.html` to update:

- Project names, descriptions, status labels and repository links.
- Skills, internships and About text.
- GitHub and LinkedIn links in the Connect section.
- Colours and layout in the inline `<style>` block.
- Animations in the CSS and the inline script near the end of the file.

The current Connect section links to social profiles; it does not contain a contact form. The older `contact.html` form has no message-delivery backend.

When a project is redeployed to a new address, update the link in the card and in
the matching `README.md` section so the two do not disagree.
