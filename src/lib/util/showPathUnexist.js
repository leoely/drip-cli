import chalk from 'chalk';

export default function showPathUnexist(path) {
  console.log([
    chalk.bold('Related path check error') + ':',
    '',
    'Path `' + path + '` don\'t exist',
    '',
    chalk.bold('Prossible helpful hint') + ':',
    '',
    'Inital current directory or install related command.',
    '',
  ].join('\n'));
}
