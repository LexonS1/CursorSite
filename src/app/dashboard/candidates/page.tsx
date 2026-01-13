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
import { generateCandidates } from "@/lib/mock-data";

export default function CandidatesPage() {
	const [searchQuery, setSearchQuery] = useState("");
	const [stageFilter, setStageFilter] = useState<string | null>("All");

	// Generate data once using useMemo to avoid regeneration on every render
	const allCandidates = useMemo(() => generateCandidates(15), []);

	// Filter candidates based on search and filters
	const filteredCandidates = useMemo(() => {
		return allCandidates.filter((candidate) => {
			const matchesSearch =
				searchQuery === "" ||
				candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
				candidate.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
				candidate.email.toLowerCase().includes(searchQuery.toLowerCase());

			const matchesStage =
				stageFilter === "All" ||
				stageFilter === null ||
				candidate.stage === stageFilter.toLowerCase();

			return matchesSearch && matchesStage;
		});
	}, [allCandidates, searchQuery, stageFilter]);

	const getStageColor = (stage: string) => {
		switch (stage) {
			case "applied":
				return "blue";
			case "screening":
				return "cyan";
			case "interview":
				return "violet";
			case "offer":
				return "orange";
			case "hired":
				return "green";
			case "rejected":
				return "red";
			default:
				return "gray";
		}
	};

	const handleAddCandidate = () => {
		// Add candidate feature coming soon
		console.log("Add Candidate clicked");
		alert("Add candidate feature coming soon!");
	};

	const handleViewCandidate = (candidateId: string) => {
		// View candidate details
		console.log(`Viewing candidate: ${candidateId}`);
		alert(`Viewing candidate: ${candidateId}`);
	};

	const rows = filteredCandidates.map((candidate) => (
		<Table.Tr key={candidate.id}>
			<Table.Td>
				<Text fw={500}>{candidate.name}</Text>
			</Table.Td>
			<Table.Td>{candidate.position}</Table.Td>
			<Table.Td>
				<Badge color={getStageColor(candidate.stage)}>
					{candidate.stage}
				</Badge>
			</Table.Td>
			<Table.Td>{candidate.email}</Table.Td>
			<Table.Td>{candidate.appliedDate.toLocaleDateString()}</Table.Td>
			<Table.Td>
				<Button
					size="xs"
					variant="subtle"
					onClick={() => handleViewCandidate(candidate.id)}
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
					<Title order={2}>Candidates</Title>
					<Button onClick={handleAddCandidate}>Add Candidate</Button>
				</Group>

				{/* Filter/Search Bar */}
				<Paper p="md" withBorder>
					<Group>
						<TextInput
							placeholder="Search candidates..."
							style={{ flex: 1 }}
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.currentTarget.value)}
						/>
						<Select
							placeholder="Stage"
							data={[
								"All",
								"Applied",
								"Screening",
								"Interview",
								"Offer",
								"Hired",
								"Rejected",
							]}
							value={stageFilter}
							onChange={setStageFilter}
						/>
					</Group>
				</Paper>

				{/* Candidates Table */}
				<Paper p="md" withBorder>
					<Table>
						<Table.Thead>
							<Table.Tr>
								<Table.Th>Name</Table.Th>
								<Table.Th>Position</Table.Th>
								<Table.Th>Stage</Table.Th>
								<Table.Th>Email</Table.Th>
								<Table.Th>Applied Date</Table.Th>
								<Table.Th>Actions</Table.Th>
							</Table.Tr>
						</Table.Thead>
						<Table.Tbody>
							{rows.length > 0 ? (
								rows
							) : (
								<Table.Tr>
									<Table.Td colSpan={6}>
										<Text ta="center" c="dimmed" py="md">
											No candidates found matching your filters.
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
