<script lang="ts" setup>
import canvas from '@/assets/json-canvas-viewer.canvas';
import {
	Controls,
	JSONCanvasViewerComponent as Viewer,
	Minimap,
	MistouchPreventer,
} from '@json-canvas-viewer/vue';
import { useData } from 'vitepress';
import { ref } from 'vue';

const { isDark } = useData();
const isPrerendering = import.meta.env.SSR;
const count = ref(0);
</script>

<template>
	<Suspense>
		<Viewer
			:options="{ loading: 'lazy', minimapCollapsed: true, preventMistouchAtStart: true }"
			class="canvas-viewer"
			:modules="[Minimap, MistouchPreventer, Controls]"
			:theme="isDark ? 'dark' : 'light'"
			:canvas
			:isPrerendering
		>
			<template #link
				><div class="canvas-mount-demo">
					<div class="header-line">
						Now you can mount your own components (Vue, React, Preact) into the canvas!
					</div>

					<div class="counter-container">
						<button @click="count--" class="counter-btn">-</button>
						<span class="counter-value">{{ count }}</span>
						<button @click="count++" class="counter-btn">+</button>
					</div>
				</div></template
			>
		</Viewer>
	</Suspense>
</template>

<style scoped>
.canvas-mount-demo {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 2rem;
	font-family:
		system-ui,
		-apple-system,
		sans-serif;
	color: var(--vp-c-text-1);
	border-radius: 8px;
	box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
	height: 100%;
	width: 100%;
	margin: auto;
}

.header-line {
	font-size: 0.95rem;
	font-weight: 500;
	text-align: center;
	margin-bottom: 1.5rem;
	padding-bottom: 1rem;
	border-bottom: 2px solid var(--vp-c-text-3);
	width: 100%;
	max-width: 400px;
	line-height: 1.4;
}

.counter-container {
	display: flex;
	align-items: center;
	gap: 1.5rem;
	max-width: 400px;
}

.counter-value {
	font-size: 3rem;
	font-weight: 700;
	min-width: 3ch;
	text-align: center;
	font-variant-numeric: tabular-nums;
	color: var(--vp-c-text-1);
}

.counter-btn {
	background: var(--vp-c-bg-elv);
	border: 1px solid var(--vp-c-border);
	color: var(--vp-c-text-2);
	width: 48px;
	height: 48px;
	border-radius: 50%;
	font-size: 1.5rem;
	cursor: pointer;
	transition: all 0.2s ease;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: var(--vp-shadow-1);
}

.counter-btn:hover {
	background: var(--vp-c-bg-alt);
	transform: translateY(-1px);
}

.counter-btn:active {
	transform: translateY(0);
	background: var(--vp-c-bg);
}
</style>
