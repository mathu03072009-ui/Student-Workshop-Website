# Project Plan

**Status**: Approved
**Created**: 2026-11-27
**Mode**: NEW

---

## 1. Project Overview

**Goal**: Create a welcoming, responsive college workshop website where students can browse upcoming workshops, check the schedule and countdown, and submit a client-side validated registration form.

**App Type**: Static site

**API Login**: No

**Mode**: NEW

**Deployment Plan**: No deployment plan found

---

## 2. Frontend — Static Site

| Component | Technology |
|-----------|-----------|
| **Language** | JavaScript |
| **Framework** | Plain HTML, CSS, and JavaScript |
| **Package Manager** | None |
| **Test Runner** | Manual browser and interaction checks |
| **Mocking Library** | None |
| **Test Command** | Not applicable |

---

## 3. Services Required

| Azure Service | Role in App | Environment Variable | Default Value (Local) | Classification |
|---------------|------------|---------------------|----------------------|----------------|
| No Azure services required | Static frontend; workshop content is provided in the site and registration is validated in the browser only | — | — | N/A |

---

## 4. Prerequisites

### Run

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Google Chrome | frontend | ✅ | 158.0.8127.88 |

No runtime, package manager, backend, or development server is required to open the static site.

### Debug

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Google Chrome | frontend | ✅ | 158.0.8127.88 |

---

## 5. Design System & UI

**Component Library**: Pico.css
**Style Direction**: A bright, student-friendly campus events experience with confident purple branding, crisp white surfaces, and light-blue accents. Use spacious layouts, clear event metadata, rounded cards, and accessible contrast so students can scan dates and register quickly.
**Typography**: Segoe UI, system-ui, sans-serif

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#5B21B6` | College workshop brand, primary registration buttons, active navigation |
| `accent` | `#2563EB` | Links, countdown highlights, and secondary actions |
| `surface` | `#F5F8FF` | Light-blue-tinted page background |
| `text` | `#211B2E` | High-contrast headings and workshop descriptions |
| `muted` | `#655F74` | Venue, time, helper text, and footer details |
| `border` | `#E4E7F0` | Card edges, dividers, and form control borders |

### Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| Workshop Hub | `/` | Single-page home for college workshop discovery, schedule, registration, and contact details | `header, nav, hero, main, card-list, table, form, footer` |

### Sample Content

Workshop Hub — workshop listings and schedule:

| Workshop | Date | Time | Venue | Description |
|-----------|------|------|-------|-------------|
| Design Thinking Studio | December 4, 2026 | 10:00 AM–12:00 PM | Innovation Lab 2 | Practice mapping student needs and turning observations into clear problem statements. |
| Data Stories with Python | December 11, 2026 | 1:00–3:00 PM | Seminar Hall B | Explore a small campus survey and learn how simple charts communicate useful findings. |
| Career Storytelling Lab | December 18, 2026 | 10:30 AM–12:30 PM | Auditorium 2 | Build a concise introduction and connect project experience to internship conversations. |

Registration — fields: Student name; email; department; workshop selection (Design Thinking Studio, Data Stories with Python, or Career Storytelling Lab). An unselected workshop prompts the student to choose one.

Contact — Student Affairs Workshop Desk; `workshops@college.example`; `555-010-2040`; Student Services Building, Room 104. These are illustrative contact details and must be replaced with the college's official information before publication.

---

## 6. Project Structure

```text
student-workshop-website/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       └── workshops/
└── README.md
```

---

## 7. Route Definitions

| # | Method | Path | Description | Request Body | Response Body | Status Codes |
|---|--------|------|-------------|-------------|--------------|-------------|
| 1 | GET | `/` | Serve the single-page workshop website | — | HTML document | 200 |
| 2 | Anchor | `#home`, `#workshops`, `#schedule`, `#register`, `#contact` | Navigate between sections in the static page | — | — | — |

There are no API routes or server-side form submissions. Registration validation and the countdown run entirely in the browser.

---

## 8. Next Steps

1. After plan approval, run **azure-project-scaffold** to create the static frontend and its workshop content.
2. Verify the responsive layout, navigation anchors, countdown, and registration form validation in a browser.
3. Use a local static-file preview workflow if desired; no backend emulators or database setup are required.
4. Deployment is out of scope unless requested later.
