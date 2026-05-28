import dotenv from "dotenv";
dotenv.config();

const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
console.log("Testing fetch to:", url);

if (!url) {
  console.error("Error: VITE_SUPABASE_URL or SUPABASE_URL environment variable is not defined.");
  process.exit(1);
}

fetch(url)
  .then(res => {
    console.log("Success! Status:", res.status);
    process.exit(0);
  })
  .catch(err => {
    console.error("Fetch failed with error:", err);
    process.exit(1);
  });

