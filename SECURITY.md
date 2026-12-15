# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in **MagicTool AI Studio**, please report it responsibly rather than opening a public issue containing exploit details or exposed credentials.

- **Email:** gianguyen318206@gmail.com
- **GitHub:** Open a private security advisory under the repository's **Security** tab when available.

Please include:
- A clear description of the vulnerability and potential impact
- Steps or a minimal reproduction to confirm the issue
- Any suggested remediation if you have one

## Security Hygiene for Contributors

- Never hardcode API keys, tokens, private endpoints, or personal filesystem paths in code or configuration files.
- Use `.env.local` for local secrets and only commit sanitized examples in `.env.example`.
