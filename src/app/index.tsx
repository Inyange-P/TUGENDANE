
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const C = {
  navy: '#142B4A',
  blue: '#2864A8',
  green: '#15966B',
  pale: '#EAF4FF',
  mint: '#E8F7F0',
  bg: '#F5F8FC',
  white: '#FFFFFF',
  text: '#24364B',
  muted: '#718096',
  border: '#E5EBF2',
  red: '#D94F4F',
};

type Chapter = {
  id: string;
  title: string;
  duration: string;
  content: string;
  example: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type Subject = {
  id: string;
  name: string;
  icon: string;
  color: string;
  progress: number;
  chapters: Chapter[];
};

const subjects: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    icon: '∑',
    color: '#2864A8',
    progress: 65,
    chapters: [
      {
        id: 'm1',
        title: 'Algebraic Expressions',
        duration: '25 min',
        content:
          'An algebraic expression is a mathematical phrase containing numbers, variables and operations. A variable is a letter that represents an unknown or changing value.',
        example: 'Simplify: 3x + 2x - 4',
        question: 'What is the simplified form of 3x + 2x - 4?',
        options: ['5x - 4', '5x + 4', '6x - 4', '5x'],
        answer: 0,
        explanation:
          'Collect like terms: 3x + 2x = 5x. The constant -4 remains. Therefore, the answer is 5x - 4.',
      },
      {
        id: 'm2',
        title: 'Linear Equations',
        duration: '30 min',
        content:
          'A linear equation is an equation where the highest power of the variable is 1. The goal is to find the value of the variable that makes both sides equal.',
        example: 'Solve: 2x + 4 = 12',
        question: 'What is the value of x in 2x + 4 = 12?',
        options: ['2', '4', '6', '8'],
        answer: 1,
        explanation:
          'Subtract 4 from both sides: 2x = 8. Divide both sides by 2. Therefore, x = 4.',
      },
      {
        id: 'm3',
        title: 'Quadratic Equations',
        duration: '35 min',
        content:
          'A quadratic equation has the general form ax² + bx + c = 0, where a is not zero. It can be solved by factorisation, completing the square or using the quadratic formula.',
        example: 'Factorise: x² + 5x + 6',
        question: 'Which is the correct factorisation of x² + 5x + 6?',
        options: [
          '(x + 1)(x + 6)',
          '(x + 2)(x + 3)',
          '(x - 2)(x - 3)',
          '(x + 5)(x + 1)',
        ],
        answer: 1,
        explanation:
          'We need two numbers that multiply to 6 and add to 5. Those numbers are 2 and 3. Therefore, (x + 2)(x + 3).',
      },
    ],
  },
  {
    id: 'physics',
    name: 'Physics',
    icon: '⚛',
    color: '#8056B8',
    progress: 40,
    chapters: [
      {
        id: 'p1',
        title: 'Motion and Speed',
        duration: '25 min',
        content:
          'Motion describes a change in the position of an object over time. Speed tells us how quickly an object covers a distance.',
        example: 'Speed = Distance ÷ Time',
        question: 'A car travels 100 km in 2 hours. What is its average speed?',
        options: ['25 km/h', '50 km/h', '100 km/h', '200 km/h'],
        answer: 1,
        explanation:
          'Speed = Distance ÷ Time = 100 ÷ 2 = 50 km/h.',
      },
      {
        id: 'p2',
        title: 'Newton’s Laws',
        duration: '30 min',
        content:
          'Newton’s laws explain how forces affect the motion of objects. The second law states that the resultant force equals mass multiplied by acceleration.',
        example: 'F = ma',
        question: 'What force accelerates a 2 kg object at 3 m/s²?',
        options: ['2 N', '3 N', '5 N', '6 N'],
        answer: 3,
        explanation: 'F = ma = 2 × 3 = 6 N.',
      },
    ],
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: '⚗',
    color: '#D28A35',
    progress: 30,
    chapters: [
      {
        id: 'c1',
        title: 'Atomic Structure',
        duration: '25 min',
        content:
          'Atoms are the basic building blocks of matter. They contain protons and neutrons in the nucleus, with electrons occupying regions around the nucleus.',
        example: 'Atomic number = Number of protons',
        question: 'Which particle has a negative electrical charge?',
        options: ['Proton', 'Neutron', 'Electron', 'Nucleus'],
        answer: 2,
        explanation: 'Electrons carry a negative electrical charge.',
      },
      {
        id: 'c2',
        title: 'Chemical Bonding',
        duration: '30 min',
        content:
          'Chemical bonds hold atoms together. Ionic bonding involves the transfer of electrons, while covalent bonding involves the sharing of electrons.',
        example: 'Sodium + Chlorine → Sodium chloride (NaCl)',
        question: 'What happens in covalent bonding?',
        options: [
          'Electrons are shared',
          'Protons are transferred',
          'Neutrons are shared',
          'Atoms disappear',
        ],
        answer: 0,
        explanation:
          'Covalent bonds form when atoms share pairs of electrons.',
      },
    ],
  },
  {
    id: 'biology',
    name: 'Biology',
    icon: '🧬',
    color: '#15966B',
    progress: 55,
    chapters: [
      {
        id: 'b1',
        title: 'Cell Structure',
        duration: '25 min',
        content:
          'The cell is the basic structural and functional unit of life. Animal and plant cells share structures such as the cell membrane, cytoplasm and nucleus.',
        example: 'The nucleus contains genetic material (DNA).',
        question: 'Which organelle controls most cell activities?',
        options: ['Ribosome', 'Nucleus', 'Vacuole', 'Cell wall'],
        answer: 1,
        explanation:
          'The nucleus contains DNA and controls most activities of the cell.',
      },
      {
        id: 'b2',
        title: 'Photosynthesis',
        duration: '30 min',
        content:
          'Photosynthesis is the process by which green plants use light energy to convert carbon dioxide and water into glucose and oxygen.',
        example: 'Carbon dioxide + Water → Glucose + Oxygen',
        question: 'What energy source drives photosynthesis?',
        options: ['Sound', 'Light', 'Heat from soil', 'Wind'],
        answer: 1,
        explanation:
          'Plants use light energy, absorbed by chlorophyll, to drive photosynthesis.',
      },
    ],
  },
];

