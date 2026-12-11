# Settings: About

The last tab, and the plainest one: no controls, only identification.

![The About tab](/shots/settings-about.png)

## What it lists

| Field | Value |
| --- | --- |
| Product | Galaxy Blackhole |
| Author | Bùi Trọng Hiếu |
| Email | kevinbui210191@gmail.com |
| License | MIT |
| Website | https://galaxy-blackhole.vercel.app/ |
| Contact | A Zalo QR code, embedded as a data URI so it needs no network | 

The footer reads **Powered by Galaxy Blackhole**.

## What it does not show

Two dictionary keys exist that the component never renders — a tagline and a version string. The
version is shown on [General](/settings/general) instead, in its own row. Worth knowing if you go
looking for them in the locale files.

## Reading the version

For build and support questions the useful version is the one on General, not the harness version
printed by `blackhole --version`. They move independently: the CLI updates on its own schedule and
the harness underneath it has its own.

```sh
blackhole --version      # CLI
blackhole harness status # harness, and where it came from
```
