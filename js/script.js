// Portfolio landing page: project navigation is handled by semantic links.
document.querySelectorAll('.project-card a').forEach(link => { link.setAttribute('aria-label', `Open ${link.closest('.project-card').querySelector('h3').textContent}`); });
