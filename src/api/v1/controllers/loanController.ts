import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as LoanService from "../services/loanServices";
import { Loan } from "../models/loanModel";
import { successResponse } from "../models/responseModel";

/**
 * Manages requests and responses to retrieve all Loans
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
export const getAllLoans = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const loans: Loan[] = await LoanService.getAllLoans();
        res.status(HTTP_STATUS.OK).json(
            successResponse(loans, "Loans successfully retrieved")
        );
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests, responses, and validation to create an Loan
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
export const createLoan = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // Extract only the fields we want (destructuring)
        // const applicant: string = req.body.applicant;
        // const amount: string = req.body.amount;
        const { applicant, amount, status } = req.body;

        const newLoan: Loan = await LoanService.createLoan({
            applicant,
            amount,
            status,
        });
        res.status(HTTP_STATUS.CREATED).json(
            successResponse(newLoan, "Loan created successfully")
        );
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses to update an Loan
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
export const updateLoan = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // const id: string = req.params.id;
        const { id } = req.params;

        // Extract update fields
        const { applicant, amount, status } = req.body;

        // create the update Loan object with the fields to be updated
        const updatedLoan: Loan = await LoanService.updateLoan(id.toString(), {
            applicant,
            amount,
            status,
        });

        res.status(HTTP_STATUS.OK).json(
            successResponse(updatedLoan, "Loan updated successfully")
        );
    } catch (error: unknown) {
        next(error);
    }
};

export const getLoanById = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id: string = String(req.params.id);

        const loan = await LoanService.getLoanById(id);
        res.status(HTTP_STATUS.OK).json(
            successResponse(loan, "Loan successfully retrieved")
        );
    } catch (error: unknown) {
        next(error);
    }
};


/**
 * Manages requests and responses to delete an Loan
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
export const deleteLoan = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id: string = String(req.params.id);

        await LoanService.deleteLoan(id.toString());
        res.status(HTTP_STATUS.OK).json(
            successResponse("Loan successfully deleted")
        );
    } catch (error: unknown) {
        next(error);
    }
};
