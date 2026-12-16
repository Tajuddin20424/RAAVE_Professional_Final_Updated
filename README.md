# RAAVE — Private Luxury

[Visit the live website](https://tajuddin20424.github.io/RAAVE_Professional_Final_Updated/)

RAAVE is a static, multi-page fashion and lifestyle website. The project presents brand stories, collections, product pages, customer-care information, and account-related screens using HTML, CSS, and JavaScript.

## Highlights

- Multiple standalone pages for the home experience, brand stories, collections, products, and customer care
- Custom styling and browser-side interactions
- Image and video assets organized alongside the site source
- Responsive viewport support

## Technology

- HTML5
- CSS3
- JavaScript
- Tailwind CSS, Font Awesome, and the Tinos font loaded from external CDNs
- YouTube resources for pages that use embedded video

Some fonts, icons, styles, or media may require an internet connection to load.

## Project structure

```text
.
├── home.html                 # Main landing page
├── aboutus.html              # About the brand
├── raave_website*.html       # Campaign, collection, and product experiences
├── private_ritual*.html      # Private Ritual pages
├── midnight*.html            # Midnight Authority pages
├── contact_us.html           # Contact page
├── legal.html                # Legal and privacy information
├── assets/
│   ├── css/                  # Stylesheets
│   ├── images/               # Image assets
│   ├── js/                   # Browser-side scripts
│   └── vedio/                # Video assets
└── .gitattributes            # Git LFS rules for video files
```

The repository also contains additional HTML pages for product details, account screens, FAQs, and customer support.

## Run locally

There is no build step or package installation required. From the project root, start a local static web server:

**Windows**

```powershell
py -m http.server 8000
```

**macOS / Linux**

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000/home.html](http://localhost:8000/home.html).

Alternatively, open `home.html` directly in a browser. A local server is recommended for more consistent asset and media behavior.

## Video assets and Git LFS

The MP4 files in `assets/vedio/` are tracked with [Git Large File Storage (Git LFS)](https://git-lfs.com/). Install Git LFS before cloning so the actual media files are checked out:

```bash
git lfs install
git clone https://github.com/Tajuddin20424/RAAVE_Professional_Final_Updated.git
cd RAAVE_Professional_Final_Updated
git lfs pull
```

If you already cloned the repository without downloading the media, run `git lfs pull` from the repository directory.

## Deployment

This is a static website and can be served by any static hosting provider. Publish the project root without changing the relative paths to `assets/`. The root `index.html` serves the main landing page; `home.html` is also available directly.
