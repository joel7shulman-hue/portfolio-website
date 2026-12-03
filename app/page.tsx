const featuredProjects = [
  {
    company: "Zurich Insurance Group",
    title: "Enterprise IAM Replacement & Integration",
    summary:
      "Managed Identity and Access Management efforts for Zurich/Farmers North American systems, overseeing resources for a replacement IAM solution, vendor management, full testing strategy, and business-IT alignment.",
  },
  {
    company: "Southern California Edison",
    title: "Perimeter Access Control & Two-Factor Authentication",
    summary:
      "Led architecture, design, and implementation of Intranet and Internet Perimeter Access Control using IBM Tivoli Access Manager and Tivoli Identity Manager, alongside single sign-on and two-factor authentication with CA AuthMinder and RiskMinder.",
  },
  {
    company: "American Honda Motor Company, Inc.",
    title: "North American Vulnerability Management Solution",
    summary:
      "Researched, assessed, developed, and implemented a vulnerability management solution across six North American companies to establish standardized reporting and a unified risk assessment methodology.",
  },
  {
    company: "Farmers Insurance",
    title: "8,000-Site LAN/WAN & $4.5M Network Rollout",
    summary:
      "Designed LAN/WAN connectivity for 8,000 remote sites supporting 14,000 agents, delivered a $4.5M 19-site LAN implementation on time and 10% under budget, cut PC-to-AS/400 setup time by 33%, and improved Help Desk services by 40%.",
  },
];

const experiences = [
  {
    role: "Senior Engineering Technical Lead",
    company: "Zurich Insurance Group",
    location: "New Caney, Texas, United States",
    dates: "September 2014 – Present",
    bullets: [
      "Manage Identity and Access Management efforts for Zurich/Farmers North American systems.",
      "Manage the resources responsible for implementing a replacement IAM solution and ensure consultants maintain high levels of deliverables and meet project schedules.",
      "Maintain relationships between technical staff and business units while identifying solution gaps for follow-on IAM enhancements.",
      "Serve in a Program Manager III leadership role on large, highly complex projects—defining scope, driving operational transformation, vendor management, and full testing strategy and execution.",
    ],
  },
  {
    role: "Identity & Access Management Security Manager",
    company: "Accenture",
    location: "El Segundo, CA",
    dates: "September 2013 – September 2014",
    bullets: [
      "Managed a staff of twelve developers and support personnel, identifying and evaluating security gaps and creating security project plans.",
      "Worked with clients to develop Identity and Access Management strategies, architectures, and implementation plans.",
      "Designed and developed automated provisioning and reconciliation of IT resources, RBAC authentication, role-based request approval flows, and Single Sign-on.",
    ],
  },
  {
    role: "Project Architect – Cybersecurity and Identity and Access Management",
    company: "Southern California Edison",
    location: "Irwindale, CA",
    dates: "June 2008 – August 2013",
    subRoles:
      "Strategic Project Architect (2011 – 2013) • Systems Engineer – IAM (2008 – 2011)",
    bullets: [
      "Led major cybersecurity projects including Intranet/Internet Perimeter Access Control (IBM Tivoli Access Manager & Identity Manager) and SSO/two-factor authentication (CA AuthMinder & RiskMinder).",
      "Co-Author and Trainer for the Enterprise Security Awareness Program focusing on PMs and Project Architects.",
      "Provided architecture and design for integration of logical security (TAM, AD, PKI) and physical security (C-Cure).",
      "Served as SME for the Identity Management Program covering secure internet/intranet access, Enterprise DLP, firewalls, and IDS/IPS.",
    ],
  },
  {
    role: "Security Architect / Network Project Manager",
    company: "American Honda Motor Company, Inc.",
    location: "Torrance, CA",
    dates: "November 2001 – June 2008",
    bullets: [
      "Served as leader and central point of contact for security architecture, vulnerability assessment, and risk management for local and regional companies.",
      "Implemented a vulnerability management solution across six North American companies to standardize reporting and risk assessment.",
      "Managed user provisioning, design architecture security reviews, token ring to Ethernet migrations, and policy-based security initiatives.",
      "Established strong vendor relations with IBM, Microsoft, nCircle, Foundstone, RedSeal, and ArcSight.",
    ],
  },
  {
    role: "Security Practice Manager",
    company: "CGS, Inc.",
    location: "Los Angeles, CA",
    dates: "June 2000 – July 2001",
    bullets: [
      "Implemented the professional services practice in Network Security, developing solution offerings for eProvisioning, Internet and WAN Infrastructure, Storage Networks, and Legacy to Web.",
      "Directed business process analysis and emerging technology implementations for Fortune 1000 clients.",
      "Managed Microsoft Windows 2000 migration projects and authored RFPs, Statements of Work, Project Plans, and customized documentation.",
    ],
  },
  {
    role: "Systems Consultant / Project Manager",
    company: "Farmers Insurance",
    location: "Los Angeles, CA",
    dates: "1990 – 2000",
    bullets: [
      "Designed a LAN/WAN connectivity solution for 8,000 remote (AS/400 and S/36) sites supporting 14,000 agents.",
      "Reduced user setup and installation time by 33% and improved Help Desk services by 40% through a Level I and Level II training program.",
      "Reduced project costs by 10% and delivered a $4.5M, 19-site company-wide LAN implementation on time with a 25-member team.",
      "Designed and developed a Paradox-based online Order Tracking System for customer hardware and software orders.",
    ],
  },
];

