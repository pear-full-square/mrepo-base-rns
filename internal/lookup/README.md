# lookup

Folds a swarm's lookup db from its records: the peers registered, each with its state.

## Signature

- `fold(records, peers)`: the records applied in order, onto the peers
  so far (a `Map` by unique URI, empty when none is given).
- `apply(peers, record)`: one record.
- `view(peers)`: the peers as a list, the master first, then by URI.

## Returns

A peer: `{ uri, role, key, where: { machine, folder }, by, registered,
state, since }`.

## Design

The records, a topic's values:

| record | the peer then |
|---|---|
| `{ op: 'register', uri, role, key, where, by }` | there, `registered`; the master `active` |
| `{ op: 'active', uri }` | `active`, since the record |
| `{ op: 'quiet', uri, since }` | `quiet`, since its lease ran out |
| `{ op: 'leave', uri }` | gone |

A record about a peer that is not there changes nothing.

## Also exported

- `STATES`: `registered`, `active`, `quiet`.
