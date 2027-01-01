/**
 * Why: `pnpm dev`: the web app and the API together. The API takes the first free port from 8787 and the web app is
 * told which, so worktrees running side by side never talk to each other's API. Vite finds its own free port.
 * PORT and API_URL still win when set.
 */
import { spawn } from "node:child_process";
import { createServer } from "node:net";

const isFree = (port: number, host?: string) =>
  new Promise<boolean>((resolve) => {
    const probe = createServer();
    probe.once("error", (error: NodeJS.ErrnoException) =>
      // No IPv6 on this machine: nothing can hold the port there.
      resolve(error.code === "EAFNOSUPPORT" || error.code === "EADDRNOTAVAIL"),
    );
    probe.listen(port, host, () => probe.close(() => resolve(true)));
  });

/** Free on every address the API may bind: loopback without Google sign-in, all of them with it. */
const freePort = async (from: number) => {
  for (let port = from; port < from + 100; port++)
    if ((await isFree(port, "127.0.0.1")) && (await isFree(port, "::")))
      return port;
  throw new Error(`no free port from ${from}`);
};

const port = process.env.PORT || String(await freePort(8787));
const windows = process.platform === "win32";
const child = spawn(
  "pnpm --parallel --filter @wrpg/web --filter @wrpg/api run dev",
  {
    // A shell, because pnpm is a .cmd file on Windows.
    shell: true,
    // A process group of its own, so that stopping this script stops both servers, however it is stopped.
    detached: !windows,
    stdio: ["ignore", "inherit", "inherit"],
    env: {
      ...process.env,
      PORT: port,
      API_URL: process.env.API_URL || `http://localhost:${port}`,
    },
  },
);
const stop = () => {
  if (!child.pid) return;
  try {
    process.kill(windows ? child.pid : -child.pid, "SIGTERM");
  } catch {
    // Already gone.
  }
};
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const)
  process.on(signal, stop);
child.on("exit", (code) => process.exit(code ?? 0));
