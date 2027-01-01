/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/wxmr_bridge.json`.
 */
export type WxmrBridge = {
  "address": "EzBkC8P5wxab9kwrtV5hRdynHAfB5w3UPcPXNgMseVA8",
  "metadata": {
    "name": "wxmrBridge",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "wXMR Bridge - Solana to Monero"
  },
  "instructions": [
    {
      "name": "assignDepositAddress",
      "docs": [
        "admin function"
      ],
      "discriminator": [
        108,
        239,
        151,
        163,
        214,
        28,
        41,
        254
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "deposit",
          "writable": true
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "config"
          ]
        }
      ],
      "args": [
        {
          "name": "xmrAddress",
          "type": "string"
        }
      ]
    },
    {
      "name": "cancelWithdrawal",
      "docs": [
        "The owner can cancel a Pending withdrawal after five minutes, without",
        "the bridge authority signing. Sending withdrawals can never be canceled.",
        "Refunds the burned net amount; the original fee stays in the treasury."
      ],
      "discriminator": [
        183,
        104,
        181,
        250,
        28,
        128,
        210,
        70
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "withdrawal",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  119,
                  105,
                  116,
                  104,
                  100,
                  114,
                  97,
                  119,
                  97,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "account",
                "path": "withdrawal.nonce",
                "account": "withdrawalRecord"
              }
            ]
          }
        },
        {
          "name": "wxmrMint",
          "writable": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "userTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "wxmrMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true,
          "relations": [
            "withdrawal"
          ]
        },
        {
          "name": "authority",
          "writable": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "withdrawalState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  119,
                  105,
                  116,
                  104,
                  100,
                  114,
                  97,
                  119,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "claimPendingMint",
      "docs": [
        "User claims pending tokens after creating their own ATA",
        "This transfers tokens from the pending account (owned by deposit PDA) to user's ATA",
        "and closes the pending account, refunding rent to bridge authority"
      ],
      "discriminator": [
        231,
        97,
        226,
        31,
        241,
        172,
        157,
        190
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "deposit",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              }
            ]
          }
        },
        {
          "name": "owner",
          "writable": true,
          "signer": true,
          "relations": [
            "deposit"
          ]
        },
        {
          "name": "pendingTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "deposit"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "wxmrMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "ownerTokenAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "owner"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "wxmrMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "wxmrMint",
          "address": "WXMRyRZhsa19ety5erZhHg4N3xj3EVN92u94422teJp",
          "relations": [
            "config"
          ]
        },
        {
          "name": "authority",
          "writable": true,
          "address": "Ds4prSZNwyxTz4PZmHXoHDXFzLZ1c8MkfhUwGtqvAvpK",
          "relations": [
            "config"
          ]
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "completeWithdrawal",
      "docs": [
        "Archive a compressed public Monero transaction piece. The final piece",
        "completes the Sending withdrawal and refunds its rent to authority.",
        "Opted-out requests require empty strings and data, and zero recovery fields."
      ],
      "discriminator": [
        107,
        98,
        134,
        131,
        74,
        120,
        174,
        121
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "withdrawal",
          "writable": true
        },
        {
          "name": "user",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        }
      ],
      "args": [
        {
          "name": "xmrTxHash",
          "type": "string"
        },
        {
          "name": "xmrTxKey",
          "type": "string"
        },
        {
          "name": "recoveryHash",
          "type": {
            "array": [
              "u8",
              32
            ]
          }
        },
        {
          "name": "total",
          "type": "u32"
        },
        {
          "name": "offset",
          "type": "u32"
        },
        {
          "name": "data",
          "type": "bytes"
        }
      ]
    },
    {
      "name": "createAuditRecord",
      "docs": [
        "Initialize the AMM pool (authority only)",
        "Add liquidity to the AMM (authority only)",
        "Remove liquidity from the AMM (authority only)",
        "Update AMM prices (authority only - oracle)",
        "Enable or disable AMM trading (authority only)",
        "Buy wXMR with USDC",
        "Sell wXMR for USDC",
        "Create an audit record for epoch consolidation (authority only)",
        "Account size is dynamic based on initial data length"
      ],
      "discriminator": [
        247,
        223,
        36,
        206,
        121,
        62,
        176,
        26
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "audit",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  100,
                  105,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "epoch"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "epoch",
          "type": "u64"
        },
        {
          "name": "circulatingSupply",
          "type": "u64"
        },
        {
          "name": "spendableBalance",
          "type": "u64"
        },
        {
          "name": "unconfirmedBalance",
          "type": "u64"
        },
        {
          "name": "data",
          "type": "string"
        }
      ]
    },
    {
      "name": "createDepositAccount",
      "docs": [
        "Create token metadata for wXMR mint (authority only, one-time)",
        "This uses CPI to Metaplex Token Metadata program, with config PDA signing as mint authority",
        "Public",
        "User creates their permanent deposit account (one per wallet)",
        "Rent serves as spam deterrent - user pays ~0.002 SOL to create"
      ],
      "discriminator": [
        25,
        217,
        82,
        207,
        22,
        150,
        122,
        181
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "deposit",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "extendAuditData",
      "docs": [
        "Append data to an existing audit record (authority only)",
        "Reallocates the account to fit additional data"
      ],
      "discriminator": [
        180,
        105,
        90,
        172,
        234,
        218,
        238,
        34
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "audit",
          "docs": [
            "discriminator and serialized lengths before appending in place."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  100,
                  105,
                  116
                ]
              },
              {
                "kind": "arg",
                "path": "epoch"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "epoch",
          "type": "u64"
        },
        {
          "name": "additionalData",
          "type": "string"
        }
      ]
    },
    {
      "name": "markWithdrawalSending",
      "docs": [
        "Backend marks withdrawal as sending BEFORE attempting XMR transfer",
        "This prevents double-spend: once marked Sending, cannot be reverted",
        "Backend calls this before sendXmr(), then complete after XMR is sent"
      ],
      "discriminator": [
        50,
        143,
        96,
        235,
        25,
        104,
        34,
        115
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "withdrawal",
          "writable": true
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "config"
          ]
        }
      ],
      "args": []
    },
    {
      "name": "mintDeposit",
      "docs": [
        "admin function",
        "if token account doesn't exist, put amount in pending section",
        "Both guard arguments are required; legacy amount-only data cannot decode."
      ],
      "discriminator": [
        171,
        65,
        49,
        61,
        7,
        88,
        11,
        9
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "deposit",
          "docs": [
            "Deposit account - stays open, no close constraint"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  100,
                  101,
                  112,
                  111,
                  115,
                  105,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              }
            ]
          }
        },
        {
          "name": "wxmrMint",
          "writable": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "feeTreasury",
          "docs": [
            "The same wXMR treasury used by withdrawals."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  102,
                  101,
                  101,
                  95,
                  116,
                  114,
                  101,
                  97,
                  115,
                  117,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "ownerTokenAccount",
          "writable": true
        },
        {
          "name": "pendingTokenAccount",
          "writable": true
        },
        {
          "name": "owner",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "feeOverride",
          "docs": [
            "An uninitialized PDA means the default deposit fee applies."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  102,
                  101,
                  101,
                  95,
                  111,
                  118,
                  101,
                  114,
                  114,
                  105,
                  100,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        },
        {
          "name": "expectedTotalDeposited",
          "type": "u64"
        },
        {
          "name": "expectedXmrAddress",
          "type": "string"
        }
      ]
    },
    {
      "name": "publishHeartbeat",
      "docs": [
        "Commit the snapshot pointer last. Readers check page generations and",
        "the SHA-256 digest before showing a coherent snapshot."
      ],
      "discriminator": [
        143,
        142,
        56,
        70,
        206,
        110,
        166,
        164
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "heartbeat",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  101,
                  97,
                  114,
                  116,
                  98,
                  101,
                  97,
                  116
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "config"
          ]
        }
      ],
      "args": [
        {
          "name": "generation",
          "type": "u64"
        },
        {
          "name": "pageCount",
          "type": "u16"
        },
        {
          "name": "digest",
          "type": {
            "array": [
              "u8",
              32
            ]
          }
        }
      ]
    },
    {
      "name": "removeFeeOverride",
      "docs": [
        "admin function",
        "Remove the override to restore the separate deposit and withdrawal defaults.",
        "Rent is refunded to the authority."
      ],
      "discriminator": [
        237,
        246,
        238,
        80,
        226,
        26,
        85,
        244
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "feeOverride",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  102,
                  101,
                  101,
                  95,
                  111,
                  118,
                  101,
                  114,
                  114,
                  105,
                  100,
                  101
                ]
              },
              {
                "kind": "arg",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        }
      ],
      "args": [
        {
          "name": "user",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "requestPrivateWithdraw",
      "docs": [
        "Same burn and fees as request_withdrawal, without publication of the",
        "Monero transaction. The destination and amount remain public on Solana."
      ],
      "discriminator": [
        174,
        45,
        220,
        206,
        113,
        215,
        247,
        94
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "withdrawal",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  119,
                  105,
                  116,
                  104,
                  100,
                  114,
                  97,
                  119,
                  97,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "arg",
                "path": "nonce"
              }
            ]
          }
        },
        {
          "name": "wxmrMint",
          "writable": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "userTokenAccount",
          "writable": true
        },
        {
          "name": "feeTreasury",
          "docs": [
            "Config-owned treasury that receives the wXMR fee."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  102,
                  101,
                  101,
                  95,
                  116,
                  114,
                  101,
                  97,
                  115,
                  117,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "feeOverride",
          "docs": [
            "validated by seeds; the account may be uninitialized, in which case the",
            "global fee applies. Read-only."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  102,
                  101,
                  101,
                  95,
                  111,
                  118,
                  101,
                  114,
                  114,
                  105,
                  100,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "withdrawalState",
          "docs": [
            "Per-user nonce watermark; `nonce` must exceed its `last_nonce`. Created",
            "here on first use. Kept last in the account list so a client built from",
            "this IDL stays compatible with the pre-upgrade program, which treats it",
            "as a trailing remaining account."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  119,
                  105,
                  116,
                  104,
                  100,
                  114,
                  97,
                  119,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "nonce",
          "type": "u64"
        },
        {
          "name": "amount",
          "type": "u64"
        },
        {
          "name": "xmrAddress",
          "type": "string"
        },
        {
          "name": "exactOut",
          "type": "bool"
        }
      ]
    },
    {
      "name": "requestWithdrawal",
      "docs": [
        "User closes their deposit account to get a new XMR address",
        "Rent goes to authority (the subaddress is now abandoned/wasted)",
        "User must create a new deposit account to get a fresh address",
        "Request withdrawal - burns wXMR and creates a withdrawal PDA.",
        "`exact_out` selects how `amount` relates to the protocol fee:",
        "- false (fee-inclusive): `amount` is the total wXMR debited; the fee is taken",
        "out of it and the remaining net = amount - fee is burned and paid out as XMR.",
        "- true  (fee-exclusive): `amount` is the exact net XMR the user receives (and",
        "burns); the debit is grossed up so gross - fee == amount, i.e.",
        "gross = amount / (1 - fee_bps/denom). The user spends `amount + fee` wXMR total."
      ],
      "discriminator": [
        251,
        85,
        121,
        205,
        56,
        201,
        12,
        177
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "withdrawal",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  119,
                  105,
                  116,
                  104,
                  100,
                  114,
                  97,
                  119,
                  97,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "arg",
                "path": "nonce"
              }
            ]
          }
        },
        {
          "name": "wxmrMint",
          "writable": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "userTokenAccount",
          "writable": true
        },
        {
          "name": "feeTreasury",
          "docs": [
            "Config-owned treasury that receives the wXMR fee."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  102,
                  101,
                  101,
                  95,
                  116,
                  114,
                  101,
                  97,
                  115,
                  117,
                  114,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "feeOverride",
          "docs": [
            "validated by seeds; the account may be uninitialized, in which case the",
            "global fee applies. Read-only."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  102,
                  101,
                  101,
                  95,
                  111,
                  118,
                  101,
                  114,
                  114,
                  105,
                  100,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "withdrawalState",
          "docs": [
            "Per-user nonce watermark; `nonce` must exceed its `last_nonce`. Created",
            "here on first use. Kept last in the account list so a client built from",
            "this IDL stays compatible with the pre-upgrade program, which treats it",
            "as a trailing remaining account."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  119,
                  105,
                  116,
                  104,
                  100,
                  114,
                  97,
                  119,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "nonce",
          "type": "u64"
        },
        {
          "name": "amount",
          "type": "u64"
        },
        {
          "name": "xmrAddress",
          "type": "string"
        },
        {
          "name": "exactOut",
          "type": "bool"
        }
      ]
    },
    {
      "name": "revertWithdrawal",
      "docs": [
        "Authority reverts a withdrawal - re-mints the net amount to the user.",
        "The withdrawal fee collected at request time stays in the treasury.",
        "ONLY allowed in Pending state (before XMR send attempted)",
        "Once marked as Sending, CANNOT be reverted - must complete"
      ],
      "discriminator": [
        161,
        23,
        14,
        3,
        20,
        72,
        4,
        121
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "withdrawal",
          "writable": true
        },
        {
          "name": "wxmrMint",
          "writable": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "userTokenAccount",
          "writable": true
        },
        {
          "name": "user",
          "writable": true
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": [
        {
          "name": "reason",
          "type": "string"
        }
      ]
    },
    {
      "name": "setFeeBps",
      "docs": [
        "Initialize the bridge config and create the config-owned wXMR fee treasury.",
        "admin function",
        "Grow an existing BridgeConfig account that predates the `fee_bps` field so",
        "the current program can deserialize it. Reallocs the account to the new size",
        "and zero-fills the appended bytes (fee_bps = 0). Idempotent and authority-only.",
        "admin function",
        "Create the config-owned wXMR fee treasury for a deployment that was",
        "initialized before the fee feature existed (initialize cannot be re-run).",
        "Idempotent - a no-op if the treasury already exists.",
        "admin function",
        "Set the withdrawal fee in basis points (0 = disabled, 10_000 = 100%)."
      ],
      "discriminator": [
        2,
        161,
        245,
        141,
        111,
        32,
        39,
        198
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "config"
          ]
        }
      ],
      "args": [
        {
          "name": "feeBps",
          "type": "u16"
        }
      ]
    },
    {
      "name": "setFeeOverride",
      "docs": [
        "admin function",
        "Set the shared deposit and withdrawal fee for a wallet (0 = free).",
        "Only the config authority may update this override."
      ],
      "discriminator": [
        238,
        6,
        44,
        194,
        50,
        78,
        93,
        3
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "feeOverride",
          "docs": [
            "Per-user fee override PDA. Created on first set, updated thereafter."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  102,
                  101,
                  101,
                  95,
                  111,
                  118,
                  101,
                  114,
                  114,
                  105,
                  100,
                  101
                ]
              },
              {
                "kind": "arg",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "user",
          "type": "pubkey"
        },
        {
          "name": "feeBps",
          "type": "u16"
        }
      ]
    },
    {
      "name": "updateTokenMetadata",
      "docs": [
        "admin function"
      ],
      "discriminator": [
        243,
        6,
        8,
        23,
        126,
        181,
        251,
        158
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "wxmrMint",
          "relations": [
            "config"
          ]
        },
        {
          "name": "metadata",
          "writable": true
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "tokenMetadataProgram",
          "address": "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
        }
      ],
      "args": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "symbol",
          "type": "string"
        },
        {
          "name": "uri",
          "type": "string"
        }
      ]
    },
    {
      "name": "writeHeartbeatPage",
      "docs": [
        "Write the inactive heartbeat bank. The published bank remains readable",
        "until every page of the next snapshot has finalized."
      ],
      "discriminator": [
        124,
        86,
        231,
        62,
        86,
        5,
        18,
        223
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "heartbeat",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  101,
                  97,
                  114,
                  116,
                  98,
                  101,
                  97,
                  116
                ]
              }
            ]
          }
        },
        {
          "name": "page",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "generation",
          "type": "u64"
        },
        {
          "name": "index",
          "type": "u16"
        },
        {
          "name": "data",
          "type": "bytes"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "auditRecord",
      "discriminator": [
        23,
        133,
        250,
        12,
        85,
        60,
        64,
        139
      ]
    },
    {
      "name": "bridgeConfig",
      "discriminator": [
        40,
        206,
        51,
        233,
        246,
        40,
        178,
        85
      ]
    },
    {
      "name": "depositRecord",
      "discriminator": [
        83,
        232,
        10,
        31,
        251,
        49,
        189,
        167
      ]
    },
    {
      "name": "feeOverride",
      "discriminator": [
        45,
        33,
        41,
        248,
        253,
        236,
        239,
        85
      ]
    },
    {
      "name": "heartbeat",
      "discriminator": [
        106,
        180,
        216,
        51,
        176,
        116,
        67,
        49
      ]
    },
    {
      "name": "heartbeatPage",
      "discriminator": [
        70,
        201,
        105,
        27,
        224,
        122,
        51,
        249
      ]
    },
    {
      "name": "userWithdrawalState",
      "discriminator": [
        206,
        93,
        63,
        106,
        34,
        146,
        231,
        230
      ]
    },
    {
      "name": "withdrawalRecord",
      "discriminator": [
        88,
        59,
        154,
        202,
        216,
        210,
        211,
        237
      ]
    }
  ],
  "events": [
    {
      "name": "auditRecordCreatedEvent",
      "discriminator": [
        240,
        13,
        164,
        165,
        151,
        62,
        2,
        162
      ]
    },
    {
      "name": "depositAccountClosedEvent",
      "discriminator": [
        61,
        150,
        159,
        160,
        136,
        66,
        119,
        96
      ]
    },
    {
      "name": "depositAccountCreatedEvent",
      "discriminator": [
        179,
        110,
        80,
        76,
        96,
        188,
        243,
        68
      ]
    },
    {
      "name": "depositAddressAssignedEvent",
      "discriminator": [
        157,
        192,
        51,
        141,
        167,
        184,
        6,
        248
      ]
    },
    {
      "name": "depositFeeCollectedEvent",
      "discriminator": [
        211,
        108,
        249,
        60,
        245,
        167,
        166,
        236
      ]
    },
    {
      "name": "depositMintedEvent",
      "discriminator": [
        187,
        199,
        161,
        126,
        73,
        247,
        28,
        44
      ]
    },
    {
      "name": "feeBpsUpdatedEvent",
      "discriminator": [
        76,
        157,
        212,
        224,
        3,
        54,
        39,
        55
      ]
    },
    {
      "name": "feeOverrideRemovedEvent",
      "discriminator": [
        127,
        181,
        64,
        26,
        35,
        3,
        131,
        172
      ]
    },
    {
      "name": "feeOverrideSetEvent",
      "discriminator": [
        3,
        104,
        73,
        239,
        148,
        127,
        209,
        34
      ]
    },
    {
      "name": "withdrawCompletedEvent",
      "discriminator": [
        192,
        162,
        40,
        197,
        83,
        94,
        198,
        66
      ]
    },
    {
      "name": "withdrawRecoveryPublishedEvent",
      "discriminator": [
        1,
        12,
        134,
        117,
        201,
        171,
        65,
        220
      ]
    },
    {
      "name": "withdrawRequestedEvent",
      "discriminator": [
        21,
        86,
        249,
        76,
        80,
        238,
        207,
        154
      ]
    },
    {
      "name": "withdrawRevertedEvent",
      "discriminator": [
        41,
        94,
        186,
        33,
        56,
        24,
        133,
        80
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "invalidXmrAddress",
      "msg": "Invalid XMR address: must be a well-formed Monero address (base58 decode, matching Keccak-256 checksum, mainnet network tag, and valid ed25519 keys)"
    },
    {
      "code": 6001,
      "name": "invalidAmount",
      "msg": "Invalid amount"
    },
    {
      "code": 6002,
      "name": "invalidMint",
      "msg": "Invalid mint"
    },
    {
      "code": 6003,
      "name": "invalidOwner",
      "msg": "Invalid owner"
    },
    {
      "code": 6004,
      "name": "invalidRecipient",
      "msg": "Invalid recipient"
    },
    {
      "code": 6005,
      "name": "invalidTokenAccount",
      "msg": "Invalid token account - must be the correct ATA"
    },
    {
      "code": 6006,
      "name": "depositNotPending",
      "msg": "Deposit account is not in pending status"
    },
    {
      "code": 6007,
      "name": "depositNotActive",
      "msg": "Deposit account is not active"
    },
    {
      "code": 6008,
      "name": "addressAlreadyAssigned",
      "msg": "Deposit address already assigned"
    },
    {
      "code": 6009,
      "name": "depositTooSmall",
      "msg": "Deposit amount too small (minimum 0.01 XMR)"
    },
    {
      "code": 6010,
      "name": "withdrawalNotPending",
      "msg": "Withdrawal is not in pending status"
    },
    {
      "code": 6011,
      "name": "withdrawalNotSending",
      "msg": "Withdrawal must be in Sending status before completion"
    },
    {
      "code": 6012,
      "name": "withdrawalCannotBeReverted",
      "msg": "Withdrawal cannot be reverted - already marked as sending (XMR may have been sent)"
    },
    {
      "code": 6013,
      "name": "withdrawalTooSmall",
      "msg": "Withdrawal amount too small (minimum 0.1 XMR)"
    },
    {
      "code": 6014,
      "name": "statisticsOverflow",
      "msg": "Overflow in statistics calculation"
    },
    {
      "code": 6015,
      "name": "invalidFeeBps",
      "msg": "Invalid fee: basis points must be <= 10000 (100%)"
    },
    {
      "code": 6016,
      "name": "invalidConfigAccount",
      "msg": "Invalid config account for migration"
    },
    {
      "code": 6017,
      "name": "nonceNotIncreasing",
      "msg": "Withdrawal nonce must be greater than the user\\'s last nonce"
    },
    {
      "code": 6018,
      "name": "withdrawalCancellationTooEarly",
      "msg": "Withdrawal must be Pending for at least five minutes before the owner can cancel"
    },
    {
      "code": 6019,
      "name": "mintTotalMismatch",
      "msg": "Mint cumulative total changed; this step has already executed or requires reconciliation"
    },
    {
      "code": 6020,
      "name": "mintGenerationMismatch",
      "msg": "Mint deposit address changed; refusing a different deposit generation"
    }
  ],
  "types": [
    {
      "name": "auditRecord",
      "docs": [
        "Audit record for epoch consolidation proof",
        "Contains all consolidation tx proofs and unconfirmed balance info in one record",
        "Data field is dynamically sized - account can be extended with extend_audit_data"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "epoch",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          },
          {
            "name": "circulatingSupply",
            "type": "u64"
          },
          {
            "name": "spendableBalance",
            "type": "u64"
          },
          {
            "name": "unconfirmedBalance",
            "type": "u64"
          },
          {
            "name": "data",
            "type": "string"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "auditRecordCreatedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "epoch",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          },
          {
            "name": "circulatingSupply",
            "type": "u64"
          },
          {
            "name": "spendableBalance",
            "type": "u64"
          },
          {
            "name": "unconfirmedBalance",
            "type": "u64"
          },
          {
            "name": "dataLen",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "bridgeConfig",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "wxmrMint",
            "type": "pubkey"
          },
          {
            "name": "totalDeposits",
            "type": "u64"
          },
          {
            "name": "totalWithdrawals",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "feeBps",
            "docs": [
              "Withdrawal fee in basis points (0 = disabled). Fee is collected in wXMR.",
              "NOTE: kept LAST so the account can be grown in place via realloc + zero-fill",
              "(migrate_config) for configs created before this field existed."
            ],
            "type": "u16"
          }
        ]
      }
    },
    {
      "name": "depositAccountClosedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "depositPda",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "totalDeposited",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "depositAccountCreatedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "depositPda",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "depositAddressAssignedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "depositPda",
            "type": "pubkey"
          },
          {
            "name": "xmrAddress",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "depositFeeCollectedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "depositPda",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "fee",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "depositMintedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "depositPda",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "totalDeposited",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "depositRecord",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "xmrDepositAddress",
            "type": "string"
          },
          {
            "name": "totalDeposited",
            "type": "u64"
          },
          {
            "name": "status",
            "type": {
              "defined": {
                "name": "depositStatus"
              }
            }
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "createdAt",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "depositStatus",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "pending"
          },
          {
            "name": "active"
          },
          {
            "name": "closed"
          }
        ]
      }
    },
    {
      "name": "feeBpsUpdatedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "oldFeeBps",
            "type": "u16"
          },
          {
            "name": "newFeeBps",
            "type": "u16"
          }
        ]
      }
    },
    {
      "name": "feeOverride",
      "docs": [
        "Admin-managed fee for both deposits and withdrawals (0 = free).",
        "Only the config authority may set or remove this override."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "feeBps",
            "type": "u16"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "feeOverrideRemovedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "feeOverrideSetEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "feeBps",
            "type": "u16"
          }
        ]
      }
    },
    {
      "name": "heartbeat",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "generation",
            "type": "u64"
          },
          {
            "name": "updatedAt",
            "type": "i64"
          },
          {
            "name": "pageCount",
            "type": "u16"
          },
          {
            "name": "digest",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "heartbeatPage",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "generation",
            "type": "u64"
          },
          {
            "name": "index",
            "type": "u16"
          },
          {
            "name": "data",
            "type": "bytes"
          }
        ]
      }
    },
    {
      "name": "userWithdrawalState",
      "docs": [
        "Per-user withdrawal nonce watermark. A WithdrawalRecord PDA is seeded by",
        "(user, nonce) and closed on completion, so without this a user could",
        "re-initialize a finished withdrawal's address by re-using its nonce. Nonces",
        "must strictly increase per user, which makes every withdrawal address unique",
        "for all time. Created on the user's first request or legacy cancellation",
        "and never closed. Watermarks seeded by earlier program versions are retained."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "lastNonce",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "withdrawCompletedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "withdrawalPda",
            "type": "pubkey"
          },
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "xmrAddress",
            "type": "string"
          },
          {
            "name": "xmrTxHash",
            "type": "string"
          },
          {
            "name": "xmrTxKey",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "withdrawRecoveryPublishedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "withdrawalPda",
            "type": "pubkey"
          },
          {
            "name": "nonce",
            "type": "u64"
          },
          {
            "name": "createdAt",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "withdrawRequestedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "withdrawalPda",
            "type": "pubkey"
          },
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "nonce",
            "type": "u64"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "fee",
            "type": "u64"
          },
          {
            "name": "xmrAddress",
            "type": "string"
          },
          {
            "name": "exactOut",
            "type": "bool"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "withdrawRevertedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "withdrawalPda",
            "type": "pubkey"
          },
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "fee",
            "type": "u64"
          },
          {
            "name": "reason",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "withdrawalRecord",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "nonce",
            "type": "u64"
          },
          {
            "name": "amount",
            "docs": [
              "Net amount (piconero) to be sent as XMR. Equals the burned wXMR (amount requested minus fee)."
            ],
            "type": "u64"
          },
          {
            "name": "xmrAddress",
            "type": "string"
          },
          {
            "name": "exactOut",
            "type": "bool"
          },
          {
            "name": "status",
            "type": {
              "defined": {
                "name": "withdrawalStatus"
              }
            }
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "createdAt",
            "type": "i64"
          },
          {
            "name": "fee",
            "docs": [
              "wXMR fee transferred to the treasury at request time (0 if fee disabled)."
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "withdrawalStatus",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "pending"
          },
          {
            "name": "sending"
          },
          {
            "name": "completed"
          },
          {
            "name": "pendingWithoutProof"
          },
          {
            "name": "sendingWithoutProof"
          }
        ]
      }
    }
  ],
  "constants": [
    {
      "name": "depositFeeBps",
      "type": "u16",
      "value": "10"
    }
  ]
};
