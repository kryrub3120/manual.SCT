# Manual screenshots (bundled assets)

Place screenshots here so Vite bundles them with hashed URLs (best for deploy):

- registration_1.png
- registration_2.png
- registration_3.png
- registration_4.png
- registration_5.png
- registration_6.png
- registration_7.png
- registration_8.png

Notes:
- Files in this folder are discovered via import.meta.glob in src/utils/image.ts
- If a file is missing here, the app will try public/images/registration_X.png
- Preferred: put them here (src/assets/manual/) for reliable deploy
