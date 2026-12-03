const root = document.documentElement;
const storedTheme = localStorage.getItem('theme');

if (storedTheme === 'light') {
  root.classList.remove('dark');
} else {
  root.classList.add('dark');
}

export {};
