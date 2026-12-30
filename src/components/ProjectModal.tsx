import { useEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Progressive enhancement light-dismiss fallback when closedby is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    if (!supportsClosedBy) {
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      }
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="hud-dialog"
      aria-labelledby="project-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="dialog-head">
            <div>
              <span className="eyebrow" style={{ fontSize: '0.7rem' }}>
                {project.code} // {project.status} · {project.year}
              </span>
              <h1 id="project-dialog-title" className="dialog-title">
                {project.title}
              </h1>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              autoFocus
            >
              <X size={18} />
            </button>
          </div>

          <div className="dialog-body">
            {project.image && (
              <div className="dialog-media">
                <img src={project.image} alt={`${project.title} screenshot`} />
              </div>
            )}

            <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '1rem' }}>
              {project.summary}
            </p>

            <div className="dialog-metrics">
              {project.metrics.map((m) => (
                <div key={m.label} className="stat-card">
                  <div className="stat-label" style={{ marginTop: 0 }}>
                    {m.label}
                  </div>
                  <div className="stat-value" style={{ fontSize: '1.05rem', marginTop: '0.2rem' }}>
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="tag-list" style={{ marginBottom: '1rem' }}>
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="dialog-box">
              <h3>Usage / Architecture</h3>
              <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
                {project.howToUse}
              </p>
            </div>

            <div className="dialog-columns">
              <div className="dialog-box">
                <h3>Highlights</h3>
                <ul>
                  {project.pros.map((pro) => (
                    <li key={pro}>{pro}</li>
                  ))}
                </ul>
              </div>
              <div className="dialog-box">
                <h3>Constraints / Roadmap</h3>
                <ul>
                  {project.cons.map((con) => (
                    <li key={con}>{con}</li>
                  ))}
                </ul>
              </div>
            </div>

            {(project.liveLink || project.githubLink) && (
              <div className="hero-ctas" style={{ marginTop: '1.35rem' }}>
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLink size={16} />
                    <span>Launch Live Build</span>
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    <Github size={16} />
                    <span>Inspect Source</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
