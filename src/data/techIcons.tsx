import type { CSSProperties } from 'react';
import type { IconType } from 'react-icons';
import {
  SiAndroidstudio,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFigma,
  SiGooglegemini,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJira,
  SiKotlin,
  SiMongodb,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiVitest,
  SiReactquery,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { TbBrandAdobeXd } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';
import { LuLayoutTemplate, LuPenTool } from 'react-icons/lu';

/** Brand icon + colour for a technology name, used to make skill tags colourful. */
export const techIcons: Record<string, { Icon: IconType; color: string }> = {
  React: { Icon: SiReact, color: '#61dafb' },
  'React Native': { Icon: SiReact, color: '#61dafb' },
  TypeScript: { Icon: SiTypescript, color: '#3178c6' },
  JavaScript: { Icon: SiJavascript, color: '#f7df1e' },
  'Node.js': { Icon: SiNodedotjs, color: '#5fa04e' },
  Express: { Icon: SiExpress, color: '#e6edf3' },
  Prisma: { Icon: SiPrisma, color: '#a5b4fc' },
  PostgreSQL: { Icon: SiPostgresql, color: '#6b9bd2' },
  MongoDB: { Icon: SiMongodb, color: '#47a248' },
  Expo: { Icon: SiExpo, color: '#e6edf3' },
  Kotlin: { Icon: SiKotlin, color: '#a97bff' },
  'Android Studio': { Icon: SiAndroidstudio, color: '#3ddc84' },
  Java: { Icon: SiOpenjdk, color: '#f89820' },
  Figma: { Icon: SiFigma, color: '#f24e1e' },
  'Adobe XD': { Icon: TbBrandAdobeXd, color: '#ff61f6' },
  Prototyping: { Icon: LuPenTool, color: '#f472b6' },
  Wireframing: { Icon: LuLayoutTemplate, color: '#c084fc' },
  Git: { Icon: SiGit, color: '#f05032' },
  GitHub: { Icon: SiGithub, color: '#e6edf3' },
  Jira: { Icon: SiJira, color: '#2684ff' },
  Docker: { Icon: SiDocker, color: '#2496ed' },
  Postman: { Icon: SiPostman, color: '#ff6c37' },
  'VS Code': { Icon: VscVscode, color: '#22a6f2' },
  Vitest: { Icon: SiVitest, color: '#fcc72b' },
  'AWS (fundamentals)': { Icon: FaAws, color: '#ff9900' },
  'React.js': { Icon: SiReact, color: '#61dafb' },
  'Express.js': { Icon: SiExpress, color: '#e6edf3' },
  Vite: { Icon: SiVite, color: '#a78bfa' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38bdf8' },
  'TanStack Query': { Icon: SiReactquery, color: '#ff4154' },
  'Gemini API': { Icon: SiGooglegemini, color: '#8e75b2' },
};

export function TechTag({ name }: { name: string }) {
  const t = techIcons[name];
  return (
    <span className="tag tag--tech" style={t ? ({ '--tag-color': t.color } as CSSProperties) : undefined}>
      {t && <t.Icon aria-hidden="true" />}
      {name}
    </span>
  );
}
