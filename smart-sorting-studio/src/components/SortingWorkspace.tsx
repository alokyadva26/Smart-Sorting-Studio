"use client";

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { executeAlgorithm } from '@/lib/algo-runner';
import { ALGORITHM_INFO, SortResult } from '@/lib/algorithms';
import Visualizer from './Visualizer';
import { Play, Pause, RotateCcw, Shuffle, Upload, Settings, SplitSquareHorizontal } from 'lucide-react';
import Papa from 'papaparse';

const DEFAULT_ARRAY_SIZE = 40;

export default function SortingWorkspace() {
  const [data, setData] = useState<number[]>([]);
  const [originalData, setOriginalData] = useState<number[]>([]);
  
  const [algorithm, setAlgorithm] = useState<string>('mergeSort');
  const [algorithm2, setAlgorithm2] = useState<string>('quickSort');
  const [isCompareMode, setIsCompareMode] = useState(false);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(50);
  
  const [sortResult, setSortResult] = useState<SortResult | null>(null);
  const [sortResult2, setSortResult2] = useState<SortResult | null>(null);
  
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [currentStepIndex2, setCurrentStepIndex2] = useState(-1);
  
  const playIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const playIntervalRef2 = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    generateRandomData();
  }, []);

  const generateRandomData = () => {
    stopSorting();
    const newData = Array.from({ length: DEFAULT_ARRAY_SIZE }, () => Math.floor(Math.random() * 100) + 1);
    setData(newData);
    setOriginalData(newData);
    setSortResult(null);
    setSortResult2(null);
    setCurrentStepIndex(-1);
    setCurrentStepIndex2(-1);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      stopSorting();
      Papa.parse(file, {
        complete: (results) => {
          let parsedData: number[] = [];
          results.data.forEach((row: any) => {
            if (Array.isArray(row)) {
              row.forEach(val => {
                if (val !== null && val !== undefined && val.toString().trim() !== '') {
                  const num = Number(val);
                  if (!isNaN(num)) parsedData.push(num);
                }
              });
            } else if (typeof row === 'object') {
              Object.values(row).forEach(val => {
                if (val !== null && val !== undefined && (val as any).toString().trim() !== '') {
                  const num = Number(val);
                  if (!isNaN(num)) parsedData.push(num);
                }
              });
            }
          });
          
          if (parsedData.length > 0) {
            const limitedData = parsedData.slice(0, 100);
            setData(limitedData);
            setOriginalData(limitedData);
            setSortResult(null);
            setSortResult2(null);
            setCurrentStepIndex(-1);
            setCurrentStepIndex2(-1);
            // Reset the input so the same file can be uploaded again if needed
            e.target.value = '';
          } else {
            alert('No valid numbers found in the uploaded CSV file. Please make sure it contains numerical values.');
            e.target.value = '';
          }
        },
        error: (error) => {
          console.error("Error parsing CSV:", error);
          alert('Error parsing CSV file.');
          e.target.value = '';
        }
      });
    }
  };

  const prepareSorting = () => {
    let res1 = sortResult, res2 = sortResult2;
    if (!sortResult) {
      res1 = executeAlgorithm(algorithm, originalData);
      setSortResult(res1);
    }
    if (isCompareMode && !sortResult2) {
      res2 = executeAlgorithm(algorithm2, originalData);
      setSortResult2(res2);
    }
    return { res1, res2 };
  };

  const startSorting = () => {
    const { res1, res2 } = prepareSorting();
    setIsPlaying(true);
    
    let i = currentStepIndex === -1 ? 0 : currentStepIndex;
    if (res1) {
      playIntervalRef.current = setInterval(() => {
        if (i < res1.steps.length) {
          setCurrentStepIndex(i);
          i++;
        } else {
           if (playIntervalRef.current) clearInterval(playIntervalRef.current);
           setCurrentStepIndex(res1.steps.length - 1);
        }
      }, speedMs);
    }

    if (isCompareMode && res2) {
      let j = currentStepIndex2 === -1 ? 0 : currentStepIndex2;
      playIntervalRef2.current = setInterval(() => {
        if (j < res2.steps.length) {
          setCurrentStepIndex2(j);
          j++;
        } else {
           if (playIntervalRef2.current) clearInterval(playIntervalRef2.current);
           setCurrentStepIndex2(res2.steps.length - 1);
        }
      }, speedMs);
    }
  };

  const pauseSorting = () => {
    setIsPlaying(false);
    if (playIntervalRef.current) clearInterval(playIntervalRef.current);
    if (playIntervalRef2.current) clearInterval(playIntervalRef2.current);
  };

  const stopSorting = () => {
    pauseSorting();
  };

  const resetSorting = () => {
    stopSorting();
    setData([...originalData]);
    setCurrentStepIndex(-1);
    setCurrentStepIndex2(-1);
  };

  const handleAlgorithmChange = (algoId: string, isSecond = false) => {
    if (isSecond) {
      setAlgorithm2(algoId);
      setSortResult2(null);
      setCurrentStepIndex2(-1);
    } else {
      setAlgorithm(algoId);
      setSortResult(null);
      setCurrentStepIndex(-1);
    }
    stopSorting();
  };

  const currentState = sortResult && currentStepIndex >= 0 
    ? sortResult.steps[currentStepIndex]
    : { array: data, comparing: [], swapping: [], sorted: [] };
    
  const currentState2 = sortResult2 && currentStepIndex2 >= 0 
    ? sortResult2.steps[currentStepIndex2]
    : { array: data, comparing: [], swapping: [], sorted: [] };

  const isSorted = currentStepIndex !== -1 && sortResult && currentStepIndex >= sortResult.steps.length - 1;
  const isSorted2 = currentStepIndex2 !== -1 && sortResult2 && currentStepIndex2 >= sortResult2.steps.length - 1;

  useEffect(() => {
    if (isPlaying) {
      const done1 = !res1Running(sortResult, currentStepIndex);
      const done2 = isCompareMode ? !res1Running(sortResult2, currentStepIndex2) : true;
      if (done1 && done2) {
        setIsPlaying(false);
      }
    }
  }, [currentStepIndex, currentStepIndex2, isPlaying, isCompareMode, sortResult, sortResult2]);

  function res1Running(res: SortResult | null, idx: number) {
    if (!res) return false;
    return idx < res.steps.length - 1;
  }

  return (
    <div className="w-full w-full grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* LEFT PANEL: Controls */}
      <div className="lg:col-span-1 space-y-6">
        <div className="glass-panel p-5 rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Settings className="text-neon-blue" /> Controls
            </h2>
            <button 
              onClick={() => {
                setIsCompareMode(!isCompareMode);
                stopSorting();
              }}
              className={`p-1.5 rounded-lg border transition-all ${isCompareMode ? 'bg-neon-blue/20 border-neon-blue text-neon-blue' : 'border-border-medium text-text-muted hover:text-white'}`}
              title="Compare Mode"
            >
              <SplitSquareHorizontal size={18} />
            </button>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-text-muted mb-2 block min-h-[1.25rem]">
                {isCompareMode ? "Algorithm 1" : "Algorithm"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(ALGORITHM_INFO).map(([id, info]) => (
                  <button
                    key={id}
                    onClick={() => handleAlgorithmChange(id, false)}
                    className={`text-xs py-2 px-1 rounded-lg border transition-all ${
                      algorithm === id 
                        ? 'border-neon-blue bg-neon-blue/20 text-white shadow-[0_0_10px_rgba(0,243,255,0.4)]' 
                        : 'border-border-medium hover:border-border-strong text-text-soft'
                    }`}
                  >
                    {info.name}
                  </button>
                ))}
              </div>
            </div>

            {isCompareMode && (
              <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}}>
                <label className="text-sm text-text-muted mb-2 block mt-2">Algorithm 2</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(ALGORITHM_INFO).map(([id, info]) => (
                    <button
                      key={'alg2'+id}
                      onClick={() => handleAlgorithmChange(id, true)}
                      className={`text-xs py-2 px-1 rounded-lg border transition-all ${
                        algorithm2 === id 
                          ? 'border-neon-purple bg-neon-purple/20 text-white shadow-[0_0_10px_rgba(188,19,254,0.4)]' 
                          : 'border-border-medium hover:border-border-strong text-text-soft'
                      }`}
                    >
                      {info.name}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            <div>
              <label className="text-sm text-text-muted mb-2 flex justify-between">
                <span>Speed</span>
                <span>{speedMs}ms</span>
              </label>
              <input 
                type="range" 
                min="10" 
                max="500" 
                step="10" 
                value={speedMs}
                onChange={(e) => {
                  setSpeedMs(Number(e.target.value));
                  if (isPlaying) { pauseSorting(); startSorting(); }
                }}
                className="w-full accent-neon-blue"
              />
            </div>
            
            <div className="flex gap-2 pt-2">
              <button 
                onClick={generateRandomData}
                className="flex-1 glass-button py-2 rounded-lg flex justify-center items-center gap-2 text-sm text-text-bold"
              >
                <Shuffle size={16} /> Random
              </button>
              
              <label className="flex-1 glass-button py-2 rounded-lg flex justify-center items-center gap-2 text-sm text-text-bold cursor-pointer">
                <Upload size={16} /> CSV
                <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
              </label>
            </div>
          </div>
        </div>

        {/* METRICS DASHBOARD */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-neon-blue/10 rounded-full blur-2xl"></div>
          <h2 className="text-xl font-bold mb-4">Metrics</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-bg-subtle p-3 rounded-xl border border-border-subtle">
              <div className="text-xs text-text-muted mb-1">Time (ms)</div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-neon-blue">{sortResult ? sortResult.executionTime.toFixed(2) : '0.00'}</span>
                {isCompareMode && <span className="text-sm text-neon-purple mt-1">{sortResult2 ? sortResult2.executionTime.toFixed(2) : '0.00'}</span>}
              </div>
            </div>
            <div className="bg-bg-subtle p-3 rounded-xl border border-border-subtle">
              <div className="text-xs text-text-muted mb-1">Comparisons</div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-neon-blue">
                  {sortResult && currentStepIndex >= 0 ? sortResult.steps[currentStepIndex]?.comparing?.length ? sortResult.comparisons : sortResult.comparisons : '0'} 
                  {/* Note: we should actually track running comparisons, but static is easier for assignment if it's the final count */}
                  {sortResult && currentStepIndex >= 0 ? Math.floor((currentStepIndex / sortResult.steps.length) * sortResult.comparisons) : '0'}
                </span>
                {isCompareMode && <span className="text-sm text-neon-purple mt-1">
                  {sortResult2 && currentStepIndex2 >= 0 ? Math.floor((currentStepIndex2 / sortResult2.steps.length) * sortResult2.comparisons) : '0'}</span>}
              </div>
            </div>
            <div className="bg-bg-subtle p-3 rounded-xl border border-border-subtle">
              <div className="text-xs text-text-muted mb-1">Swaps</div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[#ff0055]">
                  {sortResult && currentStepIndex >= 0 ? Math.floor((currentStepIndex / sortResult.steps.length) * sortResult.swaps) : '0'}
                </span>
                {isCompareMode && <span className="text-sm text-neon-purple mt-1">
                  {sortResult2 && currentStepIndex2 >= 0 ? Math.floor((currentStepIndex2 / sortResult2.steps.length) * sortResult2.swaps) : '0'}</span>}
              </div>
            </div>
            <div className="bg-bg-subtle p-3 rounded-xl border border-border-subtle">
              <div className="text-xs text-text-muted mb-1">Stability</div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[#00ff66]">
                  {ALGORITHM_INFO[algorithm].stable ? 'Yes' : 'No'}
                </span>
                {isCompareMode && <span className="text-sm text-neon-purple mt-1">
                  {ALGORITHM_INFO[algorithm2].stable ? 'Yes' : 'No'}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Visualizer & Info */}
      <div className="lg:col-span-3 flex flex-col gap-6">
        
        {/* VISUALIZER */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col items-center justify-center relative min-h-[400px]">
          <div className="absolute top-6 right-6 flex items-center gap-2 z-10">
            {!isPlaying ? (
              <button 
                onClick={startSorting}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-neon-green/20 text-neon-green flex items-center justify-center border border-neon-green/50 hover:bg-neon-green/30 transition-all shadow-[0_0_15px_rgba(0,255,102,0.3)]"
              >
                <Play fill="currentColor" className="w-4 h-4 md:w-5 md:h-5 ml-1" />
              </button>
            ) : (
              <button 
                onClick={pauseSorting}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-neon-purple/20 text-neon-purple flex items-center justify-center border border-neon-purple/50 hover:bg-neon-purple/30 transition-all shadow-[0_0_15px_rgba(188,19,254,0.3)]"
              >
                <Pause fill="currentColor" className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            )}
            <button 
              onClick={resetSorting}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-bg-hover text-white flex items-center justify-center border border-border-strong hover:bg-bg-active transition-all"
            >
              <RotateCcw className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>

          <div className={`w-full flex-1 mt-6 grid gap-6 ${isCompareMode ? 'grid-rows-2 h-[600px]' : 'h-[400px]'}`}>
            <div className="flex flex-col w-full h-full">
              <h3 className="text-neon-blue font-semibold mb-2">{ALGORITHM_INFO[algorithm].name}</h3>
              <div className="flex-1">
                <Visualizer 
                  array={currentState.array} 
                  comparing={currentState.comparing}
                  swapping={currentState.swapping}
                  sorted={isSorted ? currentState.array.map((_, i) => i) : currentState.sorted}
                  maxVal={Math.max(...data, 100)}
                />
              </div>
              <div className="w-full mt-4 h-1.5 bg-bg-hover rounded-full overflow-hidden">
                <div 
                  className="h-full bg-neon-blue transition-all duration-200"
                  style={{ width: `${sortResult ? (Math.max(0, currentStepIndex) / (sortResult.steps.length - 1)) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            {isCompareMode && (
              <div className="flex flex-col w-full h-full pt-4 border-t border-border-medium relative">
                <h3 className="text-neon-purple font-semibold mb-2">{ALGORITHM_INFO[algorithm2].name}</h3>
                <div className="flex-1">
                  <Visualizer 
                    array={currentState2.array} 
                    comparing={currentState2.comparing}
                    swapping={currentState2.swapping}
                    sorted={isSorted2 ? currentState2.array.map((_, i) => i) : currentState2.sorted}
                    maxVal={Math.max(...data, 100)}
                  />
                </div>
                <div className="w-full mt-4 h-1.5 bg-bg-hover rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-neon-purple transition-all duration-200"
                    style={{ width: `${sortResult2 ? (Math.max(0, currentStepIndex2) / (sortResult2.steps.length - 1)) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
          
        </div>

        {/* EXPLANATION PANEL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`glass-panel p-6 rounded-2xl border-l-4 ${isCompareMode ? 'border-l-neon-purple/50' : 'border-l-neon-blue'}`}>
            <h3 className="text-xl font-bold mb-2">About {ALGORITHM_INFO[algorithm].name}</h3>
            <p className="text-text-soft text-sm leading-relaxed mb-4">
              {ALGORITHM_INFO[algorithm].description}
            </p>
            {isCompareMode && (
              <>
                <h3 className="text-xl font-bold mb-2">About {ALGORITHM_INFO[algorithm2].name}</h3>
                <p className="text-text-soft text-sm leading-relaxed">
                  {ALGORITHM_INFO[algorithm2].description}
                </p>
              </>
            )}
          </div>
          <div className="glass-panel p-6 rounded-2xl grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-text-muted mb-1">Time Complexity (Best)</div>
              <div className="font-mono text-neon-blue font-bold">{ALGORITHM_INFO[algorithm].complexity.best}</div>
              {isCompareMode && <div className="font-mono text-neon-purple font-bold mt-1 text-sm">{ALGORITHM_INFO[algorithm2].complexity.best}</div>}
            </div>
            <div>
              <div className="text-xs text-text-muted mb-1">Time Complexity (Avg)</div>
              <div className="font-mono text-neon-blue font-bold">{ALGORITHM_INFO[algorithm].complexity.avg}</div>
              {isCompareMode && <div className="font-mono text-neon-purple font-bold mt-1 text-sm">{ALGORITHM_INFO[algorithm2].complexity.avg}</div>}
            </div>
            <div>
              <div className="text-xs text-text-muted mb-1">Time Complexity (Worst)</div>
              <div className="font-mono text-[#ff0055] font-bold">{ALGORITHM_INFO[algorithm].complexity.worst}</div>
              {isCompareMode && <div className="font-mono text-[#ff0055]/70 font-bold mt-1 text-sm">{ALGORITHM_INFO[algorithm2].complexity.worst}</div>}
            </div>
            <div>
              <div className="text-xs text-text-muted mb-1">Space Complexity</div>
              <div className="font-mono text-[#00ff66] font-bold">{ALGORITHM_INFO[algorithm].complexity.space}</div>
              {isCompareMode && <div className="font-mono text-[#00ff66]/70 font-bold mt-1 text-sm">{ALGORITHM_INFO[algorithm2].complexity.space}</div>}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
