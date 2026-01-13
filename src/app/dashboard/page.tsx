import { currentUser } from "@clerk/nextjs/server";
import {
	Card,
	Container,
	Grid,
	GridCol,
	Group,
	Paper,
	Stack,
	Text,
	Title,
	Button,
	Badge,
} from "@mantine/core";
import {
	generateOverviewStats,
	generateRecentActivity,
	generateUpcomingInterviews,
} from "@/lib/mock-data";

export default async function DashboardPage() {
	const user = await currentUser();
	const stats = generateOverviewStats();
	const activities = generateRecentActivity();
	const interviews = generateUpcomingInterviews();

	const userName =
		user?.firstName ||
		user?.emailAddresses?.[0]?.emailAddress ||
		"User";

	// Convert Date objects to ISO strings for serialization
	const serializedActivities = activities.slice(0, 5).map((activity) => ({
		...activity,
		timestamp: activity.timestamp.toISOString(),
	}));

	const serializedInterviews = interviews.slice(0, 3).map((interview) => ({
		...interview,
		scheduledDate: interview.scheduledDate.toISOString(),
	}));

	return (
		<Container size="xl" py="xl">
			<Stack gap="lg">
				<Title order={2}>Welcome back, {userName}!</Title>

				{/* Key Metrics Cards */}
				<Grid>
					<GridCol span={{ base: 12, sm: 6, md: 3 }}>
						<Card p="md" withBorder>
							<Stack gap="xs">
								<Text size="sm" c="dimmed">
									Total Jobs
								</Text>
								<Title order={2}>{stats.totalJobs}</Title>
							</Stack>
						</Card>
					</GridCol>
					<GridCol span={{ base: 12, sm: 6, md: 3 }}>
						<Card p="md" withBorder>
							<Stack gap="xs">
								<Text size="sm" c="dimmed">
									Active Candidates
								</Text>
								<Title order={2}>{stats.activeCandidates}</Title>
							</Stack>
						</Card>
					</GridCol>
					<GridCol span={{ base: 12, sm: 6, md: 3 }}>
						<Card p="md" withBorder>
							<Stack gap="xs">
								<Text size="sm" c="dimmed">
									Interviews Scheduled
								</Text>
								<Title order={2}>{stats.interviewsScheduled}</Title>
							</Stack>
						</Card>
					</GridCol>
					<GridCol span={{ base: 12, sm: 6, md: 3 }}>
						<Card p="md" withBorder>
							<Stack gap="xs">
								<Text size="sm" c="dimmed">
									Open Positions
								</Text>
								<Title order={2}>{stats.openPositions}</Title>
							</Stack>
						</Card>
					</GridCol>
				</Grid>

				<Grid>
					{/* Recent Activity */}
					<GridCol span={{ base: 12, md: 7 }}>
						<Paper p="lg" withBorder>
							<Stack gap="md">
								<Title order={3}>Recent Activity</Title>
								<Stack gap="sm">
									{serializedActivities.map((activity) => {
										const date = new Date(activity.timestamp);
										return (
											<Paper key={activity.id} p="sm" withBorder>
												<Group justify="space-between">
													<Stack gap={4}>
														<Text fw={500} size="sm">
															{activity.title}
														</Text>
														<Text size="xs" c="dimmed">
															{activity.description}
														</Text>
													</Stack>
													<Text size="xs" c="dimmed">
														{date.toLocaleDateString()}
													</Text>
												</Group>
											</Paper>
										);
									})}
								</Stack>
							</Stack>
						</Paper>
					</GridCol>

					{/* Upcoming Interviews & Quick Actions */}
					<GridCol span={{ base: 12, md: 5 }}>
						<Stack gap="md">
							{/* Upcoming Interviews */}
							<Paper p="lg" withBorder>
								<Stack gap="md">
									<Title order={3}>Upcoming Interviews</Title>
									<Stack gap="sm">
										{serializedInterviews.map((interview) => {
											const date = new Date(interview.scheduledDate);
											return (
												<Paper key={interview.id} p="sm" withBorder>
													<Stack gap={4}>
														<Group justify="space-between">
															<Text fw={500} size="sm">
																{interview.candidateName}
															</Text>
															<Badge size="sm">{interview.stage}</Badge>
														</Group>
														<Text size="xs" c="dimmed">
															{interview.position}
														</Text>
														<Text size="xs" c="dimmed">
															{date.toLocaleDateString()}{" "}
															{date.toLocaleTimeString([], {
																hour: "2-digit",
																minute: "2-digit",
															})}
														</Text>
													</Stack>
												</Paper>
											);
										})}
									</Stack>
								</Stack>
							</Paper>

							{/* Quick Actions */}
							<Paper p="lg" withBorder>
								<Stack gap="md">
									<Title order={3}>Quick Actions</Title>
									<Stack gap="sm">
										<Button fullWidth variant="light">
											Create New Job Posting
										</Button>
										<Button fullWidth variant="light">
											Add Candidate
										</Button>
										<Button fullWidth variant="light">
											Schedule Interview
										</Button>
									</Stack>
								</Stack>
							</Paper>
						</Stack>
					</GridCol>
				</Grid>
			</Stack>
		</Container>
	);
}
