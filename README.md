# Night Raven

![Night Raven in the Claude desktop app, with example content](assets/preview.png)

A dark look for the Claude desktop app: near-black surfaces, a `#31c8e0` cyan accent, frosted panels, and a raven in flight in the top-right corner, rim-lit in cyan. The raven glides gently, its rim light pulses, and the glow around it breathes. Dark mode only. The animation stops when the system's reduced-motion setting is on.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install night-raven --marketplace pavlovicjosip/night-raven
```

Answer `y` to add the marketplace, then pick a scope (user is first).

From a shell:

```
claude plugin install night-raven --marketplace pavlovicjosip/night-raven
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `pavlovicjosip/night-raven`, then **Add plugin**.

Only one theme shows at a time, so turn off any other theme plugin first.

## Tweaks

- **Readability:** raise the glass `opacity` (0.8) in `hooks/register.tsx`.
- **Backdrop:** the scene is the SVG string in `hooks/scene.ts`.

## License

MIT. See [LICENSE](LICENSE).
