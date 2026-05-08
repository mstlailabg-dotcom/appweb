export function ThemeScript() {
  const script = `
    (() => {
      try {
        const stored = localStorage.getItem('mr-chats-theme');
        const theme = stored === 'light' || stored === 'dark'
          ? stored
          : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        document.documentElement.dataset.theme = theme;
      } catch (error) {
        document.documentElement.dataset.theme = 'dark';
      }
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

