import dotenv from "dotenv";
dotenv.config();

export const GITHUB_TOKEN = process.env.GITHUB_TOKEN!;
export const GITHUB_OWNER = process.env.GITHUB_OWNER!;

export const REPOS = (process.env.REPOS || "")
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({ owner: GITHUB_OWNER, name }));
