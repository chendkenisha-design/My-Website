import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

function resolveBucketDir(): string {
  return path.resolve(process.cwd(), "..", "..", "backend", "data_bucket");
}

function isSafeFilename(name: string): boolean {
  return Boolean(name) && !name.includes("/") && !name.includes("\\") && !name.includes("..") && name.endsWith(".json");
}

export async function GET(req: NextRequest) {
  const file = req.nextUrl.searchParams.get("file");
  const weatherApiUrl = process.env.WEATHER_EXPLORER_API_URL || "http://localhost:8000";

  if (file) {
    if (!isSafeFilename(file)) {
      return NextResponse.json({ detail: "Invalid filename." }, { status: 400 });
    }

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1200);
      const res = await fetch(`${weatherApiUrl}/weather-file-content/${encodeURIComponent(file)}`, {
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const content = await res.json();
        return NextResponse.json({ status: "ok", source: "weather-explorer-fastapi", content });
      }
    } catch {
      // Fallback to direct workspace bucket file read
    }

    try {
      const bucketDir = resolveBucketDir();
      const target = path.join(bucketDir, file);
      const raw = await fs.readFile(target, "utf-8");
      return NextResponse.json({
        status: "ok",
        source: "workspace-data-bucket",
        content: JSON.parse(raw),
      });
    } catch {
      return NextResponse.json({ detail: `File '${file}' not found.` }, { status: 404 });
    }
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1200);
    const res = await fetch(`${weatherApiUrl}/list-weather-files`, { signal: controller.signal });
    clearTimeout(timer);
    if (res.ok) {
      const json = await res.json();
      return NextResponse.json({
        status: "ok",
        source: "weather-explorer-fastapi",
        files: json.files || [],
      });
    }
  } catch {
    // Fallback to direct workspace bucket listing
  }

  try {
    const bucketDir = resolveBucketDir();
    const entries = await fs.readdir(bucketDir);
    const jsonFiles = entries.filter((f) => f.endsWith(".json"));
    const files = await Promise.all(
      jsonFiles.map(async (name) => {
        const stat = await fs.stat(path.join(bucketDir, name));
        return {
          name,
          size: stat.size,
          created_at: stat.mtime.toISOString(),
          storage: "workspace_data_bucket",
        };
      })
    );
    files.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
    return NextResponse.json({
      status: "ok",
      source: "workspace-data-bucket",
      files,
    });
  } catch {
    return NextResponse.json({
      status: "ok",
      source: "empty-fallback",
      files: [],
    });
  }
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ detail: "Invalid JSON payload." }, { status: 400 });
  }

  const latitude = Number(body.latitude);
  const longitude = Number(body.longitude);
  const start_date = String(body.start_date ?? "");
  const end_date = String(body.end_date ?? "");

  if (Number.isNaN(latitude) || latitude < -90 || latitude > 90) {
    return NextResponse.json({ detail: "Latitude must be between -90 and 90." }, { status: 400 });
  }
  if (Number.isNaN(longitude) || longitude < -180 || longitude > 180) {
    return NextResponse.json({ detail: "Longitude must be between -180 and 180." }, { status: 400 });
  }

  const weatherApiUrl = process.env.WEATHER_EXPLORER_API_URL || "http://localhost:8000";
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${weatherApiUrl}/store-weather-data`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ latitude, longitude, start_date, end_date }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const json = await res.json();
      return NextResponse.json({ ...json, source: "weather-explorer-fastapi" });
    }
  } catch {
    // Fallback to Open-Meteo direct query if live Weather Explorer API is offline
  }

  try {
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      start_date,
      end_date,
      daily: "temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min",
      timezone: "GMT",
    });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`https://archive-api.open-meteo.com/v1/archive?${params.toString()}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) {
      return NextResponse.json({ detail: "Open-Meteo request failed." }, { status: 502 });
    }
    const content = await res.json();
    const stamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 15);
    const filename = `weather_${latitude}_${longitude}_${start_date}_${end_date}_${stamp}.json`;
    return NextResponse.json({
      status: "ok",
      source: "open-meteo-live",
      file: filename,
      content,
    });
  } catch {
    return NextResponse.json(
      { detail: "Live Open-Meteo network unavailable; use stored workspace bucket files." },
      { status: 503 }
    );
  }
}
