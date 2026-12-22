# NYC Student Routing Map

A personal project that simulates students commuting by subway to one New York City high school, the Bronx High School of Science. Each student starts from a random home, is matched to the nearest station and rides the subway to school. Routes are found on a graph built from real NYC subway data, using either A* or Dijkstra.

The map loads 15 students first so it appears quickly, then generates a full set of 5,000 and draws 500 of them at a time.

## What it shows

- **A\* vs. Dijkstra:** switch between the two algorithms and compare how many nodes each one visits on average
- **Animated commutes:** students move along their routes on a 6 AM to 3 PM timeline, with fading trails, and the timeline can play forward or in reverse
- **The subway itself:** lines, stations, student homes and the school
- **Debug view:** optional edges that show what the pathfinding explored

## How it's built

| Layer | Details |
| --- | --- |
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS |
| Map rendering | Deck.gl on top of Mapbox |
| State | Zustand, with `useRef` caching of routes per algorithm |
| Graph logic | Custom A* and Dijkstra over subway GeoJSON |

## Key files

| File | What it does |
| --- | --- |
| `StudentTimelineMap.tsx` | Timeline, routing calls and UI state |
| `generateStudents.ts` | Creates students, their routes and the nodes each search visited |
| `subwayGraph.ts` | Builds the subway graph and runs the pathfinding |
| `MapLayers.tsx` | Deck.gl layers: subway, students, trails, debug paths |
| `TimelineControls.tsx` | Algorithm toggle, time slider, play and pause |
| `studentsStore.ts` | Zustand store for time and selected students |

## Performance

- Routes are cached per algorithm, so switching back does not recompute them
- Only 500 students are drawn at once to keep the map smooth
- Animation runs on `requestAnimationFrame`

## Next steps

- Keep the full route cache across algorithm switches
- Add a step-by-step view of how each algorithm explores the graph
- Draw visited paths only for what is in the viewport
- Richer tooltips for each student

## Run it locally

You need a Mapbox access token.

```bash
npm install
npm run dev
```
