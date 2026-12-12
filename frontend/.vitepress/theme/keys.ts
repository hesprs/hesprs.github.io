import type { Props } from '$/ProjectCard.vue';
import type { InjectionKey } from 'vue';

const LinkIconsKey: InjectionKey<(icons: Props['linkIcons']) => void> = Symbol('icons');
export default LinkIconsKey;
