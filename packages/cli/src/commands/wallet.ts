/**
 * `avot wallet` — wallet operations
 *
 * Subcommands: new, balance, send, sign
 * Most are placeholders. `new` is partially implemented.
 */
import { command } from 'cleye'
import { Keypair, Connection, LAMPORTS_PER_SOL, PublicKey } from '@solana/web3.js'
import { writeFile, mkdir } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { green, red, dim, yellow } from 'kolorist'

const KEYPAIR_DIR = join(homedir(), '.avotronom', 'keypairs')

export const walletCommand = command(
  {
    name: 'wallet',
    parameters: ['<subcommand>', '[args...]'],
    help: {
      description: 'Wallet operations: new, balance, send, sign',
      examples: [
        'avot wallet new',
        'avot wallet balance',
        'avot wallet send <address> <amount>',
      ],
    },
  },
  async (argv) => {
    const sub = argv._.subcommand as string
    const args = argv._.args as string[]

    switch (sub) {
      case 'new':
        return walletNew()
      case 'balance':
        return walletBalance(argv.flags.rpc)
      case 'send':
        return walletSend(args)
      case 'sign':
        console.log(yellow('TODO: implement wallet sign — track at #4'))
        break
      default:
        console.error(red(`Unknown wallet subcommand: ${sub}`))
        process.exit(1)
    }
  }
)

async function walletNew() {
  const kp = Keypair.generate()
  await mkdir(KEYPAIR_DIR, { recursive: true })

  const filename = `${kp.publicKey.toBase58()}.json`
  const path = join(KEYPAIR_DIR, filename)

  await writeFile(path, JSON.stringify(Array.from(kp.secretKey)), {
    encoding: 'utf-8',
    mode: 0o600,
  })

  console.log(green('  ✓ keypair generated\n'))
  console.log(`  ${dim('public:')} ${kp.publicKey.toBase58()}`)
  console.log(`  ${dim('saved: ')} ${path}`)
  console.log(
    dim(
      `\n  ⚠ keep this file safe. anyone with it controls the wallet.\n` +
        `  ⚠ encrypt it before backing up. there is no recovery.\n`
    )
  )
}

async function walletBalance(rpc: string) {
  // Stub — needs keypair loader. Tracked at #5.
  console.log(yellow('TODO: implement wallet balance — needs keypair loader (#5)'))
  console.log(dim(`would query ${rpc} for active wallet`))
}

async function walletSend(args: string[]) {
  const [to, amount] = args
  if (!to || !amount) {
    console.error(red('Usage: avot wallet send <address> <amount>'))
    process.exit(1)
  }

  // Validate address
  try {
    new PublicKey(to)
  } catch {
    console.error(red(`Invalid address: ${to}`))
    process.exit(1)
  }

  console.log(yellow('TODO: implement wallet send — tracked at #6'))
  console.log(dim(`would send ${amount} SOL to ${to}`))
}
