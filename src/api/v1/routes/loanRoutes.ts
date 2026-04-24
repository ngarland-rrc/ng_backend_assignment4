import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { loanSchemas } from "../validation/loanValidations";
import * as loanController from "../controllers/loanController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";
import { AuthorizationOptions } from "../models/authorizationOptions";

const router: Router = express.Router();

// "/api/v1/loans" prefixes all below routes
router.get("/", authenticate, loanController.getAllLoans);

// sequential order authenticate -> isAuthorized -> validateRequest -> createLoan
router.post(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["admin", "manager"] } as AuthorizationOptions),
    validateRequest(loanSchemas.create),
    loanController.createLoan
);

router.get(
    "/:id",
    loanController.getLoanById
);

router.put(
    "/:id",
    authenticate,
    isAuthorized({
        hasRole: ["admin", "manager"],
        allowSameUser: true,
    } as AuthorizationOptions),
    validateRequest(loanSchemas.update),
    loanController.updateLoan
);

router.delete(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"] } as AuthorizationOptions),
    loanController.deleteLoan
);

export default router;
