#!/usr/bin/env node
/**
 * AVOT — Avotronom CLI entry point
 *
 * Status: scaffold. Most commands are placeholders.
 * Track active development at https://github.com/AVOTRONOM/AVOT/issues?q=label:module:cli
 */
import { cli } from 'cleye'
import { red, green, yellow, dim, bold } from 'kolorist'

import { walletCommand } from '../commands/wallet.js'
import { tradeCommand } from '../commands/trade.js'
import { agentCommand } from '../commands/agent.js'
import { statusCommand } from '../commands/status.js'

const VERSION = '0.0.1'

const argv = cli({
  name: 'avot',
  version: VERSION,
  flags: {
    rpc: {
      type: String,
      description: 'Solana RPC endpoint (default: mainnet-beta)',
      default: 'https://api.mainnet-beta.solana.com',
    },
    json: {
      type: Boolean,
      description: 'Output as JSON instead of pretty-printed',
      default: false,
    },
  },
  commands: [walletCommand, tradeCommand, agentCommand, statusCommand],
  help: {
    description: 'AVOTRONOM CLI — autonomous agent protocol on Solana',
    usage: 'avot <command> [options]',
    examples: [
      'avot wallet new',
      'avot wallet balance',
      'avot trade quote SOL USDC 1',
      'avot ask "what does module 04 do?"',
      'avot status',
    ],
  },
})

// Banner
if (process.stdout.isTTY && !argv.flags.json) {
  console.log(
    bold(green('\n  AVOTRONOM')) +
      dim(' — autonomous agent protocol on Solana') +
      `\n  ${dim(`v${VERSION} · carries the world`)}\n`
  )
}

// Cleye handles command dispatch internally via the `commands` array.
// If no subcommand was given, show help.
if (!argv._.command) {
  argv.showHelp()
  process.exit(0)
}
