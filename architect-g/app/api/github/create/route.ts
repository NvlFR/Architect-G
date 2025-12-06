import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { exportToGitHub } from "@/lib/github-utils";
import type { RoadmapItem } from "@/types";

export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session || !(session as unknown as { accessToken?: string }).accessToken) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in with GitHub." },
        { status: 401 }
      );
    }

    const { repoName, description, roadmapItems, readmeContent } =
      (await req.json()) as {
        repoName: string;
        description: string;
        roadmapItems: RoadmapItem[];
        readmeContent?: string;
      };

    if (!repoName || !roadmapItems) {
      return NextResponse.json(
        { error: "Missing required fields: repoName, roadmapItems" },
        { status: 400 }
      );
    }

    const result = await exportToGitHub(
      (session as unknown as { accessToken: string }).accessToken,
      repoName,
      description,
      roadmapItems,
      readmeContent
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error("GitHub export error:", error);
    const message = error instanceof Error ? error.message : "Failed to export to GitHub";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
