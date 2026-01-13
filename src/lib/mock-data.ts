import type {
	Job,
	Candidate,
	AnalyticsMetrics,
	OverviewStats,
	Activity,
	Interview,
	JobStatus,
	CandidateStage,
} from "@/types/dashboard";

const departments = [
	"Engineering",
	"Product",
	"Design",
	"Marketing",
	"Sales",
	"Operations",
	"HR",
	"Finance",
];

const jobTitles = [
	"Senior Software Engineer",
	"Product Manager",
	"UX Designer",
	"Marketing Specialist",
	"Sales Representative",
	"Operations Manager",
	"HR Coordinator",
	"Financial Analyst",
	"Frontend Developer",
	"Backend Developer",
	"DevOps Engineer",
	"Data Scientist",
	"Content Writer",
	"Account Executive",
];

const locations = [
	"San Francisco, CA",
	"New York, NY",
	"Remote",
	"Austin, TX",
	"Seattle, WA",
	"Boston, MA",
	"Chicago, IL",
];

const candidateNames = [
	"Sarah Johnson",
	"Michael Chen",
	"Emily Rodriguez",
	"David Kim",
	"Jessica Martinez",
	"James Wilson",
	"Amanda Brown",
	"Robert Taylor",
	"Lisa Anderson",
	"Christopher Lee",
	"Michelle Garcia",
	"Daniel White",
	"Ashley Harris",
	"Matthew Clark",
	"Nicole Lewis",
];

function randomElement<T>(array: T[]): T {
	if (array.length === 0) {
		throw new Error("Cannot select random element from empty array");
	}
	return array[Math.floor(Math.random() * array.length)]!;
}

function randomDate(start: Date, end: Date): Date {
	return new Date(
		start.getTime() + Math.random() * (end.getTime() - start.getTime()),
	);
}

function randomInt(min: number, max: number): number {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateJobs(count: number): Job[] {
	const jobs: Job[] = [];
	const now = new Date();
	const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

	for (let i = 0; i < count; i++) {
		const statuses: JobStatus[] = ["open", "closed", "draft"];
		const status = randomElement(statuses);
		const postedDate = randomDate(threeMonthsAgo, now);

		jobs.push({
			id: `job-${i + 1}`,
			title: randomElement(jobTitles),
			department: randomElement(departments),
			status,
			applicantsCount: status === "open" ? randomInt(5, 50) : randomInt(0, 30),
			postedDate,
			location: randomElement(locations),
		});
	}

	return jobs;
}

export function generateCandidates(count: number): Candidate[] {
	const candidates: Candidate[] = [];
	const now = new Date();
	const sixMonthsAgo = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);

	const stages: CandidateStage[] = [
		"applied",
		"screening",
		"interview",
		"offer",
		"hired",
		"rejected",
	];

	for (let i = 0; i < count; i++) {
		const name = randomElement(candidateNames);
		const email = `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`;
		const appliedDate = randomDate(sixMonthsAgo, now);

		candidates.push({
			id: `candidate-${i + 1}`,
			name,
			email,
			position: randomElement(jobTitles),
			stage: randomElement(stages),
			appliedDate,
			resumeUrl: `https://example.com/resumes/${i + 1}.pdf`,
		});
	}

	return candidates;
}

export function generateAnalyticsMetrics(): AnalyticsMetrics {
	const jobs = generateJobs(25);
	const candidates = generateCandidates(50);
	const activeCandidates = candidates.filter(
		(c) => !["hired", "rejected"].includes(c.stage),
	).length;

	const applicationsByDepartment: Record<string, number> = {};
	departments.forEach((dept) => {
		applicationsByDepartment[dept] = randomInt(10, 100);
	});

	const applicationsOverTime: Array<{ date: string; count: number }> = [];
	const now = new Date();
	for (let i = 29; i >= 0; i--) {
		const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
		applicationsOverTime.push({
			date: date.toISOString().split("T")[0]!,
			count: randomInt(5, 25),
		});
	}

	return {
		totalJobs: jobs.length,
		activeCandidates,
		interviewRate: Math.round((randomInt(20, 40) / 100) * 100) / 100,
		timeToHire: randomInt(14, 45),
		applicationsThisMonth: randomInt(50, 150),
		hiresThisMonth: randomInt(5, 20),
		applicationsByDepartment,
		applicationsOverTime,
	};
}

export function generateOverviewStats(): OverviewStats {
	const jobs = generateJobs(15);
	const candidates = generateCandidates(30);

	return {
		totalJobs: jobs.length,
		activeCandidates: candidates.filter(
			(c) => !["hired", "rejected"].includes(c.stage),
		).length,
		interviewsScheduled: randomInt(8, 25),
		openPositions: jobs.filter((j) => j.status === "open").length,
	};
}

export function generateRecentActivity(): Activity[] {
	const activities: Activity[] = [];
	const now = new Date();
	const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

	const activityTypes: Activity["type"][] = [
		"job_created",
		"candidate_applied",
		"interview_scheduled",
		"offer_sent",
		"candidate_hired",
	];

	const activityTemplates: Record<Activity["type"], { title: string; description: string }> = {
		job_created: {
			title: "New job posted",
			description: "A new position has been posted",
		},
		candidate_applied: {
			title: "New application received",
			description: "A candidate has applied for a position",
		},
		interview_scheduled: {
			title: "Interview scheduled",
			description: "An interview has been scheduled with a candidate",
		},
		offer_sent: {
			title: "Offer sent",
			description: "An offer has been sent to a candidate",
		},
		candidate_hired: {
			title: "Candidate hired",
			description: "A candidate has accepted an offer",
		},
	};

	for (let i = 0; i < 10; i++) {
		const type = randomElement(activityTypes);
		const template = activityTemplates[type];
		const timestamp = randomDate(oneWeekAgo, now);

		activities.push({
			id: `activity-${i + 1}`,
			type,
			title: template.title,
			description: `${template.description} - ${randomElement(jobTitles)}`,
			timestamp,
		});
	}

	return activities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export function generateUpcomingInterviews(): Interview[] {
	const interviews: Interview[] = [];
	const now = new Date();
	const twoWeeksFromNow = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

	const stages = ["Screening", "Technical", "Final", "HR"];

	for (let i = 0; i < 5; i++) {
		const scheduledDate = randomDate(now, twoWeeksFromNow);

		interviews.push({
			id: `interview-${i + 1}`,
			candidateName: randomElement(candidateNames),
			position: randomElement(jobTitles),
			scheduledDate,
			stage: randomElement(stages),
		});
	}

	return interviews.sort(
		(a, b) => a.scheduledDate.getTime() - b.scheduledDate.getTime(),
	);
}
