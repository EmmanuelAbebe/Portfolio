import HomeShell from "@/common/HomeShell";
import { Section } from "@/common/Section";
import About from "./(sections)/About";
import Contacts from "./(sections)/Contacts";
import Projects from "./(sections)/Projects";

export default function Home() {
  return (
    <HomeShell>
      <main className="container pb-16">
        <Section id="about">
          <About />
        </Section>

        <Section id="projects" title="Projects">
          <Projects />
        </Section>

        <Section id="contacts" title="Contacts">
          <Contacts />
        </Section>
      </main>
    </HomeShell>
  );
}