type Screen = 'Dashboard' | 'Subjects' | 'Tutor' | 'Progress' | 'Lesson';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const desktop = width >= 850;

  const [screen, setScreen] = useState<Screen>('Dashboard');
  const [selectedSubject, setSelectedSubject] = useState<Subject>(subjects[0]);
  const [selectedChapter, setSelectedChapter] = useState<Chapter>(
    subjects[0].chapters[0],
  );
  const [completed, setCompleted] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [question, setQuestion] = useState('');
const [submitted, setSubmitted] = useState(false);
const [tutorAnswer, setTutorAnswer] = useState('');
const [tutorLoading, setTutorLoading] = useState(false);
const [tutorError, setTutorError] = useState('');
const [translatedAnswer, setTranslatedAnswer] = useState('');
const [translationLoading, setTranslationLoading] = useState(false);
const [translationError, setTranslationError] = useState('');

  const totalChapters = subjects.reduce(
    (total, subject) => total + subject.chapters.length,
    0,
  );

  const progress = Math.round((completed.length / totalChapters) * 100);

  function openSubject(subject: Subject) {
    setSelectedSubject(subject);
    setScreen('Subjects');
  }

  function openChapter(chapter: Chapter) {
    setSelectedChapter(chapter);
    setSelectedAnswer(null);
    setScreen('Lesson');
  }

  function finishChapter() {
    if (!completed.includes(selectedChapter.id)) {
      setCompleted([...completed, selectedChapter.id]);
    }
  }

  function navigate(item: Screen) {
    setScreen(item);
  }

 async function sendQuestion() {
  const trimmedQuestion = question.trim();

  if (!trimmedQuestion || tutorLoading) return;

  setSubmitted(true);
  setTutorAnswer('');
  setTutorError('');
  setTutorLoading(true);

  try {
    const response = await fetch('http://127.0.0.1:8000/api/tutor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        question: trimmedQuestion,
        subject: selectedSubject.name,
        language: 'English',
        level: 'Secondary',
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        typeof data.detail === 'string'
          ? data.detail
          : 'The tutor could not answer. Please try again.',
      );
    }

    if (!data.answer) {
      throw new Error('The tutor returned an empty response.');
    }

    setTutorAnswer(data.answer);
  } catch (error) {
    setTutorError(
      error instanceof Error
        ? error.message
        : 'Unable to connect to the tutoring service.',
    );
  } finally {
    setTutorLoading(false);
  }
}
  async function translateToKinyarwanda() {
  if (!tutorAnswer || translationLoading) return;

  setTranslationLoading(true);
  setTranslationError('');
  setTranslatedAnswer('');

  try {
    const response = await fetch('http://127.0.0.1:8000/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        text: tutorAnswer,
        target_language: 'Kinyarwanda',
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Translation failed.');
    }

    setTranslatedAnswer(data.translation);
  } catch (error) {
    setTranslationError(
      error instanceof Error ? error.message : 'Unable to translate.',
    );
  } finally {
    setTranslationLoading(false);
  }
}

  const navItems: { name: Screen; icon: string }[] = [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'Subjects', icon: '▤' },
    { name: 'Tutor', icon: '✦' },
    { name: 'Progress', icon: '◷' },
  ];

  function NavButton({ item }: { item: { name: Screen; icon: string } }) {
    const active = screen === item.name ||
      (screen === 'Lesson' && item.name === 'Subjects');

    return (
      <Pressable
        onPress={() => navigate(item.name)}
        style={[styles.navButton, active && styles.navActive]}
      >
        <Text style={[styles.navIcon, active && styles.navTextActive]}>
          {item.icon}
        </Text>
        <Text style={[styles.navText, active && styles.navTextActive]}>
          {item.name}
        </Text>
      </Pressable>
    );
  }

  function SubjectCard({ subject }: { subject: Subject }) {
    return (
      <Pressable
        style={styles.subjectCard}
        onPress={() => openSubject(subject)}
      >
        <View style={[styles.subjectIcon, { backgroundColor: subject.color + '18' }]}>
          <Text style={[styles.subjectIconText, { color: subject.color }]}>
            {subject.icon}
          </Text>
        </View>
        <Text style={styles.subjectName}>{subject.name}</Text>
        <Text style={styles.smallMuted}>
          {subject.chapters.length} chapters
        </Text>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${subject.progress}%`, backgroundColor: subject.color },
            ]}
          />
        </View>
        <Text style={styles.smallMuted}>{subject.progress}% course progress</Text>
      </Pressable>
    );
  }

  function ChapterCard({ chapter, index }: { chapter: Chapter; index: number }) {
    const done = completed.includes(chapter.id);

    return (
      <Pressable
        style={styles.chapterCard}
        onPress={() => openChapter(chapter)}
      >
        <View style={styles.chapterNumber}>
          <Text style={styles.chapterNumberText}>{index + 1}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.chapterTitle}>{chapter.title}</Text>
          <Text style={styles.smallMuted}>{chapter.duration} · Learning chapter</Text>
        </View>
        <Text style={{ color: done ? C.green : C.blue, fontWeight: '700' }}>
          {done ? 'Completed ✓' : 'Start →'}
        </Text>
      </Pressable>
    );
  }

  function Header() {
    return (
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>TUGENDANE</Text>
          <Text style={styles.tagline}>No learner left behind.</Text>
        </View>
        <View style={styles.profile}>
          <Text style={styles.profileText}>P</Text>
        </View>
      </View>
    );
  }

  function Dashboard() {
    return (
      <>
        <View style={styles.welcome}>
          <Text style={styles.welcomeSmall}>YOUR LEARNING JOURNEY</Text>
          <Text style={styles.welcomeTitle}>Hello, Learner! 👋</Text>
          <Text style={styles.welcomeDescription}>
            Every step forward matters. What would you like to learn today?
          </Text>
          <Pressable
            style={styles.primaryButton}
            onPress={() => setScreen('Subjects')}
          >
            <Text style={styles.primaryButtonText}>Explore subjects →</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Your learning overview</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{subjects.length}</Text>
            <Text style={styles.smallMuted}>Subjects</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{completed.length}</Text>
            <Text style={styles.smallMuted}>Completed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{progress}%</Text>
            <Text style={styles.smallMuted}>Overall progress</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Your subjects</Text>
          <Pressable onPress={() => setScreen('Subjects')}>
            <Text style={styles.link}>View all →</Text>
          </Pressable>
        </View>

        <View style={styles.subjectGrid}>
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </View>

        <View style={styles.tutorBanner}>
          <Text style={styles.tutorIcon}>✦</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.tutorTitle}>Need a little help?</Text>
            <Text style={styles.tutorDescription}>
              Ask questions and work towards understanding difficult concepts.
            </Text>
          </View>
          <Pressable
            style={styles.tutorButton}
            onPress={() => setScreen('Tutor')}
          >
            <Text style={styles.tutorButtonText}>Open tutor</Text>
          </Pressable>
        </View>
      </>
    );
  }

  function Subjects() {
    return (
      <>
        <Text style={styles.pageTitle}>My Subjects</Text>
        <Text style={styles.pageDescription}>
          Choose a subject to explore its chapters and learning materials.
        </Text>

        <View style={styles.subjectGrid}>
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>{selectedSubject.name} chapters</Text>
        </View>

        {selectedSubject.chapters.map((chapter, index) => (
          <ChapterCard key={chapter.id} chapter={chapter} index={index} />
        ))}
      </>
    );
  }

  function Lesson() {
    const correct = selectedAnswer === selectedChapter.answer;

    return (
      <>
        <Pressable onPress={() => setScreen('Subjects')}>
          <Text style={styles.link}>← Back to subjects</Text>
        </Pressable>

        <View style={styles.lessonHeader}>
          <Text style={styles.welcomeSmall}>{selectedSubject.name.toUpperCase()}</Text>
          <Text style={styles.pageTitle}>{selectedChapter.title}</Text>
          <Text style={styles.smallMuted}>{selectedChapter.duration} learning session</Text>
        </View>

        <View style={styles.lessonCard}>
          <Text style={styles.sectionTitle}>1. Understand the concept</Text>
          <Text style={styles.lessonText}>{selectedChapter.content}</Text>
        </View>

        <View style={styles.lessonCard}>
          <Text style={styles.sectionTitle}>2. Worked example</Text>
          <View style={styles.exampleBox}>
            <Text style={styles.exampleText}>{selectedChapter.example}</Text>
          </View>
          <Text style={styles.lessonText}>
            Take your time to understand this example before attempting the question below.
          </Text>
        </View>

        <View style={styles.lessonCard}>
          <Text style={styles.sectionTitle}>3. Check your understanding</Text>
          <Text style={styles.lessonText}>{selectedChapter.question}</Text>

          {selectedChapter.options.map((option, index) => (
            <Pressable
              key={index}
              onPress={() => setSelectedAnswer(index)}
              style={[
                styles.answerOption,
                selectedAnswer === index && styles.answerSelected,
                selectedAnswer !== null &&
                  index === selectedChapter.answer && styles.answerCorrect,
                selectedAnswer === index &&
                  !correct && styles.answerWrong,
              ]}
            >
              <Text style={styles.answerLetter}>
                {String.fromCharCode(65 + index)}.
              </Text>
              <Text style={styles.answerText}>{option}</Text>
            </Pressable>
          ))}

          {selectedAnswer !== null && (
            <View style={[styles.feedback, correct ? styles.feedbackCorrect : styles.feedbackWrong]}>
              <Text style={styles.feedbackTitle}>
                {correct ? 'Correct! Well done 🎉' : 'Not quite. Let’s understand why.'}
              </Text>
              <Text style={styles.lessonText}>{selectedChapter.explanation}</Text>
            </View>
          )}
        </View>

        <Pressable
          style={[styles.primaryButton, { marginTop: 16 }]}
          onPress={finishChapter}
        >
          <Text style={styles.primaryButtonText}>
            {completed.includes(selectedChapter.id)
              ? 'Chapter completed ✓'
              : 'Mark chapter as completed'}
          </Text>
        </Pressable>
      </>
    );
  }

  function Tutor() {
    return (
      <>
        <Text style={styles.pageTitle}>Your AI Learning Tutor ✦</Text>
        <Text style={styles.pageDescription}>
          Ask questions, explain what you find difficult, or share your reasoning.
        </Text>

        <View style={styles.tutorChat}>
          <View style={styles.chatBubble}>
            <Text style={styles.chatLabel}>TUGENDANE TUTOR</Text>
            <Text style={styles.lessonText}>
              Muraho! Hello! I'm here to support your learning.
              Tell me what concept you are struggling with.
            </Text>
          </View>

         {submitted && (
  <View style={[styles.chatBubble, styles.userBubble]}>
    <Text style={styles.chatLabel}>YOUR QUESTION</Text>
    <Text style={styles.lessonText}>{question}</Text>
  </View>
)}

{tutorLoading && (
  <View style={styles.chatBubble}>
    <Text style={styles.chatLabel}>TUGENDANE TUTOR</Text>
    <Text style={styles.lessonText}>
      Thinking through your question... Please wait.
    </Text>
  </View>
)}

{!!tutorAnswer && (
  <>
    <View style={styles.chatBubble}>
      <Text style={styles.chatLabel}>TUGENDANE TUTOR ✦</Text>
      <Text style={styles.lessonText}>{tutorAnswer}</Text>
    </View>

    <Pressable
      style={[styles.primaryButton, { marginTop: 10 }]}
      onPress={translateToKinyarwanda}
      disabled={translationLoading}
    >
      <Text style={styles.primaryButtonText}>
        {translationLoading
          ? 'Translating...'
          : 'Translate to Kinyarwanda'}
      </Text>
    </Pressable>

    {!!translatedAnswer && (
      <View style={styles.chatBubble}>
        <Text style={styles.chatLabel}>UBUSOBANURO MU KINYARWANDA</Text>
        <Text style={styles.lessonText}>{translatedAnswer}</Text>
      </View>
    )}

    {!!translationError && (
      <Text style={{ color: C.red, marginTop: 8 }}>
        {translationError}
      </Text>
    )}
  </>
)}

{!!tutorError && (
  <View style={[styles.chatBubble, { borderColor: C.red }]}>
    <Text style={[styles.chatLabel, { color: C.red }]}>
      CONNECTION ERROR
    </Text>
    <Text style={styles.lessonText}>{tutorError}</Text>
  </View>
)}
        </View>

        <Text style={styles.sectionTitle}>What do you need help with?</Text>
        <TextInput
          style={styles.questionInput}
          value={question}
          onChangeText={(value) => {
            setQuestion(value);
            setSubmitted(false);
            setTutorAnswer('');
            setTutorError('');
          }}
          placeholder="For example: I don't understand quadratic equations..."
          multiline
          textAlignVertical="top"
        />
        <Pressable
  style={[
    styles.primaryButton,
    { opacity: tutorLoading || !question.trim() ? 0.6 : 1 },
  ]}
  onPress={sendQuestion}
  disabled={tutorLoading || !question.trim()}
>
  <Text style={styles.primaryButtonText}>
    {tutorLoading ? 'Thinking...' : 'Ask TUGENDANE →'}
  </Text>
</Pressable>
      </>
    );
  }

  function Progress() {
    return (
      <>
        <Text style={styles.pageTitle}>My Progress</Text>
        <Text style={styles.pageDescription}>
          Track your learning journey, one chapter at a time.
        </Text>

        <View style={styles.progressOverview}>
          <Text style={styles.progressBig}>{progress}%</Text>
          <Text style={styles.smallMuted}>Overall chapter completion</Text>
          <View style={[styles.progressTrack, { height: 12, marginTop: 18 }]}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.lessonText}>
            {completed.length} out of {totalChapters} chapters completed.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Progress by subject</Text>
        {subjects.map((subject) => {
          const done = subject.chapters.filter((chapter) =>
            completed.includes(chapter.id),
          ).length;
          const percentage = Math.round((done / subject.chapters.length) * 100);

          return (
            <View key={subject.id} style={styles.progressSubject}>
              <View style={styles.sectionHeading}>
                <Text style={styles.chapterTitle}>{subject.name}</Text>
                <Text style={styles.smallMuted}>
                  {done}/{subject.chapters.length} chapters
                </Text>
              </View>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${percentage}%`, backgroundColor: subject.color },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.app}>
        {desktop && (
          <View style={styles.sidebar}>
            <View style={styles.sidebarBrand}>
              <Text style={styles.logo}>TUGENDANE</Text>
              <Text style={styles.tagline}>No learner left behind.</Text>
            </View>
            <Text style={styles.navHeading}>LEARNING SPACE</Text>
            {navItems.map((item) => (
              <NavButton key={item.name} item={item} />
            ))}
            <View style={styles.sidebarBottom}>
              <Text style={styles.smallMuted}>Learn together.</Text>
              <Text style={styles.smallMuted}>Grow together.</Text>
            </View>
          </View>
        )}

        <View style={styles.main}>
          {!desktop && <Header />}

          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {screen === 'Dashboard' && <Dashboard />}
            {screen === 'Subjects' && <Subjects />}
            {screen === 'Lesson' && <Lesson />}
            {screen === 'Tutor' && <Tutor />}
            {screen === 'Progress' && <Progress />}
          </ScrollView>

          {!desktop && (
            <View style={styles.bottomNav}>
              {navItems.map((item) => (
                <NavButton key={item.name} item={item} />
              ))}
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bg },
  app: { flex: 1, flexDirection: 'row' },
  sidebar: {
    width: 245,
    backgroundColor: C.white,
    padding: 24,
    borderRightWidth: 1,
    borderRightColor: C.border,
  },
  sidebarBrand: { marginBottom: 48 },
  logo: { color: C.navy, fontSize: 21, fontWeight: '900', letterSpacing: 1.5 },
  tagline: { color: C.muted, fontSize: 11, marginTop: 5 },
  navHeading: {
    fontSize: 10,
    color: C.muted,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 14,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    marginBottom: 7,
    gap: 12,
  },
  navActive: { backgroundColor: C.pale },
  navIcon: { fontSize: 19, color: C.muted },
  navText: { fontSize: 13, color: C.muted, fontWeight: '600' },
  navTextActive: { color: C.blue, fontWeight: '800' },
  sidebarBottom: { marginTop: 'auto', gap: 5 },
  main: { flex: 1, minWidth: 0 },
  header: {
    height: 70,
    backgroundColor: C.white,
    paddingHorizontal: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  profile: {
    height: 38,
    width: 38,
    borderRadius: 20,
    backgroundColor: C.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileText: { color: C.green, fontWeight: '900' },
  content: {
    padding: 24,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 1100,
    alignSelf: 'center',
  },
  welcome: {
    backgroundColor: C.navy,
    borderRadius: 18,
    padding: 27,
    marginBottom: 28,
  },
  welcomeSmall: {
    color: '#9CC9F5',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  welcomeTitle: { color: C.white, fontSize: 27, fontWeight: '800' },
  welcomeDescription: {
    color: '#D5E2F1',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 9,
    marginBottom: 20,
    maxWidth: 520,
  },
  primaryButton: {
    backgroundColor: C.green,
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 9,
    alignSelf: 'flex-start',
  },
  primaryButtonText: { color: C.white, fontWeight: '800', fontSize: 13 },
  sectionTitle: {
    color: C.navy,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 15,
  },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  statCard: {
    flex: 1,
    backgroundColor: C.white,
    padding: 17,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
  },
  statNumber: { fontSize: 24, fontWeight: '900', color: C.navy, marginBottom: 5 },
  smallMuted: { color: C.muted, fontSize: 11 },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  link: { color: C.blue, fontWeight: '700', fontSize: 13, marginBottom: 12 },
  subjectGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginBottom: 25,
  },
  subjectCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    padding: 16,
    width: '47%',
    flexGrow: 1,
    flexBasis: 180,
    minWidth: 140,
  },
  subjectIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  subjectIconText: { fontSize: 23, fontWeight: '900' },
  subjectName: { color: C.navy, fontSize: 14, fontWeight: '800', marginBottom: 5 },
  progressTrack: {
    height: 6,
    backgroundColor: '#E9EEF4',
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 12,
    marginBottom: 7,
  },
  progressFill: { height: '100%', backgroundColor: C.green, borderRadius: 5 },
  tutorBanner: {
    backgroundColor: C.mint,
    borderRadius: 14,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    flexWrap: 'wrap',
  },
  tutorIcon: { fontSize: 25, color: C.green },
  tutorTitle: { color: C.navy, fontWeight: '800', fontSize: 14, marginBottom: 5 },
  tutorDescription: { color: C.text, fontSize: 11, lineHeight: 17 },
  tutorButton: { backgroundColor: C.green, padding: 11, borderRadius: 8 },
  tutorButtonText: { color: C.white, fontSize: 11, fontWeight: '800' },
  pageTitle: { fontSize: 25, color: C.navy, fontWeight: '900', marginBottom: 8 },
  pageDescription: { color: C.muted, fontSize: 13, lineHeight: 20, marginBottom: 25 },
  chapterCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    padding: 15,
    marginBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  chapterNumber: {
    width: 37,
    height: 37,
    borderRadius: 10,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapterNumberText: { color: C.blue, fontWeight: '900' },
  chapterTitle: { color: C.navy, fontWeight: '800', fontSize: 13, marginBottom: 5 },
  lessonHeader: {
    backgroundColor: C.navy,
    padding: 23,
    borderRadius: 15,
    marginTop: 12,
    marginBottom: 18,
  },
  lessonCard: {
    backgroundColor: C.white,
    padding: 20,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 15,
  },
  lessonText: { color: C.text, fontSize: 14, lineHeight: 23, marginTop: 8 },
  exampleBox: {
    backgroundColor: C.pale,
    padding: 17,
    borderRadius: 10,
    marginTop: 8,
  },
  exampleText: { color: C.blue, fontSize: 16, fontWeight: '800' },
  answerOption: {
    flexDirection: 'row',
    padding: 14,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 9,
    marginTop: 10,
    gap: 10,
  },
  answerSelected: { borderColor: C.blue, backgroundColor: C.pale },
  answerCorrect: { borderColor: C.green, backgroundColor: C.mint },
  answerWrong: { borderColor: C.red, backgroundColor: '#FFF0F0' },
  answerLetter: { color: C.blue, fontWeight: '900' },
  answerText: { color: C.text, fontSize: 13, flex: 1 },
  feedback: { marginTop: 15, padding: 14, borderRadius: 10 },
  feedbackCorrect: { backgroundColor: C.mint },
  feedbackWrong: { backgroundColor: '#FFF0F0' },
  feedbackTitle: { color: C.navy, fontWeight: '800', fontSize: 13 },
  tutorChat: { gap: 13, marginBottom: 25 },
  chatBubble: {
    backgroundColor: C.white,
    padding: 17,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: C.border,
  },
  userBubble: { backgroundColor: C.pale, alignSelf: 'flex-end', width: '90%' },
  chatLabel: { color: C.blue, fontWeight: '900', fontSize: 10, letterSpacing: 1 },
  questionInput: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 11,
    padding: 15,
    minHeight: 110,
    fontSize: 14,
    marginBottom: 15,
    color: C.text,
  },
  progressOverview: {
    backgroundColor: C.white,
    borderRadius: 14,
    padding: 23,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 28,
  },
  progressBig: { color: C.green, fontWeight: '900', fontSize: 42 },
  progressSubject: {
    backgroundColor: C.white,
    padding: 16,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 12,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.border,
    justifyContent: 'space-around',
    paddingVertical: 7,
  },
});

