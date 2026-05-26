#  Health Facility Finder — Clinical Directory Dashboard

An optimized, responsive, and high-density medical facility location dashboard built using **React** and **Vite**. This platform allows clinicians, dispatchers, and patients to seamlessly query, filter, and identify healthcare hubs (Hospitals, Clinics, and Labs) across regional zones.

---

## Features

* **Real-time Search & Filtering:** Instantly parse through extensive clinical facility registries by name, type, or regional location.
* **Semantic Dark-Mode UI:** High-contrast layout designed for reducing eye strain in low-light environments, such as night shifts in medical command centers.
* **Modular Card Architecture:** Streamlined structural units that clearly separate facility types (Hospital, Clinic, Lab) and location metrics at a glance.
* **Blazing Fast HMR:** Scaffolding powered by Vite for instant Hot Module Replacement during development.

---

## Technology Stack

* **Core Framework:** React 18+
* **Build Architecture:** Vite (Optimized asset bundling)
* **Styling Foundation:** Custom Semantic CSS / Component Tokens
* **Code Quality Engine:** ESLint with strict architectural rules

---

## Component Registry

REACT-HEALTH-FINDER/
├── dist/                     # Optimized, compiled production build output
├── public/                   # Static assets (favicons, manifest metadata)
├── src/                      # Application core workspace
│   ├── assets/               # Graphics, media files, and branding elements
│   │   └── react.svg
│   ├── components/           # Reusable functional UI UI components
│   │   ├── FacilityCard.jsx  # Individual health hub display module
│   │   ├── FilterDropdown.jsx# Dropdown selector to switch facility categories
│   │   └── SearchBar.jsx     # Live context filter input string
│   ├── App.css               # Component layout-specific container styles
│   ├── App.jsx               # Master parent layout and active state container
│   ├── data.js               # Mock data registry for Kerala regional facilities
│   ├── index.css             # Global document typography rules and styling anchors
│   └── main.jsx              # Application entry point and DOM mounting pipeline
├── .gitignore                # Rules for excluding dependency modules from commits
├── eslint.config.js          # Code quality and syntax consistency engine rules
├── index.html                # Single-page template index frame
├── package-lock.json         # Dependency tree state configuration tracking lock
├── package.json              # Project manifest, script hooks, and module maps
├── README.md                 # Project centerpiece portfolio presentation documentation
└── vite.config.js            # Bundler configurations and compilation hooks




Getting Started
Follow these steps to spin up the development environment locally:

1. Clone the Repository
Bash
git clone [https://github.com/athmajasibin-lab/react-health-finder.git](https://github.com/athmajasibin-lab/react-health-finder.git)
cd hms-design-system
2. Install Project Dependencies
Bash
npm install
3. Launch the Development Server
Bash
npm run dev
Once initialized, open your browser and navigate to the local host address provided in your terminal (usually http://localhost:5173).

4. Build for Production Compilation
To compile and optimize the application assets for deployment (e.g., GitHub Pages, Vercel):

Bash
npm run build


Expanding to Production Layouts
For production deployments, integrating TypeScript with type-aware linting rules is recommended to maintain enterprise-grade security over patient and facility data arrays. Check out the React TypeScript Vite Template to upgrade configuration files.

Author
GitHub: @athmajasibin-lab

Email: athmajasibin@gmail.com