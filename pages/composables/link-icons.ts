import LinkIconsKey from '@/keys';
import { inject } from 'vue';
import type { Props } from '@/ProjectCard.vue';

export default function useLinkIcons(links: Props['linkIcons']) {
	inject(LinkIconsKey, () => {})(links);
}
