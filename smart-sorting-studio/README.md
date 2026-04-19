# Smart Sorting Studio

Smart Sorting Studio is a magical, visually stunning, production-level web application that visually animates 6 popular sorting algorithms. It has been built with Next.js 15, Tailwind CSS, Framer Motion, and Papaparse.

## Features ✨
- **6 Sorting Algorithms:** Merge Sort, Quick Sort, Heap Sort, Counting Sort, Radix Sort, Bucket Sort.
- **Compare Mode:** Switch between standard visualization or side-by-side comparison mode of any two algorithms.
- **Dynamic Dataset Input:** Upload CSV datasets (e.g. sample numerical logs, sales data) up to 100 entries, or use the "Random Dataset Generator".
- **Real-Time Metrics Visualization:** Track Execution Time, Array Swaps, Array Comparisons, and Stability properties for each algorithm.
- **Algorithm Information Panels:** Display time complexities (Best, Avg, Worst cases) and space complexities dynamically.
- **Magical Dark Theme UI:** Implemented with Glassmorphism techniques, tailwind variables, neon hues, and responsive grids optimized for modern screens.
- **Interactive Controls:** Built-in speed slider for algorithm pace, Pausing/Playing functionality, and real-time reset controls.

## Tech Stack ⚙️
- **Frontend/Framework:** Next.js (React)
- **Styling:** Tailwind CSS (v4) with Glassmorphism and Neon accents
- **Animations:** Framer Motion (for real-time array visualization spring-physics bars)
- **Data Parsing:** PapaParse (for CSV dataset parsing)
- **Icons:** Lucide React

## How to Run Locally 🚀
1. Move into the project directory:
   ```bash
   cd "smart-sorting-studio"
   ```

2. Install dependencies (should already be done, but in case needed):
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure 📦
- `src/app/` - Next.js App Router (Layouts and Pages)
- `src/components/` - React Components (SortingWorkspace, Visualizer)
- `src/lib/` - Sorting algorithms configurations, typing, generators, and algorithm execution logic (`algo-runner.ts`, `algorithms.ts`)
- `public/` - Static assets

Enjoy sorting!
