import { SortResult, SortStep } from './algorithms';

function pushStep(steps: SortStep[], array: number[], comparing: number[] = [], swapping: number[] = [], sorted: number[] = []) {
  steps.push({
    array: [...array],
    comparing: [...comparing],
    swapping: [...swapping],
    sorted: [...sorted],
  });
}

export function bubbleSort(arr: number[]): SortResult {
  const array = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();
  
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      comparisons++;
      pushStep(steps, array, [j, j + 1], []);
      if (array[j] > array[j + 1]) {
        swaps++;
        pushStep(steps, array, [], [j, j + 1]);
        const temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;
        pushStep(steps, array, [], [j, j + 1]);
      }
    }
  }
  const t1 = performance.now();
  
  return { steps, comparisons, swaps, executionTime: t1 - t0, sortedArray: array };
}

export function quickSort(arr: number[]): SortResult {
  const array = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  function partition(low: number, high: number): number {
    const pivot = array[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      comparisons++;
      pushStep(steps, array, [j, high]);
      if (array[j] < pivot) {
        i++;
        swaps++;
        pushStep(steps, array, [], [i, j]);
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
        pushStep(steps, array, [], [i, j]);
      }
    }
    swaps++;
    pushStep(steps, array, [], [i + 1, high]);
    const temp = array[i + 1];
    array[i + 1] = array[high];
    array[high] = temp;
    pushStep(steps, array, [], [i + 1, high]);
    return i + 1;
  }

  function sort(low: number, high: number) {
    if (low < high) {
      const pi = partition(low, high);
      sort(low, pi - 1);
      sort(pi + 1, high);
    }
  }

  sort(0, array.length - 1);
  const t1 = performance.now();
  return { steps, comparisons, swaps, executionTime: t1 - t0, sortedArray: array };
}

export function mergeSort(arr: number[]): SortResult {
  const array = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0; // Array writes
  const t0 = performance.now();

  function merge(l: number, m: number, r: number) {
    const n1 = m - l + 1;
    const n2 = r - m;
    const L = new Array(n1);
    const R = new Array(n2);

    for (let i = 0; i < n1; i++) L[i] = array[l + i];
    for (let j = 0; j < n2; j++) R[j] = array[m + 1 + j];

    let i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
      comparisons++;
      pushStep(steps, array, [l + i, m + 1 + j]);
      if (L[i] <= R[j]) {
        array[k] = L[i];
        i++;
      } else {
        array[k] = R[j];
        j++;
      }
      swaps++; // writing back to array
      pushStep(steps, array, [], [k]);
      k++;
    }

    while (i < n1) {
      array[k] = L[i];
      swaps++;
      pushStep(steps, array, [], [k]);
      i++;
      k++;
    }

    while (j < n2) {
      array[k] = R[j];
      swaps++;
      pushStep(steps, array, [], [k]);
      j++;
      k++;
    }
  }

  function sort(l: number, r: number) {
    if (l >= r) return;
    const m = l + Math.floor((r - l) / 2);
    sort(l, m);
    sort(m + 1, r);
    merge(l, m, r);
  }

  sort(0, array.length - 1);
  const t1 = performance.now();
  return { steps, comparisons, swaps, executionTime: t1 - t0, sortedArray: array };
}

export function heapSort(arr: number[]): SortResult {
  const array = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  function heapify(n: number, i: number) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;

    if (l < n) {
      comparisons++;
      pushStep(steps, array, [l, largest]);
      if (array[l] > array[largest]) largest = l;
    }

    if (r < n) {
      comparisons++;
      pushStep(steps, array, [r, largest]);
      if (array[r] > array[largest]) largest = r;
    }

    if (largest !== i) {
      swaps++;
      pushStep(steps, array, [], [i, largest]);
      const swap = array[i];
      array[i] = array[largest];
      array[largest] = swap;
      pushStep(steps, array, [], [i, largest]);

      heapify(n, largest);
    }
  }

  const n = array.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    swaps++;
    pushStep(steps, array, [], [0, i]);
    const temp = array[0];
    array[0] = array[i];
    array[i] = temp;
    pushStep(steps, array, [], [0, i]);

    heapify(i, 0);
  }

  const t1 = performance.now();
  return { steps, comparisons, swaps, executionTime: t1 - t0, sortedArray: array };
}

