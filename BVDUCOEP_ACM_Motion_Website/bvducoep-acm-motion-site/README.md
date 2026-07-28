# BV(DU)COEP ACM Student Chapter — Motion Website

A responsive, motion-based website refresh for the BV(DU)COEP ACM Student Chapter. It is intentionally built with plain HTML, CSS and JavaScript so the chapter can maintain it without a framework, package manager or paid service.

## What is included

- Responsive desktop, tablet and mobile layouts
- ACM-inspired blue visual system with light and dark themes
- Animated hero background and restrained scroll-reveal motion
- About, learning tracks, events, Gallery, leadership and Join sections
- Dedicated, filterable Gallery instead of placing every event photo on the homepage
- Full-screen image lightbox with keyboard controls
- Event carousel, mobile navigation and animated impact counters
- Accessibility features: skip link, visible focus states, meaningful alternative text, keyboard support and reduced-motion handling
- Locally stored chapter photographs for faster and more reliable loading
- Editable chapter data in one file: `content.js`
- Vercel configuration with sensible security and caching headers

## Project structure

```text
bvducoep-acm-motion-site/
├── assets/
│   └── images/             # Local chapter and event photographs
├── content.js              # Events, team, links, Gallery and program content
├── index.html              # Page structure and metadata
├── script.js               # Rendering, motion and interaction logic
├── styles.css              # Complete responsive visual system
├── vercel.json             # Static deployment configuration
├── SOURCES.md              # Public-information and photo-source notes
└── LICENSE.md              # Code and media-use notice
```

## Preview locally

No installation is required. From the project directory, run one of the following commands:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

Opening `index.html` directly may work, but a local server is recommended for consistent browser behaviour.

## Edit the website

Most routine updates are made in `content.js`.

### Add or change an event

Edit the `events` array:

```js
{
  title: "Your Event Name",
  date: "15 Sep 2026",
  type: "Workshop",
  image: "assets/images/your-event.jpg",
  alt: "Students participating in Your Event Name",
  description: "A concise description of the event.",
  highlights: ["Beginner-friendly", "Hands-on", "Certificate"]
}
```

For an event without an image, use:

```js
image: null,
accent: "data"
```

### Publish the next upcoming event

Replace the `upcoming` object in `content.js` with confirmed information. Do not publish tentative dates as final dates.

```js
upcoming: {
  eyebrow: "Registrations open",
  title: "Event title",
  description: "What students will learn and who should attend.",
  ctaLabel: "Register now",
  ctaUrl: "https://your-registration-link.example"
}
```

### Update the committee

Edit the `leadership` array in `content.js`:

```js
{
  name: "Student Name",
  role: "Secretary",
  group: "2026–27 core committee",
  initials: "SN"
}
```

The current entries are explicitly labelled as **2025 founding leadership** so they are not mistaken for the latest committee.

### Add Gallery photographs

1. Copy the image into `assets/images/`.
2. Compress large photographs before publishing; WebP or a well-compressed JPEG is preferred.
3. Add an item to the `gallery` array in `content.js`.

```js
{
  src: "assets/images/new-photo.jpg",
  alt: "A factual description of the photograph",
  title: "Short Gallery title",
  meta: "Event name",
  category: "chapter",
  shape: "standard"
}
```

Available categories in the current filter bar are `all`, `cybergen`, `orientation` and `chapter`. When adding a new category, also add its filter button in the Gallery section of `index.html`.

Available shapes are `standard`, `wide` and `portrait`.

### Change social and official links

Edit the `links` object at the top of `content.js`.

## Deploy on Vercel

### From the Vercel dashboard

1. Create a GitHub repository and upload this folder.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Select **Other** as the framework preset.
4. Leave the build command empty.
5. Leave the output directory empty or set it to `.` if required by the interface.
6. Deploy.
7. Add the chapter's approved domain in **Project Settings → Domains**.

### With the Vercel CLI

```bash
npx vercel
```

When prompted, use the current folder as the project root and do not set a build command.

## Production checklist

Before replacing the public website:

- Confirm the current academic-year committee, roles and spelling of names.
- Replace the upcoming-event placeholder only with an approved event and verified registration link.
- Confirm the chapter has permission to publish every photograph and add credits when required.
- Replace the custom geometric chapter mark with the chapter's approved official ACM logo/lockup, following ACM branding guidance.
- Confirm the official college name, chapter name, contact email and social links.
- Add privacy wording before introducing any registration, newsletter or contact form.
- Test every external link and registration link.
- Test the deployed site on Android, iPhone, Chrome, Edge and Firefox.
- Run an accessibility and performance audit after deployment.
- Connect a privacy-conscious analytics service only after institutional approval.

## Design notes

Motion is intentionally limited to elements that support hierarchy and discovery. Visitors who enable **Reduce motion** in their operating system receive a substantially static experience. The website does not fabricate future events, attendance numbers, awards or partner logos.
