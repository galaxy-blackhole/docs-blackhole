# Settings: Agent presets

A preset is a composition: a set of tools, a system prompt contribution and a skill set, bundled
under a name. Every session runs under one, and the choice is written into the session header
because resuming must restore the same capability set.

![The Agent presets tab](/shots/settings-preset.png)

## What a preset decides

| Dimension | Effect |
| --- | --- |
| Tools | Which tools the model sees at all — a tool not in the preset is invisible |
| System prompt | The framing and standing instructions |
| Skills | Which skills can be discovered and loaded |
| Default model | Which route and model a new session starts with |

A tool absent from the preset is not merely hidden; the model cannot call it.

## Where the shipped presets come from

The base bundle mounts a default preset. The web profile narrows it. Additional presets arrive with
bundles — the creator-oriented one, for example, brings a preset that exposes the plugin market
tools.

## Why it is stored per session

Resume replays a log. If the capability set differed from when the log was written, the replay would
not be the same conversation. Storing `agentPreset` in the header makes that mismatch impossible
rather than merely unlikely.

For the same reason, a preset cannot be changed mid-session: a new session is the honest way to
switch.

## Session plugins versus global plugins

Presets are why the [Plugins inventory](/settings/plugins) has two sections. Anything a preset
contributes appears under **Session plugins** for that preset; everything else is global. Switch the
preset selector there to see how the session list changes.

## Turning the list down

If you only ever use one preset, **Show coding view** on [General](/settings/general) can be turned
off to hide the full preset list from the composer. The presets still exist; the picker just stops
offering them.
