MEDIA FOLDER — how to add your photos, videos and posters
==========================================================
Folders:
  productions/  -> stage & event photographs (JPG/PNG/WebP)
  posters/      -> poster images (export poster PDFs to JPG/PNG)
  video/        -> showreel.mp4 (homepage hero) + production clips

HERO VIDEO: place a file named exactly  showreel.mp4  in /video/
  (silent, ~20-40s, landscape 1080p). It autoplays on the homepage.
  If absent, the site automatically shows the Khol Do still as the hero.

TO ADD/REPLACE WORK & TIMELINE ENTRIES:
  edit  assets/data/events.js  (JOURNEY, PRODUCTIONS, POSTERS arrays).
  Point each entry's image/poster path at a file you place here.

Web formats only: browsers cannot show HEIC/NEF/ARW. Convert to JPG first.
