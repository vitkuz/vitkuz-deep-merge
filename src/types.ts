export interface Logger {
    debug: (message: string, context?: Record<string, any>) => void;
    info: (message: string, context?: Record<string, any>) => void;
    warn: (message: string, context?: Record<string, any>) => void;
    error: (message: string, context?: Record<string, any>) => void;
}

export type ArrayMergeStrategy = 'overwrite' | 'concat' | 'unique';

export interface DeepMergeConfig {
    arrayMergeStrategy?: ArrayMergeStrategy;
}

export interface DeepMergeClient {
    config: DeepMergeConfig;
}

export interface Context {
    client: DeepMergeClient;
    logger?: Logger;
}
