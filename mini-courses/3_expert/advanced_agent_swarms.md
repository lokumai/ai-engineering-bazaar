# Advanced Agent Swarms

*(Placeholder module: a short overview for now, full lesson content is coming soon.)*

Many agents working in parallel on one large goal. Advanced Multi-Agent covers a few agents with set
roles; this module covers what changes when there are many workers and no single manager can follow them all.

**Topics this module will cover**:
- What a swarm is here: many parallel workers, not the Network design that Multi-Agent Systems also calls a swarm
- Three designs side by side: message board, metaharness and dynamic workflows
- Message board against agent teams: updates that every worker can read, or messages sent to one teammate next to a shared task list
- A swarm as a way to scale context, not only compute
- How workers share what they find: messages, shared memory, shared and separate workspaces
- The swarm harness: what runs the workers and keeps them organised
- When a single agent is the better choice: token cost, duplicated work and conflicting versions

**References to start from**:
- [Studying Swarm Architectures](https://www.letta.com/blog/studying-swarm-architectures/): Letta compares the message board, metaharness and dynamic workflow designs on long engineering tasks
- [Swarm Harnesses](https://www.letta.com/blog/swarm-harness/): Letta on the harness that runs a swarm
- [Decentralized Agent Swarms: How Do Agents Communicate and Coordinate?](https://arxiv.org/abs/2612.31265): an independent study of when a swarm beats one agent, where the way the work is organised often matters more than how much the agents talk
