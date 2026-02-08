import React, { useState } from 'react';

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function SectionDivider() {
  return <div className="w-16 h-px bg-border mx-auto" />;
}

function Navbar() {
  return (
    <nav className="fixed top-4 left-4 right-4 z-50 bg-bg-white/90 backdrop-blur-sm border border-border rounded-xl shadow-sm" role="navigation" aria-label="Main navigation">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        <span className="font-heading font-semibold text-lg text-text">Dental Clone Workflow</span>
        <a
          href="#request"
          className="text-sm font-heading font-medium text-bg-white bg-cta hover:bg-cta-hover px-5 py-2 rounded-lg transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cta focus:ring-offset-2"
        >
          Request a test place
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 bg-bg" aria-labelledby="hero-heading">
      <div className="max-w-3xl mx-auto text-center">
        <h1 id="hero-heading" className="font-heading font-semibold text-3xl sm:text-4xl lg:text-5xl text-text leading-tight tracking-tight">
          Clear patient communication and visible expertise, without constant filming, scripting, or pressure.
        </h1>
        <p className="mt-6 font-body text-lg text-text-muted leading-relaxed max-w-2xl mx-auto">
          A controlled coaching programme for dental teams who want to educate patients consistently and grow their professional presence. Designed to help you be present in more than one place at once, while keeping clinical judgement human.
        </p>
        <a
          href="#request"
          className="inline-block mt-10 font-heading font-medium text-bg-white bg-cta hover:bg-cta-hover px-8 py-3.5 rounded-lg text-lg transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cta focus:ring-offset-2"
        >
          Request a test place
        </a>
      </div>
    </section>
  );
}

