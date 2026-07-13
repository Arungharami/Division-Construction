# Security Policy

We take the security of this project seriously. As an applied CRM prototype, it does not currently store active customer credit card details or private commercial data, but we follow industry best practices to secure our environment.

## Reporting a Vulnerability

If you discover any security vulnerability, please do **not** report it via a public GitHub issue. Instead, contact the project maintainers directly:

*   **Email:** division.construction.la@gmail.com
*   **Alternate Email:** arun.gharami@gmail.com (Project Sponsor / Lead.AI Founder)

We will investigate the issue and respond with a resolution plan within 48 hours.

## Best Practices

*   **Secrets Management:** Never commit API keys, passwords, or Firebase private credential files to the source code repository. Use local environmental override files (`.env.local`).
*   **Security Warnings:** Clearly display warning banners inside administrative dashboards indicating when standard secure credentials are bypassed for demonstration convenience.
