import Link from "next/link";
import PageSection from "@/components/ds/PageSection";

export default function Hero() {
  return (
    <PageSection>
      <h1 className="pai-display max-w-4xl">
        We&apos;re trying to build community sourced compute in Maine.
      </h1>
      <p className="pai-ui mt-2 max-w-2xl">
        A small data center, accountable to the people it affects, that sells
        compute to fund a free Maine AI, open tools, and AI literacy, with
        Mainers deciding what it&apos;s for. We call it{" "}
        <Link href="/#mocsi" className="hover:text-brand">
          MOCSI
        </Link>
        , the Maine Open Compute Services Initiative.
      </p>
      <p className="mt-4 text-lg opacity-60" aria-hidden="true">
        🥤🌊🦞
      </p>
    </PageSection>
  );
}
