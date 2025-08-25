import Redis from 'ioredis';

const redis = new Redis();

export const cacheSet = async (key: string, value: any, ttl: number) => {
  await redis.set(key, JSON.stringify(value), 'EX', ttl);
};

export const cacheGet = async (key: string) => {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

export const cacheMiddleware = (req, res, next) => {
  const cacheKey = req.originalUrl;
  cacheGet(cacheKey).then(cachedData => {
    if (cachedData) {
      return res.status(200).json(cachedData);
    }
    res.sendResponse = res.json;
    res.json = (body) => {
      cacheSet(cacheKey, body, 60 * 5);
      res.sendResponse(body);
    };
    next();
  }).catch(next);
};