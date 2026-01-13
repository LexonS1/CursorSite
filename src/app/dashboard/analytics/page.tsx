"use client";

import {
	Container,
	Title,
	Group,
	Stack,
	Paper,
	Grid,
	Card,
	Text,
	Table,
	Progress,
	Select,
} from "@mantine/core";
import { useMemo, useState } from "react";
import { generateAnalyticsMetrics } from "@/lib/mock-data";

export default function AnalyticsPage() {
	const [dateRange, setDateRange] = useState<string | null>("Last 30 days");

	// Generate data once using useMemo to avoid regeneration on every render
	const metrics = useMemo(() => generateAnalyticsMetrics(), []);

	// Calculate max value for progress bars
	const maxApplications = Math.max(
		...Object.values(metrics.applicationsByDepartment),
	);

	return (
		<Container size="xl" py="xl">
			<Stack gap="lg">
				<Group justify="space-between">
					<Title order={2}>Analytics</Title>
					<Select
						placeholder="Date Range"
						data={["Last 7 days", "Last 30 days", "Last 90 days", "All time"]}
						value={dateRange}
						onChange={setDateRange}
					/>
				</Group>

				{/* Key Metrics Cards */}
				<Grid>
					<Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
						<Card p="md" withBorder>
							<Stack gap="xs">
								<Text size="sm" c="dimmed">
									Total Jobs
								</Text>
								<Title order={2}>{metrics.totalJobs}</Title>
							</Stack>
						</Card>
					</Grid.Col>
					<Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
						<Card p="md" withBorder>
							<Stack gap="xs">
								<Text size="sm" c="dimmed">
									Active Candidates
								</Text>
								<Title order={2}>{metrics.activeCandidates}</Title>
							</Stack>
						</Card>
					</Grid.Col>
					<Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
						<Card p="md" withBorder>
							<Stack gap="xs">
								<Text size="sm" c="dimmed">
									Interview Rate
								</Text>
								<Title order={2}>{(metrics.interviewRate * 100).toFixed(0)}%</Title>
							</Stack>
						</Card>
					</Grid.Col>
					<Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
						<Card p="md" withBorder>
							<Stack gap="xs">
								<Text size="sm" c="dimmed">
									Time to Hire (days)
								</Text>
								<Title order={2}>{metrics.timeToHire}</Title>
							</Stack>
						</Card>
					</Grid.Col>
				</Grid>

				<Grid>
					{/* Applications by Department - Bar Chart Visualization */}
					<Grid.Col span={{ base: 12, md: 6 }}>
						<Paper p="lg" withBorder>
							<Stack gap="md">
								<Title order={3}>Applications by Department</Title>
								<Stack gap="md">
									{Object.entries(metrics.applicationsByDepartment).map(
										([dept, count]) => (
											<Stack key={dept} gap={4}>
												<Group justify="space-between">
													<Text size="sm" fw={500}>
														{dept}
													</Text>
													<Text size="sm">{count}</Text>
												</Group>
												<Progress
													value={(count / maxApplications) * 100}
													color="blue"
													size="lg"
												/>
											</Stack>
										),
									)}
								</Stack>
							</Stack>
						</Paper>
					</Grid.Col>

					{/* Applications Over Time - Line Chart Visualization */}
					<Grid.Col span={{ base: 12, md: 6 }}>
						<Paper p="lg" withBorder>
							<Stack gap="md">
								<Title order={3}>Applications Over Time (Last 30 Days)</Title>
								<Stack gap="xs">
									{metrics.applicationsOverTime
										.filter((_, i) => i % 3 === 0)
										.map((data) => {
											const maxCount = Math.max(
												...metrics.applicationsOverTime.map((d) => d.count),
											);
											return (
												<Group key={data.date} gap="xs" align="flex-end">
													<Text size="xs" style={{ width: 60 }}>
														{new Date(data.date).toLocaleDateString("en-US", {
															month: "short",
															day: "numeric",
														})}
													</Text>
													<div
														style={{
															flex: 1,
															display: "flex",
															alignItems: "flex-end",
															gap: 2,
														}}
													>
														<div
															style={{
																width: "100%",
																height: `${(data.count / maxCount) * 100}px`,
																backgroundColor: "var(--mantine-color-blue-filled)",
																borderRadius: "2px 2px 0 0",
																minHeight: "4px",
															}}
														/>
													</div>
													<Text size="xs" style={{ width: 30 }}>
														{data.count}
													</Text>
												</Group>
											);
										})}
								</Stack>
							</Stack>
						</Paper>
					</Grid.Col>
				</Grid>

				{/* Monthly Statistics */}
				<Paper p="lg" withBorder>
					<Stack gap="md">
						<Title order={3}>Monthly Statistics</Title>
						<Table>
							<Table.Thead>
								<Table.Tr>
									<Table.Th>Metric</Table.Th>
									<Table.Th>This Month</Table.Th>
									<Table.Th>Last Month</Table.Th>
									<Table.Th>Change</Table.Th>
								</Table.Tr>
							</Table.Thead>
							<Table.Tbody>
								<Table.Tr>
									<Table.Td>Applications</Table.Td>
									<Table.Td>{metrics.applicationsThisMonth}</Table.Td>
									<Table.Td>
										{Math.round(metrics.applicationsThisMonth * 0.85)}
									</Table.Td>
									<Table.Td>
										<Text c="green" size="sm">
											+15%
										</Text>
									</Table.Td>
								</Table.Tr>
								<Table.Tr>
									<Table.Td>Hires</Table.Td>
									<Table.Td>{metrics.hiresThisMonth}</Table.Td>
									<Table.Td>
										{Math.round(metrics.hiresThisMonth * 0.9)}
									</Table.Td>
									<Table.Td>
										<Text c="green" size="sm">
											+10%
										</Text>
									</Table.Td>
								</Table.Tr>
							</Table.Tbody>
						</Table>
					</Stack>
				</Paper>
			</Stack>
		</Container>
	);
}
