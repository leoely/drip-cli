import path from 'path';
import { spawn, } from 'child_process';
import checkPath from '~/lib/util/checkPath';
import checkDependence from '~/lib/util/checkDependence';
import showPathUnexist from '~/lib/util/showPathUnexist';

export default async function upload(...param) {
  checkPath(path.join(process.env.HOME, '.drip', 'command', 'upload'), showPathUnexist);
  await checkDependence(['rm', 'tar']);
  const cwd = process.cwd();
  process.chdir(path.join(process.env.HOME, '.drip', 'command', 'upload'));
  spawn(
    'node', [path.join(process.env.HOME, '.drip', 'command', 'upload', 'dist', 'index.js'), cwd, ...param],
    { stdio: 'inherit', detached: true, },
  );
}
