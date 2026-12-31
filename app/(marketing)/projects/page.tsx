"use client";

import { Container } from "@/components/common/Container";
import { MarketingPageHero } from "@/components/marketing/MarketingPageHero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { AppPageSkeleton } from "@/components/common/AppPageSkeleton";
import type { Project } from "@/lib/mappers/projectListApi";
import { listProjects } from "@/src/api/services/projectService";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { OutlineArrowButton } from "@/components/common/OutlineArrowButton";
import { cn } from "@/utils/cn";

const INITIAL_VISIBLE_CARDS = 10;
const PROJECT_LIST_SKELETON_COUNT = 6;
const VIEWPORT_HEIGHT_BREAKPOINT_PX = 1024;

function ProjectCardSkeleton() {
	return (
		<div className="relative flex h-full flex-col overflow-hidden bg-white shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
			<div className="relative aspect-4/3 w-full overflow-hidden bg-[#BCBDC0]/35 sm:aspect-16/10">
				<div className="h-full w-full animate-pulse bg-linear-to-r from-[#d6d7da] via-[#ececef] to-[#d6d7da]" />
			</div>
			<div className="flex flex-1 flex-col items-center gap-3 bg-[#ecebeb] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-5">
				<div className="flex w-full flex-col items-center gap-2 sm:items-start">
					<div className="h-6 w-3/4 max-w-[16rem] animate-pulse rounded bg-[#cfd1d5] sm:max-w-none" />
					<div className="h-4 w-5/6 max-w-[18rem] animate-pulse rounded bg-[#d9dbde] sm:max-w-none" />
				</div>
			</div>
		</div>
	);
}

function ProjectsPageContent() {
	const searchParams = useSearchParams();
	const filterStage = searchParams.get("stage") === "ongoing" ? "Ongoing" : "Completed";
	const [projects, setProjects] = useState<Project[]>([]);
	const [listLoading, setListLoading] = useState(true);
	const [listError, setListError] = useState<string | null>(null);
	const [visibleCardCount, setVisibleCardCount] = useState(INITIAL_VISIBLE_CARDS);

	function selectStage(stage: string) {
		const url = new URL(window.location.href);
		url.searchParams.set("stage", stage.toLowerCase());
		window.history.replaceState(null, "", url);
		setVisibleCardCount(INITIAL_VISIBLE_CARDS);
	}

	useEffect(() => {
		let cancelled = false;
		listProjects()
			.then(rows => {
				if (!cancelled) setProjects(rows);
			})
			.catch(error => {
				if (!cancelled) setListError(error instanceof Error ? error.message : "Failed to load projects.");
			})
			.finally(() => {
				if (!cancelled) setListLoading(false);
			});
		return () => { cancelled = true; };
	}, []);

	const visibleProjects = projects.filter(project => project.isCompleted === (filterStage === "Completed"));
	const displayedProjects = visibleProjects.slice(0, visibleCardCount);
	const hasMoreProjects = visibleProjects.length > displayedProjects.length;

	return (
		<main>
			<MarketingPageHero
				heroId="projects"
				projectsStage={filterStage}
				heightPx={650}
				mobileHeightPx={400}
				useViewportHeightFlag
				viewportHeightBreakpointPx={VIEWPORT_HEIGHT_BREAKPOINT_PX}
				shiftUnderHeader={false}
				shiftTillSearch={false}
				shiftExtraContentTopPx={35}
				mobileShiftExtraContentTopPx={0}
				negativePadding={0}
				mobileNegativePadding={0}
			/>

			{/* PROJECT STAGE TABS */}
			<section className="bg-white px-4 pt-8 pb-8 sm:pt-10 sm:pb-12">
				<div
					role="group"
					aria-label="Project stage"
					className="
      mx-auto
      flex
      w-full
      max-w-[305px]
      items-center
      justify-center
      border-b
      border-[#D9D9D9]
    "
				>
					{(["Completed", "Ongoing"] as const).map((stage) => {
						const isActive = filterStage === stage;

						return (
							<button
								key={stage}
								type="button"
								aria-pressed={isActive}
								onClick={() => selectStage(stage)}
								className={cn(
									"relative flex-1 cursor-pointer pb-2",
									"n-bold text-[18px] sm:text-[24px]",
									"leading-[1.2]",
									"transition-colors duration-300",
									isActive
										? "text-[#8F8183]"
										: "text-[#767676] hover:text-[#8F8183]",
								)}
							>
								{stage}

								<span
									className={cn(
										"absolute -bottom-px left-0 h-[2px] w-full",
										"bg-[#8F8183]",
										"transition-transform duration-300 ease-in-out",
										isActive ? "scale-x-100" : "scale-x-0",
									)}
								/>
							</button>
						);
					})}
				</div>
			</section>

			<section className="bg-white pb-8 sm:pb-10 lg:px-8 lg:pb-10 xl:px-12 2xl:px-16">
				<Container className="min-w-0">
					{listError ? (
						<p className="px-1 text-center n-reg text-sm text-[#d05c43] sm:px-0">
							{listError} We could not reach the projects API right now. Please
							try again shortly.
						</p>
					) : null}

					<StaggerContainer
						className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 sm:gap-8 lg:gap-10 xl:gap-10"
						staggerChildren={0.14}
					>
						{listLoading
							? Array.from({ length: PROJECT_LIST_SKELETON_COUNT }).map(
									(_, index) => (
										<ScrollReveal
											key={`project-skeleton-${index}`}
											className="h-full"
											direction="up"
											delay={index * 0.02}
											distance={20}
										>
											<ProjectCardSkeleton />
										</ScrollReveal>
									),
								)
							: displayedProjects.map((project, index) => (
									<ScrollReveal
										key={project.id}
										className="h-full"
										direction="up"
										delay={(index % INITIAL_VISIBLE_CARDS) * 0.03}
										distance={28}
									>
										<ProjectCard project={project} />
									</ScrollReveal>
								))}
					</StaggerContainer>

					{!listLoading && !listError && projects.length === 0 ? (
						<p className="mt-10 px-1 text-center n-reg text-sm text-[#161616]/70 sm:px-0">
							No projects to display yet.
						</p>
					) : null}

					{!listLoading &&
						!listError &&
						projects.length > 0 &&
						visibleProjects.length === 0 && (
							<p className="my-12 text-center n-reg text-base text-[#8F8183]">
								No {filterStage.toLowerCase()} projects available at the moment.
							</p>
						)}

					<ScrollReveal
						direction="up"
						delay={0.1}
						className="mt-10 flex justify-center px-2 sm:mt-12 lg:mt-16"
					>

						<OutlineArrowButton
							type="button"
							disabled={listLoading || Boolean(listError) || !hasMoreProjects}
							onClick={() =>
								setVisibleCardCount((n) =>
									Math.min(n + INITIAL_VISIBLE_CARDS, visibleProjects.length),
								)
							}
							className="h-[52px] cursor-pointer w-full max-w-sm  sm:h-[55px] sm:w-auto sm:max-w-none sm:justify-start sm:gap-5 sm:px-12 sm:text-base lg:text-xl"
							iconClassName="w-[13px] h-[13px]"
						>
							View More
						</OutlineArrowButton>
					</ScrollReveal>
				</Container>
			</section>
		</main>
	);
}

export default function ProjectsPage() {
	return (
		<Suspense fallback={<AppPageSkeleton />}>
			<ProjectsPageContent />
		</Suspense>
	);
}
