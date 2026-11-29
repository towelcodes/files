<script lang="ts">
    import { LogIn, X } from "@lucide/svelte";
    import { page } from "$app/state";
    import Button from "$lib/Button.svelte";
    const error = page.error;
    console.log(error);
</script>

<div class="flex items-center justify-center w-full h-full">
    <div class="bg-ctp-crust rounded px-8 py-4 relative min-w-xl">
        <img src="/shinji.png" alt="" class="absolute w-64 right-0 -top-48 -z-10" />
        <h1 class="font-display text-ctp-maroon text-7xl absolute -top-10" style="-webkit-text-stroke: 2px var(--color-ctp-crust)">
            {error?.message.toLowerCase()}
        </h1>
        <div class="flex flex-col">
            <div class="grow flex items-center justify-center py-12">
                <div class="rounded-full bg-ctp-mantle px-4 py-4">
                    <X class="w-16 h-16 text-ctp-maroon" />
                </div>
            </div>
        </div>

        <div class="font-sans text-center max-w-lg">
            {#if error?.friendly_message}
                {error.friendly_message}
            {:else}
                The file at this address may have been deleted or your link may have
                expired.
            {/if}

            {#if error?.message=="Unauthorized"}
                {#snippet login()}
                    <LogIn />
                {/snippet}
                <a href="/auth" class="no-underline">
                    <Button classes="mx-auto mt-4 bg-linear-to-tr from-ctp-green to-ctp-teal border-ctp-green" icon={login}>
                        Log in
                    </Button>
                </a>
            {/if}
        </div>

        <div
            class="my-6 rounded-sm bg-ctp-surface0 font-mono px-2 text-center w-min text-nowrap mx-auto text-ctp-subtext0"
        >
            {page.status}
            {error?.message}
        </div>
    </div>
</div>
