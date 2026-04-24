import {
    QuerySnapshot,
    DocumentData,
    DocumentSnapshot,
} from "firebase-admin/firestore";
import { Loan } from "../models/loanModel";
import {
    createDocument,
    getDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument,
} from "../repositories/firestoreRepository";

// reference to the firestore collection applicant
const COLLECTION: string = "loans";

/**
 * Retrieves all loans from storage
 * @returns Array of all loans
 */
export const getAllLoans = async (): Promise<Loan[]> => {
    try {
        const snapshot: QuerySnapshot = await getDocuments(COLLECTION);
        const loans: Loan[] = snapshot.docs.map((doc) => {
            const data: DocumentData = doc.data();

            const createdAt =
                data.createdAt?.toDate
                    ? data.createdAt.toDate()
                    : new Date(data.createdAt);
            return {
                id: (doc.id),
                ...data,
                createdAt,
            } as Loan;
        });

        return loans;
    } catch (error: unknown) {
        throw error;
    }
};

/**
 * Creates a new loan
 * @param loanData - The data for the new loan (applicant and amount)
 * @returns The created loan with generated ID
 */
export const createLoan = async (loanData: {
    applicant: string;
    amount: number;
    status: string;
}): Promise<Loan> => {
    const dateNow = new Date();
    const newLoan: Partial<Loan> = {
        ...loanData,
        createdAt: dateNow,
    };

    const loanId: string = await createDocument<Loan>(COLLECTION, newLoan);

    return structuredClone({ id: loanId, ...newLoan } as Loan);
};

/**
 * Retrieves a single loan by ID from the database
 * @param id - This ID of the loan to retrieve
 * @returns The loan if found
 */
export const getLoanById = async (id: string): Promise<Loan> => {
    const doc: DocumentSnapshot | null = await getDocumentById(COLLECTION, id);

    if (!doc) {
        throw new Error(`Loan with ID ${id} not found`);
    }

    const data: DocumentData | undefined = doc.data();
    const loan: Loan = {
        id: (doc.id),
        ...data,
    } as Loan;

    return structuredClone(loan);
};

/**
 * Updates (replaces) an existing loan
 * @param id - The ID of the loan to update
 * @param loanData - The fields to updates (applicant and/or amount)
 * @returns The updated loan
 * @throws Error if loan with given ID is not found
 */
export const updateLoan = async (
    id: string,
    loanData: Pick<Loan, "applicant" | "amount" | "status">
): Promise<Loan> => {
    // check if the loan exists before updating
    const loan: Loan = await getLoanById(id);
    if (!loan) {
        throw new Error(`Loan with ID ${id} not found`);
    }

    const updateLoan: Loan = {
        ...loan,
    };

    // I went for the simple option to only update defined values, you could also use an Object method like Object.entries() to be less verbose
    if (loanData.applicant !== undefined) updateLoan.applicant = loanData.applicant;
    if (loanData.amount !== undefined)
        updateLoan.amount = loanData.amount;
    if (loanData.status !== undefined) updateLoan.status = loanData.status;

    await updateDocument<Loan>(COLLECTION, id, updateLoan);

    return structuredClone(updateLoan);
};

/**
 * Deletes an loan from storage
 * @param id - The ID of the loan to delete
 * @throws Error if loan with given ID is not found
 */
export const deleteLoan = async (id: string): Promise<void> => {
    // check if the loan exists before deleting
    const loan: Loan = await getLoanById(id);
    if (!loan) {
        throw new Error(`Loan with ID ${id} not found`);
    }

    await deleteDocument(COLLECTION, id);
};
