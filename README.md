ManthanVerse — Your Ideas, Your Universe

मंथनVerse is a college project prototype created as a welcoming launchpad where students and everyday thinkers can take a rough idea, shape it into a clear project plan, and find the right teammates to build it with.
• Live Website: https://manthanverse.onrender.com
• GitHub Repository: https://github.com/11Himanshi11/manthanverse

Why I Built This

We have all scribbled a promising idea in the back of a notebook—like a smarter study planner or a campus utility app—only to leave it there because we did not know how to code it, what step to take next, or who to team up with. ManthanVerse brings those pieces together in one place: guiding users from an initial spark to a structured blueprint and potential co-founders.

A Quick Note on Demo Scope

This is an educational college demo website, built to showcase the platform's design, user flow, and full-stack web development workflow rather than operate as a live commercial product. To keep the demo fast, free, and safe to test without paid external AI subscriptions or permanent user data storage, IdeaSpark AI and the sign-up forms use pre-structured template responses to simulate how the live platform works.

What You Can Explore in the Demo

• Guided Landing Walkthrough: Introduces the story behind "Your Ideas, Your Universe" and shows how a raw concept grows into a real project.
• Role-Based Onboarding: Lets visitors try signing up or logging in as an Idea Creator, Developer, or Designer.
• IdeaSpark AI (Concept Builder): Takes a simple everyday problem or idea and organizes it into a neat project snapshot—complete with a problem statement, solution, key features, and the team roles needed.
• Community & Teammate Discovery: Displays sample student ideas and open roles to show how skill-based collaboration works.

Tech Stack & Development Workflow

• Frontend: HTML5, CSS3, and JavaScript (public/)
• Backend Server: Node.js & Express (server.js)
• Database: SQLite via sql.js (manthanverse.db with users and ideas SQL tables)
• Version Control & Automated Checks: Git, GitHub, and GitHub Actions linting/syntax checks (.github/workflows/ci.yml)
• Cloud Hosting: Render (https://manthanverse.onrender.com)

How to Run Locally (For Mentor Review)

1. Download the ZIP from the green Code button above (or clone the repository):bash
git clone https://github.com/11Himanshi11/manthanverse.git
cd manthanverse
Use code with caution.
2. Install the required packages:bash
npm install
Use code with caution.
3. Start the server:bash
node server.js
Use code with caution.
4. Open http://localhost:3000 in your browser.
