import { Context } from '../types';
import { isObject } from '../utils';
import { ArrayMergeStrat } from '../consts';

export const deepMerge =
    (ctx: Context) =>
        (target: any, source: any): any => {
            const { client, logger } = ctx;
            const { arrayMergeStrategy } = client.config;

            if (logger) {
                logger.debug('Merging objects', { target, source });
            }

            if (!isObject(target) || !isObject(source)) {
                return source;
            }

            const output = { ...target };

            Object.keys(source).forEach((key) => {
                const targetValue = output[key];
                const sourceValue = source[key];

                if (Array.isArray(targetValue) && Array.isArray(sourceValue)) {
                    if (arrayMergeStrategy === ArrayMergeStrat.CONCAT) {
                        output[key] = targetValue.concat(sourceValue);
                    } else if (arrayMergeStrategy === ArrayMergeStrat.UNIQUE) {
                        output[key] = Array.from(new Set(targetValue.concat(sourceValue)));
                    } else {
                        // Default 'overwrite'
                        output[key] = sourceValue;
                    }
                } else if (isObject(targetValue) && isObject(sourceValue)) {
                    // Recursive call
                    output[key] = deepMerge(ctx)(targetValue, sourceValue);
                } else {
                    output[key] = sourceValue;
                }
            });

            return output;
        };
