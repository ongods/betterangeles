# Local Government Website Starter Kit

A modern, multilingual, and accessible website template designed specifically for local government units (LGUs) in the Philippines. Built with React, TypeScript, and Tailwind CSS.

## Features

- **🌐 Translation-ready**: English today; Filipino, Cebuano, and other languages can be added as translation files
- **📱 Responsive Design**: Mobile-first approach with modern UI/UX
- **♿ Accessibility**: Designed to meet WCAG 2.2 AA
- **📝 Content Management**: YAML-based content system for easy updates
- **🎨 Customizable**: Easy theming and branding customization
- **⚡ Fast Performance**: Built with Vite for optimal loading speeds
- **🔍 SEO Optimized**: Built-in SEO with react-helmet, meta tags, and Open Graph support

## Quick Start

### Prerequisites

- Node.js 22.14+ (the development version is pinned in `.nvmrc`)
- npm (comes with Node.js)
- Git

### Installation

1. **Fork the repository**
   - Visit https://github.com/iyanski/betterlocalgov
   - Click the "Fork" button in the top right
   - This creates your own copy of the repository

2. **Clone your forked repository**

   ```bash
   git clone https://github.com/YOUR-USERNAME/betterlocalgov.git
   cd betterlocalgov
   ```

   Replace `YOUR-USERNAME` with your GitHub username.

3. **Add upstream remote** (to get updates from the original repo)

   ```bash
   git remote add upstream https://github.com/iyanski/betterlocalgov.git
   ```

4. **Install dependencies**

   ```bash
   npm ci
   ```

5. **Run the setup script**

   ```bash
   npm run setup
   ```

   This will guide you through configuring your government's information.

6. **Start development server**

   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to `http://localhost:5173`

## Quality checks

Run `npm run check` for formatting, lint, TypeScript, regression tests, and
content QA. Run `npm run check:ci` to also build the site and verify the built
content. See [the development guide](docs/system/DEVELOPMENT.md) for test conventions,
architecture boundaries, hooks, and the existing tools considered for this
harness.

## Documentation

- **[STANDARDS.md](docs/starter/STANDARDS.md)** - Contribution standards for content, code, UI, docs, and bug reports (start here)
- **[CONTENT-GUIDE.md](docs/starter/CONTENT-GUIDE.md)** - Content standard: page anatomy, writing style, formatting, and sourcing
- **[CONTENT-MANAGEMENT.md](docs/starter/CONTENT-MANAGEMENT.md)** - Editing content through the GitHub website, for non-technical contributors
- **[STARTER-KIT-README.md](docs/starter/STARTER-KIT-README.md)** - Setting up and adapting the kit for your LGU
- **[DEPLOYMENT-GUIDE.md](docs/starter/DEPLOYMENT-GUIDE.md)** - Deployment instructions for Vercel and other platforms
- **[STARTER-KIT-SUMMARY.md](docs/starter/STARTER-KIT-SUMMARY.md)** - Document map and what each adopter must replace
- **[CHANGELOG.md](CHANGELOG.md)** - Version history and release notes

## Who It Is For

- **Local Government Units** (Cities, Municipalities, Provinces)
- **Government IT Departments** looking for modern web solutions
- **Web Development Agencies** serving government clients
- **Civic Technology Organizations** building government tools
- **Government Officials** wanting professional online presence

## From Fork to Live Website

