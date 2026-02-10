# NoteFlow – AI-Powered Note-Taking & Organization = Landing page

**NoteFlow** is a modern, intelligent note-taking application that leverages AI to help individuals and teams capture, organize, search, and act on their ideas effortlessly.

- **Smart Organization** — AI automatically categorizes and tags notes  
- **Contextual Reminders** — Get timely, context-aware notifications  
- **Voice-to-Text** — Dictate notes hands-free  
- **Intelligent Search** — Find anything using natural language & context  
- **Team Collaboration** — Real-time sharing & integrations  
- **Cross-device Sync** — Access your notes anywhere  



## ✨ Key Features

| Feature                  | Description                                                                 | Visual Preview |
|--------------------------|-----------------------------------------------------------------------------|----------------|
| **Smart Organization**   | AI-driven categorization, tagging & topic detection                         | ![Smart Org](https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Smart+Organization) |
| **Contextual Reminders** | Automatically detects tasks, deadlines and sends smart alerts              | ![Reminders](https://via.placeholder.com/600x400/ec4899/ffffff?text=Contextual+Reminders) |
| **Voice-to-Text**        | Real-time speech → organized text                                           | Microphone + waveform animation (coming soon) |
| **Intelligent Search**   | Semantic, context-aware search across all notes                             | Search bar preview |
| **Integrations**         | Google Drive, OneDrive, Slack, Trello, Evernote import & more              | Integration icons |
| **Team Collaboration**   | Real-time editing, comments, task assignment                                | Multi-user view |

*(The actual images are imported from `../assets/graphics/` and `../assets/headshots/` in the codebase.)*

## 🏆 Trusted by teams at

<div align="center">
  <img src="https://via.placeholder.com/140x60?text=Netflix" alt="Netflix" />
  <img src="https://via.placeholder.com/140x60?text=Microsoft" alt="Microsoft" />
  <img src="https://via.placeholder.com/140x60?text=Amazon" alt="Amazon" />
  <img src="https://via.placeholder.com/140x60?text=Walmart" alt="Walmart" />
  <img src="https://via.placeholder.com/140x60?text=Visa" alt="Visa" />
  <!-- Add real logo imports in production -->
</div>

## Testimonials

> “NoteFlow has completely transformed the way I manage my work notes. The AI-powered organization makes it so easy to find what I need — even weeks later.”  
> — Emily Thompson, Senior Manager

> “The voice-to-text transcription is a game-changer for capturing ideas on the go.”  
> — Michael Carter, Product Designer

> “Contextual reminders have helped me stay on top of critical deadlines. Best tool I’ve found for staying organized.”  
> — Rachel Foster, Project Manager

*(Full list of 15+ testimonials available in the codebase — headshots included)*

## ❓ Frequently Asked Questions

### General
- **What is NoteFlow?**  
  AI-powered note-taking app for individuals and teams.

- **Can I use it for team collaboration?**  
  Yes — real-time sharing, tasks, comments, and progress tracking.

### Pricing
- **What plans are available?**  
  Free tier + premium plans with unlimited storage, advanced AI, teams features, etc.

- **Can I cancel anytime?**  
  Yes — upgrade, downgrade or cancel through account settings.

### Features
- **How does Smart Organization work?**  
  AI analyzes content and auto-categorizes / tags notes by topics & themes.

- **Can I dictate notes?**  
  Yes — high-accuracy voice-to-text transcription.

### Integrations
- **Which tools does it support?**  
  Google Drive, OneDrive, Slack, Trello, Evernote import, and more coming soon.

## Project Structure (Frontend Data)

Important data files are centralized in one module:

```text
src/data/index.js (or similar)
├── navigationLinks     → main nav items
├── reviews             → 5 rotating user avatars
├── logos               → company trust badges
├── frequentlyAskedQuestions  → grouped FAQ accordion data
├── testimonials        → detailed customer stories + ratings
├── footerCols          → footer link columns
└── features            → highlighted feature cards with imported images
