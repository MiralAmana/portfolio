---
name: Merry Techmas
kind: Web app · AI
kind_fr: Application web · IA
tagline: A personal tech advent calendar whose 24 surprises are prepared and checked by an AI.
tagline_fr: Un calendrier de l'Avent tech personnel dont les 24 surprises sont préparées et vérifiées par une IA.
description: "An advent calendar with 3D doors: each day reveals a tech discovery (a resource, a quiz, an optional mission, personal notes). An AI curator prepares the 24 gifts in secret, checks every link and judges relevance and novelty."
description_fr: "Un calendrier de l'Avent à portes en 3D : chaque jour révèle une découverte tech (une ressource, un quiz, une mission facultative, des notes personnelles). Un curateur IA prépare les 24 cadeaux en secret, vérifie chaque lien et juge la pertinence et la nouveauté."
problem: "A surprise calendar only works if the surprise is kept: nothing about a future day may leak, even to its owner, and links suggested by an AI can be dead, off-topic or unsafe."
problem_fr: "Un calendrier surprise ne marche que si la surprise est gardée : rien d'un jour futur ne doit fuiter, même pour sa propriétaire, et les liens proposés par une IA peuvent être morts, hors sujet ou dangereux."
solution: "The server owns the date (changing the phone's clock changes nothing) and never reads the content of a closed door. The curator searches the web, rejects duplicates, checks each link (HTTP status and page content, with an anti-SSRF guard) and retries up to 4 times. Supabase tables are closed with RLS, keys stay on the server, and the engine screen only shows counters."
solution_fr: "Le serveur maîtrise la date (changer l'heure du téléphone ne change rien) et ne lit jamais le contenu d'une porte fermée. Le curateur cherche sur le web, écarte les doublons, vérifie chaque lien (statut HTTP et contenu de la page, avec protection anti-SSRF) et réessaie jusqu'à 4 fois. Les tables Supabase sont fermées par RLS, les clés restent côté serveur, et l'écran du moteur n'affiche que des compteurs."
tech: [Next.js 16, React 19, TypeScript, Supabase, Claude API, Vitest]
note: "Personal project."
note_fr: "Projet personnel."
order: 9
side: true
badge: "✓ Links checked by the AI"
badge_fr: "✓ Liens vérifiés par l'IA"
screenshots: []
mobile: [/images/projects/merry-m1.webp, /images/projects/merry-m2.webp, /images/projects/merry-m3.webp]
---
