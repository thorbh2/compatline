import deployment from '../../deployment.json';

export const project = {
  id: "63-compatline",
  name: "CompatLine",
  product: "API change compatibility and migration decision",
  audience: "API maintainers, protocol integrators, and SDK teams",
  pain: "compare a proposed change against public compatibility rules and consumer scenarios before declaring a release safe or breaking",
  kicker: "Compatibility control",
  headline: "Know what breaks before the new version ships.",
  intro: "Compare a locked API baseline with proposed changes, consumer evidence, migration duties, challenges, and the release decision.",
  metric: "consumer safety",
  action: "Register API",
  icon: "fa-code-compare",
  primaryKind: "api",
  primaryTitle: "API or protocol",
  extraLabel: "Baseline version",
  createMethod: "register_api",
  childA: "compatibility rule",
  childB: "change set",
  routes: ["apis","baseline","changes","consumers","release"],
  statuses: ["BASELINED","CHANGE_PROPOSED","ANALYZING","REVIEWED","CHALLENGE_WINDOW","RELEASED","ARCHIVED"],
  outcomes: ["pending","compatible","breaking","migration_required"],
  sourceUrl: "https://semver.org/",
  sourceLabel: "Semantic Versioning specification",
  layout: "version-conveyor",
  palette: ["#fff9e8","#191919","#f0b400","#006d77"],
} as const;

export const contractState = {
  network: 'GenLayer Bradbury',
  chainId: deployment.chainId,
  status: 'deployed',
  address: deployment.contractAddress,
  deployTxHash: deployment.deployTxHash,
  explorerUrl: deployment.contractExplorer,
};
