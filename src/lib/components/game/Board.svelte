<script lang="ts">
    import {
        generateClues,
        checkCompletion,
        type Level,
        type CellState,
    } from "$lib/game/engine";
    import Cell from "./Cell.svelte";
    import { cn } from "$lib/utils";
    // Removed confetti for simplicity

    let { level, onWin }: { level: Level; onWin?: () => void } = $props();

    // Game State
    let grid = $state<CellState[][]>([]);
    let isComplete = $state(false);

    // Initialize grid when level changes
    $effect(() => {
        grid = Array(level.height)
            .fill(null)
            .map(() => Array(level.width).fill("EMPTY"));
        isComplete = false;
    });

    let clues = $derived(generateClues(level.solution));

    function onCellClick(x: number, y: number, isRight: boolean) {
        if (isComplete) return;

        const current = grid[y][x];
        let next: CellState = "EMPTY";

        /* 
           Interaction Cycle:
           Left Click: EMPTY -> FILL -> EMPTY
           Right Click: EMPTY -> CROSS -> EMPTY
           If clicking FILL with Right -> CROSS? No, usually separate.
           Let's keep it simple:
           Left: Toggle Fill (Clear if CROSS)
           Right: Toggle Cross (Clear if FILL)
        */

        if (isRight) {
            if (current === "CROSS") next = "EMPTY";
            else next = "CROSS";
        } else {
            if (current === "FILL") next = "EMPTY";
            else next = "FILL";
        }

        // Direct mutation with runes is fine for arrays if using state proxies,
        // but nested array mutation needs care.
        // Svelte 5 proxies arrays so `grid[y][x] = next` should trigger updates.
        grid[y][x] = next;

        // Check win
        if (checkCompletion(grid, level.solution)) {
            isComplete = true;
            onWin?.();
        }
    }
</script>

<div class="flex flex-col items-center justify-center p-4">
    <div
        class="grid bg-card shadow-xl rounded-lg overflow-hidden border border-border select-none"
        style="grid-template-columns: auto 1fr; grid-template-rows: auto 1fr;"
    >
        <!-- Top Left Corner (Empty, or logo) -->
        <div class="border-b border-r border-border bg-muted/30"></div>

        <!-- Top Clues (Columns) -->
        <div class="flex border-b border-border bg-muted/30">
            {#each clues.cols as col, x}
                <div
                    class="flex flex-col justify-end items-center gap-1 py-2 border-r border-border last:border-0 w-[40px] text-sm font-bold text-foreground"
                >
                    {#each col as num}
                        <span>{num}</span>
                    {/each}
                </div>
            {/each}
        </div>

        <!-- Left Clues (Rows) -->
        <div class="flex flex-col border-r border-border bg-muted/30">
            {#each clues.rows as row, y}
                <div
                    class="flex justify-end items-center gap-2 px-2 h-[40px] text-sm font-bold text-foreground"
                >
                    {#each row as num}
                        <span>{num}</span>
                    {/each}
                </div>
            {/each}
        </div>

        <!-- The Grid -->
        <div
            class="grid bg-muted gap-[1px] border-muted"
            style="grid-template-columns: repeat({level.width}, 1fr);"
        >
            {#each grid as row, y}
                {#each row as cell, x}
                    <Cell
                        state={cell}
                        size={40}
                        onClick={() => onCellClick(x, y, false)}
                        onRightClick={() => onCellClick(x, y, true)}
                    />
                {/each}
            {/each}
        </div>
    </div>

    {#if isComplete}
        <div class="mt-8 animate-in fade-in slide-in-from-bottom-4">
            <div class="text-2xl font-bold text-primary mb-2 text-center">
                完成! 🎉
            </div>
            <!-- Start visual reward or next button external logic handles it -->
        </div>
    {/if}
</div>
