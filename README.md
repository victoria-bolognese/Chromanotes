# 📝 ChromaNotes

ChromaNotes is a customizable and intuitive note-taking web application that empowers users to create, organize, and personalize their notes in a visually engaging workspace. Unlike traditional note-taking tools, ChromaNotes emphasizes **personalization**, **organization**, and **aesthetics**, giving users full control over how their workspace looks and feels.

---

## 🎯 Motivation

Existing note-taking applications such as Evernote, Notion, and OneNote focus heavily on functionality, but often lack full visual customization or hide personalization features behind paywalls. ChromaNotes fills this gap by allowing users to fully personalize their workspace — from color themes and fonts to folder organization and tagging systems.

The goal is to make note-taking not only efficient but also enjoyable, creative, and truly *yours*.

### What problem does it solve?

- **Lack of personalization** in existing note-taking apps  
- **Cluttered interfaces** that make organization difficult  
- **Paywalled features** for basic customization tools  

### Why it exists

We believe that productivity tools should adapt to the user — not the other way around. ChromaNotes empowers users to take notes in a workspace that reflects their personality and workflow.

---

## 💻 Installation

Follow these steps to run the ChromaNotes backend locally.

### 1. Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/en/) (v18+)
- [MongoDB](https://www.mongodb.com/)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/)

### 2. Clone the Repository

bash  
git clone git@github.com:EECS3311F25/project-chromanotes.git  
cd ChromaNotes/backend

### 3. Install Dependencies
npm install

### 4. Environment Variables

Create a .env file in the /backend directory with the following:

MONGO_URI=mongodb+srv://<your-mongodb-uri>  
PORT=5001

### 5. Start the Server
npm start

The backend will now be running at http://localhost:5001.

## 🧩 Tech Stack

Frontend: React (Vite)  
Backend: Node.js + Express  
Database: MongoDB (Mongoose ODM)  
Environment Management: dotenv  
Cross-Origin Support: CORS middleware  

## 🤝 Contribution

We welcome contributions! Please follow the steps below:

### Branching Strategy

We use a simple Git flow model:

main — stable, production-ready code

dev — main development branch

feature branches — new features (e.g., feature/note-tags, feature/user-auth)

bugfix branches — fixes to existing functionality (e.g., bugfix/save-error)

### Pull Request Process

Fork the repository

Create a new branch for your feature

Commit your changes with clear messages

Push your branch and open a Pull Request (PR)

Request at least one team member for review

### Issue Tracking

We use GitHub Issues to report bugs and suggest enhancements. Please include:

Clear description of the problem

Steps to reproduce

Expected vs actual behavior

Screenshots (if applicable)

## ✅ Definition of Done

A feature is considered done when:

The corresponding user story can be fully completed

The feature functions correctly and passes all relevant tests

The code is merged into the dev branch and reviewed by peers

## 🌈 Summary

ChromaNotes redefines what a note-taking app can be by prioritizing aesthetics, personalization, and user freedom.
It’s not just about writing notes — it’s about crafting a workspace that reflects you.

✨ Simple. Customizable. Personal. That’s ChromaNotes.
