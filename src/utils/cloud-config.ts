export interface CloudConfig {
  provider: string;
  region: string;
  accessKeyId?: string;
  secretAccessKey?: string;
}

export const CLOUD_CONFIG: CloudConfig = {
  provider: process.env.CLOUD_PROVIDER || 'aws',
  region: process.env.CLOUD_REGION || 'us-east-1',
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
};

export function getDatabaseConnectionString(): string {
  const dbPassword = process.env.DB_PASSWORD;
  if (!dbPassword) {
    throw new Error('Falta la variable de entorno obligatoria DB_PASSWORD');
  }

  const dbUser = process.env.DB_USER || 'admin';
  const dbHost = process.env.DB_HOST || 'db.internal';
  const dbPort = process.env.DB_PORT || '5432';
  const dbName = process.env.DB_NAME || 'infra';

  return `postgres://${dbUser}:${dbPassword}@${dbHost}:${dbPort}/${dbName}`;
}
