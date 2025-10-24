import { User } from "../types/types";

export const USERS: User[] = [
    {
        "id": 1,
        "name": "Faraz",
        "email": "faraz@yopmail.com",
        "totalLeaveBalances": 15,
        "remainingLeaveBalances": 15,
        "role": "employee",
        "leaveRequests": [
            {
                "id": "1",
                "startDate": "2023-01-01",
                "endDate": "2023-01-05",
                "status": "pending"
            }
        ]
    },
    {
        "id": 2,
        "name": "manager",
        "email": "manager@yopmail.com",
        "totalLeaveBalances": 0,
        "remainingLeaveBalances": 0,
        "role": "manager",
        "leaveRequests": []
    }
]