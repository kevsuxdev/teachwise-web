import "server-only";
import axios from "axios";
import { env } from "@/lib/env";

const REQUEST_TIMEOUT_MS = 10_000;

export const api = axios.create({
  baseURL: env.API_URL,
  timeout: REQUEST_TIMEOUT_MS,
});
