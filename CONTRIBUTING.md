# Contributing to Discord Bot API

Thank you for your interest in contributing! 🎉

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/elbaronn/discord-bot-api/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Your environment (Node version, OS, etc.)

### Suggesting Features

1. Open an issue with the `enhancement` label
2. Describe the feature and its use case
3. Explain why it would be useful

### Pull Requests

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages: `git commit -m "Add: feature description"`
6. Push to your fork: `git push origin feature/your-feature-name`
7. Open a Pull Request

### Development Setup

```bash
# Clone your fork
git clone https://github.com/elbaronn/discord-bot-api.git
cd discord-bot-api

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Add your Discord credentials to .env
# Then start development
npm run dev
```

### Code Style

- Use meaningful variable names
- Add comments for complex logic
- Follow existing code structure
- Keep functions small and focused

### Security

- Never commit tokens or API keys
- Report security vulnerabilities privately via email (not public issues)
- See [SECURITY.md](SECURITY.md) for security guidelines

## Questions?

Feel free to open a discussion or issue if you have questions!
