
import React from 'react';
import { GeneratedResume } from '../types';
import { Download, Printer, FileText } from 'lucide-react';

interface Props {
  resume: GeneratedResume;
}

const ResumePreview: React.FC<Props> = ({ resume }) => {
  const handlePrint = () => {
    window.focus();
    window.print();
  };

  const downloadAsText = () => {
    const content = `
${resume.header.name.toUpperCase()}
${resume.header.title.toUpperCase()}
${resume.header.contact.join(' | ')}

SUMMARY
${resume.header.summary}

TECHNICAL SKILLS
${resume.skills.map(s => `${s.category}: ${s.items.join(', ')}`).join('\n')}

EXPERIENCE
${resume.experience.map(e => `
${e.role} | ${e.company} | ${e.period}
${e.bullets.map(b => `- ${b}`).join('\n')}
`).join('\n')}

EDUCATION
${resume.education.map(edu => `${edu.degree} - ${edu.institution} (${edu.year})`).join('\n')}

CERTIFICATIONS
${resume.certifications.join('\n')}
    `;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resume.header.name.replace(/\s+/g, '_')}_QA_Resume.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end gap-3 no-print">
        <button 
          onClick={downloadAsText}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-700 font-bold text-sm hover:bg-slate-50 transition shadow-sm"
        >
          <FileText className="w-4 h-4" />
          Download .TXT
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 border border-blue-700 rounded-xl text-white font-bold text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-100"
        >
          <Printer className="w-4 h-4" />
          Print / PDF
        </button>
      </div>

      <div className="resume-container bg-white shadow-2xl p-[0.75in] md:p-[1in] mx-auto max-w-[8.5in] min-h-[11in] text-slate-900 resume-preview border border-slate-100 rounded-sm">
        {/* Header */}
        <div className="text-center border-b-2 border-slate-900 pb-4 mb-6">
          <h1 className="text-3xl font-bold uppercase tracking-widest">{resume.header.name}</h1>
          <p className="text-lg font-semibold text-slate-700 mt-1 uppercase">{resume.header.title}</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-3 text-sm text-slate-600">
            {resume.header.contact.map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                {item}
                {i < resume.header.contact.length - 1 && <span className="opacity-50">|</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Summary */}
        <section className="mb-6">
          <h2 className="text-sm font-bold border-b border-slate-400 uppercase mb-2 tracking-wider">Professional Summary</h2>
          <p className="text-[11pt] leading-relaxed text-justify">{resume.header.summary}</p>
        </section>

        {/* Skills */}
        <section className="mb-6">
          <h2 className="text-sm font-bold border-b border-slate-400 uppercase mb-2 tracking-wider">Technical Skills</h2>
          <div className="space-y-1">
            {resume.skills.map((skill, i) => (
              <p key={i} className="text-[11pt]">
                <strong className="font-bold">{skill.category}:</strong> {skill.items.join(', ')}
              </p>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mb-6">
          <h2 className="text-sm font-bold border-b border-slate-400 uppercase mb-2 tracking-wider">Professional Experience</h2>
          <div className="space-y-4">
            {resume.experience.map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-[12pt]">{exp.role}</h3>
                  <span className="text-[11pt] italic">{exp.period}</span>
                </div>
                <div className="flex justify-between items-baseline italic text-slate-700 mb-1">
                  <span>{exp.company}</span>
                </div>
                <ul className="list-disc ml-5 space-y-1 text-[10.5pt]">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="text-justify">{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certs */}
        <div className="grid grid-cols-2 gap-8">
          <section>
            <h2 className="text-sm font-bold border-b border-slate-400 uppercase mb-2 tracking-wider">Education</h2>
            <div className="space-y-2">
              {resume.education.map((edu, i) => (
                <div key={i} className="text-[11pt]">
                  <p className="font-bold">{edu.degree}</p>
                  <p className="italic text-slate-700 text-sm">{edu.institution} | {edu.year}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold border-b border-slate-400 uppercase mb-2 tracking-wider">Certifications</h2>
            <ul className="list-disc ml-5 space-y-1 text-[10.5pt]">
              {resume.certifications.map((cert, i) => (
                <li key={i}>{cert}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;