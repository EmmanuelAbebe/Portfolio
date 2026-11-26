import { join } from "node:path";
import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ResumeData, ResumeLink } from "./select";

// Fonts are read from disk at render time; next.config.ts traces assets/fonts
// into the /resume.pdf function so this also works on Vercel.
const fontDir = join(process.cwd(), "assets/fonts");
Font.register({
  family: "Geist",
  fonts: [
    { src: join(fontDir, "Geist-Regular.ttf"), fontWeight: 400 },
    { src: join(fontDir, "Geist-Italic.ttf"), fontWeight: 400, fontStyle: "italic" },
    { src: join(fontDir, "Geist-Medium.ttf"), fontWeight: 500 },
    { src: join(fontDir, "Geist-SemiBold.ttf"), fontWeight: 600 },
    { src: join(fontDir, "Geist-Bold.ttf"), fontWeight: 700 },
  ],
});
// Never hyphenate: broken words hurt both reading and ATS parsing.
Font.registerHyphenationCallback((word) => [word]);

const INDIGO = "#4f46e5";
const INK = "#0f172a";
const MUTED = "#475569";

const s = StyleSheet.create({
  page: {
    fontFamily: "Geist",
    fontSize: 9,
    lineHeight: 1.35,
    color: INK,
    paddingVertical: 34,
    paddingHorizontal: 40,
  },
  // No letterSpacing anywhere: spaced glyphs extract as "S U M M A R Y" in ATS parsers.
  // Explicit line heights: unitless ones resolve against the page's 9pt base,
  // which made the 20pt name overlap the headline.
  name: { fontSize: 20, fontWeight: 700, lineHeight: 1.15 },
  headline: { fontSize: 11, fontWeight: 500, color: INDIGO, lineHeight: 1.3, marginTop: 2 },
  contact: { flexDirection: "row", flexWrap: "wrap", marginTop: 5, color: MUTED, fontSize: 8.5 },
  link: { color: MUTED, textDecoration: "none" },
  sep: { marginHorizontal: 4, color: "#94a3b8" },
  section: { marginTop: 10 },
  sectionTitle: {
    fontSize: 9,
    fontWeight: 700,
    textTransform: "uppercase",
    color: INDIGO,
    borderBottomWidth: 0.75,
    borderBottomColor: INDIGO,
    paddingBottom: 2,
    marginBottom: 5,
  },
  summary: { color: INK },
  entry: { marginBottom: 6 },
  entryHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  entryTitle: { fontSize: 10, fontWeight: 600, lineHeight: 1.3 },
  note: { fontSize: 8, fontStyle: "italic", color: MUTED },
  meta: { fontSize: 8.5, color: MUTED },
  stack: { fontSize: 8.5, color: MUTED, marginTop: 1 },
  bullet: { flexDirection: "row", marginTop: 1.5 },
  bulletDot: { width: 9, color: MUTED },
  bulletText: { flex: 1 },
  links: { flexDirection: "row", flexWrap: "wrap", marginTop: 2, fontSize: 8.5 },
  projectLink: { color: INDIGO, textDecoration: "none" },
  skillRow: { flexDirection: "row", marginBottom: 2 },
  skillGroup: { width: 92, fontWeight: 600 },
  skillItems: { flex: 1 },
});

function Inline({ items, linkStyle }: { items: ResumeLink[]; linkStyle: typeof s.link }) {
  return (
    <>
      {items.map((item, i) => (
        <View key={item.label} style={{ flexDirection: "row" }}>
          {i > 0 && <Text style={s.sep}>·</Text>}
          {item.url ? (
            <Link src={item.url} style={linkStyle}>
              {item.label}
            </Link>
          ) : (
            <Text>{item.label}</Text>
          )}
        </View>
      ))}
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <>
      {items.map((b) => (
        <View key={b} style={s.bullet}>
          <Text style={s.bulletDot}>•</Text>
          <Text style={s.bulletText}>{b}</Text>
        </View>
      ))}
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export function ResumeDocument({ data }: { data: ResumeData }) {
  return (
    <Document
      title={`${data.name} — Resume`}
      author={data.name}
      subject={data.headline}
      keywords={data.skills.map((g) => g.items).join(", ")}
    >
      <Page size="LETTER" style={s.page}>
        <Text style={s.name}>{data.name}</Text>
        <Text style={s.headline}>{data.headline}</Text>
        <View style={s.contact}>
          <Inline items={data.contact} linkStyle={s.link} />
        </View>

        <Section title="Summary">
          <Text style={s.summary}>{data.summary}</Text>
        </Section>

        {data.experience.length > 0 && (
          <Section title="Experience">
            {data.experience.map((e) => (
              <View key={`${e.org}-${e.title}`} style={s.entry} wrap={false}>
                <View style={s.entryHead}>
                  <Text style={s.entryTitle}>
                    {e.title}, {e.org}
                  </Text>
                  <Text style={s.meta}>{e.meta}</Text>
                </View>
                <Bullets items={e.bullets} />
              </View>
            ))}
          </Section>
        )}

        {data.projects.length > 0 && (
          <Section title="Projects">
            {data.projects.map((p) => (
              <View key={p.slug} style={s.entry} wrap={false}>
                <View style={s.entryHead}>
                  <Text style={s.entryTitle}>
                    {p.title}
                    {p.aiNote && <Text style={s.note}>{`  ${p.aiNote}`}</Text>}
                  </Text>
                  <Text style={s.meta}>{p.meta}</Text>
                </View>
                <Text style={s.stack}>{p.stack}</Text>
                <Bullets items={p.bullets} />
                {p.links.length > 0 && (
                  <View style={s.links}>
                    <Inline items={p.links} linkStyle={s.projectLink} />
                  </View>
                )}
              </View>
            ))}
          </Section>
        )}

        {data.skills.length > 0 && (
          <Section title="Skills">
            {data.skills.map((g) => (
              <View key={g.group} style={s.skillRow}>
                <Text style={s.skillGroup}>{g.group}</Text>
                <Text style={s.skillItems}>{g.items}</Text>
              </View>
            ))}
          </Section>
        )}

        <Section title="Education">
          {data.education.map((e) => (
            <Text key={e}>{e}</Text>
          ))}
        </Section>

        {data.certifications.length > 0 && (
          <Section title="Certifications">
            {data.certifications.map((c) => (
              <Text key={c}>{c}</Text>
            ))}
          </Section>
        )}
      </Page>
    </Document>
  );
}
