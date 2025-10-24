import { Request, Response, Router } from "express";
import { Role } from "../middleware/role";
import { LeaveApplications } from "../application/leaves.application";
import { LeaveRequestService } from "../service/leave.service";
import { LeaveRepository } from "../repositories/leaves.repositories";

const leavesController = Router();

const leaveRequestService = new LeaveRequestService();
const repository = new LeaveRepository();
const application = new LeaveApplications(leaveRequestService, repository);

leavesController.post("/login", (req, res) => application.login(req, res));

leavesController.post("/apply", Role(['employee']), (req, res) => application.create(req, res));
leavesController.get("/pending", Role(['manager']), (req, res) => application.pendingRequests(req, res));
leavesController.post("/approve/:id", Role(['manager']), (req, res) => application.approve(req, res));

leavesController.get('/', (req: Request, res: Response) => {
    return res.status(200).json({ data: repository.getUsers() });
});

export default leavesController;