1. **Install** (about 20 minutes): follow the [Quick Start](#quick-start)
   above, including `npm run setup`.

2. **Customize Content** (several hours to days, depending on how many pages
   you can source)
   - Edit service information in `content/services/`
   - Add government department info in `content/government/`
   - Update contact information and branding
   - Follow [STARTER-KIT-README.md](docs/starter/STARTER-KIT-README.md) step by step

3. **Deploy to Production** (about 15 minutes)
   - Connect to Vercel for free hosting
   - Set up custom domain (optional)
   - Your website is live!

## What Makes This Different

### **Built for Philippine LGUs**

- **Translation-ready**: Built to add Filipino, Cebuano, and other local languages
- **Local Context**: Designed for Philippine government structure
- **Cultural Sensitivity**: Respects local customs and practices
- **Accessibility**: Designed to meet WCAG 2.2 AA for all residents

### **Non-Technical Friendly**

- **YAML Content Management**: Easy content updates without coding
- **Visual Setup**: Interactive configuration process
- **Clear Documentation**: Step-by-step guides for everything
- **Template System**: Pre-built content templates

### **Modern & Professional**

- **Mobile-First**: Works perfectly on all devices
- **Fast Loading**: Optimized for performance
- **SEO Ready**: Built-in search engine optimization
- **Secure**: Modern security best practices

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run check` - Run formatting, lint, type, test, and content checks
- `npm run check:ci` - Run every check plus the production build (run before review)
- `npm test` - Run the tests once
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run setup` - Run setup script for new installations

### Project Structure

```
content/
├── site/               # Category lists (services.yaml, government.yaml) and city data
├── government/         # Government pages: one folder per category
├── services/           # Service guides: one folder per category
└── reference/          # Saved source evidence (never edit)

src/
├── components/         # UI components
│   ├── home/           # Home page sections
│   ├── layout/         # Navbar and footer
│   ├── sections/       # Other page sections
│   └── ui/             # Reusable building blocks (Section, Heading, Text, ...)
├── data/               # Content loading (yamlLoader), navigation, curated data
├── hooks/              # Shared React hooks
├── i18n.ts             # i18next setup (translations: public/locales)
├── lib/                # Shared utilities (markdownLoader, feeds, tables)
├── pages/              # Page components (Home, Services, Government, Document)
└── types/              # TypeScript type definitions
```

The full structure is in
[STARTER-KIT-README.md](docs/starter/STARTER-KIT-README.md#project-structure).

## Contributors

- **[iyanski](https://github.com/iyanski)** — Project creator and maintainer
- **[Nicu Listana](https://github.com/niculistana)** — Contributor

## Contributing

We welcome contributions from everyone! Whether you're a developer, government official, or community member, there are many ways to help improve this project.

### For Non-Technical Contributors

**No coding experience required!** You can contribute valuable content and improvements using GitHub's web interface.

#### Quick Start for Non-Technical Users

1. **Create a GitHub account** (free at github.com)
2. **Navigate to the repository** in your web browser
3. **Use our detailed guide**: [CONTENT-MANAGEMENT.md](docs/starter/CONTENT-MANAGEMENT.md) - Complete step-by-step instructions for editing content without any technical knowledge

#### What You Can Contribute

- **📝 Content Updates**: Fix outdated information, add new services, improve descriptions
- **🌐 Translations**: Help translate content to Filipino, Cebuano, or other local languages
- **📋 Service Information**: Add details about government services, requirements, and processes
- **🔍 Content Review**: Check for accuracy, clarity, and completeness
- **🐛 Bug Reports**: Tell us about wrong information or anything that does not work ([how to report a bug](docs/starter/STANDARDS.md#bugs))
- **💡 Suggestions**: Propose new features or improvements

#### How to Contribute (No Git Required)

1. **Find content to edit**:
   - Go to `content/services/` for service pages or `content/government/` for department pages
   - Choose a category (health, education, business, departments, etc.)
   - Click on any `.md` file to edit

2. **Make your changes**:
   - Click the pencil icon (✏️) to edit
   - Update the content using simple text formatting
   - Add new information, fix errors, or improve clarity

3. **Save your changes**:
   - Click "Commit changes..." and write a brief description of what you changed
   - Choose "Create a new branch for this commit and start a pull request"
   - A reviewer checks your change before it goes live

   [CONTENT-MANAGEMENT.md](docs/starter/CONTENT-MANAGEMENT.md) explains each step in detail.

#### Content Types You Can Edit

- **Service Descriptions**: How to apply for permits, scholarships, health services
- **Requirements**: Documents needed, eligibility criteria, deadlines
- **Contact Information**: Office locations, phone numbers, hours
- **Process Steps**: Step-by-step instructions for government services
- **Translations**: Help make content available in local languages

### For Technical Contributors

#### Content Contributors (Basic Technical)

1. **Fork the repository** on GitHub (click "Fork" at https://github.com/iyanski/betterlocalgov)
2. **Clone your fork**: `git clone https://github.com/YOUR-USERNAME/betterlocalgov.git`
3. **Add upstream remote**: `git remote add upstream https://github.com/iyanski/betterlocalgov.git`
4. **Create a content branch**: `git checkout -b content/update-health-services`
5. **Edit content files** in `content/`
6. **Test your changes**: preview with `npm run dev`, then run `npm run check`
7. **Submit a pull request** to the original repository

#### Developers

1. **Fork the repository** on GitHub (click "Fork" at https://github.com/iyanski/betterlocalgov)
2. **Clone your fork**: `git clone https://github.com/YOUR-USERNAME/betterlocalgov.git`
3. **Add upstream remote**: `git remote add upstream https://github.com/iyanski/betterlocalgov.git`
4. **Create a branch**: `git checkout -b feat/new-component` (use `fix/...` for a bug fix)
5. **Make your changes**
6. **Run all checks**: `npm run check:ci`
7. **Submit a pull request** to the original repository

#### Keeping Your Fork Updated

To get the latest changes from the original repository:

```bash
# Fetch the latest changes from upstream
git fetch upstream

# Switch to your main branch
git checkout main

# Merge upstream changes into your main branch
git merge upstream/main

# Push updates to your fork on GitHub
git push origin main
```

**Best Practice**: Always sync your fork before creating a new branch for contributions.

### Contribution Guidelines

#### Content Guidelines

- **Accuracy First**: Ensure all information is current and correct
- **Clear Language**: Write for the general public, avoid jargon
- **Complete Information**: Include all necessary details (requirements, steps, contacts)
- **Local Context**: Consider the specific needs of your community
- **Accessibility**: Use clear headings, simple language, and logical structure

#### Technical Guidelines

- Follow [STANDARDS.md](docs/starter/STANDARDS.md) and existing code patterns
- Add a test for every behavior change, and run `npm run check:ci`
- Update documentation when needed
- Ensure mobile responsiveness
- Maintain accessibility standards

### Priority Areas for Contribution

1. **Content Accuracy**: Update outdated information, fix errors
2. **Localization**: Translate content to Filipino, Cebuano, and other Philippine languages
3. **Service Coverage**: Add missing government services and programs
4. **User Experience**: Improve clarity and ease of use
5. **Accessibility**: Ensure content is accessible to all citizens

### Need Help?

- **For Contribution Rules**: Read [STANDARDS.md](docs/starter/STANDARDS.md)
- **For Content Questions**: Check [CONTENT-MANAGEMENT.md](docs/starter/CONTENT-MANAGEMENT.md)
- **Found a Bug?**: Open an issue and choose "Bug report" ([steps](docs/starter/STANDARDS.md#bugs))
- **For Technical Questions**: Open an issue on GitHub
- **For General Questions**: Contact the project maintainers

### Recognition

All contributors are recognized in our project documentation. Your contributions help make government services more accessible to all citizens!

## License

This project is licensed under the Creative Commons Zero (CC0) License - see the [LICENSE](LICENSE) file for details.

**CC0 License Benefits:**

- **Public Domain**: No restrictions on use, modification, or distribution
- **Government Friendly**: Perfect for public sector projects
- **Maximum Reusability**: Anyone can use, modify, and distribute freely
- **No Attribution Required**: Though attribution is appreciated

## Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [Tailwind CSS v4](https://tailwindcss.com/)
- UI components by [@bettergov/kapwa](https://github.com/bettergov/kapwa)
- Icons by [Lucide React](https://lucide.dev/)
- Content management with [YAML](https://yaml.org/)
- Internationalization with [i18next](https://www.i18next.com/)

---

**Made with ❤️ for Philippine Local Government Units**
