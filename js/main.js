/**
 * main.js — Entry point. Imports and initializes all modules.
 */

import * as Canvas from './canvas.js';
import * as Typewriter from './typewriter.js';
import * as Navbar from './navbar.js';
import * as Theme from './theme.js';
import * as Observer from './observer.js';
import * as Tilt from './tilt.js';
import * as Animations from './animations.js';
import * as Projects from './projects.js';

// Initialize everything once DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Canvas.init();
    Theme.init();
    Navbar.init();
    Typewriter.init();
    Projects.init(); // MUST run before Observer and Tilt
    Observer.init();
    Tilt.init();
    Animations.init();
});
