# Course cover images (AI generated)

Course cards currently show animated SVG illustrations. To use AI-generated covers instead:

1. Generate one image per course with the prompts below (Midjourney, DALL·E, Ideogram, Firefly, etc.).
2. Export as **1600 × 900 (16:9) WebP**, under ~200 KB.
3. Save as `public/courses/<slug>.webp` using the file names below.
4. In `src/data/courses.ts`, add `image: "/courses/<slug>.webp"` to that course.

The card switches to the image automatically and adds a soft dark gradient so the badges stay readable. Courses without `image` keep the animated illustration.

**Shared style for every prompt:** modern 3D isometric illustration, soft studio lighting, glossy materials, deep blue (#0963D3) and orange (#FB6B09) accents on a clean gradient background, minimal, high detail, no text, no logos, 16:9.

| File | Prompt |
|---|---|
| `cloud-computing-architect.webp` | Floating isometric cloud platform with server racks, glowing data streams connecting regions, scalable infrastructure blocks assembling, shared style |
| `aws-solutions-architect.webp` | Network of glowing cloud regions on a dark-blue globe, interconnected nodes and load balancers, resilient multi-zone architecture, shared style |
| `fullstack-nextjs-mern.webp` | Developer workspace with floating browser windows, UI components, code panels and a database cylinder linked by light trails, shared style |
| `devops-kubernetes-masterclass.webp` | Ship's-wheel-shaped orchestration hub surrounded by colourful containers on conveyor pipelines, CI/CD loop arrows, shared style |
| `ai-machine-learning-engineering.webp` | Glowing neural network brain made of nodes and connections, data particles flowing into it, abstract AI model training, shared style |
| `cybersecurity-analyst-soc.webp` | Security operations centre: large shield with radar sweep, threat alerts on monitors, padlock and network map, shared style |
| `data-science-big-data.webp` | Rising 3D bar and line charts emerging from a data lake, dashboards and data pipelines, analytics insight, shared style |
| `enterprise-java-microservices.webp` | Hexagonal microservice modules connected in a service mesh, API gateways and message queues, enterprise backend, shared style |

Tip: generate all eight in one session with the same seed / style reference so the covers look like a set.
