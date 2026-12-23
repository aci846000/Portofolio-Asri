import React from 'react';
import { ExternalLink, Globe, Layers } from 'lucide-react';
import InAppHeader from '../InAppHeader';
import { projectsData } from '../../data/portfolioData';

function ProjectThumbnail({ project }) {
  if (project.thumbnailUrl) {
    return (
      <div className="w-full rounded-xl overflow-hidden border border-black/[0.06] mb-3 bg-[#F5F5F7]">
        <img
          src={project.thumbnailUrl}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block"
        />
      </div>
    );
  }

  return (
    <div
      className="w-full aspect-video rounded-xl border border-black/[0.06] mb-3 bg-[#F5F5F7]"
      aria-hidden="true"
    />
  );
}

export default function ProjectsApp({ onBack, onShowToast, hideHeader = false }) {
  const handleVisitSite = (project) => {
    if (project.isPrototype || !project.demoUrl) {
      onShowToast(`Prototipe "${project.title}" tersedia berdasarkan permintaan.`);
      return;
    }
    onShowToast(`Membuka ${project.domain}...`);
    window.open(project.demoUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F5F5F7] animate-app-open overflow-hidden">
      {!hideHeader && (
        <InAppHeader
          title="Project"
          subtitle={`${projectsData.length} Karya`}
          onBack={onBack}
        />
      )}

      {/* Project Cards List (All Projects) */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3.5 space-y-3.5 pb-6">
        {projectsData.map((project) => (
          <article
            key={project.id}
            className="rounded-2xl bg-white border border-black/[0.07] p-4 shadow-os-card"
          >
            <ProjectThumbnail project={project} />

            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6E6E73] truncate">
                <Globe className="w-3 h-3 shrink-0" />
                {project.domain}
              </span>
              <span className="text-[11px] font-semibold text-[#8E8E93]">
                {project.year}
              </span>
            </div>

            <h3 className="font-display text-[15px] font-bold text-[#1D1D1F] leading-snug">
              {project.title}
            </h3>

            <p className="text-xs text-[#424245] leading-relaxed mt-1.5">
              {project.description}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-lg bg-[#F5F5F7] border border-black/[0.05] px-2 py-0.5 text-[11px] font-medium text-[#424245]"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Action Button */}
            <div className="mt-3.5 pt-3 border-t border-black/[0.06] flex items-center justify-end">
              <button
                type="button"
                onClick={() => handleVisitSite(project)}
                className="os-press inline-flex items-center gap-1.5 rounded-xl bg-[#007AFF] hover:bg-[#0066D6] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm"
              >
                {project.isPrototype ? (
                  <>
                    <Layers className="w-3.5 h-3.5" />
                    <span>Visit Site</span>
                  </>
                ) : (
                  <>
                    <span>Visit Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
