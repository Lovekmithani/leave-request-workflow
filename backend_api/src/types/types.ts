import { Request } from 'express';

export type CustomRequest = Request & {
    user?: {
        id: number;
        role: string;
    };
};

export type UserType = 'employee' | 'manager';

export type User = {
    id: number;
    name: string;
    email: string;
    totalLeaveBalances: number;
    remainingLeaveBalances: number;
    role: UserType;
    leaveRequests: {
        id: string;
        startDate: string;
        endDate: string;
        status: string;
    }[];
};