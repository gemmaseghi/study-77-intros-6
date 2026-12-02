import { mode, preview } from './variants';
export default {
  experimentId: '85',
  serverUrl: 'https://magpie-cogsciprag.fly.dev',
  socketUrl: preview ? null : 'wss://magpie-cogsciprag.fly.dev/socket',
  // this will be used in prolific mode
  completionUrl: 'https://app.prolific.com/submissions/complete?cc=CMIC5MD0',
  contactEmail: 'gemma.seghi@uni-tuebingen.de',
  // Either 'debug', 'directLink' or 'prolific'
  mode: 'directLink',
  language: 'en'
};
