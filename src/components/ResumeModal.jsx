import { AnimatePresence, motion } from "framer-motion";
import { Download, Printer, X, Mail, MapPin } from "lucide-react";
import {
  PROFILE,
  EDUCATION,
  EXPERIENCE,
  PROJECTS,
  SKILL_CATEGORIES,
  ACHIEVEMENTS,
} from "../data/portfolioData";

export default function ResumeModal({ open, onClose }) {
  const handleDownloadResume = () => {
    const resumeHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Mohammad Abdul Azeem - Resume</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #111827; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
  h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
  .meta { color: #4b5563; font-size: 13px; margin: 6px 0 18px; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: #4f46e5; border-bottom: 1.5px solid #d1d5db; padding-bottom: 4px; margin-top: 20px; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .bold { font-weight: 600; }
  .muted { color: #6b7280; font-size: 13px; }
  ul { margin: 6px 0 12px 18px; padding: 0; }
  li { margin-bottom: 4px; font-size: 13.5px; }
  p { margin: 4px 0; font-size: 13.5px; }
</style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <div class="meta">${PROFILE.location} | ${PROFILE.email} | GitHub: ${PROFILE.socials.github}</div>
  <p>${PROFILE.subheadline}</p>

  <h2>Education</h2>
  ${EDUCATION.map(
    (e) => `<div style="margin-bottom:8px;">
      <div class="row"><span class="bold">${e.institution}</span><span class="muted">${e.period} · ${e.location}</span></div>
      <div class="row"><span>${e.degree}</span><span class="bold">${e.metricLabel}: ${e.metricValue}</span></div>
    </div>`
  ).join("")}

  <h2>Experience</h2>
  ${EXPERIENCE.map(
    (exp) => `<div>
      <div class="row"><span class="bold">${exp.role}</span><span class="muted">${exp.duration}</span></div>
      <div class="muted">${exp.organization} · ${exp.location}</div>
      <ul>${exp.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
    </div>`
  ).join("")}

  <h2>Projects</h2>
  ${PROJECTS.map(
    (p) => `<div style="margin-bottom:10px;">
      <div class="row"><span class="bold">${p.title}</span><span class="muted">${p.tech.join(", ")}</span></div>
      <p>${p.description}</p>
    </div>`
  ).join("")}

  <h2>Technical Skills</h2>
  ${SKILL_CATEGORIES.map(
    (c) => `<p><span class="bold">${c.label}:</span> ${c.skills.join(", ")}</p>`
  ).join("")}

  <h2>Achievements &amp; Leadership</h2>
  <ul>${ACHIEVEMENTS.map((a) => `<li><span class="bold">${a.title}:</span> ${a.description}</li>`).join("")}</ul>
</body>
</html>`;

    const blob = new Blob([resumeHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Mohammad_Abdul_Azeem_Resume.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintPdf = () => {
    const printWin = window.open("", "_blank", "width=900,height=700");
    if (!printWin) {
      handleDownloadResume();
      return;
    }
    printWin.document.write(`<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Mohammad Abdul Azeem - Resume</title>
<style>
  @page { margin: 16mm; }
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #111827; max-width: 800px; margin: 0 auto; line-height: 1.45; }
  h1 { margin: 0; font-size: 24px; }
  .meta { color: #4b5563; font-size: 12.5px; margin: 4px 0 14px; }
  h2 { font-size: 12.5px; text-transform: uppercase; letter-spacing: 0.08em; color: #4f46e5; border-bottom: 1px solid #d1d5db; padding-bottom: 3px; margin: 16px 0 8px; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .bold { font-weight: 600; }
  .muted { color: #6b7280; font-size: 12px; }
  ul { margin: 4px 0 10px 18px; padding: 0; }
  li { margin-bottom: 3px; font-size: 13px; }
  p { margin: 3px 0; font-size: 13px; }
</style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <div class="meta">${PROFILE.location} · ${PROFILE.email}</div>
  <p>${PROFILE.subheadline}</p>
  <h2>Education</h2>
  ${EDUCATION.map(
    (e) => `<div style="margin-bottom:6px;">
      <div class="row"><span class="bold">${e.institution}</span><span class="muted">${e.period} · ${e.location}</span></div>
      <div class="row"><span>${e.degree}</span><span class="bold">${e.metricLabel}: ${e.metricValue}</span></div>
    </div>`
  ).join("")}
  <h2>Experience</h2>
  ${EXPERIENCE.map(
    (exp) => `<div>
      <div class="row"><span class="bold">${exp.role}</span><span class="muted">${exp.duration}</span></div>
      <div class="muted">${exp.organization} (${exp.location})</div>
      <ul>${exp.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
    </div>`
  ).join("")}
  <h2>Projects</h2>
  ${PROJECTS.map(
    (p) => `<div style="margin-bottom:8px;">
      <div class="row"><span class="bold">${p.title}</span><span class="muted">${p.tech.join(", ")}</span></div>
      <p>${p.description}</p>
    </div>`
  ).join("")}
  <h2>Technical Skills</h2>
  ${SKILL_CATEGORIES.map(
    (c) => `<p><span class="bold">${c.label}:</span> ${c.skills.join(", ")}</p>`
  ).join("")}
  <h2>Achievements &amp; Leadership</h2>
  <ul>${ACHIEVEMENTS.map((a) => `<li><span class="bold">${a.title}:</span> ${a.description}</li>`).join("")}</ul>
</body>
</html>`);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => printWin.print(), 250);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-[#0B0E17]/95 shadow-2xl"
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-6 py-4">
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-heading text-lg font-bold text-white"
                >
                  Resume Preview
                </h3>
                <p className="font-mono text-[11px] text-slate-400">
                  {PROFILE.name} — Full-Stack Developer &amp; UI/UX Designer
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-3.5 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] hover:brightness-110 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.08] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Download HTML</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Resume Content */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-sm text-slate-300">
              {/* Header */}
              <div className="border-b border-white/[0.08] pb-5">
                <h4 className="font-heading text-2xl font-bold text-white">
                  {PROFILE.name}
                </h4>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-violet-400" />
                    {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5 text-indigo-400" />
                    {PROFILE.email}
                  </span>
                </div>
              </div>

              {/* Education */}
              <div>
                <h5 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-300 mb-3">
                  Education
                </h5>
                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.institution}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                    >
                      <div>
                        <p className="font-semibold text-white">
                          {edu.institution}
                        </p>
                        <p className="text-xs text-slate-400">
                          {edu.degree} · {edu.location}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-mono text-xs font-semibold text-cyan-300">
                          {edu.metricLabel}: {edu.metricValue}
                        </p>
                        <p className="font-mono text-[11px] text-slate-500">
                          {edu.period}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h5 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-300 mb-3">
                  Experience
                </h5>
                {EXPERIENCE.map((exp) => (
                  <div key={exp.organization}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <p className="font-semibold text-white">{exp.role}</p>
                      <span className="font-mono text-xs text-cyan-300">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {exp.organization} ({exp.location})
                    </p>
                    <ul className="mt-2.5 list-disc pl-5 space-y-1.5 text-xs text-slate-300">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Projects */}
              <div>
                <h5 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-300 mb-3">
                  Projects
                </h5>
                <div className="space-y-3">
                  {PROJECTS.map((p) => (
                    <div key={p.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-white">{p.title}</p>
                        <span className="text-[11px] font-mono text-cyan-300">
                          {p.tech.join(" · ")}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-300">
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h5 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-300 mb-3">
                  Technical Skills
                </h5>
                <div className="space-y-1.5 text-xs">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id}>
                      <span className="font-semibold text-white">
                        {cat.label}:{" "}
                      </span>
                      <span className="text-slate-300">
                        {cat.skills.join(", ")}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
