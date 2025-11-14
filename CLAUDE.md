# CLAUDE.md - AI Assistant Guide

This document provides comprehensive guidance for AI assistants working on the davidmat.com repository.

## Repository Overview

**Purpose**: Personal portfolio website for David Mat
**Type**: Static HTML website
**Domain**: davidmat.com
**Hosting**: GitHub Pages
**Deployment**: Automated via GitHub Actions

## Codebase Structure

```
davidmat.com/
├── .github/
│   └── workflows/
│       └── static.yml          # GitHub Pages deployment workflow
├── index.html                  # Main landing page
├── style.css                   # Stylesheet with dark theme
├── CNAME                       # Custom domain configuration
├── README.md                   # Basic project description
└── CLAUDE.md                   # This file
```

### File Descriptions

- **index.html** (index.html:1): Main HTML document containing:
  - Professional profile and career history
  - Contact information
  - Links to personal projects
  - Semantic HTML structure without frameworks
  - Viewport meta tag for responsive design

- **style.css** (style.css:1): Custom stylesheet featuring:
  - Dark theme (Dracula-inspired: #282a36 background, #fff text)
  - Blue accent colors (#59acf3 for links)
  - Responsive design (max-width: 854px on screens ≥914px)
  - Print-friendly styles
  - Helvetica Neue font stack
  - Mobile-first approach with centered desktop layout

- **CNAME** (CNAME:1): Contains the custom domain `davidmat.com` for GitHub Pages

- **.github/workflows/static.yml** (.github/workflows/static.yml:1): GitHub Actions workflow that:
  - Triggers on pushes to `main` branch
  - Can be manually dispatched
  - Deploys entire repository to GitHub Pages
  - Uses latest GitHub Actions (v4-v5)

## Technology Stack

**Frontend**: Pure HTML5 and CSS3 (no frameworks or libraries)
**Build Tools**: None (static files served directly)
**Deployment**: GitHub Actions → GitHub Pages
**Version Control**: Git

## Development Workflows

### Making Changes

1. **Edit Files Directly**: Since this is a static site, edit HTML/CSS directly
2. **Test Locally**: Open index.html in a browser to preview changes
3. **Commit Changes**: Use clear, descriptive commit messages
4. **Push to Branch**: Push to feature branch for review
5. **Merge to Main**: Changes merged to main auto-deploy via GitHub Actions

### Deployment Process

- **Trigger**: Push to `main` branch or manual workflow dispatch
- **Process**: GitHub Actions uploads entire repository to GitHub Pages
- **Result**: Live at davidmat.com within 1-2 minutes
- **Concurrency**: Only one deployment at a time (no cancellation of in-progress deployments)

### Git Branch Strategy

- **Main Branch**: `main` - production code that auto-deploys
- **Feature Branches**: Use descriptive names (e.g., `feature/add-blog`, `fix/typo-contact`)
- **Claude Branches**: Start with `claude/` prefix and include session ID

## Key Conventions

### HTML Conventions

- Use semantic HTML5 elements
- Maintain consistent indentation (appears to be 0 spaces/tabs for top-level elements)
- Keep structure simple and accessible
- External links include full HTTPS URLs
- Email addresses obfuscated in text format (e.g., "hello [at] davidm [dot] at")

### CSS Conventions

- Mobile-first responsive design
- Colors:
  - Background: `#282a36` (dark blue-gray)
  - Text: `#fff` (white)
  - Links: `#59acf3` (light blue)
  - Link hover: `#a7d8ff` (lighter blue)
  - Code: `#ff4a14` (orange-red)
- Font sizes: Base 13px, H1 30px, H2 24px, etc.
- Consistent spacing: margin-bottom 9px for paragraphs, 18px for headings
- Print styles: Convert colors to black for printing

### Content Guidelines

- Professional tone throughout
- Concise, scannable content
- External links to companies/certifications
- Contact section includes LinkedIn and email
- Personal projects link to GitHub profile

## Common Tasks for AI Assistants

### Adding New Content

1. Edit index.html:1 directly
2. Follow existing HTML structure and semantic elements
3. Ensure links use full URLs
4. Test responsive layout by resizing browser

### Styling Changes

1. Edit style.css:1
2. Maintain dark theme color scheme
3. Test on mobile viewport (width < 914px)
4. Verify print styles if adding new elements
5. Check media query behavior at 914px breakpoint

### Fixing Typos

Note: There's a typo in index.html:6 - `typce` should be `type`
```html
<!-- Current (incorrect) -->
<link rel="stylesheet" typce="text/css" href="style.css">

<!-- Should be -->
<link rel="stylesheet" type="text/css" href="style.css">
```

### Updating LinkedIn URL

There's a missing protocol in index.html:20:
```html
<!-- Current (missing https://) -->
<a href="www.linkedin.com/in/davidmat">LinkedIn</a>

<!-- Should be -->
<a href="https://www.linkedin.com/in/davidmat">LinkedIn</a>
```

### Adding New Sections

1. Follow the pattern: `<h1>Section Title</h1>` followed by `<p>` tags
2. Maintain consistent spacing (empty line between sections)
3. Use semantic HTML tags appropriately
4. Ensure new content is responsive-friendly

## Testing Checklist

Before committing changes:

- [ ] Open index.html in browser to verify visual appearance
- [ ] Test on mobile viewport (< 414px width)
- [ ] Test on desktop viewport (> 914px width)
- [ ] Verify all links are functional
- [ ] Check color contrast for accessibility
- [ ] Validate HTML if making structural changes
- [ ] Ensure no console errors
- [ ] Preview print layout (Cmd/Ctrl + P)

## Deployment Checklist

- [ ] Changes committed with clear message
- [ ] Branch pushed to remote
- [ ] Pull request created (if not pushing directly to main)
- [ ] PR reviewed and approved (if applicable)
- [ ] Merged to main branch
- [ ] Verify GitHub Actions workflow succeeds
- [ ] Check live site at davidmat.com (wait 1-2 minutes)

## Known Issues

1. **Typo in HTML**: index.html:6 has `typce` instead of `type`
2. **Missing Protocol**: index.html:20 LinkedIn link missing `https://`
3. **No Automated Testing**: No HTML validation or link checking in CI/CD
4. **No Build Process**: Direct file serving means no optimization/minification

## Important Notes for AI Assistants

- **No Build Step**: This is a static site with no build process. Changes to HTML/CSS are immediately reflected after deployment.
- **No Dependencies**: No package.json, npm, or other dependency management.
- **Simple Deployment**: Pushing to main automatically deploys everything.
- **Custom Domain**: CNAME file must remain unchanged to preserve custom domain.
- **Responsive Testing**: Always test mobile and desktop layouts when making visual changes.
- **Link Validation**: Manually verify external links as there's no automated checking.
- **Accessibility**: Maintain semantic HTML and sufficient color contrast.
- **Performance**: Keep images optimized; currently no images in use.

## Git Commit Message Guidelines

Follow these patterns based on recent commits:
- Use imperative mood (e.g., "Add", "Fix", "Update")
- Keep messages concise
- Can be informal for small changes
- Examples from history: "Obsfusctsations", "Changed my mind again, hello it is", "Hi", "Hey"

## Resources

- **Live Site**: https://davidmat.com
- **GitHub Repository**: https://github.com/davidmat/davidmat.com
- **LinkedIn**: https://www.linkedin.com/in/davidmat (note: needs protocol fix)
- **GitHub Profile**: https://github.com/davidmat

## Questions or Clarifications

If you need clarification on:
- **Design decisions**: Refer to existing style.css:1 patterns
- **Content changes**: Consult with repository owner (David Mat)
- **Deployment issues**: Check .github/workflows/static.yml:1 and GitHub Actions logs
- **Domain configuration**: Don't modify CNAME:1 without explicit approval

---

**Last Updated**: 2025-11-14
**Document Version**: 1.0.0
**Maintained By**: AI Analysis of Repository Structure
