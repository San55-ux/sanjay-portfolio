# Walkthrough: Sanjay D. Developer Portfolio (Ronaldo Siuuu Edition)

Your developer portfolio website has been fully updated to a vertical scrolling layout and now features a custom glowing celebration graphic. It is synced across your local folders and matches your latest professional experience.

---

## 🌟 Key Updates Implemented

### 1. Cristiano Ronaldo "Siuuu" Celebration (Minimalist Mode Only)
- In **Minimalist Mode**, the Workstation Terminal Console disappears, leaving the right column empty.
- We added a **neon glowing outline vector graphic** of Cristiano Ronaldo executing his iconic "Siuuu" celebration in this space.
- Features a **breathing pulse animation** (`animate-pulse-slow`) with a neon blue/violet gradient glow, shockwave ripples at the feet, and a `"SIUUUU!"` caption in Fira Code.
- In **Workstation Mode**, this toggles out, returning to the active Terminal Console Card.

### 2. Vertical Scrolling Layout & Scroll Spy
- Changed the site from a hidden-tabs style to a **seamless vertical scrolling layout**.
- **Smooth Scrolling Navigation:** Clicking any button in the sidebar (Terminal Workstation, System Profile, Project Vault, Licenses & Certs, Hackathon Records) smoothly scrolls the viewport container directly to that section.
- **Dynamic Scroll Spy:** As you scroll through the portfolio sections, the sidebar menu automatically highlights the active section currently in view.

### 3. Dual-Version Style Toggle
- We added a **`[Version: Workstation]`** / **`[Version: Minimalist]`** switch in the top header.
- **Workstation Mode (Default):** Features dynamic packet sniffer indicators, active terminal output simulator, and floating aurora grids for an immersive, advanced workstation aesthetic.
- **Minimalist Mode:** Toggles off all dashboard widgets, terminal cards, and shooting stars, transforming the website into a clean, modern, and high-contrast professional slate profile page.
- **Persistence:** The choice is saved using browser `localStorage`, keeping your preferred version active when refreshing the page.

### 4. Categorized Technical Skills Grid
- Added a **Technical Core** section under the *System Profile* section displaying your skills as capsules with custom hover animations:
  - **Languages & Databases:** Python, SQL, Java, MySQL, MongoDB, Firebase
  - **AI / ML & Data Analytics:** LLM APIs, RAG Systems, Prompt Engineering, PyTorch, Scikit-Learn, Pandas, NumPy, Streamlit, Flask / FastAPI
  - **Infrastructure & DevOps:** AWS (EC2/S3/IAM), Docker, Git / GitHub, CI/CD awareness, REST APIs
  - **Monitoring & Security:** Splunk, Grafana, Prometheus, Node Exporter, SIEM Ingestion, Vulnerability Audit

### 5. 8 Real-World Projects Vault
- Updated the projects grid with real implementations from your resume:
  1. *PromptOps Studio* (AI Prompt Engineering sandbox with self-correction feedback loop)
  2. *Agentic Adaptive Data Mining Framework (AADMF)* (Python/PyTorch concept drift anomaly detector)
  3. *CloudPrompt RAG* (AWS serverless Lambda & DynamoDB retrieval pipeline)
  4. *Real-Time System Monitoring Dashboard* (Grafana, Prometheus, Docker node monitor)
  5. *Async SOCKS5 Proxy* (Python asyncio concurrent routing tunnel)
  6. *AI-Based SIEM & Security Event Monitor* (Security log analysis & anomaly classifier)
  7. *Maize Crop Disease Predictor* (CNN & Vision Transformers leaf classifier with Flask UI)
  8. *GreenWatch IoT* (ESP32 smart agriculture monitoring platform with Firebase integration)

### 6. 9 Verified Licenses & Certifications
- Added detailed verification badges to the Credentials panel:
  - **AWS Certified Solutions Architect – Associate (SAA-C03)** (Amazon Web Services)
  - **Securing MongoDB Self-Managed — Auth & Auth** (MongoDB)
  - **Cybersecurity Essentials (LFC108)** (The Linux Foundation)
  - **AI Fundamentals** (Google)
  - **Security Concepts & Practices** (ISC2)
  - **AI Skills Fest 2026** (Microsoft)
  - **Power BI Fundamentals** (Coursera)
  - **Data Analytics Job Simulation** (Quantium / Forage)
  - **Cybersecurity Analyst Job Simulation** (Tata Group / Forage)

### 7. Clean Hackathon History (SIH Removed)
- Showcases only two verified hackathon achievements:
  - *Secure AI-Assisted Expense Tracker* (VIT)
  - *Intellecthon 2K25 — National Level Ideathon* (AVIT)
- All references to Smart India Hackathon (SIH) have been completely removed.

---

## ⚡ How to Preview and Host Your Portfolio

### 1. View Locally
You can double-click and open the file directly in Google Chrome, Microsoft Edge, or Firefox:
- **Location:** [index.html](file:///C:/Users/sanja/OneDrive/Documents/sanjay-portfolio/index.html)

### 2. File Directory Structure
Your project files are stored at:
- **Primary:** [sanjay-portfolio](file:///C:/Users/sanja/OneDrive/Documents/sanjay-portfolio)
- **Scratch Workspace:** [sanjay-portfolio-scratch](file:///C:/Users/sanja/.gemini/antigravity/scratch/sanjay-portfolio)

```text
sanjay-portfolio/
├── index.html       # Portfolio HTML structure & content
├── styles.css       # Core styling & dual-theme layouts
└── app.js           # Navigation, theme toggle, and statistics logic
```
