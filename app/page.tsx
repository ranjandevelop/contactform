import { ContactForm } from "./contact-form";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--surface)] px-6 py-8 sm:px-10 lg:px-16">
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl gap-10 overflow-hidden rounded-[2rem] border border-black/10 bg-white/80 p-8 shadow-[0_30px_120px_rgba(22,32,64,0.12)] backdrop-blur lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
        <div className="flex flex-col justify-between gap-12">
          <div className="space-y-6">
            <p className="inline-flex w-fit rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
              Contact
            </p>
            <div className="space-y-4">
              <h1 className="max-w-xl text-5xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-6xl">
                Build your next idea with a clear first conversation.
              </h1>
              <p className="max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                Send your name, email, and message here. When the form is
                submitted, the details are emailed directly to
                {" "}
                <strong className="text-[var(--foreground)]">
                  ranjanwork@gmail.com
                </strong>
                .
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-black/10 bg-[var(--panel)] p-5">
              <p className="text-sm font-medium text-[var(--foreground)]">
                Fast response
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Use the form for project enquiries, product help, or general
                questions.
              </p>
            </div>
            <div className="rounded-3xl border border-black/10 bg-[var(--panel)] p-5">
              <p className="text-sm font-medium text-[var(--foreground)]">
                Clean details
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Every submission includes the sender&apos;s name, email, and
                full message body.
              </p>
            </div>
            <div className="rounded-3xl border border-black/10 bg-[var(--panel)] p-5">
              <p className="text-sm font-medium text-[var(--foreground)]">
                Server handled
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Mail sending stays on the server using the Resend API and
                environment variables.
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(227,120,70,0.22),_transparent_55%)]" />
          <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-[0_20px_80px_rgba(22,32,64,0.1)] sm:p-8">
            <div className="mb-6 space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                Send a message
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
                Tell me what you need
              </h2>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
