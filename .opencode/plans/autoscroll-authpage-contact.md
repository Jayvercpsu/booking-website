# Auto scroll-to-top on form submissions

## AuthPage.jsx — 2 edits

1. In `handleSignUp()`, add `window.scrollTo({ top: 0, behavior: 'smooth' })` right before `setLoading(true)`.

2. In `handleLogin()`, add `window.scrollTo({ top: 0, behavior: 'smooth' })` right before `setLoading(true)`.

## Contact.jsx — 1 edit

3. In `handleSubmit()`, add `window.scrollTo({ top: 0, behavior: 'smooth' })` right after `e.preventDefault()`.
