# mrepo-base-rns

The mrepo rns protocol: a swarm's lookup db on every peer, who is registered, where each lives, who is active.

Every peer of a swarm runs it. The lookup db is a topic the swarm's
master writes; each peer holds a replica and answers from it. A peer is
registered by the mrepo that created it, asked of the master; it is
active while its own rns renews its lease there, and quiet once the
lease ran out. Offered by `haiccing/base-package-rns`, whose program
is the peer's rns as a process.

## Links

- [external](external/)
- [internal](internal/)
- [test](test/)

## Commands

```
haicc <master> rns/master . swarm-1 15
haicc <peer> rns/join . swarm-1 '<lookup>'
haicc <master> rns/register . '<peer>'
haicc <peer> rns/status
haicc <peer> rns/resolve . swarm-1/peer-2
haicc <master> rns/leave . swarm-1/peer-2
```

## Design

- **One writer**: the master's rns writes the lookup db; a creator asks
  it to register what it created, a peer's rns asks it to renew its
  lease. More masters or creators later: a topic each, the db their
  merged view.
- **Liveness is data**: the master appends a record when a peer turns
  active or quiet, so a peer's replica says who is active as of its last
  turn (`synced`). Leases themselves are held in memory: a master
  started again grants each peer one anew.
- **No connection without purpose**: a peer opens one to renew its
  lease, a third of the lease apart, and one to replicate when the
  master's topic is longer than its replica; each ended at once.
- **A lease is renewed by the key the peer was registered with**: its
  rns' identity, a keypair of its store; another's is refused.
- **On one machine** the route to the master is its socket, in its
  folder (`p2p-process`); the lookup db says each peer's machine and
  folder. The route to another machine is not built.
- **Its side of the mrepo's folder**, `rns/`: its store, its config
  (`peer.json`) and its socket: this machine's, not a layer's. The
  store holds its keys in clear.

## Tests

- `brittle-bare test/*.test.js` (Bare installed): each test by its name in [test/](test/).
