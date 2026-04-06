## Database Migrations

```bash
  pnpm migration:generate <migration-name>
```

## Debug

1. Start app in debug mode;
```bash
  pnpm run debug
```
2. Tap in chrome tab `chrome://inspect`;
3. Check `Discover network targets` and config ports. See ports in `package.json`  `start:debug` script;
4. Click `inspect` to open `Dev Tools`.

