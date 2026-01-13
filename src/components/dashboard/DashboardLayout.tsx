"use client";

import { AppShell, Burger, Group, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { UserButton } from "@clerk/nextjs";
import { Navigation } from "./Navigation";

// #region agent log
if (typeof window !== "undefined") {
	fetch('http://127.0.0.1:7242/ingest/c99c8134-e662-4e45-9d11-b485a4b55f03',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'DashboardLayout.tsx:imports',message:'Checking imports',data:{UserButtonType:typeof UserButton,UserButtonDefined:UserButton!==undefined,NavigationType:typeof Navigation},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
}
// #endregion

interface DashboardLayoutProps {
	children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
	// #region agent log
	if (typeof window !== "undefined") {
		fetch('http://127.0.0.1:7242/ingest/c99c8134-e662-4e45-9d11-b485a4b55f03',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'DashboardLayout.tsx:render-start',message:'DashboardLayout render start',data:{childrenType:typeof children,childrenDefined:children!==undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
	}
	// #endregion
	const [opened, { toggle }] = useDisclosure();

	return (
		<AppShell
			navbar={{
				width: 250,
				breakpoint: "sm",
				collapsed: { mobile: !opened },
			}}
			header={{
				height: 60,
			}}
			padding="md"
		>
			<AppShell.Header>
				<Group h="100%" px="md" justify="space-between">
					<Group>
						<Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
						<Text fw={600} size="lg">
							TalentFlow
						</Text>
					</Group>
					{/* #region agent log */}
					{typeof window !== "undefined" && (() => { fetch('http://127.0.0.1:7242/ingest/c99c8134-e662-4e45-9d11-b485a4b55f03',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'DashboardLayout.tsx:before-UserButton',message:'Before rendering UserButton',data:{UserButtonDefined:UserButton!==undefined,UserButtonType:typeof UserButton},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{}); return null; })()}
					{/* #endregion */}
					<UserButton />
				</Group>
			</AppShell.Header>

			<AppShell.Navbar p="md">
				{/* #region agent log */}
				{typeof window !== "undefined" && (() => { fetch('http://127.0.0.1:7242/ingest/c99c8134-e662-4e45-9d11-b485a4b55f03',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'DashboardLayout.tsx:before-Navigation',message:'Before rendering Navigation',data:{NavigationDefined:Navigation!==undefined,NavigationType:typeof Navigation},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{}); return null; })()}
				{/* #endregion */}
				<Navigation />
			</AppShell.Navbar>

			<AppShell.Main>{children}</AppShell.Main>
		</AppShell>
	);
}