export function countingSort(arr: number[]): SortResult {
  const array = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  if (array.length === 0) return { steps, comparisons, swaps, executionTime: 0, sortedArray: array };

  let max = array[0];
  let min = array[0];
  for (let i = 1; i < array.length; i++) {
    comparisons++;
    pushStep(steps, array, [i]);
    if (array[i] > max) max = array[i];
    if (array[i] < min) min = array[i];
  }

  const count = new Array(max - min + 1).fill(0);
  for (let i = 0; i < array.length; i++) {
    count[array[i] - min]++;
    pushStep(steps, array, [i]);
  }

  for (let i = 1; i < count.length; i++) {
    count[i] += count[i - 1];
  }

  const output = new Array(array.length);
  for (let i = array.length - 1; i >= 0; i--) {
    output[count[array[i] - min] - 1] = array[i];
    count[array[i] - min]--;
  }

  for (let i = 0; i < array.length; i++) {
    array[i] = output[i];
    swaps++;
    pushStep(steps, array, [], [i]);
  }

  const t1 = performance.now();
  return { steps, comparisons, swaps, executionTime: t1 - t0, sortedArray: array };
}

export function radixSort(arr: number[]): SortResult {
  const array = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  if (array.length === 0) return { steps, comparisons, swaps, executionTime: 0, sortedArray: array };

  let max = array[0];
  for (let i = 1; i < array.length; i++) {
    comparisons++;
    pushStep(steps, array, [i]);
    if (array[i] > max) max = array[i];
  }

  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    const output = new Array(array.length);
    const count = new Array(10).fill(0);

    for (let i = 0; i < array.length; i++) {
      count[Math.floor(array[i] / exp) % 10]++;
      pushStep(steps, array, [i]);
    }

    for (let i = 1; i < 10; i++) {
      count[i] += count[i - 1];
    }

    for (let i = array.length - 1; i >= 0; i--) {
      output[count[Math.floor(array[i] / exp) % 10] - 1] = array[i];
      count[Math.floor(array[i] / exp) % 10]--;
    }

    for (let i = 0; i < array.length; i++) {
      array[i] = output[i];
      swaps++;
      pushStep(steps, array, [], [i]);
    }
  }

  const t1 = performance.now();
  return { steps, comparisons, swaps, executionTime: t1 - t0, sortedArray: array };
}

export function bucketSort(arr: number[]): SortResult {
  const array = [...arr];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  if (array.length === 0) return { steps, comparisons, swaps, executionTime: 0, sortedArray: array };

  let min = array[0];
  let max = array[0];
  for (let i = 1; i < array.length; i++) {
    comparisons++;
    if (array[i] < min) min = array[i];
    if (array[i] > max) max = array[i];
    pushStep(steps, array, [i]);
  }

  const bucketCount = Math.floor(Math.sqrt(array.length));
  const buckets: number[][] = Array.from({ length: bucketCount }, () => []);

  const range = (max - min + 1) / bucketCount;

  for (let i = 0; i < array.length; i++) {
    const bucketIndex = Math.floor((array[i] - min) / range);
    if (bucketIndex === bucketCount) {
       buckets[bucketCount - 1].push(array[i]);
    } else {
       buckets[bucketIndex].push(array[i]);
    }
    pushStep(steps, array, [i]);
  }

  let currentIndex = 0;
  for (let i = 0; i < buckets.length; i++) {
    const bucket = buckets[i];
    // insertion sort the bucket
    for (let j = 1; j < bucket.length; j++) {
      let key = bucket[j];
      let k = j - 1;
      while (k >= 0 && bucket[k] > key) {
        comparisons++;
        bucket[k + 1] = bucket[k];
        swaps++;
         k--;
      }
      bucket[k + 1] = key;
    }
    
    // write back to array
    for (let j = 0; j < bucket.length; j++) {
       array[currentIndex] = bucket[j];
       swaps++;
       pushStep(steps, array, [], [currentIndex]);
       currentIndex++;
    }
  }

  const t1 = performance.now();
  return { steps, comparisons, swaps, executionTime: t1 - t0, sortedArray: array };
}

export const executeAlgorithm = (algorithm: string, data: number[]): SortResult => {
  switch (algorithm) {
    case 'mergeSort': return mergeSort(data);
    case 'quickSort': return quickSort(data);
    case 'heapSort': return heapSort(data);
    case 'countingSort': return countingSort(data);
    case 'radixSort': return radixSort(data);
    case 'bucketSort': return bucketSort(data);
    default: return mergeSort(data);
  }
};
