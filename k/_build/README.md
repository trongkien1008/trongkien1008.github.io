# Build step

`css/tailwind.css` and `js/lucide-icons.js` are **generated** from what `index.html` and `js/main.js` use.
Run this after adding or changing a Tailwind class or a `data-lucide="..."` icon:

    cd k/_build
    npm install        # first time only
    npm run build      # = build:css + build:icons   (npm run watch rebuilds the CSS on save)

This folder starts with `_`, so GitHub Pages (Jekyll) does not publish it.
