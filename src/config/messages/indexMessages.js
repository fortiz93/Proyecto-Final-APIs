import { authMessages } from './authMessages.js';
import { systemMessages } from './systemMessages.js';

export const MESSAGES = {
  AUTH: authMessages,
  SYSTEM: systemMessages
};

export const ResponseManager = {
  success: (res, status, message, data = null) => {
    const response = { success: true, message };
    if (data) response.data = data;
    return res.status(status).json(response);
  },

  error: (res, status, message, errorDetails = null) => {
    const response = { success: false, message };
    if (errorDetails && process.env.NODE_ENV !== 'production') {
      response.debug = errorDetails;
    }
    return res.status(status).json(response);
  }
};