export interface User {
	id: string;
	username: string;
	email: string;
	role: string;
}

export interface TestCase {
	id: string;
	title: string;
	description: string;
	priority: 'Low' | 'Medium' | 'High' | 'Critical';
	status: 'Draft' | 'Active' | 'Deprecated';
	createdAt: string;
	updatedAt: string;
	project: string;
}

export interface TestExecution {
	id: string;
	testCaseId: string;
	testCaseTitle: string;
	executor: string;
	status: 'Pending' | 'Passed' | 'Failed' | 'Blocked';
	executedAt: string;
	project: string;
	duration?: string;
}

export interface Project {
	id: string;
	name: string;
	description: string;
	status: 'Active' | 'Inactive' | 'Completed';
	testsCount: number;
	passRate: number;
}

export type Theme = 'light' | 'dark';

export interface MenuItem {
	id: string;
	label: string;
	icon: any;
	path?: string;
	children?: MenuItem[];
}
