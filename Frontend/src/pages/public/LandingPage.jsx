import { useState } from 'react';
import { Link } from 'react-router-dom';
import cvIllustration from '../../assets/CV.png';
import profileIllustration from '../../assets/Profile.png';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  SlidersHorizontal,
  ClipboardCheck,
  ShieldCheck,
  Calculator,
  Sparkles,
  Upload,
  Compass,
  TrendingUp,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const FEATURED_INTERNSHIPS = [
  {
    id: 1,
    initials: 'MS',
    title: 'MERN Stack Intern',
    company: 'CloudTech Solutions · Kathmandu',
    workType: 'Remote',
    skills: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    duration: '12 Weeks',
  },
  {
    id: 2,
    initials: 'DA',
    title: 'Data Analytics Intern',
    company: 'Kathmandu FinTech Labs · Kathmandu',
    workType: 'Hybrid',
    skills: ['Python', 'SQL', 'Excel', 'Power BI'],
    duration: '16 Weeks',
  },
  {
    id: 3,
    initials: 'CB',
    title: 'Cloud Backend Intern',
    company: 'Valley Data Systems · Lalitpur',
    workType: 'On-site',
    skills: ['Node.js', 'SQL', 'Docker', 'Git'],
    duration: '12 Weeks',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: 'Upload CV & Confirm Skills',
    description:
      'Upload your PDF CV, review extracted skills, and confirm your profile before matching.',
    icon: Upload,
    previewTitle: 'Full-CV Skill Extraction',
    previewText:
      'Text is parsed from your entire PDF CV and normalised via our synonym dictionary before you confirm your final skill list.',
    highlights: ['PDF Text Parsing', 'Synonym Normalisation', 'Student Confirmation'],
    examples: [
      { label: 'JS → JavaScript', tone: 'matched' },
      { label: 'ReactJS → React', tone: 'matched' },
      { label: 'Node → Node.js', tone: 'matched' },
    ],
    footerNote: 'Unconfirmed or misread skills can be edited before matching.',
  },
  {
    step: 2,
    title: 'Discover Matching Internships',
    description:
      'Compare internships ranked by your transparent, rule-based skill match percentage.',
    icon: Compass,
    previewTitle: 'Explainable Rule-Based Scoring',
    previewText:
      'Every listing uses (Matched Required Skills ÷ Total Required Skills) × 100 so students and recruiters see the exact score breakdown.',
    highlights: ['4 / 5 Matched = 80%', 'Two-Way Ranking', 'Transparent Gaps'],
    examples: [
      { label: 'React (Matched)', tone: 'matched' },
      { label: 'Node.js (Matched)', tone: 'matched' },
      { label: 'Docker (Missing)', tone: 'missing' },
    ],
    footerNote: 'No black-box ML training—every percentage is auditable.',
  },
  {
    step: 3,
    title: 'Apply and Track Progress',
    description:
      'Submit applications and follow recruiter decisions in real time.',
    icon: TrendingUp,
    previewTitle: 'End-to-End Application Status',
    previewText:
      'Follow each submitted application through clear lifecycle stages with recruiter review notes and match context.',
    highlights: ['Pending', 'Shortlisted', 'Selected', 'Rejected'],
    examples: [
      { label: '1. Pending', tone: 'neutral' },
      { label: '2. Shortlisted', tone: 'matched' },
      { label: '3. Selected / Rejected', tone: 'missing' },
    ],
    footerNote: 'Students see live status updates; recruiters manage shortlists.',
  },
];

const WHY_INTERNNETWORK_CARDS = [
  {
    id: 'extraction',
    title: 'CV Skill Extraction',
    description:
      'Upload your PDF CV to extract skills and normalise synonyms automatically, then review and confirm them before matching.',
    Icon: FileText,
  },
  {
    id: 'matching',
    title: 'Explainable Skill-Based Matching',
    description:
      'See exact match calculations—such as 4 matched out of 5 required (80%)—alongside matched and missing skills.',
    Icon: SlidersHorizontal,
  },
  {
    id: 'tracking',
    title: 'Application Tracking',
    description:
      'Monitor every submitted application in one place with clear Pending, Shortlisted, Selected, and Rejected statuses.',
    Icon: ClipboardCheck,
  },
];

