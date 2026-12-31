import {
  createGoalFilterStore,
  useGoalFilter,
  GoalFilterControls,
  matchingGoals,
} from "../verticals/filter";
import { useEffect, useRef, useState } from "react";

import { useProjects } from "../verticals/project-planning";
import {
  TopicBrowser,
  topicReferences,
  practiceReferences,
  createGoalFilterClient,
  learningPaths,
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

  // Ein Wirkungsbereich pro Bereich: Themen persistiert, Projekte ohne eigene Spur.
  const [goalFilter] = useState(() =>
    createGoalFilterStore({
      paths: learningPaths,
      createClient: createGoalFilterClient,
      persistence: "stored",
    }),
  );
  const [projectGoalFilter] = useState(() =>
    createGoalFilterStore({
      paths: [],
      createClient: createGoalFilterClient,
      persistence: "visit",
    }),
  );
  useEffect(
    () => () => {
      goalFilter.dispose();
      projectGoalFilter.dispose();
    },
    [],
  );
  const projectOpen = projects.isOpen;
  const [projectTopic, setProjectTopic] = useState<HTMLDivElement | null>(null);
  const openProjectFromTopic = (id: string) => projects.open(id, "topic");
  function topicsView(
    request: { id: string; request: number; subtopicId?: string } | undefined,
    openProject: (id: string) => void,
    showsGoalFilterControls: boolean,
  ) {
    return (
      <TopicBrowser
        useGoalFilter={useGoalFilter}
        goalFilter={goalFilter}
        showsGoalFilterControls={showsGoalFilterControls}
        browserNavigationEnabled={
          !projectOpen && (!adventureNavigationOwned || activeCheck !== null)
        }
        layout={
          request?.subtopicId
            ? undefined
            : (content, topicAreas) => (
                <AdventureStudio
                  topicsView={content}
                  topicAreas={topicAreas}
                  projects={{
                    status: !projectOpen
                      ? "closed"
                      : projectTopic
                        ? "topic"
                        : "project",
                    open: projects.open,
                    close: projects.close,
                    view: projects.renderProjects({
                      goals: practiceReferences,
                      manual: practiceGoalCompletion.manualPracticeGoals,
                      goalFilter: projectGoalFilter,
                      goalFilterControls: GoalFilterControls,
                      matchingGoals,
                      renderTopic: (topic, open) => (
                        <div ref={setProjectTopic}>
                          {topicsView(topic, open, true)}
                        </div>
                      ),
                    }),
                  }}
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
                />
              )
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
          <h1>Lernluchs KI</h1>
        </header>
        <LearningStateNotice notice={learningState.notice} />
        <LearningStateNotice notice={sourceCompletion.notice} />
        <LearningStateNotice notice={practiceGoalCompletion.notice} />
        {topicsView(requestedTopic, openProjectFromTopic, !projectOpen)}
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
