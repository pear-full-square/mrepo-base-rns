# status

Answers the swarm as this peer's lookup db has it: the peers registered and whether each is active.

## Signature

`status(exec)`: requested as `rns/status`, or `rns` alone, at the peer.

## Returns

`{ running, key, machine, folder, joined, swarm, uri, role, master,
lease, registry: { key, length }, synced, error, peers }`: `key` the
peer's own; `lease` in milliseconds; `synced` when a peer's replica was
last brought up to date, `error` why its last turn failed (a peer only);
`peers` a list, the master first, each `{ uri, role, state, since,
machine }`.

- `state`: `registered` (no lease renewed yet), `active`, `quiet` (its
  lease ran out, `since` when).
- In no swarm: `{ running: true, joined: false, peers: [] }` with its
  key and where it lives.
- Its program not running: `{ running: false, joined: false, peers: [] }`.

## Errors

None of its own: a peer in no swarm and a program not running are
answered, not refused. Behind the peer's service: asked of a peer not
started, the door refuses it.
