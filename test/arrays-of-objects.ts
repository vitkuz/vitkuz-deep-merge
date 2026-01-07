import { createAdapter } from '../src/adapter';

const run = async () => {
    console.log('Testing deep merge with arrays of objects...');

    // Scenario 1: Concat Strategy calling out that objects inside are NOT merged
    console.log('\n--- Scenario 1: Concat Strategy ---');
    const adapterConcat = createAdapter({ arrayMergeStrategy: 'concat' });
    const target1 = { list: [{ id: 1, name: 'one' }] };
    const source1 = {
        list: [
            { id: 1, updated: true },
            { id: 2, name: 'two' },
        ],
    };

    const result1 = adapterConcat.deepMerge(target1, source1);
    console.log('Result (Concat):', JSON.stringify(result1, null, 2));

    const expected1 = {
        list: [
            { id: 1, name: 'one' },
            { id: 1, updated: true },
            { id: 2, name: 'two' },
        ],
    };

    if (JSON.stringify(result1) === JSON.stringify(expected1)) {
        console.log('PASSED: Arrays are concatenated, objects inside are NOT merged.');
    } else {
        console.error('FAILED Scenario 1');
        process.exit(1);
    }

    // Scenario 2: Unique Strategy with Object References
    console.log('\n--- Scenario 2: Unique Strategy (Object References) ---');
    const adapterUnique = createAdapter({ arrayMergeStrategy: 'unique' });
    const sharedObj = { id: 99 };
    const target2 = { list: [sharedObj] };
    const source2 = { list: [sharedObj, { id: 99 }] }; // One same ref, one different ref with same content

    const result2 = adapterUnique.deepMerge(target2, source2);
    console.log('Result (Unique):', JSON.stringify(result2, null, 2));

    // concat: [sharedObj, sharedObj, {id:99}]
    // set: {sharedObj, {id:99}} -> removes the second occurrence of sharedObj

    if (result2.list.length === 2) {
        console.log('PASSED: Duplicates by reference are removed, duplicates by value are kept.');
    } else {
        console.error('FAILED Scenario 2');
        process.exit(1);
    }
};

run().catch(console.error);
