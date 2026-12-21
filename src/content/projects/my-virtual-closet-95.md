---
name: My Virtual Closet 95
kind: Web app · AI · Retro
kind_fr: Application web · IA · Rétro
tagline: A Windows 95–style dressing room where you try on your own clothes with AI.
tagline_fr: Une cabine d'essayage façon Windows 95 pour essayer ses propres vêtements avec l'IA.
description: "Upload a full-body photo and photos of the clothes you own, mix outfits in DRESS UP.exe and see yourself wearing them through an AI virtual try-on. A small retro operating system: windows, taskbar, Start menu, recycle bin."
description_fr: "On ajoute une photo de soi en pied et des photos de ses vêtements, on compose une tenue dans DRESS UP.exe et on se voit la porter grâce à un essayage virtuel par IA. Un petit système d'exploitation rétro : fenêtres, barre des tâches, menu Démarrer, corbeille."
problem: "Virtual try-on means sending personal photos to online services, and try-on models only dress one garment at a time."
problem_fr: "L'essayage virtuel oblige à envoyer des photos personnelles à des services en ligne, et les modèles d'essayage n'habillent qu'un vêtement à la fois."
solution: "Everything runs on the user's computer; photos leave it only after explicit consent, enforced by the server too. Outfits are rendered layer by layer in real dressing order (dress, or bottom then top, then jacket). Several engines can be plugged in (FASHN, fal.ai, a free Hugging Face model), with an honest demo mode. Uploads are re-encoded and stripped of EXIF/GPS, with CSRF and DNS-rebinding guards."
solution_fr: "Tout tourne sur l'ordinateur de l'utilisatrice ; les photos ne sortent qu'après un consentement explicite, que le serveur contrôle aussi. Les tenues sont rendues couche par couche, dans l'ordre réel d'habillage (robe, ou bas puis haut, puis veste). Plusieurs moteurs se branchent (FASHN, fal.ai, un modèle gratuit sur Hugging Face), avec un mode démo honnête. Les photos sont réencodées et nettoyées des données EXIF/GPS, avec des protections CSRF et anti-DNS-rebinding."
tech: [React, TypeScript, Vite, Express 5, SQLite, sharp]
note: "Personal project, local app."
note_fr: "Projet personnel, application locale."
order: 10
side: true
badge: "✓ Consent before any upload"
badge_fr: "✓ Consentement avant tout envoi"
screenshots: [/images/projects/closet-1.webp, /images/projects/closet-2.webp, /images/projects/closet-3.webp, /images/projects/closet-4.webp]
---
