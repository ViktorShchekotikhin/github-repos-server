export async function runWithLimit<T>(
    tasks: (() => Promise<T>)[],
    limit: number
): Promise<T[]> {
    const results: T[] = [];
    let current = 0;

    async function worker() {
        while (current < tasks.length) {
            const taskIndex = current++;
            const res = await tasks[taskIndex]();
            console.log(`Task ${taskIndex} completed.`);
            results[taskIndex] = res;
        }
    }

    const workers = Array.from({ length: Math.min(limit, tasks.length) }, () =>
        worker()
    );
    console.log('Workers length: ',workers.length);
    await Promise.all(workers);
    console.log(`Finished`);
    return results;
}
