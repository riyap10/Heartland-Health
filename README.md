# Heartland Health

**Top 10 Finalist, Kode With Klossy × Deloitte Health Equity Challenge ($5,000 scholarship)**

Heartland Health is a web app that helps people in rural communities find the right medical care close to home. Users describe their symptoms out loud, and the app suggests what kind of specialist they need and where the nearest one is.

![Heartland Health screenshot](docs/screenshot.png)

<!-- Live demo: add a link here once the site is deployed -->

## Why I built it

Many rural families live far from specialists and have limited health or tech literacy. A common pattern is driving hours to the city for an appointment, only to be told at the first visit that they need to see someone else. Heartland Health is designed to shorten that path by pointing people to the right type of care on the first try, without requiring them to know medical terms or type long descriptions.

## Features

- **Voice-based symptom checker:** users speak their symptoms instead of typing them. An audio machine learning model trained on 1,200+ samples suggests the type of specialist to visit.
- **Facility finder:** an interactive Google Maps view of nearby specialists and health facilities.
- **Resources:** information and links for rural health care access.
- **Simple, accessible design:** built for users who may not be comfortable with technology.

## Tech stack

- **Frontend:** React, Vite, JavaScript, CSS
- **Maps:** Google Maps API
- **Machine learning:** Google Teachable Machine (audio classification)

## Running it locally

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/riyap10/Heartland-Health.git
   cd Heartland-Health
   npm install
   ```
2. Create a `.env` file in the project root with your own Google Maps API key:
   ```
   VITE_GOOGLE_MAPS_API_KEY=your_key_here
   ```
   The key needs access to the Google Maps APIs the Facility Finder uses.
3. Start the development server:
   ```bash
   npm run dev
   ```
   Then open the local link shown in the terminal.

## Project structure

```
src/
  components/
    Home.jsx             Landing page
    SymptomChecker.jsx   Voice-based symptom input and specialist suggestion
    FacilityFinder.jsx   Map of nearby specialists and facilities
    Resources.jsx        Rural health care resources
    AboutMe.jsx          About the creator
    NavigationBar.jsx    Site navigation
    Footer.jsx           Site footer
  App.jsx                App layout and routing
```

## Recognition

Selected as a Top 10 finalist in the Kode With Klossy × Deloitte Health Equity Challenge. I presented the project and its results to Deloitte executives and received a $5,000 scholarship.
