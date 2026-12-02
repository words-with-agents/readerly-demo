import { defineEventHandler } from "h3";

// The routes the public API serves.
const routes = {
  health: "/api/health",
  users: "/api/users",
};

export function listRoutes() {
  return Object.values(routes);
}

const settings = {
  apiKey: process.env.API_KEY,
};

export default defineEventHandler(() => ({ routes: listRoutes(), keyed: Boolean(settings.apiKey) }));
