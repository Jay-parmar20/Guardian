"use client";

import { IconChevronDown } from "@/components/common/icons";
import { cn } from "@/utils/cn";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

/** Same look as `Navbar` flyout items — Nexa 15, #202225, hover row tint. */
const panelLinkClass = cn(
	"n-reg not-italic text-[#202225] fs-15 lh-100",
	"pointer-events-auto relative z-10 block w-full px-4 py-2.5 text-left",
	"transition-colors hover:bg-black/[0.04] hover:text-[#8F8183]",
);

export type FooterPopoverItem = { label: string; href: string };

type FooterPopoverDropdownProps = {
	items: FooterPopoverItem[];
	label: string;
	mobileAlign?: "left" | "center" | "right";
};

/**
 * Footer quick-link submenu.
 * Opens above the trigger so the panel is not cut off at the bottom of the page.
 */
export function FooterPopoverDropdown({
	items,
	label,
	mobileAlign = "right",
}: FooterPopoverDropdownProps) {
	const [open, setOpen] = useState(false);

	const rootRef = useRef<HTMLDivElement>(null);
	const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const menuId = useId();

	const clearCloseTimer = () => {
		if (closeTimerRef.current) {
			clearTimeout(closeTimerRef.current);
			closeTimerRef.current = null;
		}
	};

	const handleMouseEnter = () => {
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
			return;
		}

		clearCloseTimer();
		setOpen(true);
	};

	const handleMouseLeave = () => {
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
			return;
		}

		clearCloseTimer();

		closeTimerRef.current = setTimeout(() => {
			setOpen(false);
		}, 180);
	};

	const handleToggle = () => {
		clearCloseTimer();
		setOpen((o) => !o);
	};

	useEffect(() => {
		if (!open) return;

		const onDocPointerDown = (e: Event) => {
			const t = e.target;

			if (t instanceof Node && rootRef.current?.contains(t)) {
				return;
			}

			clearCloseTimer();
			setOpen(false);
		};

		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				clearCloseTimer();
				setOpen(false);
			}
		};

		document.addEventListener("pointerdown", onDocPointerDown, {
			capture: true,
		});

		document.addEventListener("keydown", onKey);

		return () => {
			document.removeEventListener("pointerdown", onDocPointerDown, {
				capture: true,
			});

			document.removeEventListener("keydown", onKey);
		};
	}, [open]);

	useEffect(() => {
		return () => {
			clearCloseTimer();
		};
	}, []);

	return (
		<div
			ref={rootRef}
			className="
				relative
				inline-flex
				w-fit
				items-center
				justify-center
				align-baseline
			"
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
		>
			<button
				type="button"
				className="
					inline-flex
					items-center
					justify-center
					gap-1
					n-book
					text-[13px]
					leading-[1.6]
					text-white
					transition-colors
					hover:text-white/80

					sm:n-reg
					sm:leading-[1.7]
				"
				aria-expanded={open}
				aria-controls={menuId}
				aria-haspopup="true"
				onClick={(e) => {
					e.stopPropagation();
					handleToggle();
				}}
			>
				{label}

				<IconChevronDown
					className={cn(
						"h-3 w-3 shrink-0 text-white/90 transition-transform duration-300",
						open && "rotate-180",
					)}
				/>
			</button>

			<ul
				id={menuId}
				className={cn(
					"list-none p-0",
					"absolute bottom-full z-50 mb-2",
					"w-[200px] max-w-[calc(100vw-48px)]",

					// Mobile dropdown alignment
					mobileAlign === "left" && "left-0",
					mobileAlign === "center" && "left-1/2 -translate-x-1/2",
					mobileAlign === "right" && "right-0",

					// Dropdown styling
					"rounded border border-black/[0.06] bg-[#FAFAFA] py-2 text-[#202225] shadow-md",

					// Preserve original desktop positioning
					"sm:right-auto sm:left-0 sm:translate-x-0 sm:z-20",
					"sm:w-[max(12.5rem,100%)]",
					"sm:min-w-[12.5rem]",
					"sm:max-w-[min(16rem,calc(100vw-1.5rem))]",

					!open && "hidden",
				)}
				role="menu"
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
			>
				{items.map((item) => (
					<li key={item.href} role="none">
						<Link
							role="menuitem"
							href={item.href}
							className={panelLinkClass}
							onClick={() => {
								clearCloseTimer();
								setOpen(false);
							}}
						>
							{item.label}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}

const defaultMediaItems: FooterPopoverItem[] = [
	{ label: "Newsroom", href: "/newsroom" },
	{ label: "Blog", href: "/blog" },
	{ label: "Magazine", href: "/magazine" },
	{ label: "Gazette", href: "/gazette" },
];

/** @deprecated Use `FooterPopoverDropdown` with media items. */
export function FooterMediaDropdown() {
	return <FooterPopoverDropdown label="Media" items={defaultMediaItems} />;
}
