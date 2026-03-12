import { merge } from '../src/merge';

describe('merge function', () => {
    it('should correctly merge three populated arrays', () => {
        const col1 = [1, 3, 5]; 
        const col2 = [2, 4, 6]; 
        const col3 = [9, 8, 7]; g

        const result = merge(col1, col2, col3);
        expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    it('should handle arrays with varying lengths', () => {
        const col1 = [1, 10];
        const col2 = [2, 3, 4, 5];
        const col3 = [9, 8, 7, 6];

        const result = merge(col1, col2, col3);
        expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    it('should handle empty arrays', () => {
        const col1: number[] = [];
        const col2: number[] = [1, 2];
        const col3: number[] = [4, 3];

        const result = merge(col1, col2, col3);
        expect(result).toEqual([1, 2, 3, 4]);
    });

    it('should handle arrays with negative numbers and duplicates', () => {
        const col1 = [-5, 0, 0, 2];
        const col2 = [-2, 1, 2];
        const col3 = [5, 2, -1]; 

        const result = merge(col1, col2, col3);
        expect(result).toEqual([-5, -2, -1, 0, 0, 1, 2, 2, 2, 5]);
    });

    it('should return an empty array if all inputs are empty', () => {
        expect(merge([], [], [])).toEqual([]);
    });
});