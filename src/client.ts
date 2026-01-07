import { DeepMergeClient, DeepMergeConfig } from './types';
import { ArrayMergeStrat } from './consts';

export const createClient = (config: DeepMergeConfig = {}): DeepMergeClient => {
    return {
        config: {
            arrayMergeStrategy: config.arrayMergeStrategy || ArrayMergeStrat.OVERWRITE,
            ...config,
        },
    };
};
