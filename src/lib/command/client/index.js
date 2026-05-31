import path from 'path';
import help from './help';
import main from './main';
import checkPath from '~/lib/util/checkPath';
import showPathUnexist from '~/lib/util/showPathUnexist';

export default function client(...param) {
  checkPath(path.join(process.env.HOME, '.drip', 'command', 'client'), showPathUnexist);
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
