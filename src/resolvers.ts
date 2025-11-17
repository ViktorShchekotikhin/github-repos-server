import { REPOS } from "./config";
import {
    getRepoBasicInfo,
    getRepoTreeFilesCount,
    getFirstYmlContent,
    getRepoWebhooks,
} from "./githubClient";
import { runWithLimit } from "./utils/concurrency";

export const resolvers = {
    Query: {
        repositories: async () => {
            const tasks = REPOS.map(({ owner, name }) => () =>
                getRepoBasicInfo(owner, name)
            );
            return runWithLimit(tasks, 3);
        },

        repository: async (_: any, args: { name: string }) => {
            const repoConfig = REPOS.find((r) => r.name === args.name);
            if (!repoConfig) return null;

            const { owner, name } = repoConfig;

            const basic = await getRepoBasicInfo(owner, name);

            const [
                filesCount,
                ymlFileContent,
                webhooks
            ] = await Promise.all([
                getRepoTreeFilesCount(owner, name),
                getFirstYmlContent(owner, name),
                getRepoWebhooks(owner, name),
            ]);

            return {
                ...basic,
                filesCount,
                ymlFileContent,
                webhooks,
            };
        },
    },
};
