<script lang="ts">
    import { levels } from "$lib/game/levels";

    // Simple completion tracking could be added here later using localStorage
</script>

<div class="container mx-auto px-4 py-12 max-w-5xl">
    <div class="text-center mb-12">
        <h1 class="text-3xl font-bold mb-4 text-foreground">選擇關卡</h1>
        <p class="text-muted-foreground">從簡單到複雜，挑戰你的極限！</p>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        {#each levels as level (level.id)}
            <a
                href="/games/{level.id}"
                class="group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
                <div
                    class="aspect-square bg-muted/30 flex items-center justify-center border-b border-border group-hover:bg-primary/5 transition-colors"
                >
                    <span
                        class="text-4xl font-bold text-muted-foreground/30 group-hover:text-primary/50 transition-colors"
                    >
                        {level.width}x{level.height}
                    </span>
                </div>
                <div class="p-4">
                    <h3
                        class="font-bold text-lg text-foreground group-hover:text-primary transition-colors"
                    >
                        {level.name}
                    </h3>
                    <div class="flex items-center justify-between mt-2">
                        <span
                            class="text-xs font-semibold px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground"
                        >
                            難度: {level.width > 5 ? "中等" : "簡單"}
                        </span>
                        <span class="text-xs text-muted-foreground"
                            >#{level.id}</span
                        >
                    </div>
                </div>
            </a>
        {/each}
    </div>
</div>
