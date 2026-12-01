import { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link
} from 'react-router-dom';
import heroImg from './assets/1.png';
import samplePdf from './src/assets/Jayesh_Salve_Resume.pdf';
import './App.css';

const NAV_LINKS = [
  ['Home', '/'],
  ['About', '/about'],
  ['Skills', '/skills'],
  ['Projects', '/projects'],
  ['Contact', '/contact']
];

const SKILL_GROUPS = [
  {
    title: 'EUC & Endpoint Operations',
    icon: '💻',
    items: ['SCCM', 'Microsoft Intune', 'IBM BigFix', 'Endpoint Troubleshooting', 'Asset Compliance', 'Windows Support']
  },
  {
    title: 'Programming & Databases',
    icon: '🧩',
    items: ['Java', 'Python', 'MySQL', 'MongoDB', 'SQL Queries', 'Data Modeling']
  },
  {
    title: 'Cloud & Networking',
    icon: '☁️',
    items: ['AWS', 'Microsoft Azure', 'VPC & Virtual Networks', 'TCP/IP, DNS & DHCP', 'Routing & Switching', 'VLANs']
  },
  {
    title: 'Servers & Operating Systems',
    icon: '🖥️',
    items: ['Windows Server', 'Red Hat Linux', 'Kali Linux', 'Linux CLI', 'Active Directory', 'Group Policy']
  },
  {
    title: 'Security & Access Controls',
    icon: '🔐',
    items: ['Zscaler', 'DLP', 'Cisco AnyConnect', 'BitLocker', 'TPM', 'Nmap & Wireshark']
  },
  {
    title: 'ITSM & Virtualization',
    icon: '⚙️',
    items: ['ServiceNow', 'Service Manager', 'SLA Tracking', 'VMware', 'VirtualBox', 'Incident Handling']
  }
];

const LAB_PROJECTS = [
  {
    number: '01',
    icon: '🖥️',
    title: 'Windows Server Administration',
    category: 'SERVER LAB',
    summary: 'Practiced core server administration tasks including Active Directory user and group management, DNS and DHCP configuration, Group Policy, shared folders, and access permissions.',
    stack: ['Windows Server', 'Active Directory', 'DNS', 'DHCP', 'GPO']
  },
  {
    number: '02',
    icon: '🐧',
    title: 'Red Hat Linux System Ops',
    category: 'LINUX LAB',
    summary: 'Built hands-on Linux administration skills through command-line workflows, user and permission management, systemd services, package handling, firewall basics, and log review.',
    stack: ['RHEL', 'Linux CLI', 'Systemd', 'Permissions', 'Firewall']
  },
  {
    number: '03',
    icon: '🛡️',
    title: 'Cybersecurity & Packet Analysis',
    category: 'SECURITY LAB',
    summary: 'Executed controlled port and service discovery, packet inspection, and security lab exercises in isolated virtual machines to understand traffic behavior and exposure.',
    stack: ['Kali Linux', 'Nmap', 'Wireshark', 'VirtualBox']
  },
  {
    number: '04',
    icon: '🌐',
    title: 'Cisco Packet Tracer Topologies',
    category: 'NETWORK SIMULATION',
    summary: 'Built and verified multi-router and switch topologies with VLAN segmentation, IP subnetting, routing paths, and end-to-end reachability checks across simulated branches.',
    stack: ['Packet Tracer', 'VLAN', 'Subnetting', 'Routing']
  },
  {
    number: '05',
    icon: '☁️',
    title: 'AWS & Azure Cloud Foundations',
    category: 'CLOUD ARCHITECTURE',
    summary: 'Explored virtual networks, VPCs and Azure VNets, compute and storage basics, hybrid connectivity patterns, and cloud security fundamentals as part of my specialization.',
    stack: ['AWS', 'Azure', 'VPC / VNet', 'Hybrid Cloud']
  },
  {
    number: '06',
    icon: '🗄️',
    title: 'Java, Python & Database Labs',
    category: 'CODE & DATA LABS',
    summary: 'Built practice utilities and scripts in Java and Python paired with relational schemas in MySQL and document collections in MongoDB for MCA coursework and automation.',
    stack: ['Java', 'Python', 'MySQL', 'MongoDB']
  },
  {
    number: '07',
    icon: '🔧',
    title: 'Banking EUC Support Operations',
    category: 'EXPERIENCE',
    summary: 'Supported banking end-user computing across HDFC Bank and YES BANK (YBL), handling incident resolution, VVIP and Treasury support, asset compliance, and SLA workflows.',
    stack: ['EUC', 'ServiceNow', 'SCCM', 'ITSM']
  }
];

function PageHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="heading-line" />
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-icon">{project.icon}</span>
        <span className="project-number">{project.number}</span>
      </div>
      <span className="project-category">{project.category}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <div className="project-stack">
        {project.stack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </article>
  );
}

function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="top-bar">
      <div className="nav-container">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          JAYESH<span>.</span>
        </NavLink>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV_LINKS.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={closeMenu}
            >
              {label}
            </NavLink>
          ))}
          <a
            href="src/assets/Jayesh_Salve_Resume.pdf"
            className="nav-resume"
            download
            onClick={closeMenu}
          >
            Resume ↗
          </a>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link to="/" className="brand">
            JAYESH<span>.</span>
          </Link>
          <p>Growing from enterprise EUC operations into Cloud &amp; Network Engineering.</p>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} Jayesh Santosh Salve. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <section className="hero-wrap">
        <div className="hero-inner hero-grid">
          <div className="hero-text">
            <div className="availability">
              <span className="status-dot" />
              MUMBAI, INDIA · MCA &amp; IT INFRASTRUCTURE
            </div>

            <span className="pill-badge">
              ✦ EUC SUPPORT • CLOUD • NETWORKING
            </span>

            <h1 className="hero-title">
              Hi, I&apos;m <span>Jayesh Salve.</span>
              <br />
            </h1>

            <p className="hero-desc">
              Enterprise EUC support engineer with banking experience across HDFC
              Bank and YES BANK (YBL), building hands-on labs in AWS, Azure,
              Windows Server, Red Hat Linux, Java, Python, MySQL, MongoDB, and
              Cisco networking while pursuing an MCA.
            </p>

            <div className="cta-row">
              <NavLink to="/projects" className="btn-gold">
                Explore Lab Projects <span>→</span>
              </NavLink>
              <NavLink to="/contact" className="btn-outline">
                Get in Touch ↗
              </NavLink>
            </div>

            <div className="stats-bar">
              <div>
                <strong>HDFC &amp; YBL</strong>
                <span>Banking EUC Ops</span>
              </div>
              <div>
                <strong>6 Domains</strong>
                <span>Technical Skills</span>
              </div>
              <div>
                <strong>MCA</strong>
                <span>In Progress</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-glow" />
            <div className="image-frame">
              <img
                src={heroImg}
                alt="Cloud infrastructure and network security illustration"
                className="hero-graphic"
              />
            </div>
            <div className="floating-card card-top">
              <span>☁️</span>
              <div>
                <strong>AWS &amp; Azure</strong>
                <small>Cloud &amp; Network</small>
              </div>
            </div>
            <div className="floating-card card-bottom">
              <span>🛡️</span>
              <div>
                <strong>Banking EUC</strong>
                <small>HDFC &amp; YBL Ops</small>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom-label">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
        </div>
      </section>

      <section className="section tech-strip">
        <div className="section-container">
          <p className="eyebrow">CORE FOCUS AREAS</p>
          <div className="tech-tags">
            {['AWS & Azure', 'Java & Python', 'MySQL & MongoDB', 'Windows & Linux', 'Cisco Networking', 'EUC & ITSM'].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h2>
                From Banking EUC <br />
                <span>To Cloud &amp; Networks.</span>
              </h2>
            </div>
            <NavLink to="/about" className="text-link">
              About Me ↗
            </NavLink>
          </div>

          <div className="intro-grid">
            <div className="intro-card">
              <span className="large-icon">💼</span>
              <h3>Banking Support Experience</h3>
              <p>
                Worked as a Jr. Tech Ops Engineer at Anunta Technology
                Management Services supporting HDFC Bank and YES BANK (YBL)
                across incident handling, VVIP and Treasury desks, asset
                compliance, and SLA workflows.
              </p>
            </div>
            <div className="intro-card">
              <span className="large-icon">🎓</span>
              <h3>Education &amp; Training</h3>
              <p>
                B.Com graduate (2025), Diploma in Cloud Computing from Jetking
                Infotrain Ltd., and currently pursuing Master of Computer
                Applications (MCA).
              </p>
            </div>
            <div className="intro-card">
              <span className="large-icon">🚀</span>
              <h3>Engineering Direction</h3>
              <p>
                Focusing on AWS and Azure cloud infrastructure, hybrid
                connectivity, network topologies, server/Linux operations, and
                Java/Python + database development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PRACTICAL LABS</p>
              <h2>
                Selected <span>Projects.</span>
              </h2>
            </div>
            <NavLink to="/projects" className="text-link">
              All {LAB_PROJECTS.length} Projects ↗
            </NavLink>
          </div>

          <div className="project-grid">
            {LAB_PROJECTS.slice(0, 3).map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-container career-banner">
          <div>
            <p className="eyebrow">OPEN TO OPPORTUNITIES</p>
            <h2>
              Looking for support, cloud,
              <br />
              or network roles?
            </h2>
            <p>
              Based in Mumbai and open to roles across enterprise support,
              systems, cloud, databases, and networking.
            </p>
          </div>
          <NavLink to="/contact" className="btn-gold">
            Contact Me ↗
          </NavLink>
        </div>
      </section>
    </>
  );
}

