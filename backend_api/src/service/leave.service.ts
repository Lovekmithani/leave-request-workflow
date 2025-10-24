import { Response } from 'express';
import { User } from '../types/types';

export class LeaveRequestService {
    constructor() { }

    calculateLeaveInDaysAndDateShouldNotBeInPast(reqBody: { startDate: Date; endDate: Date }, res: Response): { leaveDays: number, passedDays: number } {
        const leaveDays = (reqBody.endDate.getTime() - reqBody.startDate.getTime()) / (1000 * 60 * 60 * 24);
        const passedDays = (new Date().getTime() - reqBody.startDate.getTime()) / (1000 * 60 * 60 * 24);
        return {
            leaveDays,
            passedDays
        }
    }


    existingLeaveRequest(users: User[], reqBody: { startDate: Date; endDate: Date }, res: Response, index: number) {
        const existingLeaveRequest =
            users[index]?.leaveRequests.find(leaveRequest => {
                const startDateInRange = reqBody.startDate.getTime() <= new Date(leaveRequest.endDate).getTime();
                const endDateInRange = reqBody.endDate.getTime() >= new Date(leaveRequest.startDate).getTime();
                return startDateInRange && endDateInRange;
            });

        if (existingLeaveRequest) {
            return res.status(400).json({ message: 'Leave request already exists between the dates provided' });
        }
    }

    checkLeaveBalance(users: User[], index: number, leaveDays: number, res: Response) {
        if (users[index]?.remainingLeaveBalances! < leaveDays) {
            return res.status(400).json({ message: 'Insufficient leave balance' });
        }
    }

    getOnlyPendingRequestsAndWhoseRoleIsNotManager(users: User[]) {
        const result = users.filter(user => user.role !== 'manager').map(user => {

            const pendingRequests = user.leaveRequests.filter(leaveRequest => leaveRequest.status === 'pending');
            return {
                id: user.id,
                email: user.email,
                pendingRequests
            }
        });
        return result;
    }

}