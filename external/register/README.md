# register

Registers a peer in the swarm's lookup db, asked of the master by the mrepo that created the peer.

## Signature

`register(exec, { args })`: requested as `rns/register . <peer>` at the
master.

## Arguments

1. The peer, JSON: `{ uri, key, machine, folder, by }`, as the peer's
   `rns/join` answered it; `by` the unique URI of its creator. Required.

## Returns

`{ registered, already, lease }`: its unique URI; whether it was there
already, by the same key; the lease it holds from now, in milliseconds.

## Errors

- `missing argument: peer`; one that is none: `not a peer`.
- Registered already by another key: `registered already, by another
  key` (`rns/leave` first).
- Asked of a peer that is not the master: `not the master`.
