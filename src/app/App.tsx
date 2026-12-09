import { useRef, useState } from "react";

import { TopicBrowser, topicReferences } from "../verticals/topics";
import { AdventureStudio } from "../verticals/architecture-adventure";
import { useAudioPlayer } from "../verticals/audio-player";
import {
  availableLearningCheckTopicIds,
  LearningCheck,
  questionsForTopic,
} from "../verticals/learning-checks";
import type { Question } from "../verticals/learning-checks";
import {
  LearningStateNotice,
  useLearningState,
  useSourceCompletion,
  usePracticeGoalCompletion,
} from "../verticals/learning-state";
import { TopicHelp } from "../verticals/help";
import { Imprint } from "../verticals/imprint";
import "./App.css";

export function App() {
  const learningState = useLearningState();
  const sourceCompletion = useSourceCompletion();
  const practiceGoalCompletion = usePracticeGoalCompletion();
  const audioPlayer = useAudioPlayer();
  const [adventureNavigationOwned, setAdventureNavigationOwned] =
    useState(false);
  const [requestedTopic, setRequestedTopic] = useState<{
    id: string;
    request: number;
  }>();
  const checkTrigger = useRef<HTMLElement | null>(null);
  const [activeCheck, setActiveCheck] = useState<{
    id: string;
    title: string;
    questions: readonly Question[];
  } | null>(null);

  function exitLearningCheck() {
    setActiveCheck(null);
    requestAnimationFrame(() =>
      checkTrigger.current?.focus({ preventScroll: true }),
    );
  }

  return (
    <main>
      <div
        className="topic-stage"
        aria-hidden={activeCheck !== null}
        inert={activeCheck !== null}
      >
        <header className="topic-stage-header">
          <h1>Lernluchs KI – Themen</h1>
        </header>
        <LearningStateNotice notice={learningState.notice} />
        <LearningStateNotice notice={sourceCompletion.notice} />
        <LearningStateNotice notice={practiceGoalCompletion.notice} />
        <AdventureStudio
          onNavigationOwnershipChange={setAdventureNavigationOwned}
          topicReferences={topicReferences}
          learnedTopicIds={learningState.learnedTopicIds}
          completedPracticeGoals={practiceGoalCompletion.completedPracticeGoals}
          onOpenTopic={(id) =>
            setRequestedTopic((previous) => ({
              id,
              request: (previous?.request ?? 0) + 1,
            }))
          }
          topicsView={
            <TopicBrowser
              browserNavigationEnabled={
                !adventureNavigationOwned || activeCheck !== null
              }
              requestedTopic={requestedTopic}
              supplementaryViews={{ help: <TopicHelp />, imprint: <Imprint /> }}
              learnedTopicIds={learningState.learnedTopicIds}
              completedSourceUrls={sourceCompletion.completedSourceUrls}
              onSourceCompletedChange={sourceCompletion.setSourceCompleted}
              completedPracticeGoals={
                practiceGoalCompletion.completedPracticeGoals
              }
              onPracticeGoalCompletedChange={
                practiceGoalCompletion.setPracticeGoalCompleted
              }
              onPlayPodcast={audioPlayer.play}
              availableLearningCheckTopicIds={availableLearningCheckTopicIds}
              learningCheck={
                activeCheck
                  ? { status: "open", onExit: exitLearningCheck }
                  : { status: "closed" }
              }
              onStartLearningCheck={(id, title) => {
                const questions = questionsForTopic(id);
                if (questions) {
                  checkTrigger.current = document.activeElement as HTMLElement;
                  setActiveCheck({ id, title, questions });
                }
              }}
            />
          }
        />
      </div>
      {activeCheck && (
        <div className="learning-check-overlay">
          <header className="topic-stage-header">
            <h1>Lernluchs KI</h1>
          </header>
          <LearningCheck
            topicId={activeCheck.id}
            title={activeCheck.title}
            questions={activeCheck.questions}
            onExit={exitLearningCheck}
            onPassed={learningState.markLearned}
          />
        </div>
      )}
      <div className="app-bottom-panel">{audioPlayer.panel}</div>
    </main>
  );
}
