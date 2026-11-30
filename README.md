# Aurora: 3D Animated Login UI (React + Vite)

A front-end-only demo with a premium purple/blue/dark theme.
**No backend and no real authentication.** `localStorage` only saves demo preferences (theme and remembered email).

## Features
- Floating 3D shapes (cubes, spheres, rings) using CSS `perspective`, `transform-style: preserve-3d`, `rotateX/Y` and `@keyframes`
- Mouse-driven 3D card tilt with glare (`TiltCard`)
- Animated floating-label inputs, animated buttons, loading spinner
- Password show/hide toggle
- JavaScript validation (email format, password length and number)
- Remember me and Forgot password UI
- Light and dark themes (saved in localStorage)
- Smooth 3D view transitions (login, forgot password, success)
- Fully responsive, keyboard-focus styles, `prefers-reduced-motion` support

- Sign-up page with confirm password, live strength meter and terms checkbox
- Social login buttons (demo only) and a small dashboard view with 3D tiles
- Mouse parallax on the floating shapes

## Run
Requires Node.js 18+.

```bash
npm install
npm run dev
```
Open the URL shown (usually http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## Structure
```
src/
  App.jsx                    views, theme, remembered email
  styles.css                 themes, 3D, animations
  components/
    FloatingShapes.jsx  TiltCard.jsx  InputField.jsx  Button.jsx
    ThemeToggle.jsx  LoginForm.jsx  ForgotPassword.jsx
    SignupForm.jsx  PasswordStrength.jsx  SocialButtons.jsx  Dashboard.jsx
  hooks/useLocalStorage.js
  utils/validators.js
```
Any password with 8+ characters and a number passes validation in this demo.
