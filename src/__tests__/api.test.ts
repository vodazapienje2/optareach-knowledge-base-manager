import client from '../api/optareachClient';
import axios from 'axios';

jest.mock('axios');

// Define the successful mock response
const mockResponse = { status: 200, data: [] };

beforeEach(() => {
    jest.clearAllMocks();
});

test('API client should respond with status 200', async () => {
  (axios.get as jest.Mock).mockImplementationOnce(() => Promise.resolve(mockResponse));
  const response = await client.get('/knowledge-bases');
  expect(axios.get).toHaveBeenCalledWith('/knowledge-bases');
  expect(response.status).toBe(200);
});
