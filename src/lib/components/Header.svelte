<script lang="ts">
    import Gamepad2 from "lucide-svelte/icons/gamepad-2";
    import { page } from "$app/stores";
</script>

<header
    class="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md"
>
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
        <a
            href="/"
            class="font-bold text-xl flex items-center gap-2 transition-opacity hover:opacity-80"
        >
            <div class="p-1.5 bg-primary rounded-md text-primary-foreground">
                <Gamepad2 size={20} />
            </div>
            <span
                class="bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent hidden sm:block"
            >
                Nonogram 教學
            </span>
        </a>

        <nav
            class="flex items-center gap-6 text-sm font-medium text-muted-foreground"
        >
            <a href="/games" class="transition-colors hover:text-foreground">
                遊戲
            </a>
            <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                class="transition-colors hover:text-foreground hidden sm:block"
            >
                GitHub
            </a>
        </nav>
    </div>
</header>
