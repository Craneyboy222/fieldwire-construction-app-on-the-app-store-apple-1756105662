import Queue from 'bull';

const jobQueue = new Queue('jobs');

jobQueue.process(async (job) => {
  try {
    console.log(`Processing job: ${job.id}`);
    // Add job processing logic here
  } catch (error) {
    console.error('Job processing error:', error);
    throw error;
  }
});

export default jobQueue;