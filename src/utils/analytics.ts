import Analytics from 'analytics-node';

const analytics = new Analytics(process.env.SEGMENT_WRITE_KEY || '');

export const trackEvent = (event: string, properties: any) => {
  analytics.track({
    userId: 'anonymous',
    event,
    properties
  });
};