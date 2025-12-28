const darkMode: boolean = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
document.body.classList.toggle('dark', darkMode);
console.log('TypeScript → JavaScript done');