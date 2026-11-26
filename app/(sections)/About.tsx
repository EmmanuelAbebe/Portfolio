import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { IconType } from "react-icons";
import { profile } from "@/lib/content/profile";
import { skillGroups } from "@/lib/content/skills";
import type { ExternalLink, Skill } from "@/lib/content/types";
import { skillIconClass, skillIcons } from "@/common/skillIcons";

function ProfileLink({ link, Icon }: { link: ExternalLink; Icon: IconType }) {
  return (
    <a
      className="flex gap-4 hover:underline text-indigo-500"
      href={link.url}
      target="_blank"
      rel="noreferrer"
    >
      <Icon size={16} />
      <p className="text-sm font-mono">{link.label}</p>
    </a>
  );
}

function SkillPill({ label, icon, emphasis, note }: Skill) {
  // Static labels, so no hover styling that would suggest they're clickable.
  const Icon = skillIcons[icon];
  const iconClass =
    skillIconClass[icon] ?? (emphasis ? "text-indigo-600" : "text-slate-400");

  return (
    <div
      className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2"
      title={note ?? label}
      aria-label={label}
    >
      <Icon size={18} className={iconClass} />
      <span className="font-mono text-sm text-slate-800">{label}</span>
    </div>
  );
}

export default function About() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex md:flex-row flex-col items-baseline gap-4">
        <ProfileLink link={profile.links.github} Icon={FaGithub} />
        <ProfileLink link={profile.links.linkedin} Icon={FaLinkedin} />
      </div>

      {/* Summary */}
      <div className="space-y-3">
        <p className="text-sm leading-7 text-slate-700">{profile.summary}</p>
        <ul className="text-sm leading-7 list-disc text-slate-700 ps-5 space-y-1">
          {profile.summaryBullets.map((b) => (
            <li key={b} className="p-1">
              {b}
            </li>
          ))}
        </ul>
        <div className="text-sm flex-wrap leading-7 text-slate-700 py-2 flex gap-2">
          <span className="font-mono text-sm font-semibold text-indigo-500">
            Target roles
          </span>
          <span className="w-full ps-8">{profile.targetRoles}</span>
        </div>
        <div className="text-sm flex-wrap leading-7 text-slate-700 py-2 flex gap-2">
          <span className="font-mono text-sm font-semibold text-indigo-500">
            What I want to work on
          </span>
          <ul className="w-full ps-12 list-disc space-y-1">
            {profile.interests.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Skills */}
      <div className="space-y-5">
        <p className="font-mono font-semibold text-slate-900 border-b border-gray-300 py-2">
          Skills
        </p>

        <div className="grid gap-6 ps-8">
          {skillGroups.map((g) => (
            <section key={g.title} className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wide text-slate-500">
                {g.title}
              </p>

              <div className="flex flex-wrap gap-2">
                {g.items.map((skill) => (
                  <SkillPill key={skill.label} {...skill} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="space-y-3">
        <p className="font-mono font-semibold border-b border-gray-300 py-2 text-slate-900">
          Education
        </p>
        {profile.education.map((e) => (
          <div key={e.degree} className="text-sm leading-7 text-slate-700 ps-8">
            <p className="font-semibold">
              {e.degree}, {e.year}
            </p>
            <p>{e.school}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
