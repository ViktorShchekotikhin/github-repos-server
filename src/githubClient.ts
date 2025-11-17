import axios from "axios";
import { GITHUB_TOKEN } from "./config";

const api = axios.create({
    baseURL: "https://api.github.com",
    headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
    },
});

export async function getRepoBasicInfo(owner: string, repo: string) {
    const { data } = await api.get(`/repos/${owner}/${repo}`);
    return {
        name: data.name,
        size: data.size,
        owner: data.owner.login,
        isPrivate: data.private,
    };
}

export async function getRepoTreeFilesCount(
    owner: string,
    repo: string,
    branch = "master"
) {
    const { data } = await api.get(
        `/repos/${owner}/${repo}/git/trees/${branch}`,
        { params: { recursive: 1 } }
    );
    return (data.tree || []).filter((item: any) => item.type === "blob").length;
}

export async function getFirstYmlContent(
    owner: string,
    repo: string,
    branch = "master"
) {
    const { data } = await api.get(
        `/repos/${owner}/${repo}/git/trees/${branch}`,
        { params: { recursive: 1 } }
    );

    const tree: any[] = data.tree || [];
    const yml = tree.find(
        (entry) =>
            entry.type === "blob" &&
            (entry.path.endsWith(".yml") || entry.path.endsWith(".yaml"))
    );
    if (!yml) return null;
    const { data: file } = await api.get(
        `/repos/${owner}/${repo}/contents/${yml.path}?ref=${branch}`
    );
    const buff = Buffer.from(file.content, "base64");
    return buff.toString("utf8");
}

export async function getRepoWebhooks(owner: string, repo: string) {
    const { data } = await api.get(`/repos/${owner}/${repo}/hooks`);

    return (data as any[])
        .filter((h) => h.active)
        .map((h) => ({
            id: h.id,
            url: h.config?.url,
            active: h.active,
            events: h.events,
        }));
}
