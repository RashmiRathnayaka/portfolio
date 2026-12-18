import type { TreeLine } from '../data/projects';

export function FolderTree({ lines, label }: { lines: TreeLine[]; label: string }) {
  return (
    <div className="project-tree" role="img" aria-label={`Folder structure of ${label}`}>
      <pre>
        {lines.map((l, i) => (
          <span key={i} className="tree-line">
            <span className="t-pre">{l.prefix}</span>
            <span className={`t-${l.kind}`}>{l.name}</span>
            {l.note && <span className="t-com">{`  # ${l.note}`}</span>}
            {i < lines.length - 1 ? '\n' : ''}
          </span>
        ))}
      </pre>
    </div>
  );
}
