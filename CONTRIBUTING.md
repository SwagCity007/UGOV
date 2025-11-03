# Contributing to UGOV

Thank you for your interest in contributing to UGOV! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Assume good intentions

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/UGOV.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Follow the setup guide in `docs/SETUP.md`

## Development Workflow

### 1. Before You Start

- Check existing issues to avoid duplicate work
- Comment on the issue you want to work on
- Discuss major changes before implementing

### 2. Making Changes

- Follow the existing code style
- Keep changes focused and atomic
- Write clear commit messages
- Add comments for complex logic
- Update documentation as needed

### 3. Testing

- Test your changes thoroughly
- Verify on both iOS and Android (if possible)
- Ensure no existing functionality breaks
- Add screenshots for UI changes

### 4. Submitting

- Push your changes to your fork
- Create a pull request to the main repository
- Fill out the PR template completely
- Respond to review feedback promptly

## Code Style Guidelines

### JavaScript/React Native

- Use ES6+ syntax
- Use functional components with hooks
- Follow existing naming conventions:
  - Components: PascalCase (e.g., `MapScreen`)
  - Files: camelCase for utilities, PascalCase for components
  - Variables: camelCase
  - Constants: UPPER_SNAKE_CASE

### Code Structure

```javascript
// Imports
import React from 'react';
import { View, Text } from 'react-native';

// Component
const MyComponent = ({ prop1, prop2 }) => {
  // Hooks
  const [state, setState] = useState(null);
  
  // Functions
  const handleAction = () => {
    // Implementation
  };
  
  // Render
  return (
    <View>
      <Text>Content</Text>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

// Export
export default MyComponent;
```

### Comments

- Use JSDoc for functions and components
- Explain "why" not "what" for complex logic
- Keep comments up-to-date

```javascript
/**
 * Fetches representatives by location coordinates
 * @param {number} latitude - Latitude coordinate
 * @param {number} longitude - Longitude coordinate
 * @returns {Promise<Array>} Array of representatives
 */
async function getRepresentatives(latitude, longitude) {
  // Implementation
}
```

## Project Structure

When adding new features:

### New Screen
1. Create screen file in `src/screens/`
2. Add to navigation in `src/navigation/AppNavigator.js`
3. Update Context if needed
4. Add documentation

### New API Service
1. Create service file in `src/services/`
2. Follow existing patterns
3. Include error handling
4. Add JSDoc comments

### New Component
1. Create in `src/components/`
2. Make it reusable
3. Add PropTypes or TypeScript types
4. Document usage

## Commit Messages

Follow conventional commits format:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(bills): add bill voting feature
fix(map): resolve location permission issue
docs(readme): update setup instructions
refactor(api): simplify error handling
```

## Pull Request Guidelines

### PR Title
Use the same format as commit messages:
```
feat(bills): Add bill voting feature
```

### PR Description Template
```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested on iOS
- [ ] Tested on Android
- [ ] Tested on Web

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-reviewed the code
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] No new warnings
- [ ] Added tests (if applicable)
```

## Reporting Bugs

Use the GitHub issue tracker and include:

1. **Title:** Clear, descriptive title
2. **Description:** What happened vs. what should happen
3. **Steps to Reproduce:**
   - Step 1
   - Step 2
   - Step 3
4. **Environment:**
   - Device: iPhone 13 / Pixel 6 / Web
   - OS: iOS 16 / Android 13
   - App Version: 1.0.0
5. **Screenshots:** If applicable
6. **Logs:** Error messages or console output

## Feature Requests

Include:
1. **Problem:** What problem does this solve?
2. **Solution:** Your proposed solution
3. **Alternatives:** Other solutions considered
4. **Additional Context:** Mockups, examples, etc.

## Documentation

When updating documentation:

- Keep it clear and concise
- Include examples where helpful
- Update table of contents
- Check for broken links
- Use proper markdown formatting

## Review Process

1. **Automated Checks:** Must pass CI/CD
2. **Code Review:** At least one approval required
3. **Testing:** Changes must be tested
4. **Documentation:** Must be up-to-date

Reviewers will check for:
- Code quality and style
- Test coverage
- Performance implications
- Security concerns
- Documentation completeness

## Questions?

- Check existing documentation
- Search closed issues
- Ask in discussions
- Open a new issue with the "question" label

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Thank You!

Your contributions make UGOV better for everyone. We appreciate your time and effort!
