import { USERS } from "../entities/data";

export class LeaveRepository {
    constructor() { }
    getUsers() {
        return USERS
    }

    findUserById(id: number) {
        const index = USERS.findIndex(user => user.id === id);
        return index;
    }

    addLeaveRequest(index: number, data: { startDate: Date; endDate: Date, leaveDays: number }) {

        USERS[index]!.remainingLeaveBalances -= data.leaveDays;
        USERS[index]!.leaveRequests.push({
            id: (USERS[index]!.leaveRequests.length + 1).toString(),
            startDate: data.startDate.toDateString(),
            endDate: data.endDate.toDateString(),
            status: 'pending'
        });

    }

    findUserByEmail(email: string) {
        const user = USERS.find(user => user.email === email);
        return user;
    }
}