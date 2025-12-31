<script lang="ts">
    import Board from "$lib/components/game/Board.svelte";
    import ArrowLeft from "lucide-svelte/icons/arrow-left";
    import RefreshCcw from "lucide-svelte/icons/refresh-ccw";
    import X from "lucide-svelte/icons/x";

    let { data } = $props();

    let uniqueKey = $state(0);

    function restart() {
        uniqueKey += 1;
    }
</script>

<div
    class="container mx-auto px-4 py-8 flex flex-col items-center min-h-[calc(100vh-8rem)]"
>
    <!-- Navigation & Title -->
    <div
        class="w-full max-w-3xl flex items-center justify-between mb-8 animate-in slide-in-from-top-4 fade-in duration-500"
    >
        <a
            href="/games"
            class="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
            <ArrowLeft size={18} class="mr-1" />
            <span class="hidden sm:inline">列表</span>
        </a>

        <div class="flex flex-col items-center">
            <h1 class="text-2xl font-bold text-foreground">
                {data.level.name}
            </h1>
            <span class="text-xs text-muted-foreground font-mono"
                >{data.level.width}x{data.level.height}</span
            >
        </div>

        <button
            onclick={restart}
            class="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent hover:text-accent-foreground rounded-md"
            aria-label="Restart Level"
        >
            <RefreshCcw size={18} />
            <span class="hidden sm:inline">重置</span>
        </button>
    </div>

    <!-- Board Area -->
    <div class="flex-1 flex flex-col items-center justify-center w-full">
        {#key uniqueKey}
            <div class="animate-in zoom-in-95 fade-in duration-500">
                <Board level={data.level} />
            </div>
        {/key}
    </div>

    <!-- Controls Legend -->
    <div
        class="mt-12 flex items-center gap-8 p-4 bg-muted/50 rounded-xl border border-border text-sm text-foreground/80 animate-in slide-in-from-bottom-4 fade-in duration-700"
    >
        <div class="flex items-center gap-3">
            <div
                class="w-8 h-8 border border-border bg-foreground rounded shadow-sm"
            ></div>
            <span>左鍵：填色 (Fill)</span>
        </div>
        <div class="hidden h-8 w-[1px] bg-border sm:block"></div>
        <div class="flex items-center gap-3">
            <div
                class="w-8 h-8 border border-border bg-background flex items-center justify-center text-muted-foreground rounded shadow-sm"
            >
                <X size={20} />
            </div>
            <span>右鍵：標記 (Mark)</span>
        </div>
    </div>
</div>
