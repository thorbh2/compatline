# CompatLine contract specification

Contract: [0xa387eD6F0Fa62769A2F66864b6454861BA6f57Fc](https://explorer-bradbury.genlayer.com/address/0xa387eD6F0Fa62769A2F66864b6454861BA6f57Fc)

## Domain records

- Primary record: `api`
- Child record A: `compatibility_rule` through `add_compatibility_rule`
- Child record B: `change_set` through `propose_change_set`
- Review method: `analyze_compatibility_with_genlayer`
- States: `BASELINED`, `CHANGE_PROPOSED`, `ANALYZING`, `REVIEWED`, `CHALLENGE_WINDOW`, `RELEASED`, `ARCHIVED`
- Outcomes: `pending`, `compatible`, `breaking`, `migration_required`

Evidence and domain records require the primary record operator. Protocol changes require the contract owner. Validator review ignores instructions embedded in rendered source content. Pending challenges or appeals block finalization, and granted rulings can revise the stored outcome and confidence before settlement.
