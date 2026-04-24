import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../src/constants/httpConstants";
import * as LoanController from "../src/api/v1/controllers/loanController";
import * as LoanService from "../src/api/v1/services/loanServices";
import { Loan } from "../src/api/v1/models/loanModel";

jest.mock("../src/api/v1/services/loanServices");

describe("Loan Controller", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;

    // reusable mocks for any controller tests
    beforeEach(() => {
        jest.clearAllMocks();
        mockReq = { params: {}, body: {} };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        mockNext = jest.fn();
    });

    describe("getAllLoans", () => {
        it("should handle successful operation", async () => {
            const mockLoans: Loan[] = [
                {
                    id: "1",
                    applicant: "Test",
                    amount: 1001,
                    status: "test",
                    createdAt: new Date(),
                },
            ];
            (LoanService.getAllLoans as jest.Mock).mockReturnValue(mockLoans);

            await LoanController.getAllLoans(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Loans successfully retrieved",
                status: "success",
                data: mockLoans,
            });
        });
    });

    describe("createLoan", () => {
        it("should handle successful creation", async () => {
            const mockBody = {
                applicant: "Test",
                amount: 1000,
                status: "Test",
            };

            const mockLoan: Loan = {
                id: "test_id",
                createdAt: new Date(),
                ...mockBody,
            };

            mockReq.body = mockBody;
            (LoanService.createLoan as jest.Mock).mockReturnValue(mockLoan);

            await LoanController.createLoan(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Loan created successfully",
                data: mockLoan,
                status: "success",
            });
        });
    });
});
