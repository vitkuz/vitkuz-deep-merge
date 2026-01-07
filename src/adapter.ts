import { Context, DeepMergeConfig, Logger } from './types';
import { createClient } from './client';
import { deepMerge } from './operations/deep-merge';

export const createAdapter = (config: DeepMergeConfig = {}, logger?: Logger) => {
    const client = createClient(config);
    const context: Context = { client, logger };

    return {
        deepMerge: deepMerge(context),
    };
};
