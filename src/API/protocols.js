import axios from 'axios';
import catchError from '../helpers/catchError';

// PROTOCOLS ENDPOINTS
export const sendProtocol = async (ctx, payload = {}) => {
  try {
    const headers = await ctx.getRequestHeaders(ctx);
    const res = await axios.post(`${ctx.url}/protocols/send`, payload, { headers });
    return res?.data;
  } catch (error) {
    return catchError(error);
  }
};

export const getIdentifiers = async (ctx) => {
  try {
    const headers = await ctx.getRequestHeaders(ctx);
    const res = await axios.get(`${ctx.url}/protocols/identifiers`, { headers });
    return res?.data;
  } catch (error) {
    return catchError(error);
  }
};
