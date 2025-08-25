import { getConnection } from '../database';
module.exports = async () => {
  const connection = await getConnection();
  await connection.synchronize(true);
};