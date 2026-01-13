"use client";

import { NavLink, Stack, Text, Title } from "@mantine/core";
import { usePathname } from "next/navigation";
import Link from "next/link";

// #region agent log
if (typeof window !== "undefined") {
	fetch('http://127.0.0.1:7242/ingest/c99c8134-e662-4e45-9d11-b485a4b55f03',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Navigation.tsx:imports',message:'Checking NavLink import',data:{NavLinkType:typeof NavLink,NavLinkDefined:NavLink!==undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
}
// #endregion

const navigationItems = [
	{ label: "Overview", href: "/dashboard" },
	{ label: "Jobs", href: "/dashboard/jobs" },
	{ label: "Analytics", href: "/dashboard/analytics" },
	{ label: "Candidates", href: "/dashboard/candidates" },
];

export function Navigation() {
	const pathname = usePathname();
	// #region agent log
	if (typeof window !== "undefined") {
		fetch('http://127.0.0.1:7242/ingest/c99c8134-e662-4e45-9d11-b485a4b55f03',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Navigation.tsx:render-start',message:'Navigation render start',data:{pathname,pathnameType:typeof pathname,NavLinkDefined:NavLink!==undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
	}
	// #endregion

	return (
		<Stack gap="md" p="md">
			<Title order={3} c="blue">
				TalentFlow
			</Title>
			<Stack gap="xs">
				{navigationItems.map((item) => {
					const isActive =
						item.href === "/dashboard"
							? pathname === "/dashboard"
							: pathname?.startsWith(item.href);
					// #region agent log
					{typeof window !== "undefined" && (() => { fetch('http://127.0.0.1:7242/ingest/c99c8134-e662-4e45-9d11-b485a4b55f03',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Navigation.tsx:map-item',message:'Rendering NavLink item',data:{itemHref:item.href,itemLabel:item.label,isActive,NavLinkDefined:NavLink!==undefined,NavLinkType:typeof NavLink},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{}); return null; })()}
					// #endregion
					return (
						<NavLink
							key={item.href}
							component={Link}
							href={item.href}
							label={item.label}
							active={isActive}
							variant="subtle"
						/>
					);
				})}
			</Stack>
		</Stack>
	);
}
