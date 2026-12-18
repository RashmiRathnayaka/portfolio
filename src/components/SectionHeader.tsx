import { Reveal } from './Reveal';

type Props = { tag: string; title: string; subtitle?: string };

export function SectionHeader({ tag, title, subtitle }: Props) {
  return (
    <Reveal className="section-header">
      <span className="section-tag">// {tag}</span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-desc">{subtitle}</p>}
    </Reveal>
  );
}
