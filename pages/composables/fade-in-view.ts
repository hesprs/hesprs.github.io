import { useMotion } from '@vueuse/motion';
import type { MotionVariants } from '@vueuse/motion';
import type { Directive } from 'vue';

type FadeOptions = {
	threshold?: number; // 0.4 = 40% visible
	rootMargin?: string;
	once?: boolean;
	delay?: number;
	duration?: number;
};

const observers = new WeakMap<
	HTMLElement,
	{ observer: IntersectionObserver; motion: ReturnType<typeof useMotion> }
>();

const vFadeInView: Directive<HTMLElement, FadeOptions | undefined> = {
	mounted(el, binding) {
		const {
			threshold = 0.4,
			rootMargin = '0px',
			once = true,
			delay = 0,
			duration = 500,
		} = binding.value ?? {};

		// "visible"/"visibleOnce" are reserved: useMotion wires its own threshold-0 observer for them
		const variants: MotionVariants<string> = {
			initial: { opacity: 0, y: 24 },
			shown: { opacity: 1, transition: { delay, duration, ease: 'easeOut' }, y: 0 },
		};

		const motion = useMotion(el, variants);
		motion.variant.value = 'initial';

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
					motion.variant.value = 'shown';
					if (once) observer.unobserve(el);
				} else if (!once) motion.variant.value = 'initial';
			},
			{ rootMargin, threshold: [threshold] },
		);

		observer.observe(el);
		observers.set(el, { motion, observer });
	},

	unmounted(el) {
		observers.get(el)?.observer.disconnect();
		observers.delete(el);
	},
};

export default vFadeInView;
