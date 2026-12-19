---
name: "Cherry's Worlds"
kind: "AI agents · Automation"
kind_fr: "Agents IA · Automatisation"
tagline: "An infrastructure of AI agents that builds applications from a specification."
tagline_fr: "Une infrastructure d'agents IA qui construit des applications à partir d'un cahier des charges."
description: "A self-hosted system where specialised AI agents (architect, developer, tester, quality, security, DevOps) build an application batch by batch. A coordinator written as plain code, not AI, runs the task queue, and every batch is reviewed before the next one starts."
description_fr: "Un système auto-hébergé où des agents IA spécialisés (architecte, développeur, testeur, qualité, sécurité, DevOps) construisent une application lot par lot. Un coordinateur écrit en code pur, sans IA, fait tourner la file de tâches, et chaque lot est revu avant de passer au suivant."
problem: "Letting LLMs write code unattended goes wrong in predictable ways: truncated answers, invented columns, runaway commands, leaked secrets, and rate limits that stall everything overnight."
problem_fr: "Laisser des LLM écrire du code sans surveillance échoue de façon prévisible : réponses coupées, colonnes inventées, commandes hors de contrôle, secrets divulgués, et limites d'API qui bloquent tout la nuit."
solution: "Commands run from an allow-list without a shell, secrets are redacted, and a failed task is rolled back to a checkpoint. Work is spread across several Groq models with fallbacks, a code generator handles repetitive CRUD with no AI call, and a supervision dashboard plus phone alerts keep a human in the loop. It has built several apps end to end, backed by 397 automated tests."
solution_fr: "Les commandes passent par une liste blanche sans shell, les secrets sont masqués, et une tâche ratée revient à un point de contrôle. Le travail est réparti entre plusieurs modèles Groq avec des solutions de repli, un générateur de code produit le CRUD répétitif sans appel IA, et un tableau de supervision avec alertes sur téléphone garde un humain dans la boucle. Plusieurs applications ont été construites de bout en bout, avec 397 tests automatisés."
tech: [TypeScript, Node.js 24, SQLite, Groq API, Vitest, Git, Tailscale, Linux]
note: "Private repository."
note_fr: "Dépôt privé."
order: 1
screenshots: [/images/projects/cherrys-1.webp, /images/projects/cherrys-2.webp, /images/projects/cherrys-3.webp]
badge: "✓ 397 tests"
badge_fr: "✓ 397 tests"
---
