# EduEncrafters Website: Content Inventory

Source: https://www.eduencrafters.com/ (scanned 28 Nov 2026, before the site went down)
Purpose: reference for the website redesign.

> **Accuracy note.** The site was read through an automated text extractor, not raw HTML.
> - Headings, labels, button text, stats, course data, form fields and addresses are taken directly from the pages.
> - Longer body paragraphs are **paraphrased** and marked *(paraphrased)*. They are not the exact original copy.
> - Colours, fonts and CSS were **not** captured.
> - These pages were **not** read: `/courses/enterprise-java-microservices`, `/cookies`, `/portal/login`, `/admin`, and the brochure files at `/api/courses/<slug>/brochure`.

---

## 1. Sitemap

| URL | Page / purpose |
|---|---|
| `/` | Home |
| `/courses` | Course directory (8 programs) |
| `/courses/cloud-computing-architect` | Course: Cloud Computing Architect (CEL-CCA-101) |
| `/courses/aws-solutions-architect` | Course: AWS Certified Solutions Architect (CEL-AWS-707) |
| `/courses/fullstack-nextjs-mern` | Course: Full Stack Next.js & MERN (CEL-FSD-202) |
| `/courses/devops-kubernetes-masterclass` | Course: DevOps & Kubernetes Masterclass (CEL-DOP-303) |
| `/courses/ai-machine-learning-engineering` | Course: AI & Machine Learning Engineering (CEL-AIM-404) |
| `/courses/cybersecurity-analyst-soc` | Course: Cybersecurity Analyst & SOC (CEL-SEC-505) |
| `/courses/data-science-big-data` | Course: Data Science & Big Data Analytics (CEL-DAT-606) |
| `/courses/enterprise-java-microservices` | Course: Enterprise Java & Microservices (**not read**) |
| `/coe` | Centre of Excellence (CoE) for colleges |
| `/college-partnerships` | Campus Training & Placement (T&P) |
| `/corporate-partnerships` | Corporate / enterprise upskilling |
| `/assessment-platform` | Assessment & proctoring platform |
| `/about` | About us |
| `/contact` | Contact & offices |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/cookies` | Cookie policy (**not read**) |
| `/portal/login` | Learner / test portal login (**not read**) |
| `/admin` | Staff access (**not read**) |

**In-page anchors seen:** `/college-partnerships#bootcamps`, `#fdp`, `#tp-inquiry` · `/corporate-partnerships#upskilling`, `#onboarding`, `#corporate-rfp` · `/coe#coe-proposal` · `/assessment-platform#assessment-demo` · course pages: `#overview`, `#features`, `#curriculum`, `#faculty`, `#certificate`, `#fees`, `#apply`.
**Query links:** `/contact?type=college`, `/contact?type=corporate`.

---

## 2. Global: Header & Footer

### Header navigation
- Logo (`/logo.svg`) → `/`
- **Courses** (dropdown; link not captured)
- **Partnerships** (dropdown; link not captured)
- **Assessment Platform** → `/assessment-platform`
- **About** → `/about`
- **Contact** → `/contact`
- **Login** → `/portal/login`

A floating **"Quick Enquiry"** widget appears on the site. Its fields were not captured.

### Footer
- Logo + tagline
- Address: 318/2, Shivalaya road, Tyagi farm, Block A1, Dr Ambedkar colony, Chhatarpur, New Delhi - 110074
- Email: partnerships@eduencrafters.com
- Phone: +91 98765 43210 *(looks like a dummy number)*
- Hours: Mon - Sat: 9:00 AM - 6:30 PM IST

**Specialized Courses**
- Cloud Computing Architect
- Full Stack Next.js & MERN
- DevOps & Kubernetes Masterclass
- AI & Machine Learning Engineering
- Cybersecurity Analyst & SOC
- Data Science & Big Data Analytics
- View All 8 Programs → `/courses`

**College Partnerships**
- Center of Excellence (CoE) → `/coe`
- Campus Training & Placement (T&P) → `/college-partnerships`
- Pre-Placement Bootcamps → `/college-partnerships#bootcamps`
- Faculty Enablement (FDP) → `/college-partnerships#fdp`
- Institutional MoU Inquiry → `/contact?type=college`

**Enterprise Solutions**
- Corporate Talent & Training → `/corporate-partnerships`
- Role-Based Lateral Upskilling → `/corporate-partnerships#upskilling`
- Fresh-Hire Onboarding → `/corporate-partnerships#onboarding`
- Workforce Skill Benchmarking → `/assessment-platform`
- Custom Corporate RFP → `/contact?type=corporate`

