<script lang="ts">
	import viewport from '#lib/viewport.ts';
	import Icon from './icons/Icon.svelte';
	import { fly } from 'svelte/transition';

	type options = {
		light?: boolean;
	};

	interface ReferenceOptions {
		mobile?: options;
		desktop?: options;
	}

	// props
	interface Props {
		reference: Reference;
		options?: ReferenceOptions;
	}

	let { reference, options = {} }: Props = $props();

	// states
	let itemHasBeenInView = $state(false);

	// variables
	let { links, text } = $derived(reference);
	let { mobile, desktop } = $derived(options);

	// methods
	const handleClick = (link: string) => {
		window.location.href = link;
	};

	const handleEnter = () => {
		itemHasBeenInView = true;
	};
</script>

<div class="reference">
	{#if text}
		<p>{text}</p>
	{/if}
	<div class="wrapper" use:viewport={{ unobserveAfterEnter: true }} onenter={() => handleEnter()}>
		{#each links as link, i}
			<div>
				{#if itemHasBeenInView}
					<!-- svelte-ignore a11y_click_events_have_key_events -->
					<div
						class="link"
						class:mobile_light={mobile?.light}
						class:desktop_light={desktop?.light}
						onclick={() => handleClick(link.href)}
						in:fly={{ x: -1000, duration: i * 500 }}
					>
						<a href={link.href}>{link.text || link.href}</a>
						{#if !link.icon && link.type === 'external'}
							<Icon name="external" size="xs" />
						{/if}
						{#if link.icon}
							<Icon name={link.icon.name} size="sm" />
						{/if}
					</div>
				{/if}
			</div>
		{/each}
	</div>
</div>

<style lang="scss">
	.reference {
		width: 100%;
	}
	p {
		margin-bottom: 1rem;
	}
	.wrapper {
		display: grid;
		grid-template-rows: repeat(auto-fit, minmax(3.5rem, 1fr));
		gap: 1rem;

		> div {
			height: 3.5rem;
		}
	}
	.link {
		@include box;
		cursor: pointer;
		background-color: $clr-bg-0;
		display: flex;
		align-items: center;
		padding: 1rem;
		justify-content: space-between;
		transition: all 0.2s;

		&:hover {
			transform: scale(1.02);
			background-color: $clr-bg-1;
		}
		&:active {
			transform: scale(1.03);
			background-color: #2f313d;
		}

		&.mobile_light {
			background-color: $clr-bg-1;
			&:hover {
				background-color: $clr-bg-2;
			}
			&:active {
				background-color: $clr-comment;
			}
		}
	}
	a {
		margin-left: 0.25rem;
	}

	@media screen and (min-width: $media-sm) {
		.link {
			background-color: $clr-bg-0;
			&.desktop_light {
				background-color: $clr-bg-1;
				&:hover {
					background-color: $clr-bg-2;
				}
				&:active {
					background-color: $clr-comment;
				}
			}
		}
	}
</style>
