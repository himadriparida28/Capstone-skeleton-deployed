import { NextResponse } from "next/server";

// Placeholder service checks. Once the Django REST backend and the FastAPI
// AI microservice are deployed, ping them here (e.g. via fetch to
// process.env.BACKEND_API_URL / process.env.AI_SERVICE_URL) and report
// their real status instead of this static "not connected" value.
const SERVICES = [
  { name: "web", status: "ok" as const },
  { name: "backend-api", status: "not-connected" as const },
  { name: "ai-service", status: "not-connected" as const },
];

export async function GET() {
  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    services: SERVICES,
  });
}
