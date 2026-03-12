# TypeScript Merge Project

## Algorithm & Complexity
Complexity approach to achieve optimal performance:
* **Time Complexity:** O(N) - The algorithm iterates through the total number of elements across all three arrays linearly.
* **Space Complexity:** O(N) - A new array is allocated to store the final merged result.

## Structure
* `src/merge.ts` - Contains the core merging logic.
* `tests/merge.test.ts` - Contains Jest unit tests covering standard cases, negative numbers, duplicates, and empty arrays.

## Setup Dependencies
**Node.js have to be installed**
- Clone the repository: git clone https://github.com/Almons65/ts_merge.git
- cd ts_merge
- install the required dependencies: npm install --save-dev typescript jest ts-jest @types/jest
- npm test
