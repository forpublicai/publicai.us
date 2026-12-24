import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ds/Button";
import PageSection from "@/components/ds/PageSection";

export const metadata: Metadata = {
  title: "The plan | Public AI USA",
  description:
    "MOCSI's active plan for community-scale AI compute in Maine.",
};

const COMMUNITY_DECK_URL = "/mocsi/MOCSI-CommunityDeck.pdf";

const toc = [
  { href: "#what", label: "What MOCSI is" },
  { href: "#projects", label: "Three projects" },
  { href: "#build", label: "What we plan to build" },
  { href: "#sites", label: "Choosing a site" },
  { href: "#launch", label: "Staged launch" },
  { href: "#contact", label: "Get in touch" },
] as const;

export default function PlanPage() {
  return (
    <>
      <PageSection>
        <h1 className="pai-h2">The plan</h1>
        <p className="pai-body mt-2 max-w-2xl">
          This is our active plan for MOCSI. It&apos;s rebuilt regularly from
          weekly working sessions and new information we receive. We are
          showing our work so that neighbors, funders, and other communities
          can follow along.
        </p>
        <p className="pai-body mt-2 max-w-2xl">
          Our community deck covers what MOCSI would mean for Maine, what it
          costs, and how it earns money. For our financial models and other
          materials, please contact us.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href={COMMUNITY_DECK_URL}>Community deck (PDF)</Button>
          <Button href="mailto:hello@publicai.co">Contact us</Button>
        </div>
        <p className="pai-body mt-4 max-w-2xl text-[var(--pai-gray-500)]">
          This page and the community deck have not been reviewed by counsel,
          and nothing here is an offer to sell or a solicitation of an offer to
          buy securities.
        </p>
        <nav aria-label="On this page" className="mt-6 max-w-2xl">
          <p className="pai-section">On this page</p>
          <ol className="pai-body mt-2 list-decimal space-y-1 pl-5">
            {toc.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-brand">
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageSection>

      <PageSection borderTop>
        <div className="max-w-3xl space-y-4">
          <section id="what">
            <h2 className="pai-h3">What MOCSI is</h2>
            <p className="pai-body mt-2">
              MOCSI is building AI compute that public-interest institutions can
              trust: open-weight models we host ourselves, on hardware we run, in
              a data center where the host community has a real stake. It is a
              project of Public AI, fiscally sponsored by Metagov.
            </p>
            <p className="pai-body mt-2">
              Four commitments define the product: open weights we self-host;
              transparent model and location provenance; auditable answers in
              that narrow sense; and community governance of the host facility.
              Pricing is competitive—customers choose us for an inspectable
              stack, not a race to the bottom.
            </p>
          </section>

          <section id="projects">
            <h2 className="pai-h3">Three projects</h2>
            <p className="pai-body mt-2">
              The work splits into three tracks with different funders and
              likely legal forms. Upper layers can run on rented substitutes
              until the layer beneath them is ready.
            </p>
            <ol className="pai-body mt-2 list-decimal space-y-1 pl-5">
              <li>
                <strong>Software and Services</strong> — applications,
                assistants, agent hosting, and engineering for Maine institutions
                and public-interest buyers.
              </li>
              <li>
                <strong>Compute</strong> — a liquid-cooled cluster of used
                NVIDIA datacenter GPUs.
              </li>
              <li>
                <strong>Facilities</strong> — electrical service, backup power,
                and cooling in a renovated Maine building where the host
                community has a real stake.
              </li>
            </ol>
            <div className="mt-4">
              <Image
                src="/mocsi/StackDiagram.svg"
                alt="Diagram of MOCSI's three tracks: Software and Services, Compute, and Facilities"
                width={920}
                height={815}
                className="h-auto w-full max-w-xl"
              />
            </div>
          </section>

          <section id="build">
            <h2 className="pai-h3">What we plan to build</h2>
            <ul className="pai-body mt-2 list-disc space-y-1 pl-5">
              <li>
                <strong>Used GPUs.</strong> We plan to buy secondhand NVIDIA
                datacenter GPUs, and to choose the exact model when we buy.
              </li>
              <li>
                <strong>Small scale.</strong> At full size, the site would use
                less than 1% of the 20 megawatts that Maine&apos;s 2026 data
                center moratorium set as its threshold. The Legislature passed
                the moratorium, and the Governor vetoed it.
              </li>
              <li>
                <strong>Liquid cooling.</strong> In the permanent home, liquid
                would carry heat away from the servers to dry coolers outside,
                which release it to the air instead of evaporating water.
              </li>
              <li>
                <strong>Heat reuse.</strong> We plan to use some of that heat to
                help warm the building.
              </li>
              <li>
                <strong>Open by default.</strong> We plan to run open-weight
                models on open-source software, with few exceptions, and to
                publish our technical design so other communities can copy it.
              </li>
            </ul>
          </section>
        </div>
      </PageSection>

      <PageSection borderTop background="subtle">
        <div className="max-w-3xl space-y-4">
          <section id="sites">
            <h2 className="pai-h3">Choosing a site</h2>
            <p className="pai-body mt-2">
              No permanent site is selected. We have done desk research, visits,
              or both in several places. Permanent-home criteria include
              community stake in the facility, and we are looking at towns with
              municipal or cooperative utilities. Some places are only
              candidates for interim hosting.
            </p>
            <p className="pai-body mt-2">
              The permanent-home candidate under study is Van Buren, in
              Aroostook County. The town has a municipal utility and is
              advancing a connectivity hub, and MOCSI would put compute in it.
              Conversations with the town are ongoing, and a community
              engagement process there will come before any investment is
              signed.
            </p>
          </section>
        </div>
      </PageSection>

      <PageSection borderTop>
        <div className="max-w-3xl space-y-4">
          <section id="launch">
            <h2 className="pai-h3">Staged launch</h2>
            <p className="pai-body mt-2">
              We plan to start with one eight-GPU server in a rented room, then
              add servers in a permanent home as demand and funding allow. We
              expect to fund this through a mix of grants and private
              financing.
            </p>
            <p className="pai-body mt-2">
              Most of the capacity will be sold to paying customers, in Maine
              and beyond. We plan to turn what goes unused into free and
              subsidized compute for local founders and residents.
            </p>
            <p className="pai-body mt-2 text-[var(--pai-gray-500)]">
              Demand is largely modeled; we do not yet have founding term
              sheets.
            </p>
          </section>
        </div>
      </PageSection>

      <PageSection borderTop background="subtle">
        <div className="max-w-3xl space-y-4">
          <section id="contact">
            <h2 className="pai-h3">Get in touch</h2>
            <p className="pai-body mt-2">
              Questions, partnership ideas, or feedback on the plan—we want to
              hear from you, whether you are a funder, a Maine institution, or
              someone adapting this plan for another place.
            </p>
            <div className="mt-4">
              <Button href="mailto:hello@publicai.co">Contact us</Button>
            </div>
          </section>
        </div>
      </PageSection>
    </>
  );
}
