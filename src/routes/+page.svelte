<script>
    import {
        ArrowRight,
        Gamepad2,
        Brain,
        Trophy,
        Image as ImageIcon,
    } from "lucide-svelte";
</script>

<div class="flex flex-col items-center w-full bg-background min-h-screen">
    <!-- Hero -->
    <section
        class="w-full py-24 md:py-32 border-b border-border relative overflow-hidden"
    >
        <!-- Background Pattern -->
        <div
            class="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"
        >
            <div
                class="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"
            ></div>
        </div>

        <div class="container mx-auto px-4 text-center">
            <h1
                class="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 animate-in slide-in-from-bottom-5 fade-in duration-700"
            >
                <span
                    class="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent"
                    >邏輯拼圖大師</span
                >
            </h1>

            <p
                class="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-in slide-in-from-bottom-5 fade-in duration-700 delay-150"
            >
                透過數字線索，解開隱藏的像素藝術。<br class="hidden md:block" />
                挑戰你的邏輯思維，從入門到精通！
            </p>

            <div
                class="flex flex-col sm:flex-row gap-4 justify-center animate-in zoom-in-50 fade-in duration-700 delay-300"
            >
                <a
                    href="/games"
                    class="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-105 hover:bg-primary/90 active:scale-95"
                >
                    <Gamepad2 class="mr-2 h-5 w-5" />
                    立即開始遊戲
                </a>
                <a
                    href="#how-to-play"
                    class="inline-flex h-12 items-center justify-center rounded-full border border-input bg-background px-8 text-base font-medium text-foreground shadow-sm transition-all hover:bg-accent hover:text-accent-foreground active:scale-95"
                >
                    如何遊玩？
                </a>
            </div>
        </div>
    </section>

    <!-- How to Play Section -->
    <section id="how-to-play" class="w-full py-24 bg-muted/30">
        <div class="container mx-auto px-4 max-w-5xl">
            <div class="text-center mb-16 space-y-4">
                <h2
                    class="text-3xl md:text-4xl font-bold tracking-tight text-foreground"
                >
                    如何遊玩 Nonogram?
                </h2>
                <p class="text-lg text-muted-foreground">
                    只需三個步驟，輕鬆掌握遊戲規則
                </p>
            </div>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Step 1 -->
                <div
                    class="group relative bg-card text-card-foreground p-8 rounded-2xl border border-border hover:shadow-xl transition-all hover:-translate-y-1 duration-300"
                >
                    <div
                        class="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-lg"
                    >
                        1
                    </div>
                    <div
                        class="mb-6 p-3 bg-primary/10 w-fit rounded-xl text-primary"
                    >
                        <Brain size={32} />
                    </div>
                    <h3 class="text-xl font-bold mb-3">基本規則</h3>
                    <p class="text-muted-foreground leading-relaxed">
                        根據網格旁的數字線索，將格子<span
                            class="font-medium text-foreground">塗黑</span
                        >
                        or
                        <span class="font-medium text-foreground">留白</span>。
                        每行每列的數字代表連續填滿的長度。
                    </p>
                </div>

                <!-- Step 2 -->
                <div
                    class="group relative bg-card text-card-foreground p-8 rounded-2xl border border-border hover:shadow-xl transition-all hover:-translate-y-1 duration-300"
                >
                    <div
                        class="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-lg"
                    >
                        2
                    </div>
                    <div
                        class="mb-6 p-3 bg-primary/10 w-fit rounded-xl text-primary"
                    >
                        <div class="font-mono font-bold text-xl">3 1</div>
                    </div>
                    <h3 class="text-xl font-bold mb-3">數字的意義</h3>
                    <div class="space-y-4">
                        <p class="text-muted-foreground">
                            <strong>"3 1"</strong> 表示：
                        </p>
                        <ul class="space-y-2 text-sm text-muted-foreground">
                            <li class="flex items-center gap-2">
                                <span
                                    class="w-1.5 h-1.5 rounded-full bg-primary"
                                ></span>
                                <span>3 個連續格子</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span
                                    class="w-1.5 h-1.5 rounded-full bg-primary"
                                ></span>
                                <span>1 個獨立格子</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <span
                                    class="w-1.5 h-1.5 rounded-full bg-muted-foreground"
                                ></span>
                                <span>中間至少留空一格</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Step 3 -->
                <div
                    class="group relative bg-card text-card-foreground p-8 rounded-2xl border border-border hover:shadow-xl transition-all hover:-translate-y-1 duration-300"
                >
                    <div
                        class="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-lg"
                    >
                        3
                    </div>
                    <div
                        class="mb-6 p-3 bg-primary/10 w-fit rounded-xl text-primary"
                    >
                        <ImageIcon size={32} />
                    </div>
                    <h3 class="text-xl font-bold mb-3">完成拼圖</h3>
                    <p class="text-muted-foreground leading-relaxed">
                        這是一個純邏輯遊戲，不需要猜測。
                        當所有線索都滿足時，一幅隱藏的<span
                            class="text-foreground font-medium">像素畫</span
                        >就會浮現出來！
                    </p>
                </div>
            </div>

            <div class="mt-16 text-center">
                <a
                    href="/games"
                    class="inline-flex h-14 items-center justify-center rounded-full bg-slate-900 px-10 text-lg font-medium text-white shadow-xl transition-all hover:scale-105 hover:bg-slate-800 active:scale-95 group dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
                >
                    <span>明白了，開始挑戰！</span>
                    <ArrowRight
                        class="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                    />
                </a>
            </div>
        </div>
    </section>
</div>
