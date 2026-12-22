# My Portfolio

This is my personal portfolio. I made it to share a bit about myself, the things I build, what I am learning and the work I have done so far.

## How I built it

I built the site with HTML, CSS and JavaScript. I kept it simple and used no frameworks or build tools.

I started with the page structure in `index.html`. I split the content into sections for my introduction, projects, interests, skills, achievements, education, certificates, music and contact details.

I used `styles.css` to control the look of the site. I chose a dark background with light text and a warm accent colour. I added cards, buttons, small labels and a layout that adjusts to different screen sizes. I also added visible keyboard focus styles and support for reduced motion.

I used `script.js` for the small parts that need JavaScript. It updates the active navigation link as I scroll, works out the age shown on the page and lets visitors copy my email address. The script does not need any extra packages.

## What is on the site

* An introduction and a short profile
* My projects, including SigmaMath and Subscriberlytics
* My interests in machine learning, music and software
* My skills and achievements
* My courses and certificates
* A summary of my education and experience
* Links to contact me and find my work

## Project files

* `index.html` contains the page content and structure
* `styles.css` contains the colours, layout and responsive styles
* `script.js` contains the interactive features
* `favicon.svg` is the browser tab icon
* `sigmamath-logo.svg` is the SigmaMath logo used in the projects section
* `mayuheadshot.jpg` is my profile photo
* `logos/` contains the images used beside my certificates
* `CNAME` contains the custom domain setting for the site

## Run it locally

There is no build step. I can open `index.html` in a browser to view the site.

For a local server, I can run

```bash
python -m http.server 8080
```

Then I can open `http://localhost:8080` in my browser.

## Updates

I plan to keep adding to the portfolio as I finish projects, learn new things and gain more experience.
