import type { Program } from '@coral-xyz/anchor';
import { PublicKey, type AccountInfo } from '@solana/web3.js';
import type { WxmrBridge } from '@wxmr/core/idl/wxmr_bridge';
import IDL from '@wxmr/core/idl/wxmr_bridge.json';

export const DEFAULT_DEPOSIT_BPS = Number(IDL.constants.find(c => c.name === 'DEPOSIT_FEE_BPS')!.value);

export function feeOverridePda(owner: PublicKey, programId: PublicKey) {
  return PublicKey.findProgramAddressSync([Buffer.from('fee_override'), owner.toBuffer()], programId)[0];
}

export function bridgeFees(
  program: Program<WxmrBridge>,
  owner: PublicKey | null,
  withdrawalDefault: number,
  info: AccountInfo<Buffer> | null,
) {
  let override: number | undefined;
  if (owner && info?.data.length && info.owner.equals(program.programId)) {
    const entry = program.coder.accounts.decode('feeOverride', info.data);
    if (!entry.user.equals(owner)) throw new Error('Invalid fee override owner');
    override = entry.feeBps;
  }
  return {
    wallet: owner?.toBase58(),
    depositBps: override ?? DEFAULT_DEPOSIT_BPS,
    withdrawalBps: override ?? withdrawalDefault,
  };
}
