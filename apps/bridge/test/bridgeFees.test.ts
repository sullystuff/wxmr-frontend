import assert from 'node:assert/strict';
import test from 'node:test';
import { Program } from '@coral-xyz/anchor';
import { Connection, Keypair } from '@solana/web3.js';
import IDL from '@wxmr/core/idl/wxmr_bridge.json';
import type { WxmrBridge } from '@wxmr/core/idl/wxmr_bridge';
import { bridgeFees, feeOverridePda } from '../src/lib/bridgeFees';

const program = new Program<WxmrBridge>(IDL as WxmrBridge, { connection: new Connection('http://127.0.0.1:1') });
const wallet = Keypair.generate().publicKey;

test('without an override, deposits and withdrawals use independent defaults', () => {
  for (const owner of [null, wallet]) {
    assert.deepEqual(bridgeFees(program, owner, 37, null), {
      wallet: owner?.toBase58(), depositBps: 10, withdrawalBps: 37,
    });
  }
});

test('zero and custom overrides apply to both directions for the named wallet only', async () => {
  for (const feeBps of [0, 5]) {
    const data = await program.coder.accounts.encode('feeOverride', { user: wallet, feeBps, bump: 255 });
    const info = { data, owner: program.programId, lamports: 1, executable: false };
    assert.deepEqual(bridgeFees(program, wallet, 10, info), {
      wallet: wallet.toBase58(), depositBps: feeBps, withdrawalBps: feeBps,
    });
    assert.throws(() => bridgeFees(program, Keypair.generate().publicKey, 10, info), /override owner/);
    assert.equal(bridgeFees(program, wallet, 10, { ...info, owner: wallet }).depositBps, 10);
  }
});

test('the wallet lookup uses the same account as the admin instruction', async () => {
  const ix = await program.methods.setFeeOverride(wallet, 0).accounts({ authority: Keypair.generate().publicKey }).instruction();
  assert.ok(ix.keys.some(k => k.pubkey.equals(feeOverridePda(wallet, program.programId))));
});
