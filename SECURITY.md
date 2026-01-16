# Security Policy

## Supported Versions

We release patches for security vulnerabilities in the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

We take the security of Free Image Editor seriously. If you believe you have found a security vulnerability, please report it to us as described below.

### How to Report

**Please do NOT report security vulnerabilities through public GitHub issues.**

Instead, please report them via email to the project maintainer. You can find contact information at [webdevservices.in](https://www.webdevservices.in).

Please include the following information:

- Type of issue (e.g., XSS, CSRF, etc.)
- Full paths of source file(s) related to the issue
- The location of the affected source code (tag/branch/commit or direct URL)
- Step-by-step instructions to reproduce the issue
- Proof-of-concept or exploit code (if possible)
- Impact of the issue, including how an attacker might exploit it

### What to Expect

- You should receive an acknowledgment within 48 hours
- We will investigate and update you about the progress
- We will work on a fix and coordinate the release
- We will credit you for the discovery (unless you prefer to remain anonymous)

## Security Considerations

### Client-Side Processing

This application processes all images client-side in the browser. This means:

- ✅ Your images are never uploaded to any server
- ✅ All processing happens locally on your device
- ✅ No data is collected or stored by us
- ✅ Works offline once the page is loaded

### External Dependencies

The application uses the following external libraries via CDN:

- Tailwind CSS
- Fabric.js
- SweetAlert2
- Google Material Symbols

We recommend reviewing these dependencies if you have security concerns.

### Best Practices

When using this application:

- Only load images from trusted sources when using the URL feature
- Be cautious with CORS-enabled images from unknown sources
- Keep your browser updated for the latest security patches
- Use HTTPS when accessing the application online

## Disclosure Policy

When we receive a security bug report, we will:

1. Confirm the problem and determine affected versions
2. Audit code to find any similar problems
3. Prepare fixes for all supported versions
4. Release new versions as soon as possible

## Comments on this Policy

If you have suggestions on how this process could be improved, please submit a pull request or open an issue.

---

**Last Updated**: January 17, 2026
