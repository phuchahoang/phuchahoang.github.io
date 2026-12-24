/* ==========================================================
   script.js - Harry's personal website
   Shared JavaScript for every page.

   This one file is loaded on all six pages. Each feature first
   checks whether its HTML exists on the current page, and only
   runs if it does, so nothing breaks on pages that don't use it.

   Features
   1. Dark/light mode button      (every page)
   2. Numbered lists [3] [2] [1]  (research, talks, teaching, misc)
   3. Copy-email button           (homepage)
   4. Current year in the footer  (every page)
   ========================================================== */


/* ----------------------------------------------------------
   1. DARK/LIGHT MODE BUTTON
   Adds or removes class="dark-mode" on the <html> element.
   style.css swaps the color variables when that class is there.
   The choice is saved in localStorage, so it carries over to
   every page and to the next visit.
   ---------------------------------------------------------- */

// The name used to save the choice in the browser's storage
const THEME_STORAGE_KEY = 'harry-site-theme';

// The "dark mode" button in the header
const themeToggle = document.querySelector('#theme-toggle');

// Turns dark mode on (true) or off (false) and updates the button
function setDarkMode(isDark) {
  // classList.toggle(name, force) adds the class if force is true, removes it if false
  document.documentElement.classList.toggle('dark-mode', isDark);

  if (themeToggle) {
    // aria-pressed tells screen readers (and style.css) whether dark mode is on
    themeToggle.setAttribute('aria-pressed', String(isDark));

    // Swap the icon: a moon in light mode (click for dark), a sun in dark mode (click for light)
    const icon = themeToggle.querySelector('.theme-icon');
    if (icon) {
      icon.textContent = isDark ? '☀️' : '🌙';
    }
  }
}

// Reads the saved choice. try/catch is used because some browsers block storage.
function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);   // "dark", "light", or null
  } catch (error) {
    return null;
  }
}

// Saves the choice (ignored if storage is blocked)
function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // Storage unavailable: the button still works, it just won't be remembered
  }
}

// When the page loads: light mode (your beige graph paper) unless the visitor chose dark before.
// To follow the visitor's device setting instead, replace the line below with:
// setDarkMode(getSavedTheme() ? getSavedTheme() === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
setDarkMode(getSavedTheme() === 'dark');

// When the button is clicked: flip the mode and save it
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDarkNow = document.documentElement.classList.contains('dark-mode');
    setDarkMode(!isDarkNow);
    saveTheme(!isDarkNow ? 'dark' : 'light');
  });
}


/* ----------------------------------------------------------
   2. NUMBERED LISTS  [3] [2] [1]
   Finds every <ol class="numbered-list"> and puts a [n] label
   in front of each item. The FIRST item gets the BIGGEST number,
   so the newest item (at the top) is [3], then [2], then [1].
   Add a new item at the top of a list and every number updates
   by itself the next time the page loads.
   ---------------------------------------------------------- */
const numberedLists = document.querySelectorAll('ol.numbered-list');

numberedLists.forEach((list) => {
  // Only the list's own items (not items of a list nested inside one of them)
  const items = Array.from(list.children).filter((child) => child.tagName === 'LI');

  items.forEach((item, index) => {
    const label = document.createElement('span');
    label.className = 'list-number';
    label.textContent = `[${items.length - index}]`;   // e.g. 3 items -> [3], [2], [1]
    item.prepend(label);                                // put the label at the start of the item
  });

  // Tells style.css to hide the browser's own "3. 2. 1." numbers
  list.classList.add('is-numbered');
});


/* ----------------------------------------------------------
   3. COPY-EMAIL BUTTON
   Copies the address in the button's data-email attribute to the
   clipboard and shows a short confirmation underneath.
   ---------------------------------------------------------- */
const copyButton = document.querySelector('#copy-email');

if (copyButton) {
  const copyStatus = document.querySelector('#copy-status');
  const originalLabel = copyButton.textContent;

  copyButton.addEventListener('click', async () => {
    const email = copyButton.dataset.email;

    try {
      // The Clipboard API works on https:// sites (like github.io) and on Live Server
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = `copied ${email} to your clipboard.`;
      copyButton.textContent = 'copied!';
    } catch (error) {
      // Some browsers block clipboard access; show the address so it can be copied by hand
      copyStatus.textContent = `couldn't copy automatically. my email is ${email}.`;
    }

    // Put the button's label back after 2 seconds
    setTimeout(() => {
      copyButton.textContent = originalLabel;
    }, 2000);
  });
}


/* ----------------------------------------------------------
   4. CURRENT YEAR IN THE FOOTER
   Replaces the year inside <span class="current-year"> with this
   year, so the copyright line never goes out of date.
   ---------------------------------------------------------- */
document.querySelectorAll('.current-year').forEach((element) => {
  element.textContent = new Date().getFullYear();
});