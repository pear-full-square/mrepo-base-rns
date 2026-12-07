# leave

Takes a peer out of the swarm's lookup db, asked of the master.

## Signature

`leave(exec, { args })`: requested as `rns/leave . <unique URI>` at the
master.

## Arguments

1. The peer's unique URI. Required.

## Returns

`{ left }`: its unique URI; `null` when it was not registered.

## Errors

- `missing argument: peer`.
- The master itself: `the master does not leave`.
- Asked of a peer that is not the master: `not the master`.
