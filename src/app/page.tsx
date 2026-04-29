"use client";

import { useState, useEffect } from "react";
import { getTodayQuestion, Question, Ending } from "@/data/questions";

type Step = "home" | "choice" | "ending" | "another";
type Choice = "A" | "B";

export default function HomePage() {
  const [step, setStep] = useState<Step>("home");
  const [question, setQuestion] = useState<Question | null>(null);
  const [userChoice, setUserChoice] = useState<Choice | null>(null);
  const [hasWatchedAd, setHasWatchedAd] = useState(false);
  const [participantCount, setParticipantCount] = useState(28493);

  useEffect(() => {
    const q = getTodayQuestion();
    setQuestion(q);

    // 模拟实时增长
    const interval = setInterval(() => {
      setParticipantCount((c) => c + Math.floor(Math.random() * 3 + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleChoice = (choice: Choice) => {
    setUserChoice(choice);
    setStep("choice");
  };

  const handleViewEnding = () => {
    setStep("ending");
  };

  const handleUnlockAnother = () => {
    // 模拟看广告
    setHasWatchedAd(true);
    setStep("another");
  };

  const handleBack = () => {
    setStep("home");
    setUserChoice(null);
    setHasWatchedAd(false);
  };

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
        <div className="animate-pulse text-[var(--color-text-tertiary)]">
          加载中...
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      {/* 顶部导航 - 仅在非首页显示返回 */}
      <header className="sticky top-0 z-50 bg-[var(--color-bg)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          {step !== "home" && (
            <button 
              onClick={handleBack} 
              className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-sm">返回</span>
            </button>
          )}
          {step === "home" && <div />}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#22c55e] rounded-full animate-pulse"></span>
            <span className="text-xs text-[var(--color-text-tertiary)]">
              {participantCount.toLocaleString()} 人在看
            </span>
          </div>
        </div>
      </header>

      {/* 内容区域 */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* 首页 */}
        {step === "home" && (
          <div className="animate-fade-in">
            {/* Logo - 小字 */}
            <div className="mb-6">
              <span className="text-xs text-[var(--color-text-tertiary)] tracking-wider">
                What If
              </span>
            </div>

            {/* 标题 */}
            <h1 className="text-[22px] font-semibold text-[var(--color-text)] mb-2 leading-tight">
              {question.title}
            </h1>

            {/* 引导文字 */}
            <p className="text-[15px] text-[var(--color-text-secondary)] mb-6">
              你的一次选择，可能改变未来的路径。
            </p>

            {/* 背景故事 */}
            <div className="mb-8">
              <p className="text-[15px] text-[var(--color-text)] leading-relaxed whitespace-pre-line">
                {question.background}
              </p>
            </div>

            {/* 选项区域 */}
            <div className="space-y-3 mb-8">
              <p className="text-sm font-medium text-[var(--color-text-tertiary)] uppercase tracking-wide mb-4">
                你的选择
              </p>
              
              {/* 选项 A */}
              <OptionCard
                text={question.optionA.text}
                description={question.optionA.description}
                onClick={() => handleChoice("A")}
              />
              
              {/* 选项 B */}
              <OptionCard
                text={question.optionB.text}
                description={question.optionB.description}
                onClick={() => handleChoice("B")}
              />
            </div>

            {/* 底部行动引导 */}
            <div className="action-bar">
              <button 
                onClick={() => userChoice ? handleViewEnding() : handleChoice("A")}
                className="text-link justify-center"
              >
                查看我的结局
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              <div className="lock-item">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>解锁另一种路径</span>
              </div>
            </div>
          </div>
        )}

        {/* 选择结果页 */}
        {step === "choice" && userChoice && (
          <div className="animate-fade-in">
            <EndingView
              question={question}
              choice={userChoice}
              ending={question[userChoice === "A" ? "optionA" : "optionB"].ending}
              showAnotherOption={true}
              onViewEnding={handleViewEnding}
              onUnlockAnother={handleUnlockAnother}
            />
          </div>
        )}

        {/* 我的结局页 */}
        {step === "ending" && userChoice && (
          <div className="animate-fade-in">
            <div className="mb-8">
              <span className="notion-tag notion-tag-blue mb-3 inline-block">
                你的选择
              </span>
              <h2 className="text-xl font-semibold text-[var(--color-text)]">
                {question[userChoice === "A" ? "optionA" : "optionB"].text}
              </h2>
            </div>
            <EndingTimeline ending={question[userChoice === "A" ? "optionA" : "optionB"].ending} />
            
            {!hasWatchedAd && (
              <div className="mt-8 p-6 bg-[var(--color-bg-secondary)] rounded-xl text-center">
                <p className="text-[var(--color-text-secondary)] text-[15px] mb-4">
                  想知道另一条路会怎样？
                </p>
                <button onClick={handleUnlockAnother} className="notion-btn notion-btn-accent px-6 py-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  看广告解锁彼岸
                </button>
              </div>
            )}
          </div>
        )}

        {/* 另一条路页 */}
        {step === "another" && userChoice && (
          <div className="animate-fade-in">
            <div className="mb-8">
              <span className="notion-tag mb-3 inline-block bg-[#fef3c7] text-[#92400e]">
                彼岸 · 另一条路
              </span>
              <h2 className="text-xl font-semibold text-[var(--color-text)]">
                {question[userChoice === "A" ? "optionB" : "optionA"].text}
              </h2>
            </div>
            <EndingTimeline ending={question[userChoice === "A" ? "optionB" : "optionA"].ending} />
            
            <div className="mt-8 p-6 bg-[var(--color-bg-secondary)] rounded-xl text-center">
              <p className="text-[var(--color-text-secondary)] text-[15px] mb-1">
                两条路都看完了
              </p>
              <p className="text-[13px] text-[var(--color-text-tertiary)]">
                没有对错，只有经历。明天继续新的选择。
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

// 选项卡片组件 - 新设计：单选按钮 + 标题 + 描述
function OptionCard({
  text,
  description,
  onClick,
}: {
  text: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="option-card w-full"
    >
      <div className="option-card-border text-left flex items-start gap-3">
        {/* 单选按钮 */}
        <div className="radio-circle mt-0.5" />
        
        {/* 内容 */}
        <div className="flex-1">
          <p className="text-[15px] font-medium text-[var(--color-text)] mb-0.5">
            {text}
          </p>
          <p className="text-[13px] text-[var(--color-text-tertiary)]">
            {description}
          </p>
        </div>
        
        {/* 箭头 */}
        <svg 
          className="w-4 h-4 text-[var(--color-text-tertiary)] flex-shrink-0 mt-1 transition-transform group-hover:translate-x-1"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </button>
  );
}

// 结局概览组件
function EndingView({
  question,
  choice,
  ending,
  showAnotherOption,
  onViewEnding,
  onUnlockAnother,
}: {
  question: Question;
  choice: Choice;
  ending: Ending;
  showAnotherOption: boolean;
  onViewEnding: () => void;
  onUnlockAnother: () => void;
}) {
  return (
    <div className="animate-fade-in">
      {/* 选择的标签 */}
      <div className="flex items-center gap-2 mb-4">
        <span className="notion-tag notion-tag-blue">
          你的选择
        </span>
      </div>

      {/* 选择的文字 */}
      <h2 className="text-[22px] font-semibold text-[var(--color-text)] mb-6 leading-tight">
        {question[choice === "A" ? "optionA" : "optionB"].text}
      </h2>

      {/* 结局预览 */}
      <div className="space-y-4 mb-6">
        <EndingPreview year="第1年" text={ending.year1} delay={0} />
        <EndingPreview year="第3年" text={ending.year3} delay={1} />
        <EndingPreview year="第5年" text={ending.year5} delay={2} />
        <EndingPreview year="第10年" text={ending.year10} delay={3} />
      </div>

      {/* 操作按钮 */}
      <div className="flex flex-col gap-3">
        <button onClick={onViewEnding} className="notion-btn notion-btn-primary w-full py-4 justify-center">
          <span>查看完整结局</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        {showAnotherOption && (
          <button onClick={onUnlockAnother} className="notion-btn notion-btn-secondary w-full py-4 justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>看另一条路</span>
          </button>
        )}
      </div>
    </div>
  );
}

// 结局预览组件
function EndingPreview({
  year,
  text,
  delay,
}: {
  year: string;
  text: string;
  delay: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const shouldTruncate = text.length > 100;
  const displayText = expanded || !shouldTruncate ? text : text.slice(0, 100) + "...";

  return (
    <div className={`notion-card animate-fade-in opacity-0 delay-${delay}`} style={{ animationFillMode: 'forwards' }}>
      <div className="flex items-start gap-4">
        <span className="notion-tag flex-shrink-0">{year}</span>
        <div className="flex-1">
          <p className="text-[var(--color-text-secondary)] text-[15px] leading-relaxed">
            {displayText}
          </p>
          {shouldTruncate && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-2 text-[13px] text-[var(--color-accent)] hover:underline"
            >
              {expanded ? "收起" : "展开"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// 时间线组件
function EndingTimeline({ ending }: { ending: Ending }) {
  const timelineItems = [
    { year: "第1年", text: ending.year1 },
    { year: "第3年", text: ending.year3 },
    { year: "第5年", text: ending.year5 },
    { year: "第10年", text: ending.year10 },
  ];

  return (
    <div className="space-y-0">
      {timelineItems.map((item, index) => (
        <div key={item.year} className="timeline-item animate-fade-in opacity-0" style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}>
          <div className="timeline-dot"></div>
          <div className="ml-5">
            <span className="notion-tag notion-tag-blue mb-2 inline-block">
              {item.year}
            </span>
            <p className="text-[var(--color-text-secondary)] leading-relaxed text-[15px]">
              {item.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
