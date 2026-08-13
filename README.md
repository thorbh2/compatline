# CompatLine

Know what breaks before the new version ships.

CompatLine is a GenLayer Bradbury application for API change compatibility and migration decisions. It gives API maintainers, protocol integrators, and SDK teams a concrete workflow to compare a proposed change against public compatibility rules and consumer scenarios before declaring a release safe or breaking. The client reads its register from the deployed intelligent contract; it does not ship sample records or substitute static outcomes when a contract read fails.

## Live architecture

| Layer | Implementation |
| --- | --- |
| Live app | [compatline-api.vercel.app](https://compatline-api.vercel.app) |
| Network | GenLayer Bradbury, chain `4221` |
| Contract | [`0xa387eD6F0Fa62769A2F66864b6454861BA6f57Fc`](https://explorer-bradbury.genlayer.com/address/0xa387eD6F0Fa62769A2F66864b6454861BA6f57Fc) |
| Reasoning | validator-local `gl.nondet.web.get` with render fallback, `gl.nondet.exec_prompt`, custom consensus |
| Settlement | operator permissions, challenges, appeals, blocked finalization, audit log, reputation |
| Wallet UX | RainbowKit + wagmi on Bradbury |
| Interface | version conveyor, CSS version conveyor and diff, Font Awesome prepared icon assets |

## Product workflow

1. Create a api with a public primary source.
2. Attach compatibility rule and change set records.
3. Lock the evidence set and invoke GenLayer web reasoning.
4. Open the review window, then resolve challenges and appeals.
5. Finalize only when no filing remains pending.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Connect an EVM browser wallet through RainbowKit and switch to GenLayer Bradbury when prompted.

## Verification

```bash
npm run typecheck
npm run build
npm test
npm run test:network
```

See [CONTRACT_SPEC.md](./CONTRACT_SPEC.md), [DESIGN.md](./DESIGN.md), [SECURITY.md](./SECURITY.md), and [public/assets/ASSET_SOURCES.md](./public/assets/ASSET_SOURCES.md).
