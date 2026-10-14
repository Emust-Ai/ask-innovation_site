// Runs before the page paints; keep stored values constrained to two themes.
export const themeInitScript = `(function(){try{var t=localStorage.getItem('ask-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()`