**Bottom bar**
- A compliance notice saying logos and product names are trademarks of their owners, and "We do not make unsolicited placement claims" *(paraphrased)*
- © 2026 EduEncrafters. All rights reserved.
- Privacy Policy (`/privacy`) · Terms of Service (`/terms`) · Cookie Policy (`/cookies`) · Staff Access (`/admin`)

No social media links were found anywhere.

---

## 3. Home (`/`)

**Page title:** EduEncrafters | Technology-Enabled Education & Workforce Solutions

### Hero
- **H1:** Technology-Enabled Education & Workforce Ecosystem
- **Subhead:** Building Industry-Ready Talent Through Applied Technology & Institutional Excellence
- **Body** *(paraphrased)*: accredited Centres of Excellence, outcome-driven training and assessment platforms for universities, enterprises and learners.
- **Footnote:** "Subject to authorized partnership status and approved branding."
- **Buttons:** Explore Programs (`/courses`) · Partner With Us (`/contact`)
- **Badges:** Accredited Curriculum Standard · Cloud • DevOps • AI • Full Stack · Verified
- **Hero image:** `home-hero.png` (alt text "EduEncrafters Technology Hub")

### Stats
| Number | Label |
|---|---|
| 50+ | Academic & Institutional MoUs |
| 100+ | Industry Practical Lab Modules |
| 8+ | Specialized Tech Curricula |
| 10,000+ | Assessments Conducted |

### Our Five Strategic Business Verticals
1. **For Higher Education: College Training & Placement (T&P)**
   - Targeted Aptitude & Technical Bootcamps
   - Industry Mock Interview Simulations
   - Continuous Student Performance Tracking
   - Faculty Development Programs (FDP)
   - Button: Explore College Programs → `/college-partnerships`
2. **Institutional Infrastructure: Center of Excellence (CoE)**
   - Advanced Tech Labs in Academic Campuses
   - Cloud, AI & DevOps Lab Infrastructure Setup
   - Joint Institutional Certification Programs
   - Research & Innovation Incubation Modules
   - Button: Establish a CoE → `/coe`
3. **For Enterprises: Corporate Talent & Upskilling**
   - Custom Enterprise Curriculum Co-Design
   - Lateral Hiring & Role Transition Tracks
   - Fresh-Hire Onboarding Bootcamps
   - Benchmarking & Skill Gap Analytics
   - Button: Partner with Us → `/corporate-partnerships`
4. **Evaluation Engine: Assessment & Mock Test Platform**
   - Domain-Specific Question Banks
   - Coding & Algorithmic Problem Solving
   - Automated Percentile & Weakness Reports
   - Anti-Cheat Proctored Test Engine
   - Button: Explore Platform → `/assessment-platform`
5. **Individual Learners: Professional Tech Courses**
   - 8 Industry-Recognized Curriculum Tracks
   - Live Interactive Labs & Capstone Projects
   - Direct Mentor Guidance & Code Reviews
   - Standardized Course Completion Credentials
   - Button: Browse All Courses → `/courses`

### Callout
- **Heading:** Looking to Establish an Academic MoU or Enterprise Pilot?
- **Button:** Schedule Solution Briefing → `/contact`

### Explore our programs
- **Eyebrow:** Find your next step
- **Link:** View all programs → `/courses`
- **Filter chips:** All Programs 8 · Cloud 2 · Full Stack 2 · DevOps 1 · AI & ML 1 · Cybersecurity 1 · Data Science 1
- **Cards shown:**
  - Cloud Computing Architect: Featured, 16 Weeks, Online, Intermediate to Advanced
  - AWS Certified Solutions Architect: 12 Weeks, Online, Intermediate
- **Card button:** Explore program

### The Four-Stage Learning & Delivery Pipeline
Each stage has a "Target Outcome" line.
1. 01 Diagnostic Skill Gap Analysis
2. 02 Practitioner-Led Instruction
3. 03 Hands-on Sandbox & Projects
4. 04 Standardized Assessment & Evaluation

### Testimonials: "Endorsed by Deans, L&D Heads & Alumni"
| Name | Role / Organisation | Topic |
|---|---|---|
| Dr. K. Ramanathan | Dean of Academic Affairs & Training, Apex Engineering Institute | CoE |
| Ananya Deshmukh | Head of Talent Development & L&D, Global Enterprise Solutions | Bootcamp |
| Rahul Verma | Software Development Engineer, CEL Alumni (2025 Cohort) | "Full Stack Next.js and Cloud Architect program" |

