# CLAUDE.md

Default rules for Next.js projects. A project's own conventions win where they differ.

## Working rules

- Change only what was asked and what that change needs. No unrelated refactors, renames or reformatting.
- Do not overengineer. Keep simple logic simple.
- Look for an existing component, hook or util before writing a new one.
- Ask before adding a dependency that is not in the stack below.
- Read `package.json` first. Follow the installed versions and the package manager shown by the lockfile.

## Stack

- Next.js (App Router) with TypeScript in strict mode
- Custom UI components. Do not add shadcn/ui or other component libraries
- Zustand for client state
- Custom SVG icons. Do not add lucide-react or other icon libraries
- Zod for validation
- axios for backend requests, through the shared client in `lib/api.ts`
- next-themes for light and dark mode
- read-excel-file for reading Excel files

## Structure

Split code into small, focused files grouped by feature.

```
app/                    # routes only: compose feature components
components/
  ui/                   # own primitives: button.component.tsx
  icons/                # own SVG icons: search.icon.tsx
  shared/               # reused across features
features/
  booking/
    components/         # booking-card.component.tsx
    hooks/              # booking.hook.ts
    actions/            # booking.action.ts
    services/           # booking.service.ts
    stores/             # booking.store.ts
    validations/        # booking.validation.ts
    types/              # booking.type.ts
lib/                    # shared instances and utils: db.ts, auth.ts
```

Keep `app/` in the project root. Do not create a `src/` folder or move files into one. `components/`, `features/` and `lib/` sit beside `app/`.

Create a folder only when there is a file to put in it.

## Naming

- Files: `name.role.ts` or `name.role.tsx`, in kebab-case.
- Keep the required names for Next.js files (`page.tsx`, `layout.tsx`, `route.ts`, `proxy.ts`).
- Components and types: `PascalCase`. Variables and functions: `camelCase`. Constants: `UPPER_SNAKE_CASE`.
- Use descriptive names: `getUpcomingBookings`, not `getData`.
- Booleans start with `is`, `has` or `can`.

## Code style

- Each function does one thing.
- Prefer early returns over nested conditions.
- No `any`. Use `unknown` and narrow it.
- Shared instances are singletons, without a `.singleton` suffix in the file name.
- Comment only to explain why.

## Next.js

- Server Components by default. Add `"use client"` only for state, effects, event handlers or browser APIs, as low in the tree as possible.
- Fetch data in Server Components through a service. Do not fetch in `useEffect` when the server can do it.
- Use Server Actions for mutations. Use Route Handlers for webhooks and external clients.
- Treat every Server Action and Route Handler as public: validate input, then check authentication and authorization.
- Await `params`, `searchParams`, `cookies()` and `headers()`.
- On Next.js 16+, use `proxy.ts`, not `middleware.ts`.
- Use `"use cache"` only if `cacheComponents` is enabled. After a mutation, revalidate the affected data.
- Add `loading.tsx`, `error.tsx` and `not-found.tsx` where the route needs them.
- Use `next/image`, `next/link` and `next/font`.

## State

- Keep state local first. Use Zustand only when distant components share it.
- One small store per feature, with selectors: `useBookingStore((state) => state.selectedDate)`.
- Never read or write a store in Server Components.
- If a store starts from server data, create it per request with a context provider.
- Do not copy server data into a store without a reason.

## UI

- Use an existing component from `components/ui/` before building one. Extend it with variants, not copies.
- Build on native elements (`button`, `input`, `dialog`) so keyboard and focus behavior work.
- Keep visible focus styles. Custom menus and dialogs must work with a keyboard.
- Use theme tokens (CSS variables), not hardcoded colors.
- Mobile first. Cover loading, empty and error states.

## Icons

- One icon per file in `components/icons/`, as a typed React component that accepts SVG props.
- Use a `viewBox` and `currentColor` so size and color come from the parent.
- Set `aria-hidden` on decorative icons.
- If an icon does not exist yet, ask for the SVG or add a clearly named placeholder. Do not install a library.

## Accessibility

- Use semantic HTML, labeled inputs and `aria-label` on icon-only buttons.

## Security

- Never commit `.env` files. Keep `.env.example` current.
- Only non-secret values get the `NEXT_PUBLIC_` prefix.
- Add `import "server-only"` to modules that hold secrets or database access.
- Return only the fields the client needs.

## Before finishing

- Run the project's lint, type check and build scripts.
- Report what changed and anything you could not verify.

## Git commits

- When a task is done and checks pass, commit it, then push the current branch to its remote.
- Commit every change you make, including new, edited, renamed and deleted files. Leave none of your own work uncommitted.
- Run `git status` and `git diff` before committing, and `git status` again after.
- Stage your changes by path, not with `git add .`. Leave changes you did not make, and tell me about them.
- One logical change per commit. Split unrelated changes into separate commits.
- If checks fail and you cannot fix them, do not commit. Tell me what is left uncommitted and why.
- Never commit secrets, `.env` files or build output.
- Do not add `Co-Authored-By`, "Generated with" lines, session links or any other AI attribution.
- If the branch has no upstream, use `git push -u origin <branch>`.
- If a push is rejected or fails, do not force it. Stop and tell me why.
- Do not amend, rebase or force push without asking.

Format (Conventional Commits). Write the message line only, with no description, body or footer. Use a single `git commit -m`:

```
type(scope): short summary
```

- Types: `feat`, `fix`, `refactor`, `perf`, `style`, `test`, `docs`, `build`, `ci`, `chore`
- Scope: the feature, for example `booking`, `auth`
- Summary: imperative, lowercase, no period, 72 characters or fewer
- Breaking change: add `!` after the scope

Examples:

```
feat(booking): add date picker to booking form
fix(auth): redirect to login when session expires
```