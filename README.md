# NameColor

**Discover the color behind your name.**

NameColor is a web application that transforms your name into a unique color identity. Using deterministic hashing and modern color science, it generates a personalized color and a corresponding color palette.

🌐 **Live Website:** [getnamecolor.com](https://getnamecolor.com)

## Preview

### Homepage

![NameColor Homepage](docs/screenshots/namecolor-preview.png)

### Generated Color Result

![NameColor Result](docs/screenshots/namecolor-result.png)

Try NameColor live: [https://getnamecolor.com](https://getnamecolor.com)

## Features

- **Unique Color Generation:** Generate a personalized color based on your name.
- **Color Palette:** Explore a palette derived from your generated color.
- **Shareable Results:** Export your personalized result as a PNG image.
- **QR Code Generation:** Generate QR codes to share your color identity.
- **Dark Mode:** Switch between light and dark themes.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Deterministic Results:** The same name consistently produces the same color.
- **Custom Name URLs:** Share your result through a personalized URL.

## Built With

| Technology     | Purpose                              |
| -------------- | ------------------------------------ |
| JavaScript     | Application logic                    |
| Vite           | Development server and build tooling |
| Tailwind CSS 4 | Utility-first styling                |
| Culori         | Color manipulation and conversion    |
| imurmurhash    | Deterministic hashing                |
| qrcode         | QR code generation                   |
| Handlebars     | HTML templating                      |
| Iconify        | Icon assets and icon sets            |
| Playwright     | End-to-end testing                   |
| ESLint         | Code quality and linting             |

## How It Works

NameColor uses a deterministic algorithm to transform names into personalized colors.

1. The user's name is processed using MurmurHash3.
2. The resulting hash is used to derive color values.
3. The color values are processed using the OKLCH color space.
4. A personalized color and its corresponding palette are generated.

Because the process is deterministic, entering the same name produces the same color consistently.

## Project Structure

```text
getnamecolor/
├── docs/
│   └── screenshots/
│       └── namecolor-preview.png
├── pages/
│   ├── about.html
│   ├── contact.html
│   ├── how-it-works.html
│   └── privacy-policy.html
├── public/
├── scripts/
│   └── download-icon.js
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   ├── js/
│   │   ├── color/
│   │   ├── pages/
│   │   ├── ui/
│   │   └── utils/
│   ├── partials/
│   └── styles/
├── tests/
│   └── e2e/
├── 404.html
├── index.html
├── vite.config.mjs
├── package.json
└── LICENSE
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Korosh-Pirfalak/getnamecolor.git
```

**2. Navigate to the project directory**

```bash
cd getnamecolor
```

**3. Install dependencies**

```bash
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Vite will provide a local URL where you can access the application.

### Production Build

Generate an optimized production build:

```bash
npm run build
```

The production files will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Run Tests

Run the end-to-end test suite:

```bash
npm run test:e2e
```

## Project Pages

NameColor includes the following pages:

- **Home:** Generate and explore personalized colors.
- **About:** Learn about the project.
- **How It Works:** Understand the color generation process.
- **Privacy Policy:** Read about privacy practices.
- **Contact:** Get in touch with the project owner.
- **404:** Custom not-found page.

## License

NameColor is distributed under a custom **Proprietary License**.

The source code is publicly available for personal educational and non-commercial learning purposes.

Users are permitted to:

- View and study the source code.
- Download and run the application locally.
- Make private modifications for personal learning and experimentation.

Redistribution, publication of modified versions, commercial use, and incorporation into other projects are not permitted without prior written permission from the copyright holder.

See the [LICENSE](LICENSE) file for the complete terms.

## Support

If you find NameColor interesting or useful, consider giving the repository a ⭐ on GitHub!

Your support means a lot and helps the project grow. Thank you!

## Author

**Korosh Pirfalak**

Front-End Developer

- GitHub: [@Korosh-Pirfalak](https://github.com/Korosh-Pirfalak)
- Website: [getnamecolor.com](https://getnamecolor.com)

---

**Made with care by Korosh Pirfalak.**