All three use the same avatar image, `/avatar-1.png`.

### FAQ
1. What makes EduEncrafters distinct from traditional coaching institutes?
2. How do colleges benefit from setting up a Center of Excellence (CoE)?
3. Are the corporate training modules customized to company requirements?
4. How does the Mock Test and Assessment Platform operate?

*(Answer text not captured verbatim.)*

### Final CTA
- **Eyebrow:** Start Your Partnership
- **Heading:** Empower Your Students & Teams with Future-Ready Competencies
- **Buttons:** Request Institutional Proposal (`/contact`) · View Course Directory (`/courses`)

---

## 4. Courses Directory (`/courses`)

- **H1 / title:** Explore Executive Programs
- **Subhead:** Browse practical, instructor-led programs designed to build industry-ready skills.
- **Controls:** category chips + "Search programs" box
- **Count:** "8 programs"
- **Card buttons:** Brochure (`/api/courses/<slug>/brochure`) · Explore Program

| Program | Duration | Mode | Category | Featured |
|---|---|---|---|---|
| Cloud Computing Architect | 16 Weeks | Online | Cloud | Yes |
| Full Stack Next.js & MERN | 20 Weeks | Online | Full Stack | Yes |
| DevOps & Kubernetes Masterclass | 14 Weeks | Online | DevOps | Yes |
| AI & Machine Learning Engineering | 18 Weeks | Online | AI & ML | Yes |
| Cybersecurity Analyst & SOC | 16 Weeks | Online | Cybersecurity | |
| Data Science & Big Data Analytics | 16 Weeks | Online | Data Science | |
| AWS Certified Solutions Architect | 12 Weeks | Online | Cloud | |
| Enterprise Java & Microservices | 18 Weeks | Online | Full Stack | |

No prices are shown on this page.

---

## 5. Course Detail Pages

