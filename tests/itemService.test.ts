import * as loanService from "../src/api/v1/services/loanServices";
import * as firestoreRepository from "../src/api/v1/repositories/firestoreRepository";
import { Loan } from "../src/api/v1/models/loanModel";

jest.mock("../src/api/v1/repositories/firestoreRepository");

describe("Loan Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should create a loan successfully", async () => {
        // Arrange
        const mockLoanData: {
            applicant: string;
            amount: number;
            status: string;
        } = {
            applicant: "Test User",
            amount: 5000,
            status: "pending",
        };

        const mockDocumentId: string = "test-loan-id";

        (firestoreRepository.createDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: Loan = await loanService.createLoan(mockLoanData);

        // Assert
        expect(firestoreRepository.createDocument).toHaveBeenCalledWith(
            "loans",
            expect.objectContaining({
                applicant: mockLoanData.applicant,
                amount: mockLoanData.amount,
                status: mockLoanData.status,
                createdAt: expect.any(Date),
            })
        );

        expect(result.id).toBe(mockDocumentId);
        expect(result.amount).toBe(mockLoanData.amount);
    });

    it("should delete a loan successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-loan-id";

        const mockLoan: Loan = {
            id: mockDocumentId,
            applicant: "Test User",
            amount: 5000,
            status: "pending",
            createdAt: new Date(),
        };

        jest.spyOn(loanService, "getLoanById").mockResolvedValue(mockLoan);

        (firestoreRepository.deleteDocument as jest.Mock).mockResolvedValue(
            undefined
        );

        // Act
        await loanService.deleteLoan(mockDocumentId);

        // Assert
        expect(loanService.getLoanById).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.deleteDocument).toHaveBeenCalledWith(
            "loans",
            mockDocumentId
        );
    });
});