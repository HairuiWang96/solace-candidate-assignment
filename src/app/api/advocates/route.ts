import { NextRequest } from "next/server";
// import db from "../../../db";
// import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";
import { searchAdvocates, paginateResults } from "../../../utils/search";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  const search = searchParams.get("search") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "20", 10);

  // Validate pagination parameters
  const validatedPage = Math.max(1, page);
  const validatedLimit = Math.min(Math.max(1, limit), 100); // Cap at 100 items per page

  try {
    // TODO: Uncomment this line to use a database with proper SQL search
    // const data = await db.select().from(advocates).where(/* search conditions */);
    
    // For now, use mock data with client-side filtering
    let data = advocateData;
    
    // Apply search filter
    if (search) {
      data = searchAdvocates(data, search);
    }
    
    // Apply pagination
    const result = paginateResults(data, validatedPage, validatedLimit);
    
    return Response.json(result);
  } catch (error) {
    console.error("Error fetching advocates:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
