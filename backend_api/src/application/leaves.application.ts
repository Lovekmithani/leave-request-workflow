import { Request, Response } from "express";
import { LeaveRepository } from "../repositories/leaves.repositories";
import { LeaveRequestService } from "../service/leave.service";
import { CustomRequest } from "../types/types";
import { createToken } from "../config/authentication";

export class LeaveApplications {

  constructor(
    private readonly leaveRequestService: LeaveRequestService, // I am breaking the dependency inversion principle here
    private readonly repository: LeaveRepository, // I am breaking the dependency inversion principle here
) {}

  create(req: CustomRequest, res: Response) {
    const reqBody: { startDate: Date; endDate: Date } = {
        startDate: new Date(req.body.startDate),
        endDate: new Date(req.body.endDate)
    }

    const { leaveDays, passedDays } = this.leaveRequestService.calculateLeaveInDaysAndDateShouldNotBeInPast(
        { startDate: new Date(req.body.startDate), endDate: new Date(req.body.endDate) },
        res
    );

    if (passedDays > 0) {
        return res.status(400).json({ message: 'Start date cannot be in the past' });
    }
    if (leaveDays < 0) {
        return res.status(400).json({ message: 'End date cannot be before start date' });
    }

    const index = this.repository.findUserById(req.user?.id!);
    if (index === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    const USERS = this.repository.getUsers();

    this.leaveRequestService.existingLeaveRequest(USERS, reqBody, res, index);
    this.leaveRequestService.checkLeaveBalance(USERS, index, (reqBody.endDate.getTime() - reqBody.startDate.getTime()) / (1000 * 60 * 60 * 24), res);

    const data = {
        startDate: reqBody.startDate,
        endDate: reqBody.endDate,
        leaveDays
    }

    this.repository.addLeaveRequest(index, data);

    return res.status(201).json({ message: 'Leave applied successfully' });
    
  }

  login(req: Request, res: Response) {
     const email = req.body.email;
     const user = this.repository.findUserByEmail(email);
     if (!user) {
        return res.status(404).json({ message: 'Invalid credentials' });
     }
     const token = createToken({
        id: user.id,
        role: user.role
     });
     return res.status(200).json({ message: 'Login successful', accessToken: token, role: user.role });
    
  }

  pendingRequests(req: CustomRequest, res: Response) {
    const users = this.repository.getUsers();
    const result = this.leaveRequestService.getOnlyPendingRequestsAndWhoseRoleIsNotManager(users);
    return res.status(200).json(result);
  }

  approve(req: CustomRequest, res: Response) {
    const id = req.params.id;
    const users = this.repository.getUsers();
    const index = users.findIndex(user => user.leaveRequests.some(leaveRequest => leaveRequest.id === id));
    if (index === -1) {
        return res.status(404).json({ message: 'Leave request not found' });
    }
    const user = users[index];
    const leaveRequestIndex = user!.leaveRequests.findIndex(leaveRequest => leaveRequest.id === id);
    if (leaveRequestIndex === -1) {
        return res.status(404).json({ message: 'Leave request not found' });
    }
    user!.leaveRequests[leaveRequestIndex]!.status = 'approved';
    return res.status(200).json({ message: 'Leave request approved successfully' });

  }
}