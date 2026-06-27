import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { getPublicResume } from "@/lib/public-data";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/public/site-header";

export const revalidate = 300;

export default async function ResumePage() {
  const resume = await getPublicResume();

  return (
    <main className="min-h-screen">
      <SiteHeader resumeUrl={resume?.fileUrl} />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </Button>
        <div className="rounded-lg border bg-card p-8">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-300">Resume</p>
          <h1 className="mt-3 text-4xl font-semibold">
            {resume?.title ?? "Resume is not published yet."}
          </h1>
          {resume?.description ? (
            <p className="mt-4 leading-7 text-muted-foreground">
              {resume.description}
            </p>
          ) : null}
          {resume?.fileUrl ? (
            <Button asChild size="lg" className="mt-8">
              <a href={resume.fileUrl} target="_blank" rel="noreferrer">
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            </Button>
          ) : null}
        </div>
      </section>
    </main>
  );
}