function About() {
  return (
    <section className="subpage">
      <div className="page-container">
        <PageHeading
          eyebrow="PROFILE &amp; JOURNEY"
          title="About Me."
          subtitle="Banking EUC experience in Mumbai, education background, and my shift toward cloud and networking."
        />

        <div className="about-grid">
          <div className="about-main panel">
            <p className="eyebrow">BACKGROUND</p>
            <h2>Practical Support Experience Moving Into Cloud &amp; Networks.</h2>
            <p>
              I am based in Mumbai, Maharashtra, with hands-on experience in
              enterprise End-User Computing support across banking environments.
            </p>
            <p>
              From April 2025 to October 2026, I worked as a Jr. Tech Ops
              Engineer at Anunta Technology Management Services supporting HDFC
              Bank and YES BANK (YBL). My work included incident resolution, VVIP
              and Treasury support, endpoint and access troubleshooting,
              non-compliance asset recovery, and SLA tracking in ServiceNow and
              Service Manager.
            </p>
            <p>
              Alongside my MCA studies, B.Com (2025), and Cloud Computing
              diploma from Jetking, I build practical labs in AWS, Azure,
              Windows Server, Red Hat Linux, Kali Linux, Cisco Packet Tracer,
              Java, Python, MySQL, and MongoDB.
            </p>
            <p>
              My goal is to transition from EUC operations into cloud
              infrastructure, hybrid connectivity, and resilient network
              engineering.
            </p>
          </div>

          <div className="about-side">
            <div className="panel">
              <p className="eyebrow">AT A GLANCE</p>
              <div className="profile-row">
                <span>Location</span>
                <strong>Mumbai, India</strong>
              </div>
              <div className="profile-row">
                <span>Prior Role</span>
                <strong>Jr. Tech Ops Engineer (HDFC &amp; YBL)</strong>
              </div>
              <div className="profile-row">
                <span>Current Degree</span>
                <strong>MCA (Expected 2028)</strong>
              </div>
              <div className="profile-row">
                <span>Target Track</span>
                <strong>Cloud &amp; Network Engineering</strong>
              </div>
            </div>

            <div className="panel">
              <p className="eyebrow">FOCUS AREAS</p>
              {['AWS & Azure Cloud', 'Network Topologies', 'Red Hat & Windows Server', 'Java, Python, MySQL & MongoDB', 'Endpoint & Access Security'].map((item) => (
                <div className="interest-item" key={item}>
                  ✦ {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="section-subheading">
          <p className="eyebrow">TIMELINE</p>
          <h2>Experience &amp; Education.</h2>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div className="panel">
              <span className="timeline-date">APRIL 2025 – OCTOBER 2026</span>
              <h3>Jr. Tech Ops Engineer</h3>
              <h4>Anunta Technology Management Services</h4>
              <p>Banking EUC support across HDFC Bank and YES BANK (YBL).</p>
              <ul className="plain-list">
                <li>Handled end-user incidents, access issues, and connectivity checks.</li>
                <li>Supported HDFC Bank VVIP and Treasury environments.</li>
                <li>Managed non-compliance asset recovery and endpoint compliance.</li>
                <li>Tracked tickets and SLAs in ServiceNow and Service Manager.</li>
                <li>Coordinated escalations for timely resolution.</li>
              </ul>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot" />
            <div className="panel">
              <span className="timeline-date">EXPECTED 2028</span>
              <h3>Master of Computer Applications (MCA)</h3>
              <h4>Pursuing</h4>
              <p>Building deeper foundations in software, databases, systems, and IT architecture.</p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot" />
            <div className="panel">
              <span className="timeline-date">2025</span>
              <h3>Bachelor of Commerce (B.Com)</h3>
              <h4>Completed</h4>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot" />
            <div className="panel">
              <span className="timeline-date">CERTIFICATION / TRAINING</span>
              <h3>Diploma in Cloud Computing</h3>
              <h4>Jetking Infotrain Ltd.</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="subpage">
      <div className="page-container">
        <PageHeading
          eyebrow="CAPABILITIES"
          title="Skills &amp; Stack."
          subtitle="Enterprise EUC and ITSM experience paired with AWS, Azure, Java, Python, MySQL, MongoDB, server, Linux, and networking skills."
        />

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => (
            <div className="skill-card" key={group.title}>
              <div className="skill-card-top">
                <span className="skill-icon">{group.icon}</span>
                <span className="skill-number">0{idx + 1}</span>
              </div>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="panel skills-note">
          <span className="large-icon">📌</span>
          <div>
            <h3>Continuous Lab &amp; Field Learning</h3>
            <p>
              Combining banking support workflows with hands-on practice in AWS,
              Azure, Java, Python, MySQL, MongoDB, Windows Server, Red Hat
              Linux, and Cisco Packet Tracer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="subpage">
      <div className="page-container">
        <PageHeading
          eyebrow="LABS &amp; WORK"
          title="Projects &amp; Experience."
          subtitle="Hands-on infrastructure, cloud, coding, and database labs alongside EUC experience."
        />

        <div className="project-grid project-grid-all">
          {LAB_PROJECTS.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        <div className="panel project-note">
          <p className="eyebrow">WORKFLOW</p>
          <h2>Configure. Test. Troubleshoot. Refine.</h2>
          <p>
            Every lab exercise focuses on understanding how cloud networks,
            databases, scripts, services, and routing paths behave in practice.
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="subpage">
      <div className="page-container">
        <PageHeading
          eyebrow="CONNECT"
          title="Contact Me."
          subtitle="Open to opportunities across EUC support, IT operations, cloud infrastructure, and networking."
        />

        <div className="contact-grid">
          <div className="contact-info">
            <p className="eyebrow">DIRECT DETAILS</p>
            <h2>
              Let&apos;s talk about <span>infrastructure &amp; roles.</span>
            </h2>
            <p>
              Reach out by email or phone for support roles, lab discussions,
              or entry-level cloud, systems, and network opportunities.
            </p>

            <div className="contact-item">
              <span>✉️</span>
              <div>
                <small>EMAIL</small>
                <a href="mailto:jayesh.007salve@gmail.com">
                  jayesh.007salve@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span>📞</span>
              <div>
                <small>PHONE</small>
                <a href="tel:+919967731164">+91 9967731164</a>
              </div>
            </div>

            <div className="contact-item">
              <span>📍</span>
              <div>
                <small>LOCATION</small>
                <strong>Mumbai, Maharashtra, India</strong>
              </div>
            </div>
          </div>

          <div className="panel contact-panel">
            <span className="contact-symbol">✦</span>
            <p className="eyebrow">TARGET ROLES</p>
            <h3>Open to career conversations.</h3>
            <p>Areas of interest include:</p>
            <ul className="plain-list">
              <li>End-User Computing (EUC) Support</li>
              <li>IT Operations &amp; Systems Support</li>
              <li>AWS / Azure Cloud Support &amp; Infrastructure</li>
              <li>Network Support &amp; Engineering</li>
            </ul>
            <a
              href="mailto:jayesh.007salve@gmail.com?subject=Opportunity%20for%20Jayesh%20Salve"
              className="btn-gold contact-button"
            >
              Send Email ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function NotFound() {
  return (
    <section className="subpage not-found">
      <div className="page-container">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you requested could not be found.</p>
        <NavLink to="/" className="btn-gold">
          Back to Home →
        </NavLink>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <TopBar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
}
