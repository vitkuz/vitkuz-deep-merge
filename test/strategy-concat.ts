import { createAdapter } from '../src/adapter';

const run = async () => {
    console.log('Testing deep merge (Strategy: concat)...');

    const adapter = createAdapter({ arrayMergeStrategy: 'concat' });

    const target = {
        a: 1,
        b: {
            c: 2,
            d: [1, 2],
        },
    };

    const source = {
        b: {
            c: 3,
            d: [2, 3],
            e: 4,
        },
        f: 5,
    };

    const result = adapter.deepMerge(target, source);

    console.log('Result:', JSON.stringify(result, null, 2));

    const expected = {
        a: 1,
        b: {
            c: 3,
            d: [1, 2, 2, 3], // Concatenated
            e: 4,
        },
        f: 5,
    };

    if (JSON.stringify(result) === JSON.stringify(expected)) {
        console.log('Test Passed!');
    } else {
        console.error('Test Failed!');
        console.error('Expected:', JSON.stringify(expected, null, 2));
        process.exit(1);
    }
};

run().catch(console.error);
