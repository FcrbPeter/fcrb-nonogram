import { error } from '@sveltejs/kit';
import { levels } from '$lib/game/levels';

export const load = ({ params }) => {
    const level = levels.find(l => l.id === params.id);
    if (!level) throw error(404, 'Level not found');
    return { level };
};
