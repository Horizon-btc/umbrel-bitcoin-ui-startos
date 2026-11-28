import { autoconfig } from 'bitcoin-knots-startos/startos/actions/config/autoconfig'
import { i18n } from './i18n'
import { sdk } from './sdk'

const bitcoin = sdk.Dependency.required('bitcoind', {
  description: null,
  metadata: {
    title: 'Bitcoin',
    icon: 'https://raw.githubusercontent.com/horizon-btc/knots-startos/d768f360e3c021e253e1921860bc54fb6a03f729/icon.png',
  },
  kind: 'running',
  versionRange: '>=#knots:29.4.1:7',
  healthChecks: ['bitcoind'],
}).withInit(async (effects) => {
  const zmqConfig = { zmqEnabled: true }

  await sdk.action.createTask(effects, 'bitcoind', autoconfig, 'critical', {
    input: {
      kind: 'partial',
      accept: [zmqConfig],
      set: zmqConfig,
    },
    when: { condition: 'input-not-matches', once: false },
    reason: i18n(
      'Umbrel Bitcoin UI requires ZMQ for live block and transaction updates.',
    ),
  })
})

export const dependencies = sdk.Dependencies.of().addDependency(bitcoin)
