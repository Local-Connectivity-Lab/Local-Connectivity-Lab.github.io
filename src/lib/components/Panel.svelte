<script lang="ts">
    let { children, type = undefined } = $props();

    let cssClass = $derived(
        type === "plain" ? "panel panel-plain" : "panel"
    );
</script>

<div class={cssClass}>
    {@render children()}
</div>

<style>
    .panel {
        padding: 1em 2em;
        border-radius: 1em;
        background-color: var(--color-panel);

        @media screen and (width >= 1024px) {
            padding: 2em 3em;
        }
    }

    .panel-plain {
        background-color: var(--color-panel-plain);
    }
</style>