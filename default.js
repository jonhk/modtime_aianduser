// Source - https://stackoverflow.com/a/50438506
// Posted by Michael Karpinski
// Retrieved 2026-11-23, License - CC BY-SA 4.0
// AI Addition
const dateDisplay = document.getElementById("date");
const timeDisplay = document.getElementById("time");
const cityDisplay = document.getElementById("city"); // <-- ADDED: cached city element

// AI Code, Time Zone
// 1. Get the IANA time zone string (e.g., "America/Los_Angeles" or "America/Argentina/Buenos_Aires")
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone; // <-- MOVED UP so refreshTime() can use it

if (timeZone) {
  // 2. Extract the city portion after the last slash and replace underscores with spaces
  const rawCity = timeZone.split('/').pop();
  const formattedCity = rawCity.replace(/_/g, ' ');

  // 3. Display it in the <p> tag
  cityDisplay.textContent = formattedCity; // <-- UPDATED to use cached cityDisplay
} else {
  cityDisplay.textContent = '🙃 Location unavailable'; // <-- UPDATED to use cached cityDisplay
}

// <-- ADDED: Check if macOS, iOS, or iPadOS reports Light/Dark Mode
const supportsSystemTheme =
  window.matchMedia && window.matchMedia('(prefers-color-scheme)').media !== 'not all';
const darkModeQuery = supportsSystemTheme
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : null;

// <-- UPDATED: Apply background (#f6ede8 / #45362d) and text color (#000000 / #ffffff)
function applyThemeColors(now) {
  let isDark;

  if (darkModeQuery) {
    // Follow macOS, iOS, or iPadOS Light / Dark / Auto Mode directly
    isDark = darkModeQuery.matches;
  } else {
    // Fallback: use standard daytime (06:00–17:59) vs. nighttime (18:00–05:59) in the timeZone
    const hour = Number(
      new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        hourCycle: 'h23',
        ...(timeZone && { timeZone })
      }).format(now)
    );
    isDark = hour < 6 || hour >= 18;
  }

  // <-- ADDED: Set page background color
  document.body.style.backgroundColor = isDark ? "#45362d" : "#f6ede8";

  // <-- ADDED: Set #date, #time, #city text color (white in dark mode, black in light mode)
  const textColor = isDark ? "#ffffff" : "#000000";
  [dateDisplay, timeDisplay, cityDisplay].forEach((el) => {
    if (el) el.style.color = textColor;
  });
}

function refreshTime() {
  const now = new Date();
  const timeZoneOption = timeZone ? { timeZone } : {}; // <-- ADDED: pass resolved timeZone to formatters

  dateDisplay.textContent = now.toLocaleDateString(undefined, timeZoneOption); // <-- UPDATED
  timeDisplay.textContent = now.toLocaleTimeString(undefined, timeZoneOption); // <-- UPDATED
  applyThemeColors(now); // <-- UPDATED: keep background & text colors synced on every tick
}

refreshTime();
setInterval(refreshTime, 1000);

// <-- ADDED: Instant switch when toggling Light/Dark Mode in Control Center or Settings
if (darkModeQuery) {
  if (darkModeQuery.addEventListener) {
    darkModeQuery.addEventListener('change', () => applyThemeColors(new Date())); // <-- UPDATED
  } else if (darkModeQuery.addListener) {
    darkModeQuery.addListener(() => applyThemeColors(new Date())); // <-- UPDATED: Older iOS Safari fallback
  }
}
