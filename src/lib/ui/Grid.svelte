<script lang="ts">
	interface Props {
		colSize?: 'sm' | 'md' | 'lg';
		children?: import('svelte').Snippet;
	}

	let { colSize = 'md', children }: Props = $props();
</script>

<div class="grid colSize-{colSize}">
	{@render children?.()}
</div>

<style lang="scss">
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(25rem, 1fr));
		gap: 2rem;
		&.colSize-sm {
			grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		}
		&.colSize-md {
			grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
		}
		&.colSize-lg {
			grid-template-columns: repeat(auto-fit, minmax(25rem, 1fr));
		}
	}
</style>
