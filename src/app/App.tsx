import { useRef, useState } from "react";

import { useProjects } from "../verticals/project-planning";
import {
  TopicBrowser,
  topicReferences,
  practiceReferences,
  createGoalSearch,
} from "../verticals/topics";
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
  const projects = useProjects();
  const practiceGoalCompletion = usePracticeGoalCompletion(
    projects.implementedGoals,
  );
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

  const projectOpen = projects.isOpen;
  const projectTab = (
    <button
      className="project-tab"
      aria-pressed={projectOpen}
      onClick={() => (projectOpen ? projects.close() : projects.open())}
    >
      {projectOpen ? "← Zurück" : "Projekte"}
    </button>
  );
  function topicsView(
    request:
      | { id: string; request: number; subtopicId?: string }
      | undefined = requestedTopic,
    openProject: (id: string) => void = projects.open,
  ) {
    return (
      <TopicBrowser
        browserNavigationEnabled={
          !projectOpen && (!adventureNavigationOwned || activeCheck !== null)
        }
        requestedTopic={request}
        projectLinks={{ forGoal: projects.forGoal, open: openProject }}
        supplementaryViews={{ help: <TopicHelp />, imprint: <Imprint /> }}
        learnedTopicIds={learningState.learnedTopicIds}
        completedSourceUrls={sourceCompletion.completedSourceUrls}
        onSourceCompletedChange={sourceCompletion.setSourceCompleted}
        completedPracticeGoals={practiceGoalCompletion.completedPracticeGoals}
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
          <h1>Lernluchs KI – {projectOpen ? "Projekte" : "Themen"}</h1>
        </header>
        <LearningStateNotice notice={learningState.notice} />
        <LearningStateNotice notice={sourceCompletion.notice} />
        <LearningStateNotice notice={practiceGoalCompletion.notice} />
        <div className="app-areas">
          {!projectOpen && projectTab}
          {projects.renderProjects({
            goals: practiceReferences,
            manual: practiceGoalCompletion.manualPracticeGoals,
            createSearch: createGoalSearch,
            renderTopic: topicsView,
            exit: projectTab,
          })}
          <div hidden={projectOpen}>
            <AdventureStudio
              onNavigationOwnershipChange={setAdventureNavigationOwned}
              topicReferences={topicReferences}
              learnedTopicIds={learningState.learnedTopicIds}
              completedPracticeGoals={
                practiceGoalCompletion.completedPracticeGoals
              }
              onOpenTopic={(id) =>
                setRequestedTopic((previous) => ({
                  id,
                  request: (previous?.request ?? 0) + 1,
                }))
              }
              topicsView={topicsView()}
            />
          </div>
        </div>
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
