
THE HERITAGE COLLECTION
Premium Real Estate Landing Page Template Bundle
========================================================================

Thank you for choosing The Heritage Collection. This template bundle 
represents a luxury, editorial-grade frontend design crafted specifically 
for real estate brokers, developers, and boutique agencies representing 
historic estates and high-end restorations.

------------------------------------------------------------------------
1. BUNDLE STRUCTURE & FILE GUIDE
------------------------------------------------------------------------
The bundle contains three primary, market-ready landing page templates 
and a directory of modular components:

*  estate-portfolio.html          - Single-property showcase (e.g., Oxfordshire estate).
*  brokerage-hub.html             - Boutique brokerage funnel & founding story.
*  pre-construction-heritage.html - Pre-construction/Restoration launch template.
*  /assets/                       - Collection of visual assets, logo, and blueprints.
*  /components/                   - Raw, modular HTML snippets for easy copy-pasting.

All templates are designed using standard HTML5, Tailwind CSS (loaded via 
CDN), GSAP (for scroll triggers), and Three.js (for hero animations). 
No compilation or build steps are required—you can edit and deploy them directly.

------------------------------------------------------------------------
2. HOW TO CUSTOMIZE IMAGES & LOGO
------------------------------------------------------------------------
All images are located in the "assets/" folder. You can easily personalize 
the visual assets of the templates by replacing files inside this folder:

A. Visual Photography:
   Replace the following files with your own photos, keeping the same 
   filenames and formats:
   *  assets/exterior.png    - Foundational facade & main property shots.
   *  assets/library.png     - Interior library / reading room.
   *  assets/conservatory.png- Glass conservatory / indoor garden space.
   *  assets/pavilion.png    - Minimalist modernist pavilion extension.
   *  assets/coastal.png     - Coastal clifftop vistas.
   *  assets/founder.png     - Broker portrait / bio photo.

B. Brand Logo:
   *  The website's header logo is linked directly to "assets/logo.png".
   *  To update the site-wide logo, simply replace this file with your own 
      PNG or SVG file named "logo.png". The header automatically scales it.

C. Floorplan Blueprints:
   *  The pre-construction interactive floorplans are loaded from:
      - assets/blueprint-1.png (Library Suite Floorplan)
      - assets/blueprint-2.png (Conservatory Duplex Floorplan)
      - assets/blueprint-3.png (East Coach House Floorplan)
   *  You can overwrite these files with your own floorplan draft drawings 
      (PNG or JPG format) to present your layout options.

D. Hero Section Personalization:
   *  The hero sections utilize a Three.js canvas overlay containing a floating 
      particle field at 0.3 opacity.
   *  To customize the background, simply change the background color class 
      (e.g., "bg-forest") or add a CSS inline background image style to the 
      parent <section> wrapper. The animated particles will float elegantly 
      above your custom image.

------------------------------------------------------------------------
3. UPLOADING TO WEBSITE BUILDERS & CMS
------------------------------------------------------------------------
You can deploy these files on any hosting platform or integrate them into 
popular page builders:

A. Traditional Static Hosting (Netlify, Vercel, Github Pages, cPanel):
   1. Connect your repository or upload the entire root folder containing 
      the HTML files and the "assets/" directory to your host's root directory (public_html).
   2. Ensure the relative paths (e.g., "assets/logo.png") are maintained.

B. WordPress (Gutenberg / Elementor / Divi):
   1. Custom HTML Block: Copy the raw HTML from any template (or component 
      file inside "/components") and paste it into a WordPress "Custom HTML" 
      block inside Gutenberg or Elementor.
   2. Asset Hosting: Upload the files inside "assets/" to your WordPress Media Library.
   3. Path Adjustment: In your pasted code, locate the src="..." attributes for 
      images (e.g., assets/exterior.png) and replace them with the full URLs 
      provided by WordPress after upload (e.g., https://yoursite.com/wp-content/uploads/exterior.png).
   4. External Scripts: Tailwind, Three.js, and GSAP will load automatically 
      via the CDN links in the <head> of the document.

C. Webflow:
   1. Create your structures or add a Webflow "Embed" component to your section.
   2. Paste the HTML content.
   3. Upload the asset files to the Webflow assets panel and bind the URLs 
      to the image tags in the code embed.

D. Squarespace & Wix:
   1. Add a "Code" block or "HTML Embed" to the page.
   2. Paste the HTML code.
   3. Ensure external scripts (Tailwind/Three.js) are added in the Page Header 
      Code Injection settings if you only copy body blocks.
   4. Replace image asset paths with uploaded media URLs.

------------------------------------------------------------------------
4. INTERACTIVE UI FEATURES
------------------------------------------------------------------------
The templates include several premium pre-configured interactions using 
vanilla JavaScript:

*  Mobile Navigation Drawer: Slides and fades in smoothly when the mobile menu 
   button is clicked, featuring soft rounded corners.
*  Lookbook Carousel Gallery: Clicking any image in the lookbook grid pops open 
   an overlay lightbox carousel showing additional related images.
*  Milestone Switcher: An interactive vertical timeline layout that updates details 
   and updates a project progress indicator bar when clicked.
*  Bespoke Floorplan Selector & Zoom: An interactive floorplan selector. Clicking 
   the active blueprint opens a high-definition lightbox zoom modal.
*  Custom Form Checks: The inquiry checkbox blocks styled as tiles are fully custom—
   the standard checkbox inputs are hidden, and checking them dynamically changes 
   borders and fonts to accent tones.

Enjoy building your digital portfolio!
========================================================================
