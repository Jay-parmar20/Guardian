"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projectFacts, type Project } from "@/lib/mappers/projectListApi";

export function ProjectCard({ project }: { project: Project }) {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const facts = projectFacts(project);

  return (
    <article className="h-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.10)] transition-shadow hover:shadow-[0_8px_32px_rgba(0,0,0,0.20)]">
      <Link
        href={`/projects/${project.id}`}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[464/281] min-h-52 overflow-hidden bg-[#8F8183]">
          {project.cover && failedImage !== project.cover && (
            <Image src={project.cover} alt="" fill unoptimized
              onError={() => setFailedImage(project.cover)}
              className="object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-black/55 to-transparent backdrop-blur-[8px] transition-opacity duration-500 [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            style={{ maskImage: "linear-gradient(transparent 12%, black 80%)" }} />
          <div className="absolute inset-x-0 bottom-0 max-h-full space-y-2 overflow-y-auto p-4 text-left n-bold text-sm leading-tight text-white transition-opacity duration-500 sm:p-5 lg:text-lg [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            {facts.map(({ label, value }) => (
              <p key={label} className="border-l border-white pl-2 wrap-anywhere drop-shadow-sm">
                {label}: {value || "On request"}
              </p>
            ))}
          </div>
        </div>
        <div className="flex-1 bg-[#fafafa] px-4 py-4 text-left sm:px-5">
          <h3 className="n-bold fs-24 leading-snug text-[#161616] wrap-anywhere">{project.name}</h3>
          {project.builder && <p className="mt-1 n-reg fs-20 leading-snug text-[#161616]/70 wrap-anywhere">{project.builder}</p>}
        </div>
      </Link>
    </article>
  );
}
