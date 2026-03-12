function mergeTwoAscending(arr1: number[], arr2: number[]): number[] {
    const result: number[] = [];
    let i = 0;
    let j = 0;

    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] <= arr2[j]) {
            result.push(arr1[i++]);
        } else {
            result.push(arr2[j++]);
        }
    }

    while (i < arr1.length) result.push(arr1[i++]);
    while (j < arr2.length) result.push(arr2[j++]);

    return result;
}


export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
    const merged1And2 = mergeTwoAscending(collection_1, collection_2);
    const finalResult: number[] = [];
    let i = 0; 
    let k = collection_3.length - 1; 

    while (i < merged1And2.length && k >= 0) {
        if (merged1And2[i] <= collection_3[k]) {
            finalResult.push(merged1And2[i++]);
        } else {
            finalResult.push(collection_3[k--]);
        }
    }

    while (i < merged1And2.length) {
        finalResult.push(merged1And2[i++]);
    }
    while (k >= 0) {
        finalResult.push(collection_3[k--]);
    }

    return finalResult;
}