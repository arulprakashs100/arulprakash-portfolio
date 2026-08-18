/**
 * MAIN ENTRY SCRIPT - LUXURY PORTFOLIO MASTER
 * Coordinates Background Engine, Loader Controller, and initializes all section modules
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Background Engine & Section Controllers
  if (window.initBackgroundEngine) window.initBackgroundEngine();
  if (window.initNavbar) window.initNavbar();
  if (window.initAbout) window.initAbout();
  if (window.initSkills) window.initSkills();
  if (window.initProjects) window.initProjects();
  if (window.initExperience) window.initExperience();
  if (window.initCertificates) window.initCertificates();
  if (window.initRobotics) window.initRobotics();
  if (window.initContact) window.initContact();
  if (window.initLuxuryEffects) window.initLuxuryEffects();

  // Instantiate Loader Controller
  window.loaderApp = new LoaderController();
  window.loaderApp.startSequence();

  // Replay Loader Event Listener
  const replayBtn = document.getElementById('replay-btn');
  if (replayBtn) {
    replayBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.loaderApp.replay();
    });
  }
});
