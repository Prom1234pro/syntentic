import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Sparkles,
  Shield,
  Zap,
  Globe,
  MessageCircle,
  Database,
  Lock,
  Rocket,
} from "lucide-react";
import LiveKitModal from "../components/LiveKitModal";

// SaaS-style landing page for a chatbot platform using React + TypeScript + TailwindCSS
// Drop this file into a Vite/CRA project and make it your root route/page.
// Tailwind required: https://tailwindcss.com/docs/guides/vite

// ---- Helper UI bits ----
const Section: React.FC<React.PropsWithChildren<{ id?: string; className?: string }>> = ({ id, className, children }) => (
  <section id={id} className={`relative w-full py-20 ${className ?? ""}`}>
    <div className="container mx-auto px-6 max-w-7xl">{children}</div>
  </section>
);

const Badge: React.FC<React.PropsWithChildren> = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-3 py-1 text-sm font-medium shadow-sm backdrop-blur">
    {children}
  </span>
);

const Card: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ className, children }) => (
  <div className={`rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow ${className ?? ""}`}>{children}</div>
);

const PrimaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ className, children, ...props }) => (
  <button
    {...props}
    className={`group inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-white shadow-lg transition-transform active:translate-y-px bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 ${className ?? ""}`}
  >
    {children}
  </button>
);

const GhostButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ className, children, ...props }) => (
  <button
    {...props}
    className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 border border-gray-300 bg-white text-gray-800 hover:bg-gray-50 ${className ?? ""}`}
  >
    {children}
  </button>
);

// ---- Main Page ----
const LandingPage: React.FC = () => {
  // Fake data you can replace with your content
  const [showSupport, setShowSupport] = useState(false);

  const handleSupportClick = () => {
    setShowSupport(true)
  }
  const features = [
    {
      icon: <Sparkles className="h-6 w-6" />, 
      title: "Generative Answers",
      desc: "Delight users with natural, on-brand responses powered by LLMs.",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "RAG Knowledge",
      desc: "Ground every answer in your docs via Retrieval‑Augmented Generation.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Safe & Secure",
      desc: "Tenant isolation, PII redaction, and audit logs baked in.",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Real‑time",
      desc: "Snappy WebSocket messaging, typing indicators, and online presence.",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Agent Handoff",
      desc: "Seamlessly route to a human when confidence is low or on request.",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Omni‑channel",
      desc: "Embed on web, or connect WhatsApp, Messenger, Telegram, and more.",
    },
  ];

  const tiers = [
    {
      name: "Starter",
      price: "$29",
      period: "/mo",
      highlight: false,
      features: [
        "1 website",
        "Up to 1,000 messages",
        "Basic analytics",
        "Email support",
      ],
      cta: "Get Started",
    },
    {
      name: "Pro",
      price: "$99",
      period: "/mo",
      highlight: true,
      features: [
        "5 websites",
        "10,000 messages",
        "RAG + custom KB",
        "Agent handoff",
        "Integrations",
      ],
      cta: "Start Free Trial",
    },
    {
      name: "Business",
      price: "$249",
      period: "/mo",
      highlight: false,
      features: [
        "Unlimited websites",
        "100,000 messages",
        "Advanced analytics",
        "SSO & RBAC",
        "Priority support",
      ],
      cta: "Talk to Sales",
    },
  ];

  const faqs = [
    {
      q: "What is RAG and why does it matter?",
      a: "Retrieval‑Augmented Generation fetches relevant passages from your knowledge base and injects them into the prompt so the LLM responds with grounded, up‑to‑date facts.",
    },
    {
      q: "Can I bring my own LLM?",
      a: "Yes. Use hosted APIs (OpenAI, Anthropic) for speed, or connect a self‑hosted model. Switch per bot or environment.",
    },
    {
      q: "How do I embed the widget on my site?",
      a: "Paste a small script tag before </body>. See the snippet below the hero section.",
    },
    {
      q: "Is my data isolated?",
      a: "Each tenant gets its own index/namespace. We also support VPC or on‑prem deployments for stricter needs.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-indigo-50 to-white text-gray-900">
      {/* Nav */}
      <nav className="sticky top-0 z-40 border-b border-gray-100 bg-white/70 backdrop-blur">
        <div className="container mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow"><Bot className="h-5 w-5" /></div>
            <span className="text-lg font-semibold tracking-tight">Syntentic</span>
          </div>
          <div className="hidden gap-8 md:flex">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#how" className="hover:text-indigo-600">How it works</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
            <a href="#faq" className="hover:text-indigo-600">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <GhostButton>Sign in</GhostButton>
            <PrimaryButton>
              <Rocket className="h-4 w-4" /> Try Free
            </PrimaryButton>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <Section className="pt-24 pb-16">
        <div className="relative">
          {/* Glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-300/40 to-violet-300/40 blur-3xl" />

          <div className="mx-auto max-w-3xl text-center">
            <Badge>
              <Sparkles className="h-4 w-4 text-indigo-600" />
              Launch your AI support in minutes
            </Badge>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
              AI chat that answers with your knowledge
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Syntentic blends large language models with Retrieval‑Augmented Generation so every reply is helpful, current, and grounded in your docs.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <PrimaryButton>
                <Rocket className="h-5 w-5" /> Start free
              </PrimaryButton>
              <GhostButton>Book a demo</GhostButton>
            </div>
          </div>

          {/* Mock browser */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-14 max-w-5xl"
          >
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
              <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-4 py-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 text-sm text-gray-500">demo.Syntentic.app</span>
              </div>
              <div className="grid gap-6 p-6 md:grid-cols-3">
                <div className="md:col-span-2">
                  <div className="space-y-4">
                    <div className="rounded-xl border border-gray-200 p-4">
                      <p className="text-sm text-gray-500">User</p>
                      <p className="mt-2">How does your refund policy work?</p>
                    </div>
                    <div className="rounded-xl border border-gray-200 bg-indigo-50 p-4">
                      <p className="text-sm text-indigo-700">Syntentic</p>
                      <p className="mt-2 text-indigo-900">
                        You can request a refund within 30 days of purchase. For items purchased in-store, please keep your receipt. See the policy below.
                      </p>
                    </div>
                    <div className="rounded-xl border border-gray-200 p-4">
                      <p className="text-sm text-gray-500">User</p>
                      <p className="mt-2">Can I talk to a human?</p>
                    </div>
                    <div className="rounded-xl border border-gray-200 bg-indigo-50 p-4">
                      <p className="text-sm text-indigo-700">Syntentic</p>
                      <p className="mt-2 text-indigo-900">Absolutely — connecting you to an agent now. Average wait time is under 2 minutes.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <Card>
                    <h4 className="font-semibold">1‑line install</h4>
                    <code className="mt-3 block rounded-lg bg-gray-900 p-3 text-xs text-gray-100">
                      {`<script src="https://cdn.Syntentic.app/widget.js" data-bot-id="YOUR_BOT_ID"></script>`}
                    </code>
                  </Card>
                  <Card>
                    <h4 className="font-semibold">Trust & Security</h4>
                    <ul className="mt-3 space-y-2 text-sm text-gray-600">
                      <li className="flex items-center gap-2"><Lock className="h-4 w-4 text-indigo-600" /> SOC 2‑ready controls</li>
                      <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-indigo-600" /> PII redaction</li>
                      <li className="flex items-center gap-2"><Database className="h-4 w-4 text-indigo-600" /> Tenant isolation</li>
                    </ul>
                  </Card>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Logos / Social proof */}
      <Section className="py-10">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500">Trusted by modern teams</p>
          <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-6 opacity-70 sm:grid-cols-3 md:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-10 w-28 rounded-md bg-gradient-to-br from-gray-100 to-gray-200" />
            ))}
          </div>
        </div>
      </Section>

      {/* Features */}
      <Section id="features">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Everything you need to launch</h2>
          <p className="mt-3 text-gray-600">From instant AI answers to human handoff and analytics — no heavy lifting.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title}>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">{f.icon}</div>
                <div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-1 text-gray-600">{f.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* How it works (RAG) */}
      <Section id="how" className="bg-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">How Retrieval‑Augmented Generation works</h2>
          <p className="mt-3 text-gray-600">Ground the model in your knowledge so answers are current and correct.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl items-center gap-6 md:grid-cols-3">
          <Card>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Database className="h-6 w-6" /></div>
              <div>
                <h3 className="font-semibold">1) Ingest & Embed</h3>
                <p className="mt-1 text-gray-600">We chunk your docs, create embeddings, and store them in a vector index per tenant.</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><MessageCircle className="h-6 w-6" /></div>
              <div>
                <h3 className="font-semibold">2) Retrieve</h3>
                <p className="mt-1 text-gray-600">On each question, we semantically search for the top‑k most relevant chunks.</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Sparkles className="h-6 w-6" /></div>
              <div>
                <h3 className="font-semibold">3) Generate</h3>
                <p className="mt-1 text-gray-600">We build a grounded prompt with your snippets and the LLM crafts a helpful answer.</p>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing" className="bg-gradient-to-b from-white to-indigo-50">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Simple, transparent pricing</h2>
          <p className="mt-3 text-gray-600">Start free. Upgrade when you scale.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <div key={t.name} className={`${t.highlight ? "ring-2 ring-indigo-500" : ""} rounded-2xl border border-gray-200 bg-white p-6 shadow-sm`}>
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl font-semibold">{t.name}</h3>
                {t.highlight && <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">Most popular</span>}
              </div>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-extrabold">{t.price}</span>
                <span className="text-gray-500">{t.period}</span>
              </div>
              <ul className="mt-6 space-y-2 text-gray-600">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" /> {f}
                  </li>
                ))}
              </ul>
              <PrimaryButton className="mt-6 w-full">{t.cta}</PrimaryButton>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Loved by support & growth teams</h2>
          <p className="mt-3 text-gray-600">What our early adopters say.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <p className="text-gray-700">“Syntentic halved our first‑response time and cut escalations by 35%.”</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-200 to-violet-200" />
                <div>
                  <p className="font-medium">Alex Morgan</p>
                  <p className="text-sm text-gray-500">Head of Support, Acme</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" className="bg-gradient-to-b from-white to-indigo-50">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Frequently asked questions</h2>
          <p className="mt-3 text-gray-600">Can’t find what you’re looking for? Contact us.</p>
        </div>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
          {faqs.map((f, idx) => (
            <details key={idx} className="group p-6 open:bg-indigo-50/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-lg font-medium">{f.q}</span>
                <span className="rounded-full border border-gray-300 p-1 text-gray-500 transition group-open:rotate-45">+</span>
              </summary>
              <p className="pt-3 text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Ready to launch your AI support?</h2>
        <p className="mt-3 text-gray-600">Start free today — no credit card required.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <PrimaryButton>
            <Rocket className="h-5 w-5" /> Create my bot
          </PrimaryButton>
          <GhostButton>Talk to sales</GhostButton>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="container mx-auto grid max-w-7xl gap-10 px-6 py-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white"><Bot className="h-5 w-5" /></div>
              <span className="text-lg font-semibold">Syntentic</span>
            </div>
            <p className="mt-3 text-sm text-gray-600">AI chat that answers with your knowledge.</p>
          </div>
          <div>
            <h4 className="font-semibold">Product</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="#features" className="hover:text-indigo-600">Features</a></li>
              <li><a href="#how" className="hover:text-indigo-600">How it works</a></li>
              <li><a href="#pricing" className="hover:text-indigo-600">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-indigo-600">About</a></li>
              <li><a href="#" className="hover:text-indigo-600">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-600">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Security</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-indigo-600" /> Compliance</li>
              <li className="flex items-center gap-2"><Lock className="h-4 w-4 text-indigo-600" /> Privacy</li>
              <li className="flex items-center gap-2"><Globe className="h-4 w-4 text-indigo-600" /> Status</li>
            </ul>
          </div>
        </div>
        <button className="support-button" onClick={handleSupportClick}>
          Talk to an Agent!
        </button>
        {showSupport && <LiveKitModal setShowSupport={setShowSupport}/>}
        <div className="border-t border-gray-100 py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Syntentic Inc. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default LandingPage;
