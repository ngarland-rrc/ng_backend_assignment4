import request from "supertest";
import { Request, Response, NextFunction } from "express";
import app from "../src/app";
import * as loanController from "../src/api/v1/controllers/loanController";
import { HTTP_STATUS } from "../src/constants/httpConstants";

jest.mock("../src/api/v1/controllers/loanController", () => ({
    getAllLoans: jest.fn((_req: Request, res: Response) =>
        res.status(HTTP_STATUS.OK).send()
    ),
    createLoan: jest.fn((_req: Request, res: Response) =>
        res.status(HTTP_STATUS.CREATED).send()
    ),
    updateLoan: jest.fn((_req: Request, res: Response) =>
        res.status(HTTP_STATUS.OK).send()
    ),
    deleteLoan: jest.fn((_req: Request, res: Response) =>
        res.status(HTTP_STATUS.OK).send()
    ),
    getLoanById: jest.fn((_req: Request, res: Response) =>
        res.status(HTTP_STATUS.OK).send()
    ),
}));

// Mocking authentication, essentially bypassing the actual authentication process by calling next()
jest.mock("../src/api/v1/middleware/authenticate", () => {
    return jest.fn((_req: Request, _res: Response, next: NextFunction) =>
        next()
    );
});

// Mocking authorization, essentially bypassing the actual authentication process by calling next() and passing empty _options
jest.mock("../src/api/v1/middleware/authorize", () => {
    return jest.fn(
        (_mockOptions) => (_req: Request, _res: Response, next: NextFunction) =>
            next()
    );
});

describe("Loan Routes", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("GET /api/v1/Loans/", () => {
        it("should call getAllLoans controller", async () => {
            await request(app).get("/api/v1/Loans/");
            expect(loanController.getAllLoans).toHaveBeenCalled();
        });
    });

    describe("POST /api/v1/Loans/", () => {
        it("should call createLoan controller with valid data", async () => {
            const mockLoan = {
                applicant: "Test User",
                amount: 5000,
                status: "pending",
            };

            await request(app)
                .post("/api/v1/Loans/")
                .set("Authorization", "Bearer mockedToken")
                .send(mockLoan);
            expect(loanController.createLoan).toHaveBeenCalled();
        });
    });

    describe("PUT /api/v1/Loans/:id", () => {
        it("should call updateLoan controller with valid data", async () => {
            const mockLoan = {
                name: "Updated Loan",
                description: "Updated description",
            };

            await request(app)
                .put("/api/v1/Loans/testId")
                .set("Authorization", "Bearer mockedToken")
                .send(mockLoan);
            expect(loanController.updateLoan).toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/Loans/:id", () => {
        it("should call deleteLoan controller with valid data", async () => {
            await request(app)
                .delete("/api/v1/Loans/testId")
                .set("Authorization", "Bearer mockedToken");
            expect(loanController.deleteLoan).toHaveBeenCalled();
        });
    });
});