const skills = [
  "Identity & Access Management (Architecture/Design)",
  "Security Architecture & Engineering",
  "Threat & Vulnerability Management",
  "Multi-Factor Authentication",
  "Information Security",
  "Incident Response & Handling",
  "Audit, Policy & Compliance",
  "Corporate Security",
  "Threat Modeling & Mitigation",
  "Risk Assessment",
  "Management",
  "Training Plans",
];

const activeCertifications = [
  "CISSP — Certified Information Systems Security Professional",
  "CISA — Certified Information Systems Auditor®",
  "CISM — Certified Information Security Manager",
  "ITIL Foundation Certificate — IT Service Management",
  "Digital Mastery Program Foundational Level",
  "The Six Biases of Decision-Making",
  "Community College Lifetime Credential — Psychology",
];

const productTraining = [
  "IBM's and Oracle's Identity and Access Management tools",
  "Foundstone's Ethical Hacking and Incident Response",
  "SANS G7799, CISSP, Hacker Techniques, Exploits & Incident Handling",
];

const education = [
  {
    school: "University of Southern California",
    degree: "MS, Counseling Psychology",
  },
  {
    school: "California State University-Northridge",
    degree: "Bachelor of Arts, Psychology",
  },
];

export default function Home() {
  return (
    <>
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#223d66] bg-[#0b192e]/90 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10"
        >
          <a
            href="#top"
            className="text-base font-semibold tracking-wide text-[#fde047] transition-colors hover:text-[#d4a853]"
          >
            Joel Shulman
          </a>
          <ul className="hidden items-center gap-7 text-sm text-[#fde68a] md:flex">
            {[
              ["About", "#about"],
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["Skills", "#skills"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative py-1 transition-colors hover:text-[#fde047] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#d4a853] after:transition-all after:duration-200 hover:after:w-full"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* 1. Intro / Hero Section */}
        <section className="relative border-b border-[#223d66] bg-[radial-gradient(circle_at_top_right,rgba(212,168,83,0.08),transparent_50%)]">
          <div className="mx-auto grid min-h-[calc(100vh-65px)] max-w-6xl items-center gap-12 px-6 py-20 sm:px-10 md:grid-cols-[1.35fr_0.65fr]">
            <div className="hero-enter">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#d4a853]">
                New Caney, Texas, United States
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#fde047] sm:text-5xl lg:text-6xl">
                Joel Shulman
              </h1>
              <p className="mt-4 text-xl font-medium text-[#fef08a] sm:text-2xl">
                Senior Engineering Technical Lead at Zurich Insurance Group
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#fde68a] sm:text-lg">
                Over 40 years in IT, focusing since 2000 on Identity and Access
                Management (IAM) and Cybersecurity for medium to large Fortune 500
                companies.
              </p>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <a
                  href="mailto:joel7shulman@gmail.com"
                  className="inline-flex items-center justify-center rounded-lg bg-[#d4a853] px-5 py-3 text-sm font-semibold text-[#0b192e] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#e2bc6b] active:translate-y-px"
                >
                  Email Me
                </a>
                <a
                  href="https://www.linkedin.com/in/joels2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-[#2d4a77] bg-[#13294b] px-5 py-3 text-sm font-medium text-[#fde047] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#d4a853] hover:text-[#d4a853] active:translate-y-px"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/joel7shulman-hue"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-[#2d4a77] bg-[#13294b] px-5 py-3 text-sm font-medium text-[#fde047] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#d4a853] hover:text-[#d4a853] active:translate-y-px"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="hero-enter-delay flex justify-center md:justify-end">
              <div className="h-60 w-60 overflow-hidden rounded-2xl border border-[#2d4a77] bg-[#13294b] shadow-2xl sm:h-72 sm:w-72">
                <img
                  src="/profile.jpg"
                  alt="Joel Shulman"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. About Me & Education */}
        <section id="about" className="border-b border-[#223d66] py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#d4a853]">
                Background
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fde047]">
                About Me
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="rounded-xl border border-[#223d66] bg-[#13294b] p-7 sm:p-8">
                <p className="text-base leading-relaxed text-[#fef08a]">
                  Over 40 years in IT with a current emphasis on Enterprise
                  transformation, Identity Services, and Security Architecture
                  solutions that strive to meet client requirements and balance
                  the increasing need to protect company assets by implementing
                  secure business solutions.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#fde68a]">
                  Recent emphasis, since 2000, has focused exclusively in the
                  areas of Identity and Access Management and Cybersecurity for
                  medium to large Fortune 500 companies.
                </p>

                <div className="mt-7 border-t border-[#223d66] pt-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#d4a853]">
                    Special Product Training (Certificates of Completion)
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#fef08a]">
                    {productTraining.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a853]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <div className="rounded-xl border border-[#223d66] bg-[#13294b] p-7">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#d4a853]">
                    Education
                  </h3>
                  <div className="mt-5 space-y-5">
                    {education.map((edu) => (
                      <div
                        key={edu.school}
                        className="border-l-2 border-[#2d4a77] pl-4"
                      >
                        <p className="font-medium text-[#fde047]">
                          {edu.school}
                        </p>
                        <p className="mt-1 text-sm text-[#fde68a]">
                          {edu.degree}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#223d66] bg-[#13294b] p-7">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#d4a853]">
                    Languages
                  </h3>
                  <p className="mt-3 text-base text-[#fde047]">English</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Projects / Featured Work */}
        <section
          id="projects"
          className="border-b border-[#223d66] bg-[#0e203a] py-24"
        >
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#d4a853]">
                Selected Highlights
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fde047]">
                Featured Work
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <article
                  key={project.title}
                  className="rounded-xl border border-[#223d66] bg-[#13294b] p-7 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#34578a]"
                >
                  <p className="font-mono text-xs uppercase tracking-wider text-[#d4a853]">
                    {project.company}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#fde047]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#fde68a]">
                    {project.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Work Experience */}
        <section id="experience" className="border-b border-[#223d66] py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#d4a853]">
                Career History
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fde047]">
                Work Experience
              </h2>
            </div>

            <div className="space-y-6">
              {experiences.map((job) => (
                <article
                  key={`${job.company}-${job.dates}`}
                  className="rounded-xl border border-[#223d66] bg-[#13294b] p-7 transition-colors hover:border-[#34578a]"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-xl font-semibold text-[#fde047]">
                        {job.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#d4a853]">
                        {job.company}{" "}
                        <span className="text-[#fde68a]">
                          &middot; {job.location}
                        </span>
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-[#fde68a] sm:pt-1">
                      {job.dates}
                    </span>
                  </div>

                  {job.subRoles && (
                    <p className="mt-3 text-xs italic text-[#fde68a]">
                      {job.subRoles}
                    </p>
                  )}

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#fef08a]">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a853]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Skills & Active Certifications */}
        <section
          id="skills"
          className="border-b border-[#223d66] bg-[#0e203a] py-24"
        >
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <div className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#d4a853]">
                Capabilities &amp; Credentials
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fde047]">
                Skills &amp; Active Certifications
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[#223d66] bg-[#13294b] p-7">
                <h3 className="text-lg font-semibold text-[#fde047]">
                  Core Skills &amp; Specialties
                </h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3.5 py-1.5 text-xs font-medium text-[#f5dfb0]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#223d66] bg-[#13294b] p-7">
                <h3 className="text-lg font-semibold text-[#fde047]">
                  Active Certifications
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-[#fef08a]">
                  {activeCertifications.map((cert) => (
                    <li key={cert} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a853]" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Contact Section */}
        <section id="contact" className="py-24">
          <div className="mx-auto max-w-6xl px-6 text-center sm:px-10">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#d4a853]">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#fde047]">
              Get in Touch
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-[#fde68a]">
              You can reach me directly by email or connect with me on LinkedIn
              and GitHub.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:joel7shulman@gmail.com"
                className="inline-flex items-center justify-center rounded-lg bg-[#d4a853] px-6 py-3 text-sm font-semibold text-[#0b192e] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#e2bc6b] active:translate-y-px"
              >
                joel7shulman@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/joels2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-[#2d4a77] bg-[#13294b] px-6 py-3 text-sm font-medium text-[#fde047] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#d4a853] hover:text-[#d4a853] active:translate-y-px"
              >
                LinkedIn (joels2)
              </a>
              <a
                href="https://github.com/joel7shulman-hue"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-[#2d4a77] bg-[#13294b] px-6 py-3 text-sm font-medium text-[#fde047] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#d4a853] hover:text-[#d4a853] active:translate-y-px"
              >
                GitHub (joel7shulman-hue)
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#223d66] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-xs text-[#fde68a] sm:flex-row sm:px-10">
          <p>&copy; 2026 Joel Shulman</p>
          <p>New Caney, Texas, United States</p>
        </div>
      </footer>
    </>
  );
}
