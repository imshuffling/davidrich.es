import { FeedbackForm } from "@/components/Feedback-form";
import { pageMetadata } from "@/utils/metadata";
import { CONTACT, LINKS } from "@/utils/site";

export const metadata = pageMetadata("contact");

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <header className="site-container pt-8 pb-8 md:pt-12 md:pb-12">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-extrabold tracking-tighter leading-tight">
          Let&apos;s build{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            something great
          </span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed">
          {CONTACT.status}. If you have a project in mind or just want to
          chat, feel free to reach out.
        </p>
      </header>

      {/* Content Grid */}
      <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-20 pb-7 md:pb-20">
        {/* Form */}
        <div className="lg:col-span-7">
          <div className="p-6 md:p-12 rounded-xl ambient-shadow bg-surface-container-low">
            <FeedbackForm />
          </div>
        </div>

        {/* Sidebar */}
        <address className="lg:col-span-5 not-italic lg:sticky lg:top-header lg:self-start lg:pt-12">
          <h2 className="text-xl md:text-2xl mb-4">Or reach me directly</h2>
          <p className="text-lg mb-1">
            <a href={`mailto:${CONTACT.email}`} className="inline-block py-2 font-semibold">
              {CONTACT.email}
            </a>
          </p>
          <p className="text-on-surface-variant mb-4">
            {CONTACT.location} · {CONTACT.availability}
          </p>
          <ul className="flex flex-wrap gap-x-6 font-semibold">
            <li>
              <a className="inline-block py-2" href={LINKS.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a className="inline-block py-2" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="inline-block py-2" href={LINKS.resume} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </li>
          </ul>
        </address>
      </div>
    </>
  );
}
