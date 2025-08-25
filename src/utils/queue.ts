import { Queue, Worker } from 'bullmq';

const queue = new Queue('taskQueue');

export const addToQueue = async (taskName: string, data: any) => {
  await queue.add(taskName, data);
};

export const processQueue = (taskName: string, processor: (job: any) => Promise<void>) => {
  new Worker(taskName, async (job) => {
    await processor(job);
  });
};