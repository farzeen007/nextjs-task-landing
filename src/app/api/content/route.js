import fs from "fs";
import { revalidateTag } from "next/cache";
import path from "path";

const filePath = path.join(process.cwd(), "data/content.json");

export async function GET() {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  return new Response(JSON.stringify(data), { status: 200 });
}

export async function PATCH(req) {
  try {
    const { key, value } = await req.json();

    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

    const keys = key.split("."); // supports arrays like feedback.1.name
    let obj = data;
    keys.forEach((k, i) => {
      if (i === keys.length - 1) {
        obj[k] = value;
      } else {
        // convert numeric keys to number for array access
        obj = Array.isArray(obj) ? obj[Number(k)] : obj[k];
      }
    });

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
    revalidateTag("content");
    return new Response(
      JSON.stringify({ message: "Updated successfully", data }),
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to update content" }), {
      status: 500,
    });
  }
}
