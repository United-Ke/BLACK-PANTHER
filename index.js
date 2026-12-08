import 'dotenv/config';
import { startDatabaseHealthCheck } from './panther/lib/databaseHealth.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.dirname(fileURLToPath(import.meta.url));
const applicationRoot = path.join(repositoryRoot, 'panther');

startDatabaseHealthCheck();

process.chdir(applicationRoot);

await import(new URL('./panther/index.js', import.meta.url));
import'dotenv/config';import _0x3fa1c2 from'node:path';import{fileURLToPath}from'node:url';const repositoryRoot=_0x3fa1c2['dirname'](fileURLToPath(import.meta.url)),applicationRoot=_0x3fa1c2['join'](repositoryRoot,'panther');process['chdir'](applicationRoot),await import(new URL('./panther/index.js',import.meta.url));
