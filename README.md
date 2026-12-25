# Al-Hikmah Institute web app

The Guest side of the Al Hikmah iPhone app as a web app. Opened in a browser tab it shows how to
add it to the Home Screen; opened from the Home Screen it is the app (Home, Donate, More).

- `index.html`, `styles.css`, `app.js`: the app. Colours follow the iPhone app's DESIGN.md.
- `data/site.json`: faculty, program flyers, New Building progress and the More pages, copied from
  alhikmahinstitute.org by `scripts/fetch_site.py`. A GitHub Action runs it every 6 hours.
- Islamic date: read live from the Central Hilal Committee (hilalcommittee.org), Umm al-Qura offline.
- `sw.js`: works offline with the last saved copy.
