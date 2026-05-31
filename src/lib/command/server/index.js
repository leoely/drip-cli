import path from 'path';
import help from './help';
import main from './main';
import checkPath from '~/lib/util/checkPath';
import checkDependence from '~/lib/util/checkDependence';
import checkGitInit from '~/lib/util/checkGitInit';

export default async function server(...param) {
  await checkDependence(['git']);
  checkGitInit();
  checkPath(path.join(process.env.HOME, '.drip', 'command', 'server'), showPathUnexist);
  checkPath(path.resolve('.drip'), showPathUnexist);
  switch (param[0]) {
    case '--help':
      help();
      break;
    default:
      main(...param);
      break;
  }
}
