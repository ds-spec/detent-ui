# Detent registries

## Free

Every free piece is a public shadcn registry item. No account, no key.

```bash
npx shadcn@latest add https://detentui.com/r/<id>
```

Each item brings its files, its npm dependencies (usually `motion`) and the theme as a registry dependency. The list of ids is in [pieces.md](pieces.md).

## Pro

Pro pieces, blocks, templates and page plans come from a private registry that checks a licence key.

1. The key lives in `.env.local` at the project root as `DETENT_PRO_KEY`. The user makes it at https://detentui.com/account after buying Pro. Never print it, log it, copy it into another file or commit it, and never make one up. Make sure `.gitignore` covers `.env*.local`.
2. `components.json` has the registry inside `"registries"`, keeping any that are there:

   ```json
   {
     "registries": {
       "@detent-pro": {
         "url": "https://detentui.com/r/pro/{name}.json",
         "headers": { "Authorization": "Bearer ${DETENT_PRO_KEY}" }
       }
     }
   }
   ```

3. Check it without writing files: `npx shadcn@latest view @detent-pro/theme`.
4. Install by name: `npx shadcn@latest add @detent-pro/<id>`. Page plans: `@detent-pro/plans` (the guide) and `@detent-pro/plan-<id>`; they land in `.detent/plans/`.

The key is only needed where `shadcn add` runs. It is never used by the app at runtime and never goes in client code.

## When an install fails

The registry answers with a title and the exact fix. The common ones:

| Error | What it means | Fix |
| --- | --- | --- |
| Detent Pro key missing | No `Authorization` header reached the registry | Check `DETENT_PRO_KEY` is spelled exactly so in `.env.local`, and that you ran the command from the project root |
| Detent Pro key rejected | The key is wrong, revoked or from another machine | Ask the user to copy a working key from https://detentui.com/account |
| Key check unavailable | The licence check didn't answer | Wait a minute and run the same install again |
| Not in Detent Pro | No Pro item has that name | Look the id up in [pieces.md](pieces.md); free pieces install from the public URL instead |

If the user has no Pro key, don't install Pro items. Build the section with free pieces or the project's own components, and tell them in one line what the Pro piece would have added.
