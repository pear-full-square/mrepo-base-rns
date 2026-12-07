// lookup: a swarm's lookup db folded from its records (README.md beside it).
// The records, a topic's values, in order:
//   { op: 'register', uri, role, key, where: { machine, folder }, by }
//   { op: 'active', uri }            its lease renewed after none, or the first time
//   { op: 'quiet', uri, since }      its lease ran out
//   { op: 'leave', uri }             taken out
export const STATES = ['registered', 'active', 'quiet']

// One record applied to the peers so far (a Map by URI): what changed.
export function apply (peers, { value, timestamp = null }) {
  const peer = peers.get(value?.uri)
  switch (value?.op) {
    case 'register':
      // (the master holds no lease: active while it is the master)
      peers.set(value.uri, { uri: value.uri, role: value.role ?? 'peer', key: value.key ?? null, where: value.where ?? null, by: value.by ?? null, registered: timestamp, state: value.role === 'master' ? 'active' : 'registered', since: timestamp })
      break
    case 'active':
      if (peer) peers.set(peer.uri, { ...peer, state: 'active', since: timestamp })
      break
    case 'quiet':
      if (peer) peers.set(peer.uri, { ...peer, state: 'quiet', since: value.since ?? timestamp })
      break
    case 'leave':
      peers.delete(value.uri)
      break
  }
  return peers
}

// The records folded: the peers registered, by URI.
export const fold = (records, peers = new Map()) => records.reduce(apply, peers)

// The peers as they are answered: by URI, the master first.
export const view = peers => [...peers.values()].sort((a, b) => (a.role === b.role ? a.uri.localeCompare(b.uri) : a.role === 'master' ? -1 : 1))
