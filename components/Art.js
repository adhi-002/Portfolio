// Line drawings used around the page. All decorative.
const ARROWS = {
  down: 'M12 4v15m-6-6 6 6 6-6',
  up: 'M12 20V5m-6 6 6-6 6 6',
  diagonal: 'M6 18 18 6M7 6h11v11',
};

export function Arrow({ to }) {
  return (
    <svg className="arrow" data-to={to} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={ARROWS[to]} />
    </svg>
  );
}

// The real Buildify logo, redrawn as vectors from his PNG. Don't restyle its shapes.
const LOGO_DOTS = [[88.3, 135.3, 123], [112.2, 139.1, 169], [124.5, 160.8, 49], [115.4, 183.5, 95], [91.7, 190.6, 148], [71.6, 176.6, 18], [69.9, 151.6, 68]];

export function BuildifyWordmark() {
  return (
    <svg className="wordmark" viewBox="188 124 556 76" fill="currentColor" fillRule="evenodd" role="img" aria-label="Buildify">
      <path d="M188 124h46c14 0 22 8 22 19.5 0 6.5-2.5 11-6.5 14 7.5 3.5 12.5 9.5 12.5 19 0 14-10 22.5-26 22.5h-48zM203 138.5v14.5h30c5 0 7.5-3 7.5-7.5s-3-7-8-7zM203 166v19h33c6 0 9-4 9-9.5s-3-9.5-9-9.5z" />
      <path d="M273 124h16v40c0 14 8 22 21.5 22s21.5-8 21.5-22v-40h16v41c0 22-14 35-37.5 35S273 187 273 165zM363 124h16v75h-16zM398 124h16v61h43v14h-59z" />
      <path d="M471 124h37c22 0 37 15 37 37.5S530 199 508 199h-37zM486 138v47h21.5c13.5 0 21.5-9 21.5-23.5S521 138 507.5 138zM558 124h16v75h-16zM592 124h67v14h-51v19h43v13h-43v29h-16zM664 124h18.5l21.5 42 22-42h18l-32 57v18h-16v-18z" />
    </svg>
  );
}

export function BuildifyArt() {
  return (
    <svg className="build-art" viewBox="-14.7 79 220 165" fill="none" aria-hidden="true">
      <defs><pattern id="build-grid" x="-3.7" y="84.5" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M11 0H0v11" stroke="#fff" strokeWidth=".5" strokeOpacity=".26" /></pattern></defs>
      <rect x="-3.7" y="84.5" width="198" height="154" fill="url(#build-grid)" />
      <path d="M-3.7 95V84.5h11m176 0h11V95M-3.7 228v10.5h11m176 0h11V228M95.3 84.5v154m-99-77h198" stroke="#fff" strokeWidth=".5" strokeOpacity=".7" />
      <circle cx="95.3" cy="161.5" r="57.5" fill="#263acb" stroke="#fff" strokeWidth="11" />
      <g className="build-mark" fill="#fff">
        {LOGO_DOTS.map(([x, y, turn]) => <ellipse key={turn} cx={x} cy={y} rx="10.1" ry="7.9" transform={`rotate(${turn} ${x} ${y})`} />)}
      </g>
    </svg>
  );
}

const SHAPES = {
  pos: <><rect x="30" y="20" width="60" height="47" rx="3" /><path d="M30 55h60M60 67v13m-17 0h34M44 33h19m-19 9h10m16 0 4 4 8-9" /></>,
  files: <><path d="M28 30h22l7 8h35v42H28zM28 47h64" /><path d="M60 73V56m-7 7 7-7 7 7" /></>,
  // A picture with a keyhole: a message hidden in an image.
  hidden: <><rect x="26" y="22" width="68" height="56" rx="3" /><path d="m26 66 18-17 11 10m14-3 9-9 16 15" /><circle cx="42" cy="36" r="5" /><circle cx="62" cy="54" r="6" /><path d="m59 59-3 12h12l-3-12" /></>,
  table: <><rect x="26" y="16" width="40" height="68" rx="5" /><path d="M34 28h9v9h-9zM49 28h9v9h-9zM34 43h9v9h-9zM49 43h4v4h-4zM55 49h4v4h-4zM34 62h24M34 70h15" /><path d="M74 34h24v18H86l-7 7v-7h-5z" /><path d="M81 43h.1M86 43h.1M91 43h.1" strokeLinecap="round" strokeWidth="3" /></>,
  store: <><path d="M34 42h52l5 41H29zM47 43V32a13 13 0 0 1 26 0v11" /><path d="M53 60c0 6 3 9 7 9s7-3 7-9" /></>,
};

export function ProjectArt({ shape }) {
  return (
    <div className={`project-art ${shape}`}>
      <svg viewBox="0 0 120 100" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{SHAPES[shape]}</svg>
    </div>
  );
}

// Contact logos. GitHub, LinkedIn and LeetCode are the official shapes (from Simple Icons). Don't restyle them.
const CONTACT_LOGOS = {
  email: 'M2 4h20a2 2 0 0 1 2 2v.6l-12 7.2L0 6.6V6a2 2 0 0 1 2-2zM0 8.9l12 7.2 12-7.2V18a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z',
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  leetcode: 'M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z',
};

export function ContactLogo({ name }) {
  return <svg className="contact-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={CONTACT_LOGOS[name]} /></svg>;
}
