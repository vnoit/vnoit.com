import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Prose } from "@/components/prose";

const title = "About";
const description = "Vinoth (Vnoit), a builder from Bengaluru, India.";

const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vnoit" },
  { label: "X", href: "https://x.com/vnoitkumar" },
  { label: "YouTube", href: "https://www.youtube.com/@Vnoit" },
  { label: "GitHub", href: "https://github.com/vnoit" },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
};

/** Decorative, so screen readers skip it. */
function Emoji({ children }: { children: string }) {
  return <span aria-hidden="true">{children}</span>;
}

export default function AboutPage() {
  return (
    <div>
      <PageHeader title={title} description={description} />
      <Prose>
        <p>
          Hi <Emoji>👋</Emoji>, I&rsquo;m Vinoth (Vnoit). I work at{" "}
          <a href="https://www.thoughtworks.com/en-in" target="_blank" rel="noreferrer noopener">
            Thoughtworks
          </a>{" "}
          in Bengaluru, where I help turn ideas into working software, from figuring out what to
          build and how, to getting it shipped.
        </p>
        <p>
          These days, AI agents write the code <Emoji>🤖</Emoji>. My part is designing the architecture,
          keeping the models on course, and watching over quality, performance and security.
        </p>
        <p>
          Why Vnoit? It&rsquo;s the name I go by online, and it makes me easier to find when you
          search for me <Emoji>🔍</Emoji>
        </p>

        <h2>How I got here</h2>
        <p>
          I&rsquo;ve moved around a fair bit. I started out at a product company in Chennai, building
          an EdTech platform where kids came to learn robotics. Then I joined another product
          company, this time in FinTech, and worked on a peer-to-peer lending app.
        </p>
        <p>
          After that I moved to a company that did both client work and its own products. There I
          went back to EdTech for a client in the UAE, and also worked on their white-label OTT
          product.
        </p>
        <p>
          Next I joined Thoughtworks, still in Chennai. I spent four years with a young Indian bank,
          working on both the business banking and retail banking sides. Partway through, in
          mid-2022, I moved to Bengaluru.
        </p>
        <p>
          After the bank, I worked on a cross-border payments platform for a client in Dubai. It
          tied several payment platforms together to move money end to end. Right now I&rsquo;m
          working with an EU client in the energy commerce domain.
        </p>

        <h2>Elsewhere</h2>
        <p>
          Want to reach me directly? Drop a line at{" "}
          <a href="mailto:vnoitkumar@gmail.com">vnoitkumar@gmail.com</a>. You can also find me on:
        </p>
        <ul>
          {profiles.map(({ label, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer noopener">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Prose>
    </div>
  );
}
