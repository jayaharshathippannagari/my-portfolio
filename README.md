# JayaHarsha Vardhan Reddy Thippannagari — Java Backend Developer Portfolio

A responsive, frontend-only portfolio for JayaHarsha Vardhan Reddy Thippannagari, a Java Backend Developer. The website presents professional experience, technical skills, projects, education, social profiles, and contact information in a modern dark theme with light mode support.

## Features

- Responsive desktop and mobile layouts
- Sticky navigation with smooth section scrolling
- Dark and light themes with saved preference
- Java Backend Developer hero section
- About, technical skills, experience, projects, education, and contact sections
- GitHub and LinkedIn profile links
- Frontend-only email contact form using the visitor's mail application
- Reduced-motion support

## Technology Stack

- React.js
- Vite
- JavaScript
- CSS
- Plain frontend data structures

## Profile

- **Name:** JayaHarsha Vardhan Reddy Thippannagari
- **Role:** Java Backend Developer
- **Email:** jayaharshathippannagari@gmail.com
- **GitHub:** https://github.com/jayaharsha115
- **LinkedIn:** https://www.linkedin.com/in/jayaharsha-vardhan-reddy-thippannagari-1a9546216

## Professional Experience

- **Software Engineer**
- Achala IT Solutions Pvt. Ltd
- Full-time
- June 2025 – Present
- Hyderabad

## Technical Skills

- Java
- SQL
- Spring Framework
- Spring Boot
- REST APIs
- Hibernate
- Spring Data JPA
- MySQL
- Git
- GitHub
- Maven
- Docker

## Projects

- Enterprise Workforce & Project Management System
- AI-Powered SQL Assistant
- Employee Management REST API

Repository links are maintained in `src/data.js`.

## Education

- **B.Tech, Computer Science and Engineering**
  - Rajiv Gandhi University of Knowledge Technologies, RK Valley
  - 2025
  - CGPA: 8.99
- **Intermediate / Pre-University Course — MPC**
  - Rajiv Gandhi University of Knowledge Technologies, RK Valley
  - 2021
  - CGPA: 9.51
- **SSC**
  - Zilla Parishad High School
  - Board of Secondary Education, Andhra Pradesh
  - 2019
  - CGPA: 10.0

## Run Locally

Requirements:

- Node.js 18 or later
- npm

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Production Build

```bash
npm run build
npm run preview
```

## Personalize

Update portfolio content in `src/data.js`:

- Profile name, email, location, GitHub, and LinkedIn
- Technical skills
- Professional experience
- Projects
- Education

The current profile photo at `/images/myPhoto.jpeg` is used as the browser-tab favicon only. The Home portrait uses a placeholder image. To use your photo in the Home portrait as well, set `profile.photo` in `src/data.js` to `/images/myPhoto.jpeg`.

Add a resume PDF under `public/` and set `profile.resume` in `src/data.js` to enable both download buttons. For example:

```js
resume: '/JayaHarsha-Vardhan-Reddy-Thippannagari-Resume.pdf'
```

Responsibilities, technologies, certifications, live demos, and additional projects should be added only after they are verified.
