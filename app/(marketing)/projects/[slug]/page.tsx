"use client";

import Image from "next/image";
import { createVisit } from "@/src/api/services/visitService";
import { getProjectById } from "@/src/api/services/projectService";
import { projectFacts, type Project } from "@/lib/mappers/projectListApi";
import { showError, showSuccess } from "@/src/utils/toast";
import { LOCAL_IMAGES } from "@/lib/local-images";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Container } from "@/components/common/Container";
import { OutlineArrowButton } from "@/components/common/OutlineArrowButton";
import {
  audienceMarketingOutlineCtaClass,
  audienceMarketingOutlineCtaIconClass,
} from "@/styles/audienceMarketingCenter";
import { cn } from "@/utils/cn";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { MarketingImgWithFallback } from "@/components/common/MarketingImgWithFallback";

type BookVisitCreateResponse = {
  success: boolean;
  message: string;
  data: {
    id: number;
    first_name: string;
    last_name: string | null;
    email: string;
    phone_no: string;
    message: string | null;
    created_at: string;
    updated_at: string;
  };
};

function ProjectDetailPageContent({ projectId }: { projectId: string }) {
  const [project, setProject] = useState<Project | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    getProjectById(projectId)
      .then(row => { if (mounted) setProject(row); })
      .catch(error => {
        if (mounted) setLoadError(error instanceof Error ? error.message : "Failed to load the project.");
      });
    return () => { mounted = false; };
  }, [projectId]);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.firstName.trim()) {
      showError("First name is required.");
      return;
    }

    if (!form.email.trim()) {
      showError("Email is required.");
      return;
    }

    if (!form.phone.trim()) {
      showError("Phone number is required.");
      return;
    }

    try {
      setIsSubmitting(true);

      const payload = {
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim() || null,
        email: form.email.trim(),
        phone_no: form.phone.trim(),
        message: form.message.trim() || null,
      };

      const result = (await createVisit(payload)) as BookVisitCreateResponse;

      if (!result.success) {
        throw new Error(result.message || "Failed to submit book visit.");
      }

      showSuccess("Book visit submitted successfully.");

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      showError(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!project && !loadError) {
    return (
      <main className="min-h-[50vh] bg-white pt-[100px]">
        <Container>
          <p className="n-reg text-sm text-[#8F8183]">Loading project…</p>
        </Container>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="min-h-[50vh] bg-white pt-[100px]">
        <Container className="max-w-lg">
          <p className="n-reg text-[#d05c43]">
            {loadError ?? "Unable to load this project."}
          </p>
          <Link
            href="/projects"
            className="mt-4 inline-block n-bold text-sm uppercase tracking-widest text-[#0d1e46] underline"
          >
            Back to all projects
          </Link>
        </Container>
      </main>
    );
  }

  return (
    <main>
      <section className="bg-white pt-8 pb-4 sm:pt-10 md:pt-20">
        <Container className="min-w-0">
          <ScrollReveal direction="up" distance={30}>
            <h1 className="qs-reg wrap-anywhere text-center text-[clamp(1.75rem,5vw,4.375rem)] uppercase leading-none tracking-[0.05em] text-brand-text-primary lg:text-left">
              {project.name}
            </h1>
            {project.builder && (
              <p className="mt-3 n-reg text-center text-lg text-[#8F8183] sm:text-2xl lg:text-left">{project.builder}</p>
            )}
          </ScrollReveal>
          <dl className="mt-6 grid gap-4 border-y border-black py-5 text-center sm:mt-8 sm:grid-cols-3 sm:text-left">
            {projectFacts(project).map(({ label, value }) => (
              <div key={label} className="min-w-0">
                <dt className="n-bold text-xs uppercase tracking-[0.08em] text-black lg:text-sm">{label}</dt>
                <dd className="mt-2 n-reg text-xl wrap-anywhere text-[#8F8183] lg:text-3xl">{value || "On request"}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {project.cover && (
        <div className="relative h-[clamp(15rem,45vw,37.5rem)] w-full overflow-hidden">
          <Image src={project.cover} alt={project.name} fill unoptimized priority className="object-cover" />
        </div>
      )}
      <Container className="min-w-0 py-10 sm:py-12 lg:py-16">
        {project.description && (
          <ScrollReveal direction="up" distance={28}>
            <p className="whitespace-pre-line wrap-anywhere n-bold text-center text-lg leading-snug text-black sm:text-left sm:text-2xl lg:text-[2.25rem] lg:leading-[1.17]">
              {project.description}
            </p>
          </ScrollReveal>
        )}
        {project.detail && (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden">
            <Image src={project.detail} alt={`${project.name} detail`} fill unoptimized className="object-cover" />
          </div>
        )}
      </Container>

      {!project.isCompleted ? (
        <section className="relative mb-10 min-h-0 w-full min-w-0 overflow-hidden py-0 lg:mb-30">
          {/* Background */}
          <MarketingImgWithFallback
            src={LOCAL_IMAGES.bookVisitBg}
            fallbackSrc={LOCAL_IMAGES.bookVisitBg}
            alt=""
            fill
            className="object-cover object-center transition-transform duration-1000 ease-out hover:scale-105"
          />
          <div className="absolute inset-0 bg-brand-text-primary/50" />

          <Container className="relative z-10 min-w-0 py-12 sm:py-16 lg:py-20">
            <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
              {/* Left — info */}
              <ScrollReveal direction="left" distance={26} className="flex min-w-0 flex-1 flex-col items-center justify-between text-center lg:items-start lg:text-left">
                <div className="w-full">
                  <h2 className="qs-reg text-[clamp(1.75rem,6vw,4.375rem)] uppercase leading-none tracking-[0.05em] text-white sm:text-[clamp(2.5rem,5vw,4.375rem)]">
                    Book A Visit
                  </h2>

                </div>

                <div className="mt-10 flex flex-col gap-6 border-t border-white pt-8 sm:flex-row sm:gap-12 md:gap-30 lg:gap-50 sm:text-left w-full items-center justify-start ">
                  <div className="w-full sm:w-auto">
                    <p className="n-bold fs-16 lh-24 uppercase tracking-widest text-white">
                      Location
                    </p>
                    <p className="mx-auto mt-2 max-w-[16rem] n-book text-sm leading-relaxed text-white sm:mx-0">
                      C-602 & 603, ONE BKC, G Block, Bandra Kurla Complex, Bandra (E), Mumbai - 400051
                    </p>
                  </div>
                  <div className="w-full sm:w-auto">
                    <p className="n-bold fs-16 lh-24 uppercase tracking-widest text-white">
                      Contact
                    </p>
                    <p className="mt-2 n-book text-sm leading-relaxed text-white">
                      022-68770076
                      <br />
                      022-6877005
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Right — form card (`.book-visit-form` scopes mobile CSS so fields stay left-aligned) */}
              <ScrollReveal direction="right" delay={0.08} distance={26}>
                <form
                  onSubmit={handleSubmit}
                  className="book-visit-form w-full min-w-0 max-w-full bg-white px-5 py-7 text-left sm:px-8 sm:py-8 lg:w-[490px] lg:shrink-0 lg:px-10"
                >
                  <div className="flex w-full flex-col items-stretch gap-0 text-left">
                    {/* Row 1: First / Last name */}
                    <div className="grid grid-cols-1 gap-6 pb-6 sm:grid-cols-2 sm:gap-8 n-bold lh-24 fs-14">
                      <FormField
                        label="First Name"
                        name="firstName"
                        placeholder="Enter your first name"
                        value={form.firstName}
                        onChange={handleChange}

                      />
                      <FormField
                        label="Last Name"
                        name="lastName"
                        placeholder="Enter your last name"
                        value={form.lastName}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Row 2: Email / Phone */}
                    <div className="grid grid-cols-1 gap-6 border-t border-[#8F8183]/30  n-bold lh-24 fs-14 py-6 sm:grid-cols-2 sm:gap-8">
                      <FormField
                        label="Email Address"
                        name="email"
                        placeholder="Enter your email address"
                        value={form.email}
                        onChange={handleChange}
                        type="email"
                      />
                      <FormField
                        label="Phone Number"
                        name="phone"
                        placeholder="Enter your phone number"
                        value={form.phone}
                        onChange={handleChange}
                        type="tel"
                      />
                    </div>

                    {/* Message */}
                    <div className="border-t border-[#8F8183]/30 pt-6 text-left n-bold lh-24 fs-14">
                      <label className="block text-left n-reg text-sm text-brand-text-primary">
                        Message
                      </label>
                      <textarea
                        name="message"
                        placeholder="Type Message...."
                        value={form.message}
                        onChange={handleChange}
                        rows={2}
                        className="mt-2 w-full resize-none border-b border-[#8F8183] bg-transparent text-left n-reg text-sm text-[#202020] placeholder-[#202020]/40 outline-none"
                      />
                    </div>

                    {/* Submit */}
                    <div className="mt-8 flex justify-center [&_button]:w-fit [&_button]:max-w-full">
                      <OutlineArrowButton
                        suppressHydrationWarning
                        type="submit"
                        disabled={isSubmitting}
                        className={cn(
                          audienceMarketingOutlineCtaClass,
                          "max-lg:!w-fit max-lg:!max-w-full",
                          "disabled:cursor-not-allowed disabled:opacity-70",
                          "lg:text-xl",
                        )}
                        iconClassName={audienceMarketingOutlineCtaIconClass}
                        iconAlt=""
                      >
                        {isSubmitting ? "Submitting..." : "Submit"}
                      </OutlineArrowButton>
                    </div>
                  </div>
                </form>
              </ScrollReveal>
            </div>
          </Container>
        </section>
      ) : null}
    </main>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  return (
    <Suspense
      fallback={
        <main className="min-h-[50vh] bg-white pt-[137px]">
          <Container>
            <p className="n-reg  text-sm text-[#8F8183]">Loading…</p>
          </Container>
        </main>
      }
    >
      <ProjectDetailPageContent key={slug} projectId={slug} />
    </Suspense>
  );
}

// ---------------------------------------------------------------------------
// Sub-components for form fields
// ---------------------------------------------------------------------------
interface FormFieldProps {
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}

function FormField({
  label,
  name,
  placeholder,
  value,
  onChange,
  type = "text",
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1 text-left">
      <label className="text-left n-bold fs-14 lh-24 text-brand-text-primary">
        {label}
      </label>
      <input
        suppressHydrationWarning
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="border-b border-[#8F8183] bg-transparent pb-1 text-left n-reg text-sm text-[#202020] placeholder-[#202020]/40 outline-none"
      />
    </div >
  );
}
