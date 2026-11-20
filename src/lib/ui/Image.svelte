<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		name?: ValidImage;
		box?: boolean;
		sizes?: string;
		small?: boolean;
		alt?: string;
		fallback?: import('svelte').Snippet;
	}

	let {
		name = 'dataportal',
		box = false,
		sizes = '',
		small = false,
		alt = '',
		fallback
	}: Props = $props();
	let img: any = $state();

	onMount(async () => {
		img = (await import(`#lib/__generated__/img/${name}.js`)).default;
	});
</script>

{#if img !== undefined}
	<picture>
		{#each img.sources as source}
			{@const srcset = source.srcset}
			<source
				srcset={small ? srcset[srcset.length - 1] : source.srcset[0]}
				{sizes}
				type={source.type}
			/>
		{/each}
		<img src={img.small} width={img.width} height={img.height} {alt} class:box />
	</picture>
{/if}

{#if !img}
	{@render fallback?.()}
{/if}

<style lang="scss">
	.box {
		@include box;
	}
	img {
		width: 100%;
		height: auto;
	}
</style>
