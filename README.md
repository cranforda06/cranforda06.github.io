# alexandercranford.com

Personal portfolio site for Alexander Cranford, an Information Systems student at Virginia Commonwealth University. It has an About page and a Projects section with case studies.

Live site: https://alexandercranford.com

## How it's built

Plain HTML, CSS, and JavaScript. No frameworks, libraries, or build step.

```
index.html          Home / About page
projects.html       Project list
projects/           One page per project
css/style.css       All styles
js/                 Small scripts: animations, terminal window, image viewer, footer year
images/             Images (project screenshots in images/docclean/)
favicon.svg         Browser tab icon
CNAME               Custom domain for GitHub Pages
```

## Run it locally

No install needed. Either open `index.html` in a browser, or serve the folder so links behave exactly like the live site:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deployment

The site is hosted on GitHub Pages. Pushing to the `main` branch publishes it automatically, usually within a minute or two. The custom domain is set in `CNAME`.

When you change `css/style.css` or a file in `js/`, bump the `?v=` number on every page's CSS and JS links so browsers load the new version instead of a cached copy.
