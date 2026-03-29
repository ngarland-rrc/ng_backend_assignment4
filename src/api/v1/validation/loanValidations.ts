import Joi from "joi";
import { RequestSchema } from "../middleware/validate";

/**
 * Item schema organised by request type
 */
export const loanSchemas: Record<string, RequestSchema> = {
    // POST /api/v1/items - Create new Item
    create: {
        body: Joi.object({
            applicant: Joi.string().required().messages({
                "any.required": "Applicant is required",
                "string.empty": "Applicant cannot be empty",
            }),
            amount: Joi.number().required().messages({
                "any.required": "Amount is required",
                "number.empty": "Amount cannot be empty",
            }),
            status: Joi.string().required().messages({
                "any.required": "Status is required",
                "string.empty": "Status cannot be empty",
            }),
        }),
    },

    // PUT /api/v1/items/:id - Update Item
    update: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Item ID is required",
                "string.empty": "Item ID cannot be empty",
            }),
        }),
        body: Joi.object({
            applicant: Joi.string().optional().messages({
                "string.empty": "Name cannot be empty",
            }),
            amount: Joi.number().optional().messages({
                "string.empty": "Amount cannot be empty",
            }),
            status: Joi.string().optional().messages({
                "string.empty": "Status cannot be empty",
            }),
        }),
    },
};
