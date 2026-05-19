Plan: Pomodoro Web App
Responsibilities by file
index.html

Define the app structure and semantics.
Include timer display, session type label, circular progress indicator container, control buttons, session counter, and hidden sound element.
Keep markup minimal and browser-native.
style.css

Style layout, typography, and button states.
Build the circular progress indicator visuals.
Ensure the UI is centered and accessible.
Provide visual feedback for work vs break states.
app.js

Manage timer state and session logic.
Handle DOM references and event listeners.
Update the timer display and circular progress.
Control pause/resume/reset behavior.
Play sound on session transitions.
Persist session counter in localStorage.
app.js function signatures
function initApp()
function bindDOMElements()
function loadSessionCount()
function saveSessionCount()
function formatTime(seconds)
function updateTimerDisplay(seconds)
function updateProgressCircle(remainingSeconds, totalSeconds)
function startTimer()
function pauseTimer()
function resumeTimer()
function resetTimer()
function switchSession()
function tick()
function playTransitionSound()
Step-by-step build order
Create HTML structure
Add CSS layout and progress styles
Wire up DOM references and helper functions
Implement countdown, start/pause/resume/reset
Handle session transitions and sound
Persist session counter
Verify app flow and polish
Incremental implementation prompts
index.html structure

“Create index.html with a centered Pomodoro layout, including a heading, a timer label, a numeric time display, a circular progress indicator placeholder, start/pause/resume/reset buttons, and a session counter element.”
style.css base styling

“Write style.css to center the app, style the timer panel, buttons, and session counter, and define the appearance of the circular progress indicator using pure CSS or SVG styling.”
app.js initialization

“In app.js, declare constants for work and break durations, set up state variables for remaining time, current mode, timer running state, and session count, then query the DOM and render the initial UI.”
Timer control functions

“Implement startTimer, pauseTimer, resumeTimer, resetTimer, and tick so the timer counts down every second, updates the display, and toggles the running state correctly.”
Session transitions and sound

“Add switchSession so the app alternates between work and break modes when the timer reaches zero, updates labels, increments the session count, and calls playTransitionSound at each transition.”
Local storage persistence

“Implement loadSessionCount and saveSessionCount to persist the session counter in localStorage, and ensure the counter is read on page load and updated whenever a session completes.”
Final testing and polish

“Test the full app manually: start the timer, pause/resume, reset, observe the circular progress, verify the sound on transition, and refresh the page to confirm the session counter persists.”


Verification
Confirm index.html, style.css, and app.js are the only files used.
Verify work sessions are 25 minutes and breaks are 5 minutes.
Confirm pause, resume, and reset all behave correctly.
Check the circular indicator updates as time passes.
Ensure a sound plays once per session transition.
Reload the page and verify the session counter remains stored.
