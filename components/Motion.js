'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

// All scroll motion lives here. If it never runs, the page is a normal, complete page.
// The opening animation and the diagram's transitions are CSS, in globals.css.
export default function Motion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    // Reading progress line. It only follows the visitor's own scrolling, so it also runs
    // with reduced motion. It stays hidden without JavaScript.
    mm.add('all', () => {
      const line = document.querySelector('.progress');
      line.hidden = false;
      gsap.fromTo(line.firstElementChild, { scaleX: 0 }, {
        scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true },
      });

      // Mark the section being read in the title bar.
      const links = gsap.utils.toArray('.site-head :is(nav a, .contact-link)');
      const mark = (current) => links.forEach((link, i) => {
        if (i === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      links.forEach((link, i) => {
        const section = document.querySelector(link.hash);
        ScrollTrigger.create({
          trigger: section,
          // Contact is too short to reach the usual line, so the end of the page counts too.
          start: () => Math.min(
            section.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4,
            ScrollTrigger.maxScroll(window) - 10,
          ),
          onEnter: () => mark(i),
          onLeaveBack: () => mark(i - 1),
        });
      });
      return () => { line.hidden = true; mark(-1); };
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ anchors: true });
      const tick = (time) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);

      // The dots in the Buildify logo turn, passing their true position as the section is centred.
      gsap.fromTo('.build-mark', { rotation: -90, svgOrigin: '95.3 161.5' }, {
        rotation: 90, svgOrigin: '95.3 161.5', ease: 'none',
        scrollTrigger: { trigger: '.buildify', start: 'top bottom', end: 'bottom top', scrub: true },
      });

      // Experience drawings: shapes fit into the app window, the radar sweeps round and locks
      // on to the weak spot, and data moves down the network cables.
      const scene = (name) => gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: `.job-art.${name}`, start: 'top 90%', end: 'center 45%', scrub: 0.6 },
      });
      const blocks = scene('blocks');
      gsap.utils.toArray('.block').forEach((block, i) => {
        const [x, y] = block.dataset.from.split(' ').map(Number);
        blocks.from(block, { x, y, opacity: 0, duration: 1, ease: 'power2.inOut' }, i * 0.45);
      });
      scene('radar')
        .from('.radar-sweep', { rotation: -360, svgOrigin: '158 172', duration: 2 })
        .from('.radar-lock', { scale: 1.7, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.out' }, 1.5);
      gsap.fromTo('.packets', { strokeDashoffset: 144 }, {
        strokeDashoffset: -176, ease: 'none',
        scrollTrigger: { trigger: '.job-art.topology', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });

      let alive = true;
      document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(); });

      return () => {
        alive = false;
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    // Each step card sets data-step on the section as it reaches its resting place beside
    // (or under) the diagram. CSS does the rest. Very short screens can't hold both at once,
    // so they get the plain version. Keep 640px in step with globals.css.
    mm.add('(prefers-reduced-motion: no-preference) and (min-height: 640px)', () => {
      const research = document.querySelector('.research');
      research.dataset.step = 1;
      gsap.utils.toArray('.step').forEach((card, i, cards) => {
        if (i === 0) return;
        ScrollTrigger.create({
          trigger: card,
          start: () => {
            const rest = parseFloat(getComputedStyle(card).scrollMarginTop)
              + parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + card.offsetHeight / 2;
            const natural = card.getBoundingClientRect().top + window.scrollY - rest;
            // On tall screens the page can end first, so always leave room for the last steps.
            const latest = ScrollTrigger.maxScroll(window) - 40 - (cards.length - 1 - i) * 120;
            return Math.min(natural, latest);
          },
          onEnter: () => { research.dataset.step = i + 1; },
          onLeaveBack: () => { research.dataset.step = i; },
        });
      });
      return () => { delete research.dataset.step; };
    });

    return () => mm.revert();
  }, []);
  return null;
}
