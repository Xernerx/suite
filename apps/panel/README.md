<!-- @format -->

# Xernerx Panel (`panel.xernerx.com`)

Always-on Next.js 16 multi-server Docker hosting control plane for **Xernerx Studios**, natively integrated into **Xernerx Suite** on port `4014`.

- **Always-Online Control Plane:** Runs on Vercel alongside Suite SSO and MongoDB so the dashboard stays reachable even when individual VPS nodes are offline.
- **Multi-Server Orchestration:** Connect any number of standalone Wings Docker WebSocket daemons (`one-dummi`, `two-dummi`, `three-dummi`, etc.), assign projects to specific servers, deploy Docker images / Git repositories / Compose stacks, edit files live, stream container logs, and launch interactive terminals or VS Code / Cursor Remote-SSH sessions.
