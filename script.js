function toggleTheme() {
  const isDark = document.getElementById('theme-switch').checked;
  document.body.className = isDark ? 'dark' : 'light';
  document.getElementById('light-img').style.display = isDark ? 'none' : 'block';
  document.getElementById('dark-img').style.display = isDark ? 'block' : 'none';
}
