<script lang="ts">
    import { cn } from "$lib/utils";
    import type { CellState } from "$lib/game/engine";
    import X from "lucide-svelte/icons/x";

    let {
        state = "EMPTY",
        onClick,
        onRightClick,
        size = 30,
    }: {
        state: CellState;
        onClick: () => void;
        onRightClick: (e: MouseEvent) => void;
        size?: number;
    } = $props();
</script>

<button
    class={cn(
        "flex aspect-square items-center justify-center border border-input bg-background transition-all duration-150 focus:outline-hidden sm:hover:bg-accent/50",
        state === "FILL" && "bg-primary sm:hover:bg-primary/90 border-primary",
        state === "CROSS" && "bg-background text-muted-foreground",
    )}
    style="width: {size}px; height: {size}px;"
    onclick={onClick}
    oncontextmenu={(e) => {
        e.preventDefault();
        onRightClick(e);
    }}
    aria-label="Game cell"
>
    {#if state === "CROSS"}
        <X class="h-4/5 w-4/5 animate-in zoom-in-50 duration-200" />
    {/if}
    {#if state === "FILL"}
        <div
            class="h-full w-full animate-in zoom-in-75 duration-200 bg-primary"
        ></div>
    {/if}
</button>
