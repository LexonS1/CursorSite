"use client";

import {
	Container,
	Title,
	Button,
	Group,
	Stack,
	Table,
	Badge,
	Paper,
	TextInput,
	Select,
	Text,
} from "@mantine/core";
import { useMemo, useState } from "react";
import { generateJobs } from "@/lib/mock-data";

export default function JobsPage() {
	const [searchQuery, setSearchQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState<string | null>("All");
	const [departmentFilter, setDepartmentFilter] = useState<string | null>("All");

	// Generate data once using useMemo to avoid regeneration on every render
	const allJobs = useMemo(() => generateJobs(15), []);

	// Filter jobs based on search and filters
	const filteredJobs = useMemo(() => {
		return allJobs.filter((job) => {
			const matchesSearch =
				searchQuery === "" ||
				job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
				job.location.toLowerCase().includes(searchQuery.toLowerCase());

			const matchesStatus =
				statusFilter === "All" ||
				statusFilter === null ||
				job.status === statusFilter.toLowerCase();

			const matchesDepartment =
				departmentFilter === "All" ||
				departmentFilter === null ||
				job.department === departmentFilter;

			return matchesSearch && matchesStatus && matchesDepartment;
		});
	}, [allJobs, searchQuery, statusFilter, departmentFilter]);

	const getStatusColor = (status: string) => {
		switch (status) {
			case "open":
				return "green";
			case "closed":
				return "gray";
			case "draft":
				return "yellow";
			default:
				return "gray";
		}
	};

	const handleCreateJob = () => {
		// Job creation feature coming soon
		console.log("Create Job clicked");
		alert("Job creation feature coming soon!");
	};

	const handleViewJob = (jobId: string) => {
		// View job details
		console.log(`Viewing job: ${jobId}`);
		alert(`Viewing job: ${jobId}`);
	};

	const rows = filteredJobs.map((job) => (
		<Table.Tr key={job.id}>
			<Table.Td>
				<Text fw={500}>{job.title}</Text>
			</Table.Td>
			<Table.Td>{job.department}</Table.Td>
			<Table.Td>
				<Badge color={getStatusColor(job.status)}>{job.status}</Badge>
			</Table.Td>
			<Table.Td>{job.applicantsCount}</Table.Td>
			<Table.Td>{job.location}</Table.Td>
			<Table.Td>{job.postedDate.toLocaleDateString()}</Table.Td>
			<Table.Td>
				<Button
					size="xs"
					variant="subtle"
					onClick={() => handleViewJob(job.id)}
				>
					View
				</Button>
			</Table.Td>
		</Table.Tr>
	));

	return (
		<Container size="xl" py="xl">
			<Stack gap="lg">
				<Group justify="space-between">
					<Title order={2}>Jobs</Title>
					<Button onClick={handleCreateJob}>Create Job</Button>
				</Group>

				{/* Filter/Search Bar */}
				<Paper p="md" withBorder>
					<Group>
						<TextInput
							placeholder="Search jobs..."
							style={{ flex: 1 }}
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.currentTarget.value)}
						/>
						<Select
							placeholder="Status"
							data={["All", "Open", "Closed", "Draft"]}
							value={statusFilter}
							onChange={setStatusFilter}
						/>
						<Select
							placeholder="Department"
							data={["All", "Engineering", "Product", "Design", "Marketing"]}
							value={departmentFilter}
							onChange={setDepartmentFilter}
						/>
					</Group>
				</Paper>

				{/* Jobs Table */}
				<Paper p="md" withBorder>
					<Table>
						<Table.Thead>
							<Table.Tr>
								<Table.Th>Title</Table.Th>
								<Table.Th>Department</Table.Th>
								<Table.Th>Status</Table.Th>
								<Table.Th>Applicants</Table.Th>
								<Table.Th>Location</Table.Th>
								<Table.Th>Posted Date</Table.Th>
								<Table.Th>Actions</Table.Th>
							</Table.Tr>
						</Table.Thead>
						<Table.Tbody>
							{rows.length > 0 ? (
								rows
							) : (
								<Table.Tr>
									<Table.Td colSpan={7}>
										<Text ta="center" c="dimmed" py="md">
											No jobs found matching your filters.
										</Text>
									</Table.Td>
								</Table.Tr>
							)}
						</Table.Tbody>
					</Table>
				</Paper>
			</Stack>
		</Container>
	);
}
