import { Arrow, BuildifyArt, BuildifyWordmark, ContactLogo, ProjectArt } from '../components/Art';
import ExperienceArt from '../components/ExperienceArt';
import Motion from '../components/Motion';
import Network from '../components/Network';
import ThemeToggle from '../components/ThemeToggle';

const nav = [['Buildify', 'buildify'], ['Work', 'work'], ['Experience', 'experience'], ['Research', 'research'], ['About', 'about']];

const steps = [
  { kind: 'local', label: 'Local training', title: 'Train locally', text: 'Each hospital trains the model on its own network traffic. That data never leaves the building.' },
  { kind: 'up', label: 'Aggregation', title: 'Share the learning', text: 'Hospitals send only what the model learned to a central server, which combines it all.' },
  { kind: 'down', label: 'Distribution', title: 'Get a better detector', text: 'Every hospital gets back one shared model for spotting attacks.' },
];

const roles = [
  { title: 'Find clients', text: 'Outreach, cold calls and lead generation.' },
  { title: 'Shape the project', text: 'Requirements, proposals and quotes.' },
  { title: 'Lead the team', text: 'Assigning work and tracking it through to delivery.' },
  { title: 'Build and deploy', text: 'Full-stack apps and customised ERPNext, plus the servers, DNS and HTTPS behind them.' },
  { title: 'Build products', text: 'Our own software products, alongside client projects.' },
  { title: 'Grow the company', text: 'New services, branding, social media and helping hire interns.' },
];