export default function LandingPage() {
  const [activeStep, setActiveStep] = useState(1);
  const [hoveredWhyCard, setHoveredWhyCard] = useState(null);
  const currentStep = HOW_IT_WORKS_STEPS.find((item) => item.step === activeStep);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1E293B]">
      {/* Shared Sticky Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
              <Sparkles className="h-3.5 w-3.5" />
              Skill-Based Internship Recruitment
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#172B4D] sm:text-5xl">
              Your Next Opportunity Starts Here.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569]">
              InternNetwork helps university students discover relevant
              internships through transparent, CV-extracted skill matching—while
              enabling recruiters to evaluate candidates with clear, explainable
              match scores.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#internships"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
              >
                Find Internships
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/register/recruiter"
                className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#172B4D] transition hover:bg-[#F8FAFC]"
              >
                Hire Interns
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                Deterministic rule-based matching
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                Student, Recruiter &amp; Admin portals
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-[#E2E8F0] bg-[#EFF6FF] p-6 shadow-sm">
              <div className="absolute right-6 top-6 z-10 flex items-center gap-2.5 rounded-xl bg-[#172B4D] px-4 py-2.5 text-white shadow-md">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-blue-200">
                    Skill Match
                  </p>
                  <p className="text-lg font-bold leading-none">80% Match</p>
                </div>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
              </div>

              <div className="flex h-72 items-center justify-center rounded-xl bg-white p-4">
                <img
                  src={cvIllustration}
                  alt="Student CV skill extraction preview"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#172B4D] text-xs font-bold text-white">
                      SE
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#172B4D]">
                        Software Engineering Intern
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        CloudTech Solutions · Kathmandu (Hybrid)
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#166534]">
                    4 / 5 Skills
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['React', 'Node.js', 'MongoDB', 'Git'].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-medium text-[#166534]"
                    >
                      {skill}
                    </span>
                  ))}
                  <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-medium text-[#92400E]">
                    Docker (Missing)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Navy Value Strip */}
      <section className="bg-[#172B4D] py-8 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
            <div>
              <h3 className="text-sm font-semibold">100% Explainable</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Every score shows matched and missing skills clearly.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calculator className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
            <div>
              <h3 className="text-sm font-semibold">Rule-Based Formula</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Deterministic matching with zero black-box AI.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
            <div>
              <h3 className="text-sm font-semibold">CV Skill Extraction</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Extracts and normalises skills directly from PDF CVs.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
            <div>
              <h3 className="text-sm font-semibold">End-to-End Tracking</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Follow every application from Pending to Selected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Internships */}
      <section id="internships" className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#172B4D]">
                Featured Internships
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Explore open roles with transparent skill requirements.
              </p>
            </div>
            <Link
              to="/login"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Explore all internships
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {FEATURED_INTERNSHIPS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition hover:border-[#BFDBFE] hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#172B4D] text-xs font-bold text-white">
                        {item.initials}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#172B4D]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#64748B]">{item.company}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-medium text-[#2563EB]">
                      {item.workType}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-medium text-[#334155]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#F1F5F9] pt-4">
                  <span className="text-xs font-medium text-[#64748B]">
                    {item.duration}
                  </span>
                  <Link
                    to="/login"
                    className="rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why InternNetwork? */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-[#172B4D]">
            Why InternNetwork?
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Designed around transparent, structured matching instead of keyword
            guesswork.
          </p>

          <div
            onMouseLeave={() => setHoveredWhyCard(null)}
            className="mt-8 grid gap-6 md:grid-cols-3"
          >
            {WHY_INTERNNETWORK_CARDS.map(({ id, title, description, Icon }) => {
              const hasHover = hoveredWhyCard !== null;
              const isHovered = hoveredWhyCard === id;

              return (
                <div
                  key={id}
                  onMouseEnter={() => setHoveredWhyCard(id)}
                  className={`rounded-xl border p-6 transition-all duration-300 ${
                    isHovered
                      ? 'relative z-10 scale-[1.03] border-[#2563EB] bg-white opacity-100 blur-none shadow-lg ring-2 ring-[#DBEAFE]'
                      : hasHover
                        ? 'scale-[0.98] border-[#E2E8F0] bg-[#F8FAFC] opacity-40 blur-[2px]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] opacity-100 blur-none'
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#172B4D]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-[#172B4D]">How It Works</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            From CV upload to application tracking in three clear steps.
          </p>

          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              {HOW_IT_WORKS_STEPS.map((item) => {
                const isActive = activeStep === item.step;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(item.step)}
                    className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition ${
                      isActive
                        ? 'border-[#2563EB] bg-white shadow-sm'
                        : 'border-[#E2E8F0] bg-white/60 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        isActive
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#E2E8F0] text-[#475569]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#172B4D]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              {currentStep && (
                <div className="flex h-full min-h-[290px] flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                          <currentStep.icon className="h-6 w-6" />
                        </div>
                        <div>
                          <span className="rounded-full bg-[#EFF6FF] px-3 py-0.5 text-xs font-semibold text-[#2563EB]">
                            Step {currentStep.step} of 3
                          </span>
                          <h3 className="mt-1.5 text-lg font-bold text-[#172B4D]">
                            {currentStep.previewTitle}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                      {currentStep.previewText}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {currentStep.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#172B4D]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {currentStep.examples.map((ex) => {
                        const styles =
                          ex.tone === 'matched'
                            ? 'bg-[#DCFCE7] text-[#166534]'
                            : ex.tone === 'missing'
                              ? 'bg-[#FEF3C7] text-[#92400E]'
                              : 'bg-[#F1F5F9] text-[#334155]';
                        return (
                          <span
                            key={ex.label}
                            className={`rounded-md px-2.5 py-1 text-xs font-medium ${styles}`}
                          >
                            {ex.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F1F5F9] pt-4 text-xs text-[#64748B]">
                    <span>{currentStep.footerNote}</span>
                    <Link
                      to="/login"
                      className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                    >
                      Try in portal
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* For Recruiters Banner */}
      <section id="for-recruiters" className="bg-[#172B4D] py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <img
              src={profileIllustration}
              alt="Recruiter reviewing candidate profiles"
              className="h-64 w-64 rounded-full bg-white object-cover shadow-lg ring-4 ring-white/10"
            />
          </div>

          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-200">
              For Recruiters
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight">
              Hire Interns with Clear, Verified Skill Matches
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300">
              Publish structured internship listings with required skills,
              discover university candidates whose confirmed skills match your
              role, and review every applicant&apos;s match breakdown before
              shortlisting.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" />
                Post internships with explicit required skill tags
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" />
                Inspect matched vs. missing skills per candidate
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" />
                Shortlist, select, or reject applicants with clear status
                tracking
              </li>
            </ul>

            <Link
              to="/register/recruiter"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#172B4D] transition hover:bg-slate-100"
            >
              Post an Internship
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="text-2xl font-bold text-[#172B4D] sm:text-3xl">
            Ready to Connect Skills with Opportunity?
          </h2>
          <p className="mt-3 text-sm text-[#64748B]">
            Join InternNetwork as a student to match your CV skills with
            internships, or as a recruiter to discover qualified university
            talent.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/register/student"
              className="rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
            >
              Join as a Student
            </Link>
            <Link
              to="/register/recruiter"
              className="rounded-lg border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-semibold text-[#172B4D] transition hover:bg-[#F8FAFC]"
            >
              Join as a Recruiter
            </Link>
          </div>
        </div>
      </section>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
}