### Common template (same on every course page)
1. Breadcrumb: "All programs"
2. Category tag, course code, "EduEncrafters · Professional Program"
3. H1 (course name) and a one-line intro
4. Key facts: Duration · Mode · Recommended for · "Next cohort: Contact us for dates"
5. Buttons: **Apply now** (`#apply`) · **Download curriculum** (brochure)
6. Program credential block
7. Anchor nav: Overview · Features · Curriculum · Faculty · Certificate · Fees · Apply
8. **Program overview**: "Skills built for real-world impact", who it is for, skills & outcomes
9. **Key program highlights**: live practitioner-led learning; applied projects across 4 modules; expert guidance (instructor's years of experience); credential; recommended preparation
10. **Detailed curriculum**: 4 project-based modules with hours
11. **Faculty & industry experts**: one instructor
12. **Certificate**
13. **Fee structure**, with "Scholarship options available"
14. "Next cohort starts soon"
15. **Reserve your seat** form
16. "Have questions? Speak with a program counselor." Button: Talk to an advisor (`/contact`)

**Reserve-your-seat form fields:**
- Full name
- Email address
- Phone number (10 digits)
- Work experience (Yrs)
- Organization
- Checkbox: "I agree to be contacted about this program." *(no privacy link)*
- Button: **Submit application**

Course pages have no testimonials, FAQs or partner logos.

### Per-course data

#### Cloud Computing Architect (CEL-CCA-101)
- **Duration:** 16 Weeks (120 hrs)
- **Mode:** Live Online + Cloud Sandboxes
- **Level:** Intermediate to Advanced
- **Fee:** ₹45,000
- **Credential:** Certified Cloud Infrastructure Architect (CEL-CCIA)
- **Instructor:** Siddharth Rao, Principal Cloud Architect (12+ years)
- **Image:** hosted on Cloudinary

| # | Module | Hours |
|---|---|---|
| 1 | Cloud Fundamentals & Virtualization Architecture | 20 |
| 2 | High Availability & Distributed Storage | 25 |
| 3 | Infrastructure as Code (IaC) & Automation | 35 |
| 4 | Capstone: Enterprise E-Commerce Cloud Migration | 40 |

#### AWS Certified Solutions Architect (CEL-AWS-707)
- **Duration:** 12 Weeks (90 hrs)
- **Mode:** Live Online + AWS Free Tier Sandbox
- **Level:** Intermediate
- **Fee:** ₹36,000
- **Credential:** AWS Architecture Readiness Certification (CEL-AARC)
- **Instructor:** Siddharth Rao *(same instructor as Cloud Computing Architect)*

| # | Module | Hours |
|---|---|---|
| 1 | AWS Core Infrastructure & Identity | 20 |
| 2 | Storage, Databases & Serverless Compute | 30 |
| 3 | High Availability & Decoupled Architectures | 20 |
| 4 | Migration, Monitoring & Well-Architected Review | 20 |

#### Full Stack Next.js & MERN (CEL-FSD-202)
- **Duration:** 20 Weeks (160 hrs)
- **Mode:** Live Online + Daily Mentorship
- **Level:** Beginner to Advanced
- **Fee:** ₹42,000
- **Credential:** Certified Full Stack Web Engineer (CEL-CFSE)
- **Instructor:** Pooja Mehta, Senior Full Stack Engineering Lead (9+ years)

| # | Module | Hours |
|---|---|---|
| 1 | Modern JavaScript (ESNext) & TypeScript Mastery | 30 |
| 2 | Advanced React & Next.js App Router Architecture | 45 |
| 3 | Backend API Engineering with Node.js & MongoDB | 45 |
| 4 | Production Capstone: Real-Time Collaborative Platform | 40 |

#### DevOps & Kubernetes Masterclass (CEL-DOP-303)
- **Duration:** 14 Weeks (100 hrs)
- **Mode:** Live Online + Cloud Labs
- **Level:** Intermediate
- **Fee:** ₹40,000
- **Credential:** Certified Kubernetes & DevOps Practitioner (CEL-CKDP)
- **Instructor:** Vikram Malhotra, DevOps & Site Reliability Architect (11+ years)
- **Note:** the page mentions CKA and CKAD alignment

| # | Module | Hours |
|---|---|---|
| 1 | Docker & Container Architecture | 20 |
| 2 | Kubernetes Core & Advanced Orchestration | 35 |
| 3 | CI/CD Pipelines & GitOps | 25 |
| 4 | Enterprise Observability & DevSecOps | 20 |

#### AI & Machine Learning Engineering (CEL-AIM-404)
- **Duration:** 18 Weeks (140 hrs)
- **Mode:** Live Online + GPU Sandbox
- **Level:** Advanced
- **Fee:** ₹48,000
- **Credential:** Certified Machine Learning Engineer (CEL-CMLE)
- **Instructor:** Dr. Aris Thorne, Lead AI Research Scientist (10+ years)

| # | Module | Hours |
|---|---|---|
| 1 | Applied Data Analysis & Classical Machine Learning | 30 |
| 2 | Deep Learning & Neural Networks with PyTorch | 40 |
| 3 | Transformers, NLP & Generative AI | 40 |
| 4 | MLOps & Scalable Model Serving | 30 |

#### Cybersecurity Analyst & SOC (CEL-SEC-505)
- **Duration:** 16 Weeks (110 hrs)
- **Mode:** Live Online + Cyber Range
- **Level:** Intermediate
- **Fee:** ₹44,000
- **Credential:** Certified Security Operations Analyst (CEL-CSOA)
- **Instructor:** Rajesh Gopinath, Senior Cybersecurity Consultant (13+ years)
- **Note:** the page mentions CompTIA Security+ and CEH alignment

| # | Module | Hours |
|---|---|---|
| 1 | Enterprise Networking Defense & Protocols | 25 |
| 2 | SIEM & Security Operations Center (SOC) | 35 |
| 3 | Threat Hunting & Incident Response | 25 |
| 4 | Application Security & Vulnerability Assessment | 25 |

#### Data Science & Big Data Analytics (CEL-DAT-606)
- **Duration:** 16 Weeks (120 hrs)
- **Mode:** Live Online + Cloud Data Warehouses
- **Level:** Intermediate
- **Fee:** ₹39,000
- **Credential:** Certified Big Data & Analytics Professional (CEL-CBDA)
- **Instructor:** Sneha Nair, Head of Data Analytics (9+ years)

| # | Module | Hours |
|---|---|---|
| 1 | Advanced SQL & Relational Analytics | 30 |
| 2 | Exploratory Data Analysis with Python | 30 |
| 3 | Big Data Processing with Apache Spark | 30 |
| 4 | Business Intelligence & Executive Dashboards | 30 |

#### Enterprise Java & Microservices
- **Known:** 18 Weeks, Online, Full Stack (from the directory)
- **Missing:** this page was not read, so fee, code, modules and instructor are unknown

### Fee summary
| Program | Fee (INR) |
|---|---|
| AI & Machine Learning Engineering | 48,000 |
| Cloud Computing Architect | 45,000 |
| Cybersecurity Analyst & SOC | 44,000 |
| Full Stack Next.js & MERN | 42,000 |
| DevOps & Kubernetes Masterclass | 40,000 |
| Data Science & Big Data Analytics | 39,000 |
| AWS Certified Solutions Architect | 36,000 |
| Enterprise Java & Microservices | unknown |

---

## 6. Centre of Excellence (`/coe`)

### Hero
- **Eyebrow:** Institutional Infrastructure & Innovation
- **H1:** Establish an Industry-Certified Center of Excellence (CoE) in Your Campus
- **Buttons:** Request Institutional Proposal (`#coe-proposal`) · Download CoE Blueprint (`/contact?type=college`)
- **Footnote:** claims the CoE frameworks satisfy NBA, NAAC and AICTE industry-alignment criteria; uses the label "Accreditation Ready"

### Stats
| Number | Label |
|---|---|
| 30+ | Academic Campuses Empowered |
| 500+ | Faculty Members Enabled |
| 15,000+ | Students Trained Annually |
| 100% | Hands-on Sandbox Access |

### The Four Pillars of an Institutional CoE
Each pillar had 4 bullets (not captured individually).
1. 01 Advanced Lab Infrastructure
2. 02 Faculty Enablement (FDP)
3. 03 Industry-Aligned Curricula
4. 04 Verifiable Certifications

### CoE Setup Roadmap ("within 8 weeks")
| Phase | Step | When |
|---|---|---|
| 1 | Institutional Needs Audit | Weeks 1–2 |
| 2 | Formal MoU & Lab Blueprint | Weeks 3–4 |
| 3 | Lab Setup & Sandbox Provisioning | Weeks 5–6 |
| 4 | Faculty Enablement Program | Weeks 7–8 |
| 5 | Student Cohort Launch & Capstones | Ongoing Semester |

### Measurable Return on Investment
- **Benefits for the Institution:** 5 bullets, e.g. a NAAC / NBA / NIRF scoring boost
- **Benefits for Students:** 5 bullets, e.g. "Exemption from preliminary technical filtering in campus recruitment drives."

### Form: "Request a Custom CoE Proposal & MoU Blueprint"
- Full Name*
- Official Institutional Email*
- Phone Number (10 Digits)*
- College / University Name*
- Your Designation / Role
- Estimated Annual Student Intake: 50–150 · 151–300 · 301–600 · 601–1,200 · 1,200+
- Specific Lab Focus / Requirement Note
- Consent checkbox (links to `/privacy`)
- Button: **Submit Institutional CoE Inquiry**

---

## 7. Campus T&P (`/college-partnerships`)

### Hero
- **Eyebrow:** Campus Placement Readiness & Bootcamps
- **H1:** Supercharge Campus Placements with High-Impact Training & Placement (T&P)
- **Buttons:** Request Institutional Consultation (`#tp-inquiry`) · Download Placement Syllabus (`/contact?type=college`)

### Stats
| Number | Label |
|---|---|
| 85%+ | Average Technical Clear Rate |
| 200+ | Campus Drives Supported |
| 50,000+ | Mock Interviews Conducted |
| 4.8 / 5 | TPO & Dean Satisfaction |

### Four Pillars of Technical Employability
| Duration | Pillar |
|---|---|
| 60 Hours | Algorithmic Problem Solving & DSA |
| 40 Hours | Aptitude & Logical Reasoning |
| 50 Hours | Production Tech Stack Bootcamps |
| Per Candidate | 1-on-1 Industry Mock Interviews |

### The 4-Stage Campus Placement Pipeline
Each stage is tagged "Verified Progression Stage".
1. 01 Diagnostic Baseline Assessment
2. 02 Targeted Cohort Segmentation
3. 03 Intensive Classroom & Lab Delivery
4. 04 Company-Specific Placement Marathon

### TPO Endorsements
- **Prof. S. K. Bhattacharya**, Head - Training & Corporate Relations, National Institute of Technology & Management
- **Dr. Meenakshi Sundaram**, Director of Placements, Southern Engineering Academy

The page also carries a disclaimer: "We do not invent placement statistics" *(paraphrased)*.

### Form: "Schedule a Campus T&P Strategy Session"
- Full Name*
- Official Institutional Email*
- Phone Number (10 Digits)*
- College / University Name*
- Your Designation / Role
- Target Batch Size for Training (same options as the CoE intake field)
- Placement Goals & Focus Tech Stacks
- Consent checkbox
- Button: **Request Campus T&P Proposal**

---

## 8. Corporate (`/corporate-partnerships`)

### Hero
- **Eyebrow:** Enterprise Workforce Transformation
- **H1:** Future-Proof Your Engineering Teams with Corporate Solutions
- **Buttons:** Schedule Corporate Consultation (`#corporate-rfp`) · Explore Upskilling Tracks (`/courses`)

### Stats
| Number | Label |
|---|---|
| 65% | Faster Developer Time-to-Productivity |
| 40+ | Global Enterprises Upskilled |
| 100% | Enterprise Stack Customization |
| 4.9 / 5 | Executive L&D Net Promoter Score |

### Four Strategic Workforce Solutions
Each is tagged "Enterprise Track" and has 4 "Key Enterprise Deliverables" bullets.
1. **Fresh-Hire Onboarding Bootcamps**: "From Campus Graduates to Productive Software Engineers in 4-6 Weeks"
2. **Lateral Role-Transition Programs**
3. **Workforce Skill Gap Audits & Analytics**
4. **Executive & Architect AI Strategy Masterclasses**

### Engagement Model
Each step is tagged "Milestone Verified".
1. 01 Discovery & Tech Stack Audit
2. 02 Custom Curriculum Co-Design
3. 03 Practitioner-Led Sandbox Delivery
4. 04 Milestone Capstones & Manager Analytics

### FAQ
1. Can the training be customized to our internal enterprise codebase and tools?
2. What delivery formats are supported for distributed teams?
3. How do you evaluate candidate progress during fresh-hire onboarding?

### Form: "Request a Custom Corporate Training Proposal"
- Full Name*
- Official Corporate Work Email*
- Phone Number (10 Digits)*
- Company / Organization Name*
- Your Designation (e.g. VP / CTO / L&D Head)
- Estimated Team Size for Upskilling: 10–25 · 26–50 · 51–100 · 101–200 · 200+ Engineers (Enterprise)
- Technical Stack, Goals & Target Timeline
- Consent checkbox
- Button: **Submit Enterprise Training RFP**

The copy promises an execution plan and an NDA within 24 hours.

---

## 9. Assessment Platform (`/assessment-platform`)

### Hero
- **Eyebrow:** Enterprise-Grade Evaluation Suite
- **H1:** Automated Competency Benchmarking & Proctoring Platform
- **Buttons:** Schedule Institutional Demo (`#assessment-demo`) · Try Free Mock Test (`/portal/login`)
- **Badges:** AI Secure Proctor Active · Face Track • Audio Lock • Tab Guard · Live Verified

### Stats
| Number | Label |
|---|---|
| 500K+ | Assessments Delivered |
| 99.98% | Platform Uptime |
| 45+ | Programming Languages |
| <2 sec | Automated Code Evaluation |

### Four Pillars of Tamper-Proof Assessment
1. Real-Time Cloud Coding Sandbox
2. Multi-Modal AI Proctoring Suite
3. Granular Competency & Skill Gap Reports
4. Vetted 50,000+ Question Repository

### Pre-Configured Hiring & Campus Tracks
Every track has a "Take Practice Test" button → `/portal/login`.

| Track | Time | Format |
|---|---|---|
| Cognitive & Aptitude | 45 mins | 40 MCQs |
| Cloud & DevOps Architecture | 60 mins | 30 MCQs + 2 Scenarios |
| Full Stack Software Engineering | 90 mins | 20 MCQs + 2 Coding Problems |
| AI & Machine Learning Engineering | 60 mins | 25 MCQs + 1 Python Notebook |

### FAQ topics
1. LMS / ATS integration: Moodle, Blackboard, Canvas; Greenhouse, Lever, Darwinbox, Workday
2. Low-bandwidth / offline cache support
3. Custom question upload via Excel / CSV
4. Identity verification before the test

### Form: "Assessment Demo Sandbox"
- Full Name*
- Official Work/College Email*
- Phone Number (10 Digits)*
- College / Company Name*
- Target Deployment: Campus Placement & Internal Exams · Corporate Recruitment & Lateral Hiring · Government / Competitive Testing
- Estimated Annual Test Volume: 100–500 up to 10,000+
- Special Evaluation Requirements
- Consent checkbox
- Button: **Request Assessment Demo & Sandbox Access**

---

## 10. About (`/about`)

### Hero
- **Eyebrow:** Who We Are & What We Stand For
- **H1:** Bridging the Chasm Between Academic Degrees & Industry Reality
- **Buttons:** Explore CoE Model (`/coe`) · Corporate Solutions (`/corporate-partnerships`)
- **Badges:** ISO 9001:2015 & Industry Aligned · Est. 2019

### Stats
| Number | Label |
|---|---|
| 50+ | University MoUs Signed |
| 40+ | Corporate Clients Served |
| 25,000+ | Learners & Associates Trained |
| 100% | Practitioner-Led Pedagogy |

### Mission & Vision
- **Mission** *(paraphrased)*: close the gap between academic learning and industry needs through applied, practitioner-led training.
- **Vision:** to be "the most trusted institutional education and workforce solutions partner in the Indo-Pacific region".

### Our Principles
1. Applied Competency Over Theory
2. Radical Transparency & Ethics
3. Institutional Partnership First
4. Continuous Technology Relevance

### Pedagogy comparison
| Traditional Training Centers | EduEncrafters Framework |
|---|---|
| 4 negative points (e.g. unverifiable certificates) | Practitioner Faculty |
| | Cloud Sandboxes |
| | Continuous Benchmark Tests |
| | Verifiable Digital Badges |

### Leadership & Faculty
| Name | Role | Experience |
|---|---|---|
| Dr. Arvind Swaminathan | Managing Director & Chief Academic Officer | 22+ years |
| Manish K. Saxena | Chief Executive Officer & Co-Founder | 18+ years |
| Radhika Sen | Head of Institutional Partnerships & CoE | 14+ years |
| Karan Johar | VP of Engineering & Assessment Platforms | (no photo) |

### Ethics block
- **Quote:** "We never fabricate recruitment records or misrepresent partnerships."
- **Links:** Privacy Policy · Terms of Engagement (`/terms`) · Institutional Contact Desk (`/contact`)

### Final CTA
- **Heading:** Transform Your Campus or Workforce Engineering Competency
- **Buttons:** Set Up a Center of Excellence (`/coe`) · Enterprise Solutions (`/corporate-partnerships`)

---

## 11. Contact (`/contact`)

### Hero
- **Eyebrow:** Bilateral Engagement Desks
- **H1:** Let's Build Institutional Competency Together: Connect With Our Leadership
- **Trust bullets:** Direct Leadership Access · Bilateral MoU Blueprints · 24-Hour Response SLA
- **Line:** Pan-India Institutional Hubs: Bengaluru • Delhi NCR • Hyderabad

### Form
- **Tabs:** College & University T&P · Corporate & Enterprise · Individual Learner
- **Badge:** Active Desk
- **Heading:** "Initiate College MoU or CoE Consultation" (Institutional Academic Desk)

Fields (only the college tab was captured):
- Full Name*
- Official Institutional Email*
- Phone Number (10 Digits)*
- College / University Name*
- Your Designation / Role
- Estimated Annual Student Intake
- Specific Lab Focus / Requirement Note
- Consent checkbox (links to `/privacy`)
- Button: **Submit Institutional Inquiry**

### Offices
| Office | Address | Phone | Email | Hours |
|---|---|---|---|---|
| **Bengaluru** (Technology & CoE Hub) | Tower B, 7th Floor, Embassy TechVillage, Outer Ring Road, Devarabeesanahalli, Bengaluru, Karnataka 560103 | +91 80 4920 8800 | bengaluru@eduencrafters.com | Mon–Sat 9:00 AM – 7:00 PM IST |
| **Noida / Delhi NCR** (Academic Partnerships) | 318/2, Shivalaya road, Tyagi farm, Block A1, Dr Ambedkar colony, Chhatarpur, New Delhi - 110074 | +91 120 488 2900 | delhi.partnerships@eduencrafters.com | Mon–Fri 9:30 AM – 6:30 PM IST |
| **Hyderabad** (Assessment & Enterprise Training) | Level 4, Cyber Gateway, Hitec City, Madhapur, Hyderabad, Telangana 500081 | +91 40 6810 5400 | hyderabad@eduencrafters.com | Mon–Fri 9:00 AM – 6:30 PM IST |

### All contact details in one place
**Emails**
- partnerships@eduencrafters.com
- bengaluru@eduencrafters.com
- delhi.partnerships@eduencrafters.com
- hyderabad@eduencrafters.com
- privacy@eduencrafters.com

**Phones**
- +91 98765 43210 (footer)
- +91 80 4920 8800 (Bengaluru)
- +91 120 488 2900 (Delhi NCR)
- +91 40 6810 5400 (Hyderabad)

---

## 12. Privacy Policy (`/privacy`)

- **Title:** Privacy Policy & Data Protection Disclosures (DPDP-oriented)
- **Effective Date:** October 1, 2026 · **Last Reviewed:** October 2026
- **Sections:**
  1. Overview & Scope
  2. Information We Collect
  3. How Assessment Proctoring Data is Handled (raw proctoring video purged after 30 days)
  4. Third-Party Brand & Partnership Disclaimer (names Microsoft, IBM, AWS, Google Cloud)
  5. Data Security & Storage Architecture
  6. User Rights & Consent Withdrawal
- **Data Protection Officer:** privacy@eduencrafters.com; response within 7 business days

## 13. Terms (`/terms`)

- **Title:** Terms of Service & Engagement Agreement
- **Effective Date:** October 1, 2026
- **Sections:**
  1. Agreement to Terms
  2. Institutional MoUs & Centers of Excellence
  3. Academic Integrity & Candidate Code of Conduct
  4. Intellectual Property & Courseware (names **Cloud Education Learning Pvt. Ltd.**)
  5. Technology Partnership Disclaimer (also names Cloud Education Learning)
  6. Governing Law & Jurisdiction (India; courts in Bengaluru)

---

## 14. Branding, Assets & Tech

- **Logo:** `/logo.svg`
- **Images:**
  - Hero images: `home-hero.png`, `about.png`, `coe.png`, `contact.png`, `college-tp.png`, `corporate.png`, `assessment.png`
  - Course images: `course-2.png` to `course-7.png`; the Cloud Computing Architect image is on Cloudinary
  - Avatars: `/avatar-1.png` is used for every person on the site
- **Tech stack:** Next.js (`/_next/image` optimiser and `/_next/` assets); same-origin API routes (`/api/courses/<slug>/brochure`)
- **Course codes:** prefix "CEL-" (likely Cloud Education Learning)
- **Tone and recurring UI patterns:**
  - Eyebrow labels above headings
  - "Verified" and "Milestone Verified" tags
  - Numbered 01–04 steps
  - 4-pillar grids and stat rows of 4
  - Check and cross icons on the comparison table
  - Repeated disclaimer: "Subject to authorized partnership status and approved branding."
- **Colours and fonts:** not captured

---

## 15. Issues to Fix in the Redesign

**Placeholder / dummy content**
- The footer phone +91 98765 43210 looks fake and conflicts with the office numbers.
- One avatar image is used for every testimonial and every leader.
- Siddharth Rao teaches both cloud courses.

**Inconsistencies**
- **Brand / legal entity:** the site says "EduEncrafters", but the Terms say "Cloud Education Learning Pvt. Ltd."
- **Office hours:** the footer and the three offices all list different hours.
- **Delhi office:** labelled "Noida", but the address is Chhatarpur, New Delhi, and the phone uses the Noida code (120).
- **Assessment numbers:** 10,000+ (home) vs 500K+ (assessment page).
- **Learner numbers:** 25,000+ trained (about) vs 15,000+ per year (CoE).
- **Program naming:** "Executive Programs", "Professional Program" and "Professional Tech Courses" are all used.
- **Testimonial:** Rahul Verma's quote mixes two courses.
- **Scholarship wording:** two different versions appear on the course pages.
- **Cohort dates:** "Contact us for dates" and "Next cohort starts soon" are shown together, with no actual dates.

**Broken or misleading CTAs**
- "Download CoE Blueprint" and "Download Placement Syllabus" go to the contact page; there is no file.
- "Try Free Mock Test" and "Take Practice Test" go straight to the login page.
- "Request Institutional Proposal" goes to `#coe-proposal` on one page and to `/contact` on another.
- "Staff Access" (`/admin`) is public in the footer.
- The same terms page is called "Terms of Service" in one place and "Terms of Engagement" in another.

**Claims without evidence**
- Accreditation: ISO 9001:2015, "Accredited", NBA / NAAC / AICTE.
- Unsourced figures: 85%+ clear rate, 99.98% uptime, 4.9/5 NPS, 4.8/5 satisfaction, 65% faster, <2 sec.
- The placement claims contradict the page's own "we don't invent placement stats" disclaimer.
- Trademarked names: "AWS Certified…" as a course title, plus CKA, CKAD, Security+ and CEH. These need legal review.

**Missing**
- Prices on the course cards and directory
- Cohort dates
- Social links
- Partner / client logos
- Privacy link on the course-page consent checkbox
- FAQ numbering typo: "Q1.What" (missing space)
