export type JobStatus = "open" | "closed" | "draft";

export type CandidateStage =
	| "applied"
	| "screening"
	| "interview"
	| "offer"
	| "hired"
	| "rejected";

export interface Job {
	id: string;
	title: string;
	department: string;
	status: JobStatus;
	applicantsCount: number;
	postedDate: Date;
	location: string;
}

export interface Candidate {
	id: string;
	name: string;
	email: string;
	position: string;
	stage: CandidateStage;
	appliedDate: Date;
	resumeUrl?: string;
}

export interface AnalyticsMetrics {
	totalJobs: number;
	activeCandidates: number;
	interviewRate: number;
	timeToHire: number;
	applicationsThisMonth: number;
	hiresThisMonth: number;
	applicationsByDepartment: Record<string, number>;
	applicationsOverTime: Array<{ date: string; count: number }>;
}

export interface OverviewStats {
	totalJobs: number;
	activeCandidates: number;
	interviewsScheduled: number;
	openPositions: number;
}

export interface Activity {
	id: string;
	type: "job_created" | "candidate_applied" | "interview_scheduled" | "offer_sent" | "candidate_hired";
	title: string;
	description: string;
	timestamp: Date;
}

export interface Interview {
	id: string;
	candidateName: string;
	position: string;
	scheduledDate: Date;
	stage: string;
}