function WhyThisExists() {
  const points = [
    "Explaining conditions clearly takes focus.",
    "Repeated conversations drain energy.",
    "Inconsistent messaging creates risk.",
  ];

  return (
    <section className="py-20 px-6 bg-bg-white" aria-labelledby="why-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="why-heading" className="font-heading font-semibold text-2xl sm:text-3xl text-text">Why this exists</h2>
        <p className="mt-6 font-body text-text-muted leading-relaxed">
          Dental teams are expected to educate, reassure, and build trust, often with limited time and competing demands.
        </p>
        <ul className="mt-6 space-y-3" role="list">
          {points.map((point, i) => (
            <li key={i} className="flex items-start gap-3 font-body text-text-muted leading-relaxed">
              <CheckIcon />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-body text-text-muted leading-relaxed">
          At the same time, practices are expected to show up online, build credibility, and maintain a recognisable voice.
        </p>
        <p className="mt-4 font-body font-medium text-text leading-relaxed">
          This programme exists to separate thinking from delivery, so your message works even when you are not in the room.
        </p>
      </div>
    </section>
  );
}

function WhatItIs() {
  const principles = [
    "You learn how to define your messages.",
    "You create approved patient education scripts.",
    "Your avatar delivers those scripts consistently.",
  ];

  const boundaries = [
    "The avatar does not sell.",
    "The avatar does not improvise.",
    "Clinical judgement stays with the human professional.",
  ];

  return (
    <section className="py-20 px-6 bg-section-alt" aria-labelledby="what-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="what-heading" className="font-heading font-semibold text-2xl sm:text-3xl text-text">What the Dental Clone Workflow is</h2>
        <p className="mt-6 font-body text-text-muted leading-relaxed">
          A coaching-led system that teaches dental professionals how to build a personal AI avatar and a structured Dental Brain for patient education.
        </p>
        <ul className="mt-6 space-y-3" role="list">
          {principles.map((item, i) => (
            <li key={i} className="flex items-start gap-3 font-body text-text-muted leading-relaxed">
              <CheckIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 p-5 bg-bg-white rounded-lg border border-border">
          <ul className="space-y-3" role="list">
            {boundaries.map((item, i) => (
              <li key={i} className="flex items-start gap-3 font-body text-text font-medium leading-relaxed">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Build your Dental Brain",
      description: "A structured library of clinically appropriate patient education messages.",
    },
    {
      number: "02",
      title: "Create approved scripts",
      description: "Those messages are turned into approved patient education scripts.",
    },
    {
      number: "03",
      title: "Avatar delivers consistently",
      description: "A personal avatar delivers those scripts as short educational videos.",
    },
    {
      number: "04",
      title: "You stay in control",
      description: "You control what is used, where it appears, and when it is updated. Nothing is published without your approval.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-bg-white" aria-labelledby="how-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="how-heading" className="font-heading font-semibold text-2xl sm:text-3xl text-text">How it works</h2>
        <div className="mt-10 space-y-8">
          {steps.map((step) => (
            <div key={step.number} className="flex items-start gap-5">
              <span className="font-heading font-bold text-2xl text-primary-light select-none">{step.number}</span>
              <div>
                <h3 className="font-heading font-medium text-lg text-text">{step.title}</h3>
                <p className="mt-1 font-body text-text-muted leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatThisHelpsWith() {
  const items = [
    "Clear explanations of common conditions such as bruxism, gum health, and routine care.",
    "Consistent onboarding information for new patients.",
    "Supporting dental hygienists, therapists, and treatment coordinators with aligned messaging.",
    "Building a visible professional presence without constant filming.",
    "Helping your practice feel present even when you are busy elsewhere.",
  ];

  return (
    <section className="py-20 px-6 bg-section-alt" aria-labelledby="helps-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="helps-heading" className="font-heading font-semibold text-2xl sm:text-3xl text-text">What this helps with</h2>
        <ul className="mt-8 space-y-4" role="list">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 font-body text-text-muted leading-relaxed">
              <CheckIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhoThisIsFor() {
  const roles = [
    "Dentists",
    "Dental hygienists and therapists",
    "Practice managers",
    "Treatment coordinators",
  ];

  return (
    <section className="py-20 px-6 bg-bg-white" aria-labelledby="who-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="who-heading" className="font-heading font-semibold text-2xl sm:text-3xl text-text">Who this programme is for</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {roles.map((role, i) => (
            <div key={i} className="flex items-center gap-3 p-4 bg-bg rounded-lg border border-border/50">
              <CheckIcon />
              <span className="font-body font-medium text-text">{role}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 font-body text-text-muted leading-relaxed">
          This is for dental professionals who value clarity, consistency, and credibility, and who want their communication to scale safely.
        </p>
      </div>
    </section>
  );
}

function WhatIsIncluded() {
  const items = [
    "Guided coaching to build your Dental Brain.",
    "Support to create patient education scripts.",
    "One personal avatar created and set up.",
    "A starter library of patient education videos.",
    "Clear boundaries on what is suitable for automated delivery.",
  ];

  return (
    <section className="py-20 px-6 bg-section-alt" aria-labelledby="included-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="included-heading" className="font-heading font-semibold text-2xl sm:text-3xl text-text">What is included in the test programme</h2>
        <ul className="mt-8 space-y-4" role="list">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 font-body text-text-muted leading-relaxed">
              <CheckIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhatThisIsNot() {
  const items = [
    "This is not a video sales system.",
    "This is not a social media growth hack.",
    "This is not a replacement for clinical judgement.",
  ];

  return (
    <section className="py-20 px-6 bg-bg-white" aria-labelledby="not-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="not-heading" className="font-heading font-semibold text-2xl sm:text-3xl text-text">What this is not</h2>
        <div className="mt-8 space-y-4">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-3 font-body text-text-muted leading-relaxed">
              <XIcon />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutTheTest() {
  return (
    <section className="py-20 px-6 bg-section-alt" aria-labelledby="test-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="test-heading" className="font-heading font-semibold text-2xl sm:text-3xl text-text">About the test</h2>
        <p className="mt-6 font-body text-text-muted leading-relaxed">
          This is a limited test with a small number of dental professionals.
        </p>
        <p className="mt-4 font-body text-text-muted leading-relaxed">
          The goal is to validate safety, usefulness, and fit within real dental workflows.
        </p>
        <p className="mt-4 font-body text-text-muted leading-relaxed">
          Participation is focused on learning, implementation, and feedback.
        </p>
      </div>
    </section>
  );
}

function RequestForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="request" className="py-24 px-6 bg-bg" aria-labelledby="request-heading">
      <div className="max-w-xl mx-auto text-center">
        <h2 id="request-heading" className="font-heading font-semibold text-2xl sm:text-3xl text-text">Request a test place</h2>
        <p className="mt-4 font-body text-text-muted leading-relaxed">
          If you would like to be considered for the test programme, register your interest below.
        </p>
        <div className="mt-2 space-y-1">
          <p className="font-body text-text-muted text-sm">No sales pressure.</p>
          <p className="font-body text-text-muted text-sm">No obligation.</p>
        </div>
        <p className="mt-3 font-body text-text-muted text-sm leading-relaxed">
          A short follow up will confirm whether this is a good fit.
        </p>

        {submitted ? (
          <div className="mt-10 p-6 bg-bg-white rounded-lg border border-primary/30">
            <p className="font-heading font-medium text-text text-lg">Thank you for your interest.</p>
            <p className="mt-2 font-body text-text-muted">We will be in touch shortly to confirm whether this is a good fit.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <label htmlFor="email" className="sr-only">Email address</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-bg-white font-body text-text placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-cta focus:border-transparent transition-shadow duration-200"
            />
            <button
              type="submit"
              className="font-heading font-medium text-bg-white bg-cta hover:bg-cta-hover px-6 py-3 rounded-lg transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cta focus:ring-offset-2 whitespace-nowrap"
            >
              Request a test place
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-6 bg-bg-white border-t border-border">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-8">
          <div>
            <p className="font-heading font-semibold text-text">Dental Clone Workflow</p>
            <p className="mt-2 font-body text-sm text-text-muted max-w-xs leading-relaxed">
              A coaching programme for dental teams who want to educate patients consistently and grow their professional presence.
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-3">
            <p className="font-heading font-medium text-sm text-text">Connect</p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/dr-vivian-nzegbulem-58ab3568/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary transition-colors duration-200 cursor-pointer"
                aria-label="Vivian on LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://x.com/viviannz488"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary transition-colors duration-200 cursor-pointer"
                aria-label="Vivian on X"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://ai4this.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary transition-colors duration-200 cursor-pointer"
                aria-label="ai4this.com website"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A8.966 8.966 0 013 12c0-1.264.26-2.466.732-3.558" />
                </svg>
              </a>
            </div>
            <a
              href="https://ai4this.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-text-muted hover:text-primary transition-colors duration-200 cursor-pointer"
            >
              ai4this.com
            </a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border/50">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <p className="font-body text-xs text-text-muted">
              &copy; {new Date().getFullYear()} Dental Clone Workflow. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#privacy" className="font-body text-xs text-text-muted hover:text-primary transition-colors duration-200 cursor-pointer">
                Privacy Policy
              </a>
              <a href="#terms" className="font-body text-xs text-text-muted hover:text-primary transition-colors duration-200 cursor-pointer">
                Terms of Use
              </a>
            </div>
          </div>
          <p className="mt-4 font-body text-xs text-text-muted/70 max-w-2xl leading-relaxed">
            We respect your privacy. Any information submitted through this site is used solely to assess fit for the test programme and will not be shared with third parties. We do not use tracking cookies. For questions about how your data is handled, please contact us via LinkedIn or email.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-bg antialiased">
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <WhyThisExists />
        <SectionDivider />
        <WhatItIs />
        <SectionDivider />
        <HowItWorks />
        <SectionDivider />
        <WhatThisHelpsWith />
        <SectionDivider />
        <WhoThisIsFor />
        <SectionDivider />
        <WhatIsIncluded />
        <SectionDivider />
        <WhatThisIsNot />
        <SectionDivider />
        <AboutTheTest />
        <SectionDivider />
        <RequestForm />
      </main>
      <Footer />
    </div>
  );
}
