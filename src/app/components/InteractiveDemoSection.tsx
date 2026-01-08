import { useState } from "react";
import { DataVisualization } from "./DataVisualization";
import { BarChart3, TrendingUp, Target } from "lucide-react";

export function InteractiveDemoSection() {
  const [selectedModel, setSelectedModel] = useState<
    "linear" | "kmeans" | "neural"
  >("linear");
  const [prediction, setPrediction] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState(50);

  const runPrediction = () => {
    let result = 0;
    switch (selectedModel) {
      case "linear":
        result = inputValue * 1.5 + 20;
        break;
      case "kmeans":
        result = Math.floor(inputValue / 25);
        break;
      case "neural":
        result = Math.sin(inputValue / 10) * 50 + 50;
        break;
    }
    setPrediction(Math.round(result * 100) / 100);
  };

  return (
    <section id="demo" className="min-h-screen bg-black text-white  ">
      <div className="relative  container  px-6 py-12 ml-auto mr-auto ">
        <h2 className="text-5xl md:text-6xl mb-4 text-orange-500 font-bold">
          Interactive Demo
        </h2>

        <p className="text-gray-400 mb-10 max-w-3xl">
          Explore machine learning models in real time. Adjust parameters and
          see instant predictions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Controls */}
          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 w-full">
            {/* Model Selection */}
            <div className="mb-6">
              <label className="block text-sm text-gray-400 mb-3">
                Select Model
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setSelectedModel("linear")}
                  className={`p-4 rounded-lg border-2 transition-all text-center ${
                    selectedModel === "linear"
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                >
                  <BarChart3 className="mx-auto mb-2" size={24} />
                  <div className="text-xs">Linear</div>
                </button>

                <button
                  onClick={() => setSelectedModel("kmeans")}
                  className={`p-4 rounded-lg border-2 transition-all text-center ${
                    selectedModel === "kmeans"
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                >
                  <Target className="mx-auto mb-2" size={24} />
                  <div className="text-xs">K-Means</div>
                </button>

                <button
                  onClick={() => setSelectedModel("neural")}
                  className={`p-4 rounded-lg border-2 transition-all text-center ${
                    selectedModel === "neural"
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                >
                  <TrendingUp className="mx-auto mb-2" size={24} />
                  <div className="text-xs">Neural</div>
                </button>
              </div>
            </div>

            {/* Slider */}
            <div className="mb-6">
              <label className="block text-sm text-gray-400 mb-3">
                Input Value: <span className="text-white">{inputValue}</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={inputValue}
                onChange={(e) => setInputValue(Number(e.target.value))}
                className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>

            <button
              onClick={runPrediction}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg transition mb-6"
            >
              Run Prediction
            </button>

            {prediction !== null && (
              <div className="bg-zinc-800 rounded-lg p-5 border border-orange-500/30">
                <div className="text-sm text-gray-400 mb-2">
                  Prediction Result
                </div>
                <div className="text-3xl text-orange-500 font-semibold">
                  {prediction}
                </div>
                <div className="text-xs text-gray-500 mt-1 uppercase">
                  Model: {selectedModel}
                </div>
              </div>
            )}
          </div>

          {/* Visualization */}
          <div className="bg-zinc-900 rounded-2xl overflow-auto border border-zinc-800 w-full">
            <div className="h-full min-h-[300px] md:min-h-[500px]">
              <DataVisualization />
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
            <h4 className="text-orange-500 mb-2 font-semibold">
              Real-time Processing
            </h4>
            <p className="text-sm text-gray-400">
              See predictions update instantly as you adjust parameters.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
            <h4 className="text-orange-500 mb-2 font-semibold">
              Multiple Models
            </h4>
            <p className="text-sm text-gray-400">
              Compare different ML algorithms side by side.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
            <h4 className="text-orange-500 mb-2 font-semibold">
              Visual Feedback
            </h4>
            <p className="text-sm text-gray-400">
              Understand model behavior through interactive visualization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
