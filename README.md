# Kopi Senja — Premium Coffee Landing Page

A responsive and modern landing page for **Kopi Senja**, a premium coffee shop that brings people together through exceptional coffee, a cozy atmosphere, and memorable moments.

This project is built using semantic HTML5, modern CSS3, and vanilla JavaScript, with a focus on responsive design, accessibility, user experience, and website performance.

## Live Demo

[View Kopi Senja Website](#)

> Replace the link above with your deployed website URL.

## Preview

The website includes a modern coffee shop design with a warm color palette, elegant typography, and responsive layouts for desktop, tablet, and mobile devices.

## Features

- **Responsive Navigation:** Sticky navigation bar with an accessible hamburger menu for mobile devices.
- **Accessible Navigation Interaction:** Supports opening and closing the mobile menu through button clicks, navigation link clicks, outside clicks, and the Escape key.
- **Hero Section:** Asymmetric two-column CSS Grid layout on larger screens, adapting to a single-column layout on mobile devices.
- **About Us Section:** Introduces the Kopi Senja brand and its coffee shop concept.
- **Our Menu Section:** Displays coffee selections with images, descriptions, and prices.
- **Why Choose Us Section:** Highlights the quality of coffee beans, professional baristas, and cozy atmosphere.
- **Testimonials Section:** Displays customer testimonial examples.
- **Contact Form with WhatsApp Integration:** Opens WhatsApp with a pre-filled message containing the visitor's contact information and message.
- **Dynamic Copyright Year:** Automatically updates the copyright year using JavaScript.
- **Image Optimization:** Uses WebP images, responsive image dimensions, and lazy loading for below-the-fold images.
- **SEO Optimization:** Includes basic SEO metadata and Open Graph metadata.

## Technologies Used

- **HTML5:** Semantic page structure and accessibility attributes.
- **CSS3:** CSS Grid, Flexbox, CSS Variables, `clamp()`, responsive media queries, and `:focus-visible`.
- **JavaScript (ES6+):** DOM manipulation, event listeners, mobile navigation, WhatsApp contact form integration, and dynamic copyright year.
- **WebP:** Optimized image format to reduce image file sizes and improve loading performance.
- **Google Fonts:** Poppins typography.

## Project Structure

```text
kopi-senja/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── favicon.webp
    ├── hero-coffee2.webp
    ├── about-coffee2.webp
    ├── espresso2.webp
    ├── latte2.webp
    ├── cappuccino2.webp
    └── caramel-macchiato2.webp
```

## Performance & Testing

Tested using Google Lighthouse in Chrome DevTools (Mobile):

| Category       | Score |
| -------------- | ----: |
| Performance    |    95 |
| Accessibility  |    96 |
| Best Practices |   100 |
| SEO            |   100 |

Additional optimizations include:

- WebP image conversion and compression.
- Reduced image dimensions based on displayed image sizes.
- Lazy loading for images below the fold.
- High fetch priority for the hero image.
- Responsive layouts for different screen sizes.

_Lighthouse scores may vary depending on the browser, device, network conditions, and testing environment._

## Getting Started

This project uses static HTML, CSS, and JavaScript. No package installation or build tools are required.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd kopi-senja
```

### 2. Open the Project

You can open `index.html` directly in your browser.

Alternatively, use the Live Server extension in Visual Studio Code for automatic browser reloading while developing.

## Contact Form

The contact form uses WhatsApp integration to prepare a message from the visitor.

When the visitor submits the form, WhatsApp opens with a pre-filled message. The visitor must still press the Send button in WhatsApp to send it.

## Future Improvements

- Add a backend to store contact form submissions.
- Replace sample testimonials with verified customer reviews.
- Add a real business address and updated contact information.
- Connect social media links to the official business profiles.
- Improve image delivery further using responsive image sources where appropriate.

## License

This project was created as a front-end development portfolio project.

---

**Developed with HTML, CSS, and JavaScript.**
