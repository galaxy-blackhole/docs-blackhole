---
layout: home

hero:
  name: Galaxy Blackhole
  text: An agent harness you can take apart
  tagline: A terminal UI, a browser GUI and a desktop app on one plugin runtime — every capability a swappable component, every turn a session log you can read back.
  image:
    src: /logo.svg
    alt: Galaxy Blackhole
  actions:
    - theme: brand
      text: Install
      link: /guide/install
    - theme: alt
      text: Architecture
      link: /guide/architecture
    - theme: alt
      text: Command reference
      link: /cli/commands

features:
  - title: One model, no token meter
    details: Blackhole Auto is included with Galaxy Blackhole and is not billed per token or capped by a plan tier. Point the same harness at Claude, ChatGPT, Gemini or your own gateway whenever you want a different model.
  - title: Everything is a plugin
    details: The model adapter, the tool registry, the session store and the agent loop itself are plugins mounted from configuration. Swap a provider without touching the tools the model sees.
  - title: The log is the product
    details: Every session is an append-only event log. History is derived from it, not stored beside it, so resume, fork, export and replay all read the same source of truth.
  - title: Bundles, not lock-in
    details: A bundle ships a layer of configuration and the code it mounts. Nine ship in the box, each switchable from the GUI, and a third-party one installs from an index you choose.
---

## What ships

<div class="gb-cards">
  <div class="gb-card">
    <h3><a href="/guide/architecture">The harness</a></h3>
    <p>A Node runtime that assembles a plugin tree from a profile, runs the agent loop over an append-only session log, and exposes everything through a typed service registry.</p>
  </div>
  <div class="gb-card">
    <h3><a href="/cli/commands">blackhole CLI and TUI</a></h3>
    <p>One task, an interactive terminal UI, a sequential flow runner, skills, memory, MCP servers and the web GUI.</p>
  </div>
  <div class="gb-card">
    <h3><a href="/models/blackhole-auto">Model layer</a></h3>
    <p>Blackhole Auto out of the box, plus any OpenAI-compatible, Anthropic or Gemini endpoint you add, all behind one provider registry.</p>
  </div>
  <div class="gb-card">
    <h3><a href="/plugins/">Plugin system</a></h3>
    <p>Official and experimental bundles, a switchboard that turns each one on, and a Discover tab for indexes you add yourself.</p>
  </div>
</div>

## Install and run

```sh
npm i -g @galaxy-stack/blackhole-cli
blackhole chat                        # interactive terminal UI
blackhole run "add a health endpoint" # one task, one final result
blackhole web                         # browser GUI
```

The desktop app ships the same harness with a native shell; download it from
[the releases page](https://github.com/galaxy-blackhole/blackhole-desktop/releases).

## Where to read next

- [Install](/guide/install) covers both the npm package and the desktop download.
- [Architecture](/guide/architecture) explains profiles, bundles, capability seams and the session log.
- [Settings](/settings/general) walks through every switch in the settings dialog, one row at a time.