const projects = [
  { id: 'buildify-aiosk', shape: 'table', title: 'Buildify AIOSK', type: 'Buildify’s own product, in development', text: 'Table ordering for dine-in cafés. Guests scan a QR code, then order from the menu or by talking to Coco, an AI waiter. Staff approve unpaid orders before the kitchen starts. It’s a prototype with sample data for now.', stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Sarvam AI'] },
  { id: 'cakey-pos', shape: 'pos', title: 'Cakey POS', type: 'Built at Buildify', text: 'A custom point-of-sale app for a bakery, connected to ERPNext. Billing, sales and stock are managed in one place.', stack: ['Next.js', 'React', 'ERPNext', 'Frappe', 'MariaDB'] },
  { id: 'dammi-spaces', shape: 'files', title: 'DAMMI Spaces', type: 'Mar–Jul 2025', text: 'A platform for storing and managing digital assets, with user accounts, secure uploads and cloud storage.', stack: ['Next.js', 'Supabase', 'Cloudflare R2'] },
  { id: 'delightsstudio', shape: 'store', title: 'DelightsStudio', type: 'Client project', text: 'An online store I built and deployed for a client. A custom storefront shows products and collections straight from Shopify.', stack: ['Next.js Commerce', 'Shopify Storefront API'] },
  { id: 'steganography', shape: 'hidden', title: 'Secure Data Hiding', type: 'Course project, 2026', text: 'Hides encrypted data inside an image, in the pixels made when the image is enlarged. It’s designed to be reversible, so the cover image can be restored. In a team of four, I worked on the algorithm, backend and interface.', stack: ['Reversible steganography', 'Bicubic interpolation', 'AES-256-GCM', 'PBKDF2'] },
];

const internship = [
  { title: 'Security testing', text: 'I assessed internal and external web apps, APIs and network assets with Burp Suite, OWASP ZAP, Nmap, Qualys and Postman.' },
  { title: 'Python automation', text: 'I wrote scripts that check whether websites are up, track SSL/TLS certificate expiry and find subdomains. They replaced repetitive manual checks.' },
  { title: 'Finding and confirming', text: 'I did reconnaissance, tested APIs and logins, and checked that the vulnerabilities we found were real.' },
];

const networking = [
  { title: 'Routers and switches', text: 'I configured routers and switches, and worked with DHCP, DNS, NAT and routing tables.' },
  { title: 'Secure remote access', text: 'I set up remote access over SSH and explored how access control works.' },
  { title: 'Troubleshooting', text: 'I studied how the network behaved and tracked down faults with command-line tools.' },
];

// Bars: how much three hospitals shape the shared model for one attack type (0 to 1).
// The first has seen it a lot, the second a little, the third never.
const hospitals = ['Lots', 'Few', 'None'];
const methods = [
  { status: 'Baselines', title: 'Standard averaging', bars: [0.6, 0.6, 0.6], text: 'FedAvg and FedProx. Every hospital shapes the result, even for attacks it has never seen.' },
  { status: 'Testing', title: 'Masking', bars: [0.6, 0.6, 0], text: 'A hospital updates only the attack types it has data for. The others stay out of it.' },
  { status: 'In development', title: 'Weighting by data', bars: [1, 0.2, 0], text: 'For each attack type, a hospital with more examples of it gets more say.' },
];

const findings = [
  { title: 'Catching unknown attacks', text: 'We hold back whole families of attacks during training, then test whether the detector flags them as new. An unknown attack should never be passed off as safe.' },
  { title: 'Learning from a failed pilot', text: 'Our first pilot failed. We traced it to data scaling and too little training, fixed both, and now repeat our runs with three random seeds.' },
  { title: 'My part', text: 'I found the research gap this project is built on. Next, I plan to write it up as a research paper.' },
];

const details = [
  ['Full title', 'Privacy-Preserving Federated AI-Based Intrusion Detection for the Internet of Medical Things'],
  ['Dataset', 'CICIoMT2024'],
  ['Models', 'MLP, autoencoders, LSTM'],
  ['Unknown-attack scores', 'Max-softmax, energy, Mahalanobis distance'],
  ['Measured with', 'Known-class accuracy, AUROC, OSCR'],
];

const skills = [
  ['Languages', 'Python, JavaScript, C++, SQL'],
  ['AI and machine learning', 'PyTorch, TensorFlow, Keras, Scikit-learn, federated learning'],
  ['Web and backend', 'React, Next.js, HTML, CSS, Tailwind CSS, Node.js, Express.js, Frappe, REST APIs'],
  ['Databases', 'PostgreSQL, MariaDB, Supabase, Pinecone'],
  ['Security', 'Burp Suite, OWASP ZAP, Nmap, Qualys, Wireshark'],
  ['Networking', 'Routers and switches, DHCP, DNS, NAT, routing, SSH'],
  ['Cloud and tools', 'Cloudflare, Docker, Oracle VM, Linux, Git, GitHub, Postman'],
  ['Computer science', 'Data structures and algorithms (100+ LeetCode problems solved), OOP, databases, operating systems, networks, cloud architecture'],
];

// Only contacts with an href are shown. The logos are in components/Art.js.
const contacts = [
  { name: 'adhithyanloganathan@gmail.com', logo: 'email', href: 'mailto:adhithyanloganathan@gmail.com' },
  { name: 'GitHub', logo: 'github', href: 'https://github.com/adhi-002' },
  { name: 'LinkedIn', logo: 'linkedin', href: 'https://www.linkedin.com/in/adhithyan-loganathan' },
  { name: 'LeetCode', logo: 'leetcode', href: 'https://leetcode.com/u/adhi_002_/' },
].filter(({ href }) => href);

function SectionLabel({ number, children }) {
  return <p className="label section-label"><span>{number}</span>{children}</p>;
}

// Links that leave the page open in a new tab. Section links (#work) scroll as usual.
function External({ href, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Motion />
      <div className="progress" aria-hidden="true" hidden><span /></div>
      <a className="skip" href="#main">Skip to content</a>

      <div id="top" />
      <header className="site-head">
        <div className="bar wrap">
          <a className="brand" href="#top">Adhithyan <span>LS</span></a>
          <nav aria-label="Main navigation">
            {nav.map(([text, id]) => <a key={id} href={`#${id}`}>{text}</a>)}
          </nav>
          <div className="bar-end">
            <ThemeToggle />
            <a className="label contact-link" href="#contact">Contact <Arrow to="down" /></a>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero wrap">
          <div className="label hero-top">
            <p>AI &amp; software developer</p>
            <p>Chennai, India</p>
          </div>
          <h1>Adhithyan <i>LS</i></h1>
          {/* His college nickname is LS, and ls is the command that lists a folder. */}
          <div className="terminal">
            <p className="prompt"><span aria-hidden="true">$ </span><b>ls</b></p>
            <ul>{[...nav, ['Contact', 'contact']].map(([text, id]) => <li key={id}><a href={`#${id}`}>{text.toLowerCase()}/</a></li>)}</ul>
          </div>
          <div className="hero-grid">
            <div>
              <p className="lead">
                I’m a developer and the co-founder of Buildify. I
                build <em>custom software and AI solutions for businesses.</em>
              </p>
              <a className="button" href="#work">See my work <Arrow to="down" /></a>
            </div>
            <div className="facts">
              <p><strong>Final-year B.Tech, Computer Science and Engineering (Cyber Security)</strong>Shiv Nadar University, Chennai</p>
              <p><strong>Co-founder</strong><a href="#buildify">Buildify <Arrow to="down" /></a></p>
            </div>
          </div>
        </section>

        <section className="buildify" id="buildify">
          <div className="wrap">
            <div className="row ruled">
              <SectionLabel number="01">My company</SectionLabel>
              <p className="label">Co-founded May 2025</p>
            </div>
            <div className="build-grid">
              <div>
                <h2><BuildifyWordmark /></h2>
                <p>The software company I co-founded. We build custom full-stack and AI solutions for clients.</p>
                <External className="company-link" href="https://buildify-web.com/">buildify-web.com <Arrow to="diagonal" /></External>
              </div>
              <BuildifyArt />
            </div>
            <div className="roles">
              <h3 className="label">What I do there</h3>
              <ol>{roles.map((role, i) => <li key={role.title}><span>0{i + 1}</span><strong>{role.title}</strong><p>{role.text}</p></li>)}</ol>
            </div>
          </div>
        </section>

        <section className="work wrap" id="work">
          <SectionLabel number="02">Work</SectionLabel>
          <h2>Things I’ve built<i aria-hidden="true">.</i></h2>
          <div className="projects">
            {projects.map((project) => (
              <article key={project.id} id={project.id}>
                <div className="project-head">
                  <ProjectArt shape={project.shape} />
                  <p className="label">{project.type}</p>
                </div>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                </div>
                {project.stack.length > 0 && <ul aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>}
                {project.url && <External className="visit" href={project.url}>{new URL(project.url).host} <Arrow to="diagonal" /></External>}
              </article>
            ))}
          </div>
        </section>

        <section className="experience band" id="experience">
          <div className="wrap">
            <SectionLabel number="03">Experience</SectionLabel>
            <article className="role startup">
              <div className="role-top label"><p>Startup</p><p>May 2025–Present</p></div>
              <div className="job">
                <div>
                  <h2>Buildify<i aria-hidden="true">.</i></h2>
                  <p>Co-founder</p>
                  <p className="intro">
                    I find clients, shape and build their projects, and lead the team that delivers them.
                  </p>
                  <a className="more" href="#buildify">More about Buildify <Arrow to="up" /></a>
                </div>
                <ExperienceArt name="blocks" />
              </div>
              <ol className="growth">{roles.map(({ title }) => <li key={title}>{title}</li>)}</ol>
            </article>

            <article className="role cyber">
              <div className="role-top label"><p>Cybersecurity</p><p>May–July 2026</p></div>
              <div className="job">
                <div>
                  <h2>Hexaware<i aria-hidden="true">.</i></h2>
                  <p>Offensive Security Intern, Red Team</p>
                  <p className="intro">
                    I worked on attack surface management and penetration testing: finding what a
                    company has exposed, then finding what an attacker could do with it.
                  </p>
                </div>
                <ExperienceArt name="radar" />
              </div>
              <ul className="scans">
                {internship.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
              </ul>
            </article>

            <article className="role network-job">
              <div className="role-top label"><p>Networking</p><p>July–August 2025</p></div>
              <div className="job">
                <div>
                  <h2>NetworkGeek<i aria-hidden="true">.</i></h2>
                  <p>Network Administrator Intern</p>
                </div>
                <ExperienceArt name="topology" />
              </div>
              <ul className="nodes">
                {networking.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
              </ul>
            </article>
          </div>
        </section>

        <section className="research" id="research">
          <div className="wrap">
            <div className="row">
              <SectionLabel number="04">Research / FederatedMedSec</SectionLabel>
              <p className="label status">Research in progress</p>
            </div>
            <h2>Spotting attacks on hospital networks, <em>without sharing hospital data.</em></h2>
            <p className="intro">
              My final-year project, in a team of four guided by Dr. Dhivya S. We’re building an
              intrusion detector for networks of medical devices, using the CICIoMT2024 dataset.
            </p>
            <div className="story">
              <figure className="diagram">
                <div className="diagram-head label"><p>System diagram</p><p className="counter" aria-hidden="true" /></div>
                <Network />
                <div className="legend">
                  {steps.map((step, i) => (
                    <a key={step.kind} className={step.kind} href={`#step-${i + 1}`} aria-label={`Go to step ${i + 1}: ${step.title}`}>0{i + 1}</a>
                  ))}
                </div>
                <figcaption>Illustration, not live data or results.</figcaption>
              </figure>
              <ol>
                {steps.map((step, i) => (
                  <li key={step.kind} className={`step ${step.kind}`} id={`step-${i + 1}`}>
                    <p className="label">0{i + 1} / {step.label}</p>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="gap">
              <h3>Who should teach the model about a rare attack?</h3>
              <p className="intro">
                Hospitals don’t all see the same attacks. Standard averaging ignores that, so what a
                few hospitals learn about a rare attack can get drowned out. That’s the gap we’re working on.
              </p>
              <ul className="methods">
                {methods.map(({ status, title, bars, text }) => (
                  <li key={title}>
                    <div className="bars" aria-hidden="true">
                      {bars.map((size, i) => <p key={hospitals[i]}><span style={{ height: `${size * 100}%` }} />{hospitals[i]}</p>)}
                    </div>
                    <p className="label">{status}</p>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
              <p className="note">Bars show how much each hospital shapes the model for one attack type, by how many examples it has. Illustration, not results.</p>
            </div>
            <ul className="columns">
              {findings.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
            </ul>
            <dl className="details">{details.map(([name, value]) => <div key={name}><dt className="label">{name}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </section>

        <section className="about band" id="about">
          <div className="wrap">
            <SectionLabel number="05">About</SectionLabel>
            <h2>Studies and skills<i aria-hidden="true">.</i></h2>
            <div className="about-grid">
              <div>
                <h3>B.Tech in Computer Science and Engineering (Cyber Security)</h3>
                <p>Shiv Nadar University, Chennai<br />August 2023 to May 2027 (expected)<br />CGPA 8.16 / 10</p>
                <h3>Outside class</h3>
                <ul className="outside">
                  <li><strong>Samatva</strong><p>Core member of the university’s gender equality club.</p></li>
                  <li><strong>Cricket</strong><p>Represented the university team.</p></li>
                </ul>
                <h3>Certifications</h3>
                <p>NPTEL: Privacy and Security in Online Social Media<br />NPTEL: Programming in Java<br />Finlatics: Generative AI Program</p>
              </div>
              <dl>{skills.map(([area, list]) => <div key={area}><dt className="label">{area}</dt><dd>{list}</dd></div>)}</dl>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <SectionLabel number="06">Contact</SectionLabel>
          <div className="talk">
            <h2>Get in touch<i aria-hidden="true">.</i></h2>
            <ul>
              {contacts.map(({ name, logo, href }) => (
                <li key={name}><External href={href}><ContactLogo name={logo} />{name}<Arrow to="diagonal" /></External></li>
              ))}
            </ul>
          </div>
          <div className="row label end">
            <p>Adhithyan LS / Chennai, India</p>
            <a href="#top">Back to top <Arrow to="up" /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
