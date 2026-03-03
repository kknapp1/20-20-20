# 20-20-20 Eye Break Timer

Minimal web app that follows the eye-strain rule:

- `20 minutes` focus (green)
- turns `red + flashing` when break is due
- click red button to start `20 seconds` rest (yellow)
- automatically returns to green and restarts the 20-minute cycle

## Run

Open [index.html](index.html) in a browser.
Hosted version: https://kknapp1.github.io/20-20-20/index.html

No build step and no dependencies are required.

## Borderless / Always-on-top Notes

A normal browser tab cannot reliably force itself "always on top".

Practical options:

1. Open in a small standalone window (Chrome/Edge app mode):  
   `msedge --app="file:///C:/YLApplicationDevelopment/20-20-20/index.html"`  
   or  
   `chrome --app="file:///C:/YLApplicationDevelopment/20-20-20/index.html"`
2. Use your OS tools (PowerToys Always On Top on Windows) to pin that window above others.

## Future Improvements

- Add optional sound notification when state changes to red.
- Add configurable intervals.
- Save timer state in local storage.
