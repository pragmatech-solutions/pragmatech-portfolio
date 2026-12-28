import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/metadata";

const BOOKING_URL = "https://calendly.com/burhanahmedsatti";

export const metadata: Metadata = buildMetadata({
  title: "AI Agents on Your Computer — PragmaTech",
  description:
    "An AI agent set up once on your own computer. It works on your files and apps whenever your machine is on.",
  path: "/agents",
});

const steps = [
  { title: "Tell us the job", text: "A short call about the work you repeat every day or week." },
  { title: "We set it up once", text: "We install and configure the agent on your own computer." },
  { title: "Hand it tasks", text: "It does the work on your machine whenever the machine is on." },
];

const models = [
  {
    title: "Local model",
    text: "The model runs on your computer and your files stay there. It needs a capable machine.",
  },
  {
    title: "Cloud model",
    text: "Stronger results on ordinary computers. The content it works on is sent to the model provider, who may charge for usage.",
  },
];

const jobs = [
  { title: "Outreach", text: "Send the emails and messages you have approved, then check they went out." },
  { title: "Record keeping", text: "Update your sheets as the work gets done." },
  { title: "Research", text: "Look up companies and contacts and collect what you need to know." },
  { title: "Reports", text: "Summarise what happened and flag what needs your decision." },
];

function BookButton() {
  return (
    <Button href={BOOKING_URL} variant="primary">
      Book a call
      <ArrowRight className="h-4 w-4" />
    </Button>
  );
}

export default function AgentsPage() {
  return (
    <>
      <Section className="border-b border-border">
        <SectionHeading
          align="center"
          eyebrow="AI Agents"
          title="An agent that works on your computer, with your files."
          description="We set it up once. It does the job whenever your machine is on."
        />
        <div className="mt-8 flex justify-center">
          <BookButton />
        </div>
        <figure className="mt-14">
          <video
            className="w-full rounded-2xl border border-border bg-surface"
            controls
            muted
            playsInline
            preload="metadata"
            poster="/videos/agent-demo-poster.jpg"
            width={1920}
            height={1080}
          >
            <source src="/videos/agent-demo.mp4" type="video/mp4" />
          </video>
          <figcaption className="mt-3 text-center text-sm text-muted">
            A recording of our agent at work. Private details are blurred. No sound.
          </figcaption>
        </figure>
      </Section>

      <Section className="border-b border-border">
        <SectionHeading
          eyebrow="Example: customised outreach"
          title="Cold outreach shaped around one business."
          description="You describe what you sell and who you want to reach. The agent finds and scores leads, then drafts a message for each one. Approve them yourself, or let it send within daily limits."
        />
        <figure className="mt-10">
          <video
            className="w-full rounded-2xl border border-border bg-surface"
            controls
            muted
            playsInline
            preload="metadata"
            poster="/videos/outreach-agent-demo-v2-poster.jpg"
            width={1920}
            height={1006}
          >
            <source src="/videos/outreach-agent-demo-v2.mp4" type="video/mp4" />
          </video>
          <figcaption className="mt-3 text-center text-sm text-muted">
            The ClientoraHQ outreach agent at work. Shortened, with private details blurred. No sound.
          </figcaption>
        </figure>
      </Section>

      <Section className="border-b border-border">
        <SectionHeading
          eyebrow="Example: call quality control"
          title="Every returned lead checked against its call."
          description="The QC bot finds the call recording, transcribes it and checks it against the campaign rules. Each finding points to a timestamp, so a manager can check the evidence before disputing a return."
        />
        <figure className="mt-10">
          <video
            className="w-full rounded-2xl border border-border bg-surface"
            controls
            playsInline
            preload="metadata"
            poster="/videos/qc-bot-demo-poster.jpg"
            width={1920}
            height={1080}
          >
            <source src="/videos/qc-bot-demo.mp4" type="video/mp4" />
          </video>
          <figcaption className="mt-3 text-center text-sm text-muted">
            WHISPER QC, the bot we built for Mavrix Communications. Sample leads shown. With sound.
          </figcaption>
        </figure>
      </Section>

      <Section className="border-b border-border">
        <SectionHeading eyebrow="How it works" title="Three steps to hand work over." />
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Card className="h-full">
                <p className="text-sm font-semibold text-accent">0{i + 1}</p>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="border-b border-border">
        <SectionHeading
          eyebrow="Control"
          title="Full reach, and you stay in control."
          description="It works across your files, browser and apps. You choose which actions need your approval first."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {models.map((model) => (
            <Card key={model.title} className="h-full">
              <h3 className="text-lg font-semibold text-foreground">{model.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{model.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-b border-border">
        <SectionHeading eyebrow="Jobs" title="Work you can give it." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {jobs.map((job) => (
            <Card key={job.title} className="h-full">
              <h3 className="text-lg font-semibold text-foreground">{job.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{job.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="text-center">
        <h2 className="text-2xl font-semibold text-foreground">
          Which task would you hand over first?
        </h2>
        <div className="mt-6 flex justify-center">
          <BookButton />
        </div>
      </Section>
    </>
  );
}
