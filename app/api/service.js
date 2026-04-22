import axios from "axios";

export const mockApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MOCK_API,
});