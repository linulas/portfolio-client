<script lang="ts">
	interface Props {
		href?: string;
		children?: import('svelte').Snippet;
	}

	let { href = '', children }: Props = $props();
</script>

<a {href} class="button">
	{@render children?.()}
</a>

<style lang="scss">
	@import './buttonBase.scss';

	a {
		display: inline-block;
		text-decoration: none;
	}
</style>
