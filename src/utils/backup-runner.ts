import { execFile } from 'child_process';
import path from 'path';

const SERVER_NAME_REGEX = /^[a-zA-Z0-9._-]+$/;
const BASE_DATA_DIR = path.resolve('/var/data');
const ALLOWED_DEST_ROOT = path.resolve('/var/backups');

export function runBackupScript(serverName: string, destinationPath: string): void {
  if (!SERVER_NAME_REGEX.test(serverName)) {
    throw new Error(`Nombre de servidor inválido: ${serverName}`);
  }

  const resolvedDestDir = path.resolve(destinationPath);
  const relDest = path.relative(ALLOWED_DEST_ROOT, resolvedDestDir);
  if (relDest.startsWith('..') || path.isAbsolute(relDest)) {
    throw new Error(`Ruta de destino fuera del directorio permitido: ${destinationPath}`);
  }

  const sourceDir = path.join(BASE_DATA_DIR, serverName);
  const archivePath = path.join(resolvedDestDir, `${serverName}-backup.tar.gz`);
  const args = ['-czf', archivePath, sourceDir];

  execFile('tar', args, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error al respaldar ${serverName}: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(stderr);
    }
    console.log(stdout);
  });
}
