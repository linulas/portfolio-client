<script lang="ts">
	import type { ValidIconSize } from '../icons/Icon.svelte';
	interface Props {
		size?: ValidIconSize;
	}

	let { size = 'lg' }: Props = $props();
</script>

<div class={`lds-ripple size-${size}`}>
	<div></div>
	<div></div>
</div>
