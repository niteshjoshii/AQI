 AQI Monitor

```md
# AQI Monitor Web Application

AQI Monitor is a web-based application that allows users to check the Air Quality Index (AQI) of any city in real time using the WAQI API.

---

## Features

- Real-time AQI tracking
- Search AQI by city name
- AQI status classification
- Dynamic color-based AQI indicator
- Responsive user interface
- Air quality condition display

---

## 🛠️ Tech Stack

- HTML
- CSS
- JavaScript
- WAQI API

---

## Project Structure

AQI_MONITOR/
│
├── index.html
├── style.css
├── script.js
└── README.md

---

## 📊 AQI Categories

The application classifies AQI into categories such as:

| AQI Range | Status |
|---|---|
| 0–50 | Good |
| 51–100 | Moderate |
| 101–150 | Unhealthy for Sensitive Groups |
| 151–200 | Unhealthy |
| 201+ | Very Unhealthy |

---

## ⚙️ How It Works

1. User enters city name
2. JavaScript fetches AQI data from WAQI API
3. AQI value is displayed dynamically
4. AQI status and color theme change automatically

---

## How to Run the Project

### Step 1: Download or Clone Repository

```bash
git clone <your-github-repo-link>
