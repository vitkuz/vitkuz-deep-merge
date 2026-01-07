import { DeepMergeClient, DeepMergeConfig } from './types';

export const createClient = (config: DeepMergeConfig = {}): DeepMergeClient => {
    return {
        config: {
            arrayMergeStrategy: config.arrayMergeStrategy || 'overwrite',
            ...config,
        },
    };
};
