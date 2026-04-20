# electron-vite-quit-repro

Minimal reproduction of an `electron-vite dev` hang on macOS when `app.quit()` is called after a `preventDefault()`'d `before-quit` handler.

## What the bug is

When launched via `electron-vite dev`, the code in `src/main/index.js` causes Electron main to hang indefinitely after Ctrl-C (SIGINT). The window closes but the process stays parked in AppKit's idle event loop.

The exact same compiled output, launched directly with `electron .`, exits cleanly.

## Reproduce

```
npm install
npm run dev        # → Ctrl-C → HANGS (process must be killed with SIGKILL)
```

## Control — same code exits cleanly without electron-vite

```
npm run direct     # → Ctrl-C → CLEAN EXIT
```

Both commands run the same compiled `out/main/index.js`. The only difference is whether `electron-vite dev` wraps the Electron launch.

## Workaround in user code

Defer the `app.quit()` call by one tick:

```js
setImmediate(() => app.quit())
// or
setTimeout(() => app.quit(), 0)
```

## Environment

- electron-vite: 5.0.0
- Electron: 41.1.0 (also reproduces on 33.4.11 and 40.9.1)
- Vite: 7.0.0
- macOS 15.6.1, arm64
