import axios from 'axios';
import catchError from '../helpers/catchError';

// SEARCH ENDPOINTS
const searchTickets = async (ctx, payload = {}) => {
  try {
    const headers = await ctx.getRequestHeaders(ctx);
    const res = await axios.post(`${ctx.url}/search/tickets`, payload, {
      headers,
    });
    return res?.data;
  } catch (error) {
    return catchError(error);
  }
};

export default searchTickets;
