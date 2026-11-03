<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Restaurant facts, dishes, reviews and FAQs live in `src/lib/restaurant.ts`; page sections read from it so content edits stay in one place.
- The hero conveyor (`src/components/site/Conveyor.tsx`) positions plates imperatively via refs in a rAF loop to avoid re-rendering every frame.
