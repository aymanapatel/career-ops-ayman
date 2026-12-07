import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeLatex } from '../../../lib/latex-escape.mjs';

const dir = dirname(fileURLToPath(import.meta.url));
const root = resolve(dir, '../../..');
const stem = resolve(dir, 'ayman-patel-darktrace-software-engineer');
const data = JSON.parse(await readFile(resolve(dir, 'resume.json'), 'utf8'));
execFileSync(process.execPath, [resolve(root, 'build-cv-latex.mjs'), resolve(dir, 'resume.json'), `${stem}.tex`], {stdio: 'inherit'});
let tex = await readFile(`${stem}.tex`, 'utf8');
tex = tex.replace('letterpaper,11pt', 'a4paper,11pt');
tex = tex.replace(/% Adjust margins[\s\S]*?\\urlstyle\{same\}/, '\\usepackage[a4paper,margin=0.65in]{geometry}\n\\urlstyle{same}');
tex = tex.replace(/    \\begin\{center\}[\s\S]*?    \\end\{center\}/, String.raw`    \begin{center}
      {\LARGE\bfseries Ayman Patel}\\[3pt]
      {\normalsize Software Engineer | TypeScript, Python \& Production Security}\\[4pt]
      {\small London, UK | +44 7900 626876 | \href{mailto:ayman.patel97@gmail.com}{ayman.patel97@gmail.com}}\\[2pt]
      {\small \href{https://linkedin.com/in/aymanapatel}{linkedin.com/in/aymanapatel} | \href{https://github.com/aymanapatel}{github.com/aymanapatel} | \href{https://patelofthought.com/me}{patelofthought.com/me}}
    \end{center}
    \vspace{-6pt}
    \section{Professional Summary}
    {\small ${escapeLatex(data.summary)}}
`);
const earlierExperience = '    \\resumeSubheading\n      {Mastercard}{July 2019 - February 2022}';
tex = tex.replace('\\section{Work Experience}', '\\vspace{3pt}\n\\section{Work Experience}');
tex = tex.replace(earlierExperience, '\\resumeSubHeadingListEnd\n\\newpage\n\\section{Work Experience (continued)}\n\\resumeSubHeadingListStart\n' + earlierExperience);
tex = tex.replace('\\section{Personal Projects}', '\\section{Selected Projects}');
const bullet = text => escapeLatex(text).replace(/\*\*([^*]+?)\*\*/g, (_, inner) => `\\textbf{${inner}}`);
tex = tex.replace('\\end{document}', String.raw`\section{Technical Writing}
\resumeItemListStart
${data.writing_bullets.map(b => `\\resumeItem{${bullet(b)}}`).join('\n')}
\resumeItemListEnd
{\small \href{https://patelofthought.com/blog}{patelofthought.com/blog}}

\end{document}`);
tex = tex.replace(/(?<!\\)%.*$/gm, '');
await writeFile(`${stem}.tex`, tex);

const md = [
  '# Ayman Patel',
  'Software Engineer | TypeScript, Python & Production Security',
  data.contact_line + ' | ' + data.email.display,
  '[LinkedIn](https://linkedin.com/in/aymanapatel) | [GitHub](https://github.com/aymanapatel) | [Portfolio](https://patelofthought.com/me)',
  '## Professional Summary', data.summary,
  '## Education', ...data.education.map(e => `- **${e.degree}**, ${e.institution}, ${e.location} | ${e.dates}`),
  '## Work Experience',
  ...data.experience.flatMap(e => [`### ${e.company} - ${e.role}`, `${e.location} | ${e.dates}`, ...e.bullets.map(b => '- ' + b)]),
  '## Selected Projects',
  ...data.projects.flatMap(p => [`### ${p.url ? `[${p.name}](${p.url})` : p.name}`, `${p.context}${p.dates ? ' | ' + p.dates : ''}`, ...p.bullets.map(b => '- ' + b)]),
  '## Technical Skills', ...data.skills.map(s => `- **${s.category}:** ${s.items}`),
  '## Technical Writing', ...data.writing_bullets.map(b => '- ' + b), '[Blog](https://patelofthought.com/blog)'
].join('\n\n') + '\n';
await writeFile(resolve(dir, 'resume.md'), md);
execFileSync(process.execPath, [resolve(root, 'verify-cv-facts.mjs'), `${stem}.tex`, '--source', resolve(root, 'cv.md'), '--source', resolve(root, 'config/profile.yml')], {stdio: 'inherit'});
execFileSync(process.execPath, [resolve(root, 'generate-latex.mjs'), `${stem}.tex`, `${stem}.pdf`], {stdio: 'inherit'});
