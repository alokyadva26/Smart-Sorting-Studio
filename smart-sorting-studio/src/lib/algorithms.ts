export interface SortStep {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
}

export interface AlgorithmComplexity {
  best: string;
  avg: string;
  worst: string;
  space: string;
}

export interface SortMetrics {
  comparisons: number;
  swaps: number;
  executionTime: number; // in ms
}

export interface SortResult extends SortMetrics {
  steps: SortStep[];
  sortedArray: number[];
}

export const ALGORITHM_INFO: Record<string, {name: string; complexity: AlgorithmComplexity; description: string; stable: boolean}> = {
  mergeSort: {
    name: 'Merge Sort',
    description: 'A divide-and-conquer algorithm that divides the array into halves, recursively sorts them, and then merges the sorted halves.',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    stable: true,
  },
  quickSort: {
    name: 'Quick Sort',
    description: 'A divide-and-conquer algorithm that picks an element as a pivot and partitions the given array around the picked pivot.',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
    stable: false,
  },
  heapSort: {
    name: 'Heap Sort',
    description: 'A comparison-based sorting algorithm that uses a binary heap data structure to build a max-heap and extract the maximum element.',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    stable: false,
  },
  countingSort: {
    name: 'Counting Sort',
    description: 'An integer sorting algorithm that operates by counting the number of objects that possess distinct key values.',
    complexity: { best: 'O(n + k)', avg: 'O(n + k)', worst: 'O(n + k)', space: 'O(k)' },
    stable: true,
  },
  radixSort: {
    name: 'Radix Sort',
    description: 'A non-comparative sorting algorithm that sorts data with integer keys by grouping keys by the individual digits which share the same significant position.',
    complexity: { best: 'O(nk)', avg: 'O(nk)', worst: 'O(nk)', space: 'O(n + k)' },
    stable: true,
  },
  bucketSort: {
    name: 'Bucket Sort',
    description: 'A sorting algorithm that works by distributing the elements of an array into a number of buckets, which are then sorted individually.',
    complexity: { best: 'O(n + k)', avg: 'O(n + k)', worst: 'O(n²)', space: 'O(n + k)' },
    stable: true,
  }
};
