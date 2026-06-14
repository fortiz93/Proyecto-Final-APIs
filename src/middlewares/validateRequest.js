import { ResponseManager } from '../config/messages/indexMessages.js';

export const validateRequest = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const issues = result.error.issues;
    
    const firstErrorMessage = issues && issues.length > 0 
      ? issues[0].message 
      : 'Error de validación en los datos de entrada.';
    
    return ResponseManager.error(res, 400, firstErrorMessage);
  }

  req.body = result.data;

  next();
};