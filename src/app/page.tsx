"use client";

import { useState, useEffect } from "react";
import { getTodayQuestion, Question, Ending } from "@/data/questions";

type Step = "home" | "ending" | "another";
type Choice = "A" | "B";

export default function HomePage() {
  const [step, setStep] = useState<Step>("home");
  const [question, setQuestion] = useState<Question | null>(null);
  const [userChoice, setUserChoice] = useState<Choice | null>(null);
  const [hasWatchedAd, setHasWatchedAd] = useState(false);
  const [participantCount, setParticipantCount] = useState(28504);
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);

  useEffect(() => {
    const q = getTodayQuestion();
    setQuestion(q);

    // 模拟实时增长
    const interval = setInterval(() => {
      setParticipantCount((c) => c + Math.floor(Math.random() * 3 + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSelectChoice = (choice: Choice) => {
    setSelectedChoice(choice);
  };

  const handleViewEnding = () => {
    if (selectedChoice) {
      setUserChoice(selectedChoice);
      setStep("ending");
    }
  };

  const handleUnlockAnother = () => {
    // 模拟看广告
    setHasWatchedAd(true);
    setStep("another");
  };

  const handleBack = () => {
    setStep("home");
    setUserChoice(null);
    setSelectedChoice(null);
    setHasWatchedAd(false);
  };

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-pulse text-gray-400">
          加载中...
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      {/* 首页 */}
      {step === "home" && (
        <div className="min-h-screen px-4 py-8 max-w-lg mx-auto">
          {/* 顶部信息 */}
          <div className="mb-6">
            <p className="text-xs text-gray-400 mb-4">
              {participantCount.toLocaleString()} 人在看
            </p>
            <p className="text-xs text-gray-400 tracking-wider mb-6">
              What If
            </p>
          </div>

          {/* 主标题 */}
          <h1 className="text-[22px] font-semibold text-black mb-2 leading-tight">
            {question.title}
          </h1>

          {/* 引导文字 */}
          <p className="text-[15px] text-gray-500 mb-6">
            你的一次选择，可能改变未来的路径。
          </p>

          {/* 背景故事 */}
          <div className="mb-8">
            <p className="text-[15px] text-gray-800 leading-relaxed whitespace-pre-line">
              {question.background}
            </p>
          </div>

          {/* 选项区域 */}
          <div className="mb-8">
            <p className="text-sm font-medium text-gray-400 mb-4">
              你的选择
            </p>
            
            {/* 选项 A */}
            <button
              onClick={() => handleSelectChoice("A")}
              className={`w-full text-left mb-3 p-4 rounded-lg border transition-all ${
                selectedChoice === "A"
                  ? "border-black bg-gray-50"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* 单选按钮 */}
                <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center ${
                  selectedChoice === "A" ? "border-black" : "border-gray-300"
                }`}>
                  {selectedChoice === "A" && (
                    <div className="w-2.5 h-2.5 rounded-full bg-black" />
                  )}
                </div>
                
                {/* 内容 */}
                <div className="flex-1">
                  <p className="text-[15px] font-medium text-black mb-0.5">
                    {question.optionA.text}
                  </p>
                  <p className="text-[13px] text-gray-500">
                    {question.optionA.description}
                  </p>
                </div>
              </div>
            </button>
            
            {/* 选项 B */}
            <button
              onClick={() => handleSelectChoice("B")}
              className={`w-full text-left p-4 rounded-lg border transition-all ${
                selectedChoice === "B"
                  ? "border-black bg-gray-50"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* 单选按钮 */}
                <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center ${
                  selectedChoice === "B" ? "border-black" : "border-gray-300"
                }`}>
                  {selectedChoice === "B" && (
                    <div className="w-2.5 h-2.5 rounded-full bg-black" />
                  )}
                </div>
                
                {/* 内容 */}
                <div className="flex-1">
                  <p className="text-[15px] font-medium text-black mb-0.5">
                    {question.optionB.text}
                  </p>
                  <p className="text-[13px] text-gray-500">
                    {question.optionB.description}
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* 底部行动引导 */}
          <div className="border-t border-gray-100 pt-6">
            <button
              onClick={handleViewEnding}
              disabled={!selectedChoice}
              className={`flex items-center justify-center gap-2 w-full py-3 mb-4 text-[15px] transition-all ${
                selectedChoice
                  ? "text-black hover:text-gray-600"
                  : "text-gray-300 cursor-not-allowed"
              }`}
            >
              查看我的结局
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            
            <div className="flex items-center justify-center gap-2 text-gray-400 text-[13px]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>解锁另一种路径</span>
            </div>
          </div>
        </div>
      )}

      {/* 结局页 */}
      {step === "ending" && userChoice && (
        <div className="min-h-screen bg-white">
          {/* 顶部导航 */}
          <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-4">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-sm">返回</span>
            </button>
          </div>

          <div className="px-4 py-8 max-w-lg mx-auto">
            {/* 选择的标签 */}
            <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded mb-4">
              你的选择
            </span>

            {/* 选择的文字 */}
            <h2 className="text-[22px] font-semibold text-black mb-8 leading-tight">
              {question[userChoice === "A" ? "optionA" : "optionB"].text}
            </h2>

            {/* 时间线结局 */}
            <div className="mb-8">
              <EndingTimeline ending={question[userChoice === "A" ? "optionA" : "optionB"].ending} />
            </div>

            {/* 解锁另一条路 */}
            {!hasWatchedAd && (
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <p className="text-gray-600 text-[15px] mb-4">
                  想知道另一条路会怎样？
                </p>
                <button
                  onClick={handleUnlockAnother}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  看广告解锁
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 另一条路 */}
      {step === "another" && userChoice && (
        <div className="min-h-screen bg-white">
          {/* 顶部导航 */}
          <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-4">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-sm">返回</span>
            </button>
          </div>

          <div className="px-4 py-8 max-w-lg mx-auto">
            {/* 标签 */}
            <span className="inline-block px-3 py-1 text-xs font-medium bg-amber-50 text-amber-700 rounded mb-4">
              另一条路
            </span>

            {/* 标题 */}
            <h2 className="text-[22px] font-semibold text-black mb-8 leading-tight">
              {question[userChoice === "A" ? "optionB" : "optionA"].text}
            </h2>

            {/* 时间线结局 */}
            <div className="mb-8">
              <EndingTimeline ending={question[userChoice === "A" ? "optionB" : "optionA"].ending} />
            </div>

            {/* 结束提示 */}
            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <p className="text-gray-600 text-[15px] mb-1">
                两条路都看完了
              </p>
              <p className="text-gray-400 text-[13px]">
                没有对错，只有经历。明天继续新的选择。
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

// 时间线组件
function EndingTimeline({ ending }: { ending: Ending }) {
  const years = [
    { label: "第 1 年", content: ending.year1 },
    { label: "第 3 年", content: ending.year3 },
    { label: "第 5 年", content: ending.year5 },
    { label: "第 10 年", content: ending.year10 },
  ];

  return (
    <div className="space-y-6">
      {years.map((year, index) => (
        <div key={index} className="relative pl-6">
          {/* 时间线 */}
          {index < years.length - 1 && (
            <div className="absolute left-[7px] top-6 bottom-0 w-0.5 bg-gray-200" />
          )}
          
          {/* 节点 */}
          <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-blue-500 border-2 border-white shadow-sm" />
          
          {/* 内容 */}
          <div>
            <p className="text-sm font-medium text-gray-500 mb-2">{year.label}</p>
            <p className="text-[15px] text-gray-800 leading-relaxed">{year.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
