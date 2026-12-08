import type { Request, Response, NextFunction } from "express";
import type { AnyZodObject } from "zod";

interface ValidationSchema {
  body?: AnyZodObject;
  query?: AnyZodObject;
  params?: AnyZodObject;
}

export const validate = (schema: ValidationSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate request body
      if (schema.body) {
        req.body = await schema.body.parseAsync(req.body);
      }

      // Validate query parameters
      if (schema.query) {
        req.query = await schema.query.parseAsync(req.query);
      }

      // Validate URL parameters
      if (schema.params) {
        req.params = await schema.params.parseAsync(req.params);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};


// Helper function to validate just the body
export const validateBody = (schema: AnyZodObject) => {
  return validate({ body: schema });
};


// Helper function to validate just query params
export const validateQuery = (schema: AnyZodObject) => {
  return validate({ query: schema });
};


// Helper function to validate just URL params
export const validateParams = (schema: AnyZodObject) => {
  return validate({ params: schema });
};