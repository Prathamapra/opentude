import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutGrid,
  Compass,
  ShieldCheck,
  Video,
  Hash,
  BookOpen,
  CreditCard,
  Mail,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
  ArrowRight,
  ArrowUp,
  Check,
  Users,
  Mic,
  MicOff,
  Camera,
  CameraOff,
  Captions,
  RefreshCw,
  Send,
  Volume2,
  Pin,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Quote,
  Globe,
  Lock,
  Play,
  Award,
  AlertCircle,
  CheckCircle2,
  LogOut,
  Radio,
  Search,
  Bot,
  MessageSquarePlus,
  ArrowBigUp,
  ArrowBigDown,
  CornerDownRight,
  ExternalLink,
  Youtube,
  Github,
  FileText,
  Code2,
  Calendar,
  CheckSquare,
  Square,
  Terminal,
  MessageSquare,
  Clock,
  Filter,
  Share2,
  Bookmark,
  Layers,
  Download
} from 'lucide-react';

/**
 * ============================================================================
 * OPENTUDE — "Replaceing the mainstream education."
 * Minimalist Monochrome E-Learning Platform (Slate #64748B & Neutral #171717)
 * ============================================================================
 */

// --- DATA & MOCK CONTENT ---
const COHORT_STUDENTS = [
  { id: 's1', name: 'Aarav Patel', role: 'CS Senior • Cohort #4', status: 'Online • Building Raft Consensus', avatar: 'https://picsum.photos/seed/aarav/200/200', online: true },
  { id: 's2', name: 'Clara Lindholm', role: 'Backend Dev • Cohort #4', status: 'In Live Class • Camera Ready', avatar: 'https://picsum.photos/seed/clara/200/200', online: true },
  { id: 's3', name: 'Devon Brooks', role: 'AI Engineer • Cohort #2', status: 'Staked $150 • Applied ML', avatar: 'https://picsum.photos/seed/devon/200/200', online: true },
  { id: 's4', name: 'Mei-Ling Zhou', role: 'Product Designer • Cohort #1', status: 'Reviewing Design Tokens', avatar: 'https://picsum.photos/seed/meiling/200/200', online: true },
  { id: 's5', name: 'Jonas Weber', role: 'Systems Architect • Cohort #3', status: 'Idle • Studying Rust Async', avatar: 'https://picsum.photos/seed/jonas/200/200', online: true },
  { id: 's6', name: 'Amara Okafor', role: 'ML Researcher • Cohort #2', status: 'Online • LoRA Fine-Tuning', avatar: 'https://picsum.photos/seed/amara/200/200', online: true },
  { id: 's7', name: 'Mateo Silva', role: 'Quant Analyst • Cohort #5', status: 'Offline • Last seen 2h ago', avatar: 'https://picsum.photos/seed/mateo/200/200', online: false },
  { id: 's8', name: 'Hana Kim', role: 'Full-Stack Dev • Cohort #3', status: 'Offline • Last seen 5h ago', avatar: 'https://picsum.photos/seed/hana/200/200', online: false }
];

const INITIAL_CHANNELS = {
  'live-class-chat': [
    { id: 1, user: 'Dr. Elena Rostova', role: 'LECTURER', time: '20:14', text: 'Welcome to the live session. Keep questions flowing in #live-class-chat while we rotate 4 student cameras every 60 seconds.' },
    { id: 2, user: 'Aarav Patel', role: 'STUDENT', time: '20:16', text: 'That 1-minute 4-student rotation keeps everyone sharp without turning into a noisy free-for-all.' },
    { id: 3, user: 'Clara Lindholm', role: 'STUDENT', time: '20:18', text: 'Confirmed live captions are crisp on my end. Ready for the consensus lab walkthrough.' }
  ],
  'general': [
    { id: 4, user: 'Devon Brooks', role: 'STUDENT', time: '19:02', text: 'Just staked $150 on the Applied AI & ML track. Zero excuses until Milestone 6.' },
    { id: 5, user: 'Hana Kim', role: 'STUDENT', time: '19:11', text: 'Anyone pairing on the systems benchmark before Friday’s live review?' }
  ],
  'ai-roadmaps': [
    { id: 6, user: 'Sora Takahashi', role: 'LECTURER', time: '18:30', text: 'Tip: set weekly hours honestly when generating your AI roadmap so curated YouTube, GitHub & GfG resources match your real capacity.' },
    { id: 7, user: 'Jonas Weber', role: 'STUDENT', time: '18:44', text: 'Generated an Advanced 10-week Distributed Systems track—having direct GitHub repos and Scribd RFC templates per task saves hours.' }
  ],
  'accountability-proof': [
    { id: 8, user: 'Mateo Silva', role: 'VERIFIED', time: '17:50', text: 'Milestone 6/6 verified! $150 stake refund initiated to my card. Worth every late night.' },
    { id: 9, user: 'Amara Okafor', role: 'VERIFIED', time: '18:10', text: 'Submitted GitHub repo + live deployment URL for Applied ML Week 5 check-in.' }
  ],
  'doubt-help': [
    { id: 10, user: 'Aarav Patel', role: 'STUDENT', time: '16:25', text: 'Posted my Raft quorum question in the Doubt Forum and Dr. Rostova uploaded a 6-min whiteboard video + scheduled a live lab!' }
  ]
};

const INITIAL_DMS = {
  s2: [
    { id: 101, sender: 'Clara Lindholm', time: '20:42', text: 'Hey! Did you check the Raft leader election simulation from Dr. Rostova’s repo?' },
    { id: 102, sender: 'You', time: '20:44', text: 'Yes! Running the 5-node local Docker cluster right now. Want to compare latency logs?' },
    { id: 103, sender: 'Clara Lindholm', time: '20:45', text: '100%. Drop your p99 numbers here whenever your benchmark finishes.' }
  ],
  s3: [
    { id: 201, sender: 'Devon Brooks', time: '18:15', text: 'Are you staking on the Applied ML cohort next Monday?' },
    { id: 202, sender: 'You', time: '18:19', text: 'Thinking about locking $200 so I actually finish the LoRA fine-tuning capstone.' }
  ],
  s6: [
    { id: 301, sender: 'Amara Okafor', time: 'Yesterday', text: 'Shared my Scribd cheat sheet for Transformer attention dimensions—let me know if it helps!' }
  ],
  s4: [
    { id: 401, sender: 'Mei-Ling Zhou', time: '2d ago', text: 'Loved your minimalist UI breakdown in #general!' }
  ]
};

const INITIAL_DOUBT_THREADS = [
  {
    id: 'dt-1',
    title: 'Why does Raft require a majority quorum (N/2 + 1) instead of just 2 nodes for leader election?',
    body: 'In a 5-node cluster, if a network partition splits nodes into [2] and [3], why cannot the 2-node partition safely elect a leader if heartbeats timeout faster? Trying to implement split-brain prevention in Go.',
    author: 'Aarav Patel',
    authorRole: 'CS Senior • Cohort #4',
    flair: 'Distributed Systems',
    level: 'Intermediate',
    votes: 148,
    userVote: 0,
    timeAgo: '3 hours ago',
    keywords: ['raft', 'quorum', 'leader', 'election', 'majority', 'network', 'partition', 'split', 'brain', 'consensus'],
    lecturerAnswer: {
      lecturer: 'Dr. Elena Rostova',
      credentials: 'Principal Distributed Systems Lecturer',
      summary: 'Two disjoint majorities cannot exist in the same set of N nodes (Pigeonhole Principle). Because any two quorums of size floor(N/2)+1 must overlap by at least one node, that overlapping node guarantees the new leader has all committed log entries from the previous term.',
      videoTitle: 'Visualizing Overlapping Quorums & Split-Brain Prevention (Whiteboard Walkthrough)',
      videoDuration: '06:42',
      videoThumbnail: 'https://picsum.photos/seed/raftlecture/800/450',
      chapters: [
        { time: '00:00', label: 'Pigeonhole Principle in 5-Node Clusters' },
        { time: '02:15', label: 'Tracing Term Increments During Partition' },
        { time: '04:50', label: 'Live Go Code Fix for VoteRequest RPC' }
      ],
      transcript: 'Watch the overlapping node in the center: Node 3 voted in Term 4, so when Term 5 begins, Node 3 rejects any candidate whose log index lags behind...',
      liveSession: {
        title: 'Separate Live Deep-Dive: Implementing Raft Log Replication From Scratch',
        status: 'UPCOMING LIVE DOUBT ROOM',
        schedule: 'Tomorrow • 19:00 UTC (45-min Interactive Code Room)',
        attendees: 34
      }
    },
    comments: [
      {
        id: 'c-101',
        author: 'Jonas Weber',
        role: 'Systems Architect',
        time: '2 hours ago',
        text: 'That Pigeonhole Principle visualization at 02:15 in Dr. Rostova’s video finally made Term + LogIndex comparison click for me.',
        replies: [
          {
            id: 'c-102',
            author: 'Aarav Patel',
            role: 'OP',
            time: '1 hour ago',
            text: 'Same! Added the lastLogTerm check in my RequestVote handler and all chaos tests passed.'
          }
        ]
      }
    ]
  },
  {
    id: 'dt-2',
    title: 'How to prevent gradient vanishing when fine-tuning deep Transformer blocks with LoRA?',
    body: 'When setting rank r=8 on attention projections (q_proj, v_proj), my validation loss plateaus after epoch 2 on domain-specific medical text. Should I scale lora_alpha or include MLP layers?',
    author: 'Amara Okafor',
    authorRole: 'ML Researcher • Cohort #2',
    flair: 'Applied AI & ML',
    level: 'Advanced',
    votes: 112,
    userVote: 0,
    timeAgo: '6 hours ago',
    keywords: ['lora', 'transformer', 'gradient', 'vanishing', 'fine-tuning', 'alpha', 'rank', 'attention'],
    lecturerAnswer: {
      lecturer: 'Marcus Vance',
      credentials: 'Lead AI & Neural Engineering Lecturer',
      summary: 'Keep alpha = 2 * r (so alpha=16 for r=8) to maintain stable activation scaling, and target all linear layers (q, k, v, o, gate, up, down) rather than attention-only projections.',
      videoTitle: 'LoRA Rank vs Alpha Scaling & Target Module Selection',
      videoDuration: '08:19',
      videoThumbnail: 'https://picsum.photos/seed/loralecture/800/450',
      chapters: [
        { time: '00:00', label: 'Why Attention-Only LoRA Underfits' },
        { time: '03:40', label: 'Choosing Alpha/Rank Ratios' },
        { time: '06:10', label: 'Inspecting Gradient Norms in PyTorch' }
      ],
      transcript: 'When you freeze the base weights W0, the update delta-W is scaled by alpha over r. If you expand target_modules to include FFN gate and up projections...',
      liveSession: {
        title: 'Separate Live Lab: Debugging LoRA & QLoRA Memory/Loss Curves Live',
        status: 'LIVE REPLAY + Q&A ROOM',
        schedule: 'Thursday • 17:30 UTC (50-min PyTorch Walkthrough)',
        attendees: 61
      }
    },
    comments: [
      {
        id: 'c-201',
        author: 'Hana Kim',
        role: 'Full-Stack Dev',
        time: '4 hours ago',
        text: 'Adding gate_proj and up_proj dropped my perplexity by 18% immediately.',
        replies: []
      }
    ]
  },
  {
    id: 'dt-3',
    title: 'What is the cleanest way to structure design tokens for monochrome light & dark themes?',
    body: 'I am building a minimalist design system in React and struggling with semantic surface tokens versus raw Slate/Neutral hex values. Looking for scalable naming conventions.',
    author: 'Mei-Ling Zhou',
    authorRole: 'Product Designer • Cohort #1',
    flair: 'Design Systems',
    level: 'Beginner',
    votes: 89,
    userVote: 0,
    timeAgo: '1 day ago',
    keywords: ['design', 'tokens', 'dark', 'mode', 'monochrome', 'slate', 'css', 'theme', 'tailwind'],
    lecturerAnswer: {
      lecturer: 'Sora Takahashi',
      credentials: 'Principal Design Systems Lecturer',
      summary: 'Separate primitive tokens (neutral-900, slate-500) from semantic tokens (surface-primary, border-subtle, text-muted). Components should only ever reference semantic tokens.',
      videoTitle: 'Two-Tier Design Token Architecture in 5 Minutes',
      videoDuration: '05:14',
      videoThumbnail: 'https://picsum.photos/seed/designlecture/800/450',
      chapters: [
        { time: '00:00', label: 'Primitives vs Semantic Roles' },
        { time: '02:30', label: 'Contrast Ratios in Monochrome UI' }
      ],
      transcript: 'Never hardcode #171717 inside a card component. Map it to --bg-elevated so dark mode swaps cleanly at the root token layer...',
      liveSession: {
        title: 'Separate Live Critique: Auditing Student Monochrome UI Systems',
        status: 'UPCOMING LIVE ROOM',
        schedule: 'Friday • 16:00 UTC (60-min Live Figma + Code Review)',
        attendees: 47
      }
    },
    comments: []
  },
  {
    id: 'dt-4',
    title: 'How to avoid async lock contention across Tokio tasks when sharing an in-memory orderbook?',
    body: 'Using Arc<Mutex<BTreeMap>> causes tail latency spikes at 50k msg/sec. Should I shard the orderbook by symbol or switch to lock-free message passing channels?',
    author: 'Jonas Weber',
    authorRole: 'Systems Architect • Cohort #3',
    flair: 'Rust & Systems',
    level: 'Advanced',
    votes: 64,
    userVote: 0,
    timeAgo: '45 mins ago',
    keywords: ['tokio', 'mutex', 'async', 'rust', 'orderbook', 'lock', 'contention', 'latency'],
    lecturerAnswer: null,
    comments: [
      {
        id: 'c-401',
        author: 'Mateo Silva',
        role: 'Quant Analyst',
        time: '20 mins ago',
        text: 'Single-writer thread pinned to a CPU core fed by an SPSC ring buffer usually beats sharded Mutexes for matching engines.',
        replies: []
      }
    ]
  }
];

const INITIAL_COURSES = [
  {
    id: 'c1',
    title: 'Distributed Systems & Backend Architecture',
    category: 'Systems',
    level: 'Intermediate',
    duration: '8 Weeks',
    stakeAmount: 4999,
    completionRate: '94%',
    lecturer: 'Dr. Elena Rostova',
    seatsLeft: 6,
    image: 'https://picsum.photos/seed/opentude1/640/380',
    description: 'Build fault-tolerant consensus engines, event-driven pipelines, and high-throughput APIs from first principles.'
  },
  {
    id: 'c2',
    title: 'Applied AI Engineering & LLM Fine-Tuning',
    category: 'AI & ML',
    level: 'Advanced',
    duration: '10 Weeks',
    stakeAmount: 7999,
    completionRate: '91%',
    lecturer: 'Marcus Vance',
    seatsLeft: 4,
    image: 'https://picsum.photos/seed/opentude2/640/380',
    description: 'Train, quantize, evaluate, and deploy domain-specific foundation models with deterministic guardrails.'
  },
  {
    id: 'c3',
    title: 'Minimalist Product Design & Design Systems',
    category: 'Design',
    level: 'Beginner',
    duration: '6 Weeks',
    stakeAmount: 2999,
    completionRate: '97%',
    lecturer: 'Sora Takahashi',
    seatsLeft: 9,
    image: 'https://picsum.photos/seed/opentude3/640/380',
    description: 'Craft typographic hierarchy, accessible monochrome interfaces, and scalable React component primitives.'
  },
  {
    id: 'c4',
    title: 'Quantitative Finance & Algorithmic Execution',
    category: 'Finance',
    level: 'Advanced',
    duration: '12 Weeks',
    stakeAmount: 9999,
    completionRate: '89%',
    lecturer: 'Henrik Lindqvist',
    seatsLeft: 3,
    image: 'https://picsum.photos/seed/opentude4/640/380',
    description: 'Statistical arbitrage, market microstructure, and low-latency backtesting engines in Python and Rust.'
  },
  {
    id: 'c5',
    title: 'Full-Stack TypeScript & Edge Infrastructure',
    category: 'Systems',
    level: 'Beginner',
    duration: '6 Weeks',
    stakeAmount: 2999,
    completionRate: '96%',
    lecturer: 'Priya Nair',
    seatsLeft: 11,
    image: 'https://picsum.photos/seed/opentude5/640/380',
    description: 'Ship globally distributed web applications with zero-cold-start workers, SQLite replication, and strict types.'
  },
  {
    id: 'c6',
    title: 'Neural Rendering & Real-Time Shaders',
    category: 'AI & ML',
    level: 'Intermediate',
    duration: '8 Weeks',
    stakeAmount: 4999,
    completionRate: '92%',
    lecturer: 'Lukas Meyer',
    seatsLeft: 5,
    image: 'https://picsum.photos/seed/opentude6/640/380',
    description: 'Master GLSL, raymarching, Gaussian splatting, and GPU compute pipelines for interactive web visuals.'
  }
];

const TESTIMONIALS = [
  {
    name: 'Aarav Patel',
    role: 'Systems Engineer • Completed Distributed Systems Track',
    quote: 'Putting ₹4,999 via UPI on the line changed everything. Knowing I would get every rupee back upon shipping my final Raft cluster kept me focused when passive courses never could.',
    refunded: '₹4,999 Refunded via UPI'
  },
  {
    name: 'Clara Lindholm',
    role: 'ML Researcher • Completed Applied AI Track',
    quote: 'The 1-minute 4-student camera rotation in live lectures means you actually stay present. You cannot hide behind a muted icon for two hours.',
    refunded: '₹7,999 Refunded via UPI'
  },
  {
    name: 'Devon Brooks',
    role: 'Product Engineer • Completed Edge Infrastructure Track',
    quote: 'opentude’s AI roadmap stripped out 70% of filler content I already knew and gave me a 6-week sprint tailored directly to my skill gap.',
    refunded: '₹2,999 Refunded via UPI'
  }
];

const FAQS = [
  {
    q: 'How does the 100% money-back INR Stake Challenge work with UPI?',
    a: 'When you commit to a course or skill challenge, you deposit a refundable accountability stake (₹1,999–₹9,999) via UPI (GPay, PhonePe, Paytm, BHIM, or any UPI ID). Complete your assigned deliverable, upload code to GitHub or essays to Scribd, and once your mentor approves your work, 100% of your INR stake is refunded directly to your UPI ID.'
  },
  {
    q: 'What happens during the 1-minute 4-student live classroom rotation?',
    a: 'To preserve intimacy and focus without overwhelming bandwidth, the lecturer sees 4 active student video feeds at a time. Every 60 seconds, the grid automatically cycles to the next 4 students while the lecturer retains full master mute, video, and live caption controls.'
  },
  {
    q: 'How does the AI Roadmap gather web learning resources?',
    a: 'Based on your target topic, skill level (Beginner, Intermediate, or Advanced), and weekly hours, opentude indexes level-calibrated lectures from YouTube, open-source starter repos from GitHub, algorithmic drills from GeeksforGeeks, and technical notes/papers from Scribd & Official Docs.'
  },
  {
    q: 'What happens if my question in the Doubt Forum was already asked?',
    a: 'Our real-time similarity engine checks existing threads as you type. If another student already asked it, opentude immediately highlights and redirects you to that thread where the lecturer has posted a video explanation and/or scheduled a separate live deep-dive room.'
  }
];

const TEAM_D4U_MEMBERS = [
  {
    name: 'Kartik P Uranakar',
    role: 'Team Leader',
    initials: 'KU',
    focus: 'Product Vision, Cohort Architecture & Execution Strategy'
  },
  {
    name: 'aneesh Tiwari',
    role: 'Design and Thinking',
    initials: 'UT',
    focus: 'Monochrome Design System, UX Flows & Learner Experience'
  },
  {
    name: 'Pradyumna Puranik',
    role: 'Technical',
    initials: 'PP',
    focus: 'AI Roadmap Engine, Doubt Solver & Core Systems Engineering'
  },
  {
    name: 'Pratham Bhat',
    role: 'Technical',
    initials: 'PB',
    focus: 'Live Classroom Grid, UPI Escrow Logic & Full-Stack Infrastructure'
  }
];

// --- REUSABLE ANIMATED COUNTER HOOK ---
function AnimatedCounter({ end, suffix = '', prefix = '', duration = 1600 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    window.requestAnimationFrame(step);
  }, [started, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// --- MAIN APPLICATION COMPONENT ---
export function App() {
  // Navigation & Theme State
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Google Sign-In State
  const [user, setUser] = useState(null);
  const [googleModalOpen, setGoogleModalOpen] = useState(false);

  // AI Roadmap Generator State
  const [roadmapTopic, setRoadmapTopic] = useState('Distributed Systems & Consensus');
  const [roadmapLevel, setRoadmapLevel] = useState('Intermediate');
  const [roadmapHours, setRoadmapHours] = useState(10);
  const [roadmapGoal, setRoadmapGoal] = useState('Build and deploy a fault-tolerant storage engine');
  const [generatedRoadmap, setGeneratedRoadmap] = useState(null);
  const [expandedMilestone, setExpandedMilestone] = useState(0);
  const [resourceFilter, setResourceFilter] = useState('All');
  const [completedResourceIds, setCompletedResourceIds] = useState(['res-0-yt', 'res-0-gfg']);

  // In-App YouTube Video Player & Student Account Watch-Tracking State
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [videoWatchProgress, setVideoWatchProgress] = useState({
    'res-0-yt': 100,
    'res-1-yt': 45,
    'res-2-yt': 0
  });
  const [isSimulatingWatch, setIsSimulatingWatch] = useState(true);
  const [downloadedVideos, setDownloadedVideos] = useState(['res-0-yt']);
  const [downloadingVideoId, setDownloadingVideoId] = useState(null);

  // Dedicated AI Doubt Solver State
  const [doubtWidgetOpen, setDoubtWidgetOpen] = useState(false);
  const [solverCourse, setSolverCourse] = useState('Distributed Systems & Backend Architecture');
  const [solverLevel, setSolverLevel] = useState('Intermediate');
  const [solverPrompt, setSolverPrompt] = useState('');
  const [solverCodeSnippet, setSolverCodeSnippet] = useState('');
  const [isSolvingDoubt, setIsSolvingDoubt] = useState(false);
  const [solverHistory, setSolverHistory] = useState([
    {
      id: 'ds-init-1',
      question: 'How does consistent hashing minimize key remapping when a cache node goes offline?',
      course: 'Distributed Systems & Backend Architecture',
      level: 'Intermediate',
      timestamp: 'Today, 19:20',
      summary: 'Unlike modulo hashing (hash(key) % N), which remaps almost all keys when N changes, consistent hashing maps both nodes and keys onto a 360-degree ring (0 to 2^32 - 1). Only K/N keys need to move when a node joins or leaves.',
      steps: [
        'Hash each server IP onto multiple virtual nodes (vnodes) around the hash ring to prevent uneven load distribution.',
        'Hash the incoming key and walk clockwise on the ring until hitting the first server vnode.',
        'If a node fails, only keys between the failed node and its immediate predecessor shift to the next clockwise node.'
      ],
      codeExample: `// Clockwise lookup on sorted ring positions\nfunction getNode(ringKeys, keyHash) {\n  for (const pos of ringKeys) {\n    if (pos >= keyHash) return ringMap.get(pos);\n  }\n  return ringMap.get(ringKeys[0]); // wrap around\n}`,
      complexity: 'Lookup: O(log V) via binary search • Rebalance: O(K / N) keys moved'
    }
  ]);

  // Reddit-Inspired Doubt Forum & Duplicate Detection State
  const [doubtThreads, setDoubtThreads] = useState(INITIAL_DOUBT_THREADS);
  const [threadSort, setThreadSort] = useState('hot'); // 'hot' | 'unanswered' | 'lecturer' | 'live'
  const [threadFlairFilter, setThreadFlairFilter] = useState('All');
  const [threadSearchQuery, setThreadSearchQuery] = useState('');
  const [selectedThreadId, setSelectedThreadId] = useState('dt-1');
  const [highlightedThreadId, setHighlightedThreadId] = useState(null);
  const [askModalOpen, setAskModalOpen] = useState(false);
  const [newDoubtTitle, setNewDoubtTitle] = useState('');
  const [newDoubtBody, setNewDoubtBody] = useState('');
  const [newDoubtFlair, setNewDoubtFlair] = useState('Distributed Systems');
  const [playingVideoThreadId, setPlayingVideoThreadId] = useState(null);
  const [rsvpedSessions, setRsvpedSessions] = useState(['dt-1']);
  const [newCommentText, setNewCommentText] = useState('');

  // Stake Challenge State (INR & UPI)
  const [stakeAmount, setStakeAmount] = useState(4999);
  const [upiId, setUpiId] = useState('aarav.patel@okicici');
  const [upiApp, setUpiApp] = useState('GPay / UPI ID');
  const [selectedStakeCourse, setSelectedStakeCourse] = useState('Python Qt5 Desktop Engineering');
  const [customChallengeTopic, setCustomChallengeTopic] = useState('');
  const [proofUrls, setProofUrls] = useState({});
  const [proofNotes, setProofNotes] = useState({});
  const [activeStakes, setActiveStakes] = useState([
    {
      id: 'st-101',
      course: 'Python Qt5 Desktop Engineering',
      deliverableTitle: 'Build a Tabbed Web Browser Using Chromium (QWebEngineView)',
      deliverableSpecs: [
        'Multi-tab browsing with Back, Forward, Reload, and URL/Search bar navigation',
        'Persistent bookmarks & history stored locally in SQLite',
        'Custom dark/light monochrome toolbar & download manager'
      ],
      submissionPlatform: 'GitHub',
      submissionPlaceholder: 'https://github.com/username/pyqt5-chromium-browser',
      mentorName: 'Dr. Elena Rostova',
      amount: 4999,
      upiId: 'aarav.patel@okicici',
      progress: 65,
      deadline: '12 days left',
      submissionUrl: '',
      mentorReviewStatus: 'awaiting_submission', // 'awaiting_submission' | 'under_review' | 'approved'
      mentorFeedback: '',
      status: 'In Progress • Build Chromium Browser & Submit GitHub Repo'
    },
    {
      id: 'st-102',
      course: 'Tech Policy & AI Ethics Essay Track',
      deliverableTitle: 'Publish a 3,500-Word Cited Research Essay on Algorithmic Accountability',
      deliverableSpecs: [
        'Comparative analysis of global AI audit frameworks with 15+ primary citations',
        'Structured executive summary, methodology, and policy recommendations',
        'Formatted PDF manuscript uploaded publicly to Scribd'
      ],
      submissionPlatform: 'Scribd',
      submissionPlaceholder: 'https://www.scribd.com/document/your-essay-slug',
      mentorName: 'Sora Takahashi',
      amount: 2999,
      upiId: 'aarav.patel@okicici',
      progress: 80,
      deadline: '6 days left',
      submissionUrl: '',
      mentorReviewStatus: 'awaiting_submission',
      mentorFeedback: '',
      status: 'In Progress • Upload Final Essay PDF to Scribd for Mentor Audit'
    }
  ]);

  // Live Classroom State (1-Minute 4-Student Rotation + Lecturer Controls)
  const [rotationBatch, setRotationBatch] = useState(0); // 0 = students 0..3, 1 = students 4..7
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [rotationPaused, setRotationPaused] = useState(false);
  const [lecturerMic, setLecturerMic] = useState(true);
  const [lecturerCam, setLecturerCam] = useState(true);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [captionIndex, setCaptionIndex] = useState(0);
  const [studentMediaOverrides, setStudentMediaOverrides] = useState({});

  const liveCaptions = [
    'Dr. Rostova: "Notice how Raft guarantees leader completeness by requiring majority quorum votes..."',
    'Dr. Rostova: "Every 60 seconds our grid cycles 4 students—Aarav, Clara, Devon, and Mei-Ling are up now."',
    'Dr. Rostova: "Drop your edge-case questions in #live-class-chat or escalate to the Doubt Forum."'
  ];

  // Community Hub (Discord-style + Private 1-on-1 DMs) State
  const [communityMode, setCommunityMode] = useState('channels'); // 'channels' | 'dms'
  const [activeChannel, setActiveChannel] = useState('live-class-chat');
  const [channelMessages, setChannelMessages] = useState(INITIAL_CHANNELS);
  const [chatInput, setChatInput] = useState('');
  const [activeDmPeerId, setActiveDmPeerId] = useState('s2');
  const [dmThreads, setDmThreads] = useState(INITIAL_DMS);
  const [unreadDms, setUnreadDms] = useState({ s3: 1 });
  const [dmSearchQuery, setDmSearchQuery] = useState('');

  // Courses Filter State
  const [courseFilter, setCourseFilter] = useState('All');

  // Testimonial Carousel & FAQ Accordion State
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  // Contact Form State & Validation
  const [contactForm, setContactForm] = useState({ name: '', email: '', role: 'Student', message: '' });
  const [contactErrors, setContactErrors] = useState({});
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // --- EFFECTS ---
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrollY(currentY);
      setShowBackToTop(currentY > 360);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Generate default roadmap on initial mount
  useEffect(() => {
    buildRoadmapData(roadmapTopic, roadmapLevel, roadmapHours, roadmapGoal);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 1-Minute (60-second) Student Rotation Timer for Live Classroom
  useEffect(() => {
    if (rotationPaused) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRotationBatch((b) => (b === 0 ? 1 : 0));
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [rotationPaused]);

  // Simulated Live Captions Cycler
  useEffect(() => {
    if (!captionsEnabled) return;
    const capTimer = setInterval(() => {
      setCaptionIndex((i) => (i + 1) % liveCaptions.length);
    }, 4500);
    return () => clearInterval(capTimer);
  }, [captionsEnabled, liveCaptions.length]);

  // Real-time Watch-Progress Tracker when In-App YouTube Player is Open
  useEffect(() => {
    if (!activeVideoModal || !isSimulatingWatch) return;
    const watchTimer = setInterval(() => {
      setVideoWatchProgress((prev) => {
        const currentPct = prev[activeVideoModal.id] || 0;
        if (currentPct >= 100) return prev;
        const nextPct = Math.min(100, currentPct + 10);
        if (nextPct === 100) {
          setCompletedResourceIds((ids) =>
            ids.includes(activeVideoModal.id) ? ids : [...ids, activeVideoModal.id]
          );
          triggerToast(`100% watched! "${activeVideoModal.title}" logged to your account.`);
        }
        return { ...prev, [activeVideoModal.id]: nextPct };
      });
    }, 1500);
    return () => clearInterval(watchTimer);
  }, [activeVideoModal, isSimulatingWatch]);

  // --- HELPERS ---
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const navigateTo = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Download Video Lesson for Offline Study & Save Study Bundle File
  const handleDownloadVideo = (videoObj) => {
    if (!videoObj || downloadingVideoId === videoObj.id) return;
    setDownloadingVideoId(videoObj.id);
    triggerToast(`Preparing offline video package for "${videoObj.title}"...`);

    setTimeout(() => {
      const slug = videoObj.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const offlineManifest = [
        `OPENTUDE OFFLINE VIDEO LESSON PACKAGE`,
        `======================================`,
        `Title: ${videoObj.title}`,
        `Metadata: ${videoObj.meta || 'opentude Verified Lecture'}`,
        `Stream Reference: ${videoObj.embedUrl || videoObj.url || 'https://www.youtube.com'}`,
        `Account: ${user ? user.name : 'Student Learner'}`,
        `Downloaded At: ${new Date().toLocaleString()}`,
        ``,
        `Status: Saved to your opentude Offline Library for distraction-free study.`
      ].join('\n');

      const blob = new Blob([offlineManifest], { type: 'text/plain;charset=utf-8' });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `opentude-${slug || 'lesson'}-offline.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);

      setDownloadedVideos((prev) => (prev.includes(videoObj.id) ? prev : [...prev, videoObj.id]));
      setDownloadingVideoId(null);
      triggerToast(`Downloaded "${videoObj.title}" for offline playback!`);
    }, 900);
  };

  // Generate AI Roadmap Logic with Level-Tailored Web Resources (YouTube, GitHub, GeeksforGeeks, Scribd, Official Docs)
  const buildRoadmapData = (topic, level, hours, goal) => {
    const weeksTotal = Math.max(4, Math.min(16, Math.round(80 / Math.max(4, hours))));
    const encodedTopic = encodeURIComponent(topic);
    const slugTopic = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const levelTone =
      level === 'Beginner'
        ? {
            ytPrefix: 'Beginner Visual Guide & Crash Course:',
            ghPrefix: 'starter-template-',
            gfgPrefix: 'Fundamentals & Step-by-Step Guide:',
            scribdPrefix: 'Illustrated Cheat Sheet & Lecture Notes:',
            docsPrefix: 'Getting Started Official Docs:'
          }
        : level === 'Intermediate'
        ? {
            ytPrefix: 'Architecture Deep Dive & Implementation:',
            ghPrefix: 'production-patterns-',
            gfgPrefix: 'Data Structures & Concurrency Patterns:',
            scribdPrefix: 'System Trade-Off Matrix & Study Guide:',
            docsPrefix: 'Core Specification & API Reference:'
          }
        : {
            ytPrefix: 'Research Seminar & Internals Breakdown:',
            ghPrefix: 'high-throughput-kernel-',
            gfgPrefix: 'Advanced Algorithmic Optimization:',
            scribdPrefix: 'Whitepapers, RFCs & Formal Proofs:',
            docsPrefix: 'Protocol Internals & Performance Tuning:'
          };

    const phases = [
      {
        week: `Weeks 1–${Math.max(1, Math.floor(weeksTotal * 0.25))}`,
        title: `Foundational Mental Models in ${topic}`,
        hoursNeeded: `${hours * Math.max(1, Math.floor(weeksTotal * 0.25))} hrs`,
        summary: `Calibrated for ${level} learners. Strip away academic bloat and master core primitives directly aligned with: "${goal}".`,
        tasks: [
          'Diagnostic architecture & core abstractions audit',
          'Build minimal working prototype from scratch without frameworks',
          'Peer review check-in inside #ai-roadmaps study pod'
        ],
        resources: [
          {
            id: 'res-0-yt',
            platform: 'YouTube',
            youtubeId: 'c8-eAzxnUi8',
            durationSec: 2520,
            title: `${levelTone.ytPrefix} ${topic} First Principles`,
            meta: level === 'Beginner' ? '42 mins • Visual Walkthrough' : '1 hr 15 mins • Lecture & Whiteboard',
            levelTag: level,
            url: `https://www.youtube.com/results?search_query=${encodedTopic}+${encodeURIComponent(level)}+lecture`
          },
          {
            id: 'res-0-gh',
            platform: 'GitHub',
            title: `${levelTone.ghPrefix}${slugTopic} (Interactive Labs & Tests)`,
            meta: '4.8k ★ • MIT License • Reproducible Repo',
            levelTag: level,
            url: `https://github.com/search?q=${encodedTopic}+${encodeURIComponent(level)}&type=repositories`
          },
          {
            id: 'res-0-gfg',
            platform: 'GeeksforGeeks',
            title: `${levelTone.gfgPrefix} ${topic}`,
            meta: '14 Practice Problems • Editorial + Complexity',
            levelTag: level,
            url: `https://www.geeksforgeeks.org/search/?gq=${encodedTopic}`
          },
          {
            id: 'res-0-scribd',
            platform: 'Scribd',
            title: `${levelTone.scribdPrefix} ${topic}`,
            meta: '34 Pages • Annotated Diagrams & Notes',
            levelTag: level,
            url: `https://www.scribd.com/search?query=${encodedTopic}+notes`
          },
          {
            id: 'res-0-docs',
            platform: 'Official Docs',
            title: `${levelTone.docsPrefix} ${topic}`,
            meta: 'Canonical Specification & Reference',
            levelTag: level,
            url: `https://developer.mozilla.org/en-US/search?q=${encodedTopic}`
          }
        ]
      },
      {
        week: `Weeks ${Math.max(2, Math.floor(weeksTotal * 0.25) + 1)}–${Math.max(3, Math.floor(weeksTotal * 0.6))}`,
        title: 'Applied Systems & Real-World Edge Cases',
        hoursNeeded: `${hours * 2} hrs`,
        summary: 'Transition from theory to production-grade implementation under realistic constraints and failure modes.',
        tasks: [
          'Implement fault injection, benchmarking & bottleneck profiling',
          'Live lecturer code walkthrough (1-min 4-student active feedback)',
          'Mid-track verification checkpoint for Stake Challenge eligibility'
        ],
        resources: [
          {
            id: 'res-1-yt',
            platform: 'YouTube',
            youtubeId: '64785562',
            embedUrl: 'https://www.youtube.com/embed/Uh9643c2P6k',
            durationSec: 3480,
            title: `Production Failure Modes & Live Debugging in ${topic}`,
            meta: '58 mins • Engineering Postmortem',
            levelTag: level,
            url: `https://www.youtube.com/results?search_query=${encodedTopic}+production+case+study`
          },
          {
            id: 'res-1-gh',
            platform: 'GitHub',
            title: `awesome-${slugTopic}-benchmarks & Chaos Suite`,
            meta: '3.1k ★ • Docker + CI Workflows Included',
            levelTag: level,
            url: `https://github.com/search?q=${encodedTopic}+benchmarks&type=repositories`
          },
          {
            id: 'res-1-gfg',
            platform: 'GeeksforGeeks',
            title: `System Design & Concurrency Edge Cases for ${topic}`,
            meta: '18 Curated Lab Scenarios',
            levelTag: level,
            url: `https://www.geeksforgeeks.org/search/?gq=${encodedTopic}+system+design`
          },
          {
            id: 'res-1-scribd',
            platform: 'Scribd',
            title: `${level} Architecture RFCs & Design Review Handbook`,
            meta: '26 Pages • Production Runbook',
            levelTag: level,
            url: `https://www.scribd.com/search?query=${encodedTopic}+architecture`
          }
        ]
      },
      {
        week: `Weeks ${Math.max(4, Math.floor(weeksTotal * 0.6) + 1)}–${weeksTotal}`,
        title: 'Capstone Deployment & Proof-of-Mastery Defense',
        hoursNeeded: `${hours * 2} hrs`,
        summary: 'Ship an end-to-end verifiable artifact reviewed by industry lecturers to unlock your 100% stake refund.',
        tasks: [
          'Deploy reproducible system with full telemetry & documentation',
          '10-minute live defense during cohort showcase',
          'Automated escrow release & verified opentude credential issuance'
        ],
        resources: [
          {
            id: 'res-2-yt',
            platform: 'YouTube',
            embedUrl: 'https://www.youtube.com/embed/8hly31xKli0',
            durationSec: 2100,
            title: `How to Present & Defend a ${topic} Capstone Architecture`,
            meta: '35 mins • Lecturer Rubric Walkthrough',
            levelTag: level,
            url: `https://www.youtube.com/results?search_query=${encodedTopic}+capstone+architecture`
          },
          {
            id: 'res-2-gh',
            platform: 'GitHub',
            title: `opentude-capstone-harness-${slugTopic}`,
            meta: '1.9k ★ • Automated Verification Suite',
            levelTag: level,
            url: `https://github.com/search?q=${encodedTopic}+verification+harness&type=repositories`
          },
          {
            id: 'res-2-gfg',
            platform: 'GeeksforGeeks',
            title: `Final Optimization Checklist & Profiling Quiz for ${topic}`,
            meta: '25 Assessment Questions',
            levelTag: level,
            url: `https://www.geeksforgeeks.org/search/?gq=${encodedTopic}+optimization`
          },
          {
            id: 'res-2-scribd',
            platform: 'Scribd',
            title: `Capstone Defense Slide Deck & Technical Whitepaper Template`,
            meta: '19 Pages • Verified Graduate Sample',
            levelTag: level,
            url: `https://www.scribd.com/search?query=${encodedTopic}+whitepaper`
          }
        ]
      }
    ];

    setGeneratedRoadmap({
      topic,
      level,
      hours,
      goal,
      estimatedWeeks: weeksTotal,
      recommendedStake: level === 'Beginner' ? 2999 : level === 'Intermediate' ? 4999 : 7999,
      phases
    });
  };

  const handleRoadmapSubmit = (e) => {
    e.preventDefault();
    buildRoadmapData(roadmapTopic, roadmapLevel, Number(roadmapHours), roadmapGoal);
    setExpandedMilestone(0);
    triggerToast(`AI Roadmap & ${roadmapLevel}-level web resources generated!`);
  };

  // Toggle Curated Web Resource Completion
  const toggleResourceCompleted = (resId) => {
    setCompletedResourceIds((prev) =>
      prev.includes(resId) ? prev.filter((id) => id !== resId) : [...prev, resId]
    );
  };

  // Compute Account-Wide Learning Completion Percentage
  const totalRoadmapResources = generatedRoadmap
    ? generatedRoadmap.phases.reduce((acc, p) => acc + (p.resources?.length || 0), 0)
    : 13;
  const accountCompletionPct = Math.min(
    100,
    Math.round((completedResourceIds.length / Math.max(1, totalRoadmapResources)) * 100)
  );

  // Blueprint Generator for Concrete Capstone Deliverables & Upload Platform (GitHub vs Scribd)
  const getChallengeBlueprint = (courseTitle) => {
    const lower = courseTitle.toLowerCase();
    if (lower.includes('qt5') || lower.includes('python') || lower.includes('browser')) {
      return {
        deliverableTitle: 'Build a Tabbed Web Browser Using Chromium (PyQt5 + QWebEngineView)',
        deliverableSpecs: [
          'Multi-tab Chromium rendering engine with Back, Forward, Reload, and URL bar',
          'Local SQLite bookmarks & browsing history persistence',
          'Clean modular Python codebase with README & requirements.txt'
        ],
        submissionPlatform: 'GitHub',
        submissionPlaceholder: 'https://github.com/username/pyqt5-chromium-browser',
        mentorName: 'Dr. Elena Rostova'
      };
    }
    if (
      lower.includes('essay') ||
      lower.includes('writing') ||
      lower.includes('policy') ||
      lower.includes('philosophy') ||
      lower.includes('literature') ||
      lower.includes('research')
    ) {
      return {
        deliverableTitle: `Publish a 3,000+ Word Cited Research Essay & Synthesis on ${courseTitle}`,
        deliverableSpecs: [
          'Original thesis backed by at least 12 peer-reviewed or primary sources',
          'Structured abstract, critical counter-arguments, and formatted bibliography',
          'Uploaded as a public document on Scribd for mentor annotation'
        ],
        submissionPlatform: 'Scribd',
        submissionPlaceholder: 'https://www.scribd.com/document/your-research-paper',
        mentorName: 'Sora Takahashi'
      };
    }
    if (lower.includes('design')) {
      return {
        deliverableTitle: 'Ship a Complete Monochrome Multi-Brand Design System & React Primitive Kit',
        deliverableSpecs: [
          'Semantic light/dark token architecture with WCAG AAA contrast compliance',
          '12 accessible interactive components documented in Storybook',
          'Source repository pushed to GitHub with live preview link'
        ],
        submissionPlatform: 'GitHub',
        submissionPlaceholder: 'https://github.com/username/monochrome-design-system',
        mentorName: 'Sora Takahashi'
      };
    }
    if (lower.includes('ai') || lower.includes('ml') || lower.includes('neural')) {
      return {
        deliverableTitle: 'Fine-Tune & Benchmark a Domain-Specific LLM with Evaluation Harness',
        deliverableSpecs: [
          'Reproducible QLoRA/LoRA training pipeline with loss & perplexity logs',
          'Automated hallucination & latency evaluation script',
          'Complete training code & model card pushed to GitHub'
        ],
        submissionPlatform: 'GitHub',
        submissionPlaceholder: 'https://github.com/username/domain-llm-finetune',
        mentorName: 'Marcus Vance'
      };
    }
    if (lower.includes('finance') || lower.includes('quant')) {
      return {
        deliverableTitle: 'Build a Low-Latency Orderbook Simulator & Statistical Arbitrage Backtester',
        deliverableSpecs: [
          'Tick-by-tick limit orderbook matching engine with Sharpe & drawdown metrics',
          'Slippage & transaction cost sensitivity report',
          'Full source code & Jupyter/Rust benchmarks uploaded to GitHub'
        ],
        submissionPlatform: 'GitHub',
        submissionPlaceholder: 'https://github.com/username/quant-orderbook-engine',
        mentorName: 'Henrik Lindqvist'
      };
    }
    return {
      deliverableTitle: `Build & Deploy a Fault-Tolerant Capstone System for ${courseTitle}`,
      deliverableSpecs: [
        'Working end-to-end implementation with automated integration tests',
        'Architecture diagram & failure-mode benchmark documentation',
        'Public GitHub repository verified by your assigned mentor'
      ],
      submissionPlatform: 'GitHub',
      submissionPlaceholder: 'https://github.com/username/capstone-project',
      mentorName: 'Dr. Elena Rostova'
    };
  };

  // AI Doubt Solver Submit Handler
  const handleSolveDoubt = (e) => {
    e.preventDefault();
    if (!solverPrompt.trim()) return;
    setIsSolvingDoubt(true);

    setTimeout(() => {
      const q = solverPrompt.trim();
      const newResolution = {
        id: `ds-${Date.now()}`,
        question: q,
        course: solverCourse,
        level: solverLevel,
        timestamp: 'Just now',
        summary: `At the ${solverLevel} level in ${solverCourse}, this issue stems from how state transitions and boundary conditions are handled under concurrent or edge-case inputs.`,
        steps: [
          `Isolate the invariant: verify what must remain true before and after "${q.slice(0, 52)}${q.length > 52 ? '...' : ''}".`,
          'Eliminate implicit shared state or unvalidated assumptions at module boundaries.',
          'Benchmark with deterministic test vectors before scaling up load or dataset size.'
        ],
        codeExample: solverCodeSnippet.trim()
          ? `// Refined & Annotated Version (${solverLevel})\n${solverCodeSnippet.trim()}\n// ✓ Added boundary guard & deterministic error handling`
          : `// Reference Pattern for ${solverCourse}\nasync function executeVerifiedStep(input, context) {\n  if (!input) throw new Error("Invariant violated: missing input");\n  const result = await context.process(input);\n  return { ok: true, result };\n}`,
        complexity: 'Time: O(N log N) • Space: O(N) auxiliary'
      };

      setSolverHistory((prev) => [newResolution, ...prev]);
      setSolverPrompt('');
      setSolverCodeSnippet('');
      setIsSolvingDoubt(false);
      triggerToast('AI Doubt Solver generated a step-by-step resolution.');
    }, 550);
  };

  // Real-time Duplicate Question Matcher for Reddit-Style Doubt Forum
  const findMatchingExistingThread = (queryText) => {
    const cleaned = queryText.toLowerCase().trim();
    if (cleaned.length < 5) return null;
    const tokens = cleaned
      .replace(/[^a-z0-9\s-]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 3 && !['what', 'does', 'when', 'with', 'from', 'that', 'this', 'have', 'into'].includes(w));

    if (tokens.length === 0) return null;

    let bestMatch = null;
    let bestScore = 0;

    for (const thread of doubtThreads) {
      const haystack = `${thread.title} ${thread.body} ${thread.keywords.join(' ')}`.toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        if (haystack.includes(tok)) score += 1;
      }
      if (score >= 2 && score > bestScore) {
        bestScore = score;
        bestMatch = thread;
      }
    }
    return bestMatch;
  };

  const duplicateMatch = findMatchingExistingThread(newDoubtTitle);

  // Redirect directly to an already-answered thread
  const handleRedirectToExistingThread = (threadId) => {
    setAskModalOpen(false);
    setSelectedThreadId(threadId);
    setHighlightedThreadId(threadId);
    setPlayingVideoThreadId(threadId);
    setNewDoubtTitle('');
    setNewDoubtBody('');
    triggerToast('Redirected to existing lecturer-answered thread!');
    setTimeout(() => setHighlightedThreadId(null), 3200);
  };

  // Create New Doubt Thread (or auto-redirect if duplicate detected on submit)
  const handleCreateDoubtThread = (e) => {
    e.preventDefault();
    if (!newDoubtTitle.trim() || !newDoubtBody.trim()) return;

    if (duplicateMatch) {
      handleRedirectToExistingThread(duplicateMatch.id);
      return;
    }

    const created = {
      id: `dt-${Date.now()}`,
      title: newDoubtTitle.trim(),
      body: newDoubtBody.trim(),
      author: user ? user.name : 'Student Learner',
      authorRole: 'Cohort Member',
      flair: newDoubtFlair,
      level: roadmapLevel,
      votes: 1,
      userVote: 1,
      timeAgo: 'Just now',
      keywords: newDoubtTitle.toLowerCase().split(/\s+/).filter((w) => w.length > 3),
      lecturerAnswer: null,
      comments: []
    };

    setDoubtThreads((prev) => [created, ...prev]);
    setSelectedThreadId(created.id);
    setAskModalOpen(false);
    setNewDoubtTitle('');
    setNewDoubtBody('');
    triggerToast('Doubt thread published! Lecturers notified for video response.');
  };

  // Upvote / Downvote Reddit Thread
  const handleVoteThread = (threadId, dir) => {
    setDoubtThreads((prev) =>
      prev.map((t) => {
        if (t.id !== threadId) return t;
        const nextVote = t.userVote === dir ? 0 : dir;
        const delta = nextVote - t.userVote;
        return { ...t, votes: t.votes + delta, userVote: nextVote };
      })
    );
  };

  // Add Comment to Doubt Thread
  const handleAddThreadComment = (e, threadId) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    setDoubtThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              comments: [
                ...t.comments,
                {
                  id: `c-${Date.now()}`,
                  author: user ? user.name : 'Cohort Student',
                  role: 'Peer',
                  time: 'Just now',
                  text: newCommentText.trim(),
                  replies: []
                }
              ]
            }
          : t
      )
    );
    setNewCommentText('');
    triggerToast('Peer reply added to thread.');
  };

  // Stake Challenge Handler (INR + UPI)
  const handleJoinStake = (courseName = selectedStakeCourse, amount = stakeAmount) => {
    const cleanUpi = upiId.trim();
    if (!cleanUpi || !cleanUpi.includes('@')) {
      triggerToast('Please enter a valid Indian UPI ID (e.g. name@okicici or 9876543210@ybl).');
      navigateTo('challenges');
      return;
    }
    const finalTopic = courseName.trim() || selectedStakeCourse;
    const blueprint = getChallengeBlueprint(finalTopic);
    const newEntry = {
      id: `st-${Date.now()}`,
      course: finalTopic,
      deliverableTitle: blueprint.deliverableTitle,
      deliverableSpecs: blueprint.deliverableSpecs,
      submissionPlatform: blueprint.submissionPlatform,
      submissionPlaceholder: blueprint.submissionPlaceholder,
      mentorName: blueprint.mentorName,
      amount: Number(amount),
      upiId: cleanUpi,
      progress: 15,
      deadline: '42 days left',
      submissionUrl: '',
      mentorReviewStatus: 'awaiting_submission',
      mentorFeedback: '',
      status: `UPI Escrow Locked (${cleanUpi}) • Deliverable Assigned (${blueprint.submissionPlatform})`
    };
    setActiveStakes((prev) => [newEntry, ...prev]);
    triggerToast(`₹${Number(amount).toLocaleString('en-IN')} locked via UPI (${cleanUpi})! Deliverable assigned.`);
    navigateTo('challenges');
  };

  // Submit GitHub Repo (for Code) or Scribd Document (for Essays) for Mentor Verification
  const handleSubmitChallengeProof = (id) => {
    const stakeItem = activeStakes.find((s) => s.id === id);
    if (!stakeItem) return;
    const url = (proofUrls[id] || '').trim();
    const note = (proofNotes[id] || '').trim();

    if (!url) {
      triggerToast(`Please paste your ${stakeItem.submissionPlatform} URL first.`);
      return;
    }

    const expectedDomain = stakeItem.submissionPlatform.toLowerCase();
    if (!url.toLowerCase().includes(expectedDomain)) {
      triggerToast(
        `Invalid link: Please upload your work to ${stakeItem.submissionPlatform} and paste a valid ${expectedDomain}.com URL.`
      );
      return;
    }

    setActiveStakes((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              progress: 90,
              submissionUrl: url,
              mentorReviewStatus: 'under_review',
              status: `Submitted to ${item.submissionPlatform} • Awaiting ${item.mentorName}'s Audit`
            }
          : item
      )
    );
    triggerToast(`${stakeItem.submissionPlatform} link sent to ${stakeItem.mentorName} for inspection!`);

    // Simulate Mentor Inspection & Instant UPI INR Refund
    setTimeout(() => {
      setActiveStakes((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                progress: 100,
                mentorReviewStatus: 'approved',
                mentorFeedback:
                  note
                    ? `Inspected ${url} and reviewed your notes ("${note}"). All deliverable criteria verified—100% refund of ₹${item.amount.toLocaleString('en-IN')} sent to UPI ID ${item.upiId}.`
                    : `Inspected ${url}. Architecture, deliverable criteria, and proof-of-work verified—100% refund of ₹${item.amount.toLocaleString('en-IN')} sent to UPI ID ${item.upiId}.`,
                status: `Mentor Approved • ₹${item.amount.toLocaleString('en-IN')} Refunded to ${item.upiId}`
              }
            : item
        )
      );
      triggerToast(
        `Mentor ${stakeItem.mentorName} approved! ₹${stakeItem.amount.toLocaleString('en-IN')} refunded to ${stakeItem.upiId}.`
      );
    }, 2200);
  };

  // Lecturer Controls over Student Media in Live Classroom
  const toggleStudentControl = (studentId, type) => {
    setStudentMediaOverrides((prev) => {
      const current = prev[studentId] || { mic: true, cam: true };
      return {
        ...prev,
        [studentId]: {
          ...current,
          [type]: !current[type]
        }
      };
    });
  };

  const muteAllActiveStudents = () => {
    const activeFour = COHORT_STUDENTS.slice(rotationBatch * 4, rotationBatch * 4 + 4);
    const updated = { ...studentMediaOverrides };
    activeFour.forEach((s) => {
      updated[s.id] = { ...(updated[s.id] || { cam: true }), mic: false };
    });
    setStudentMediaOverrides(updated);
    triggerToast('Lecturer muted all 4 currently visible students.');
  };

  // Community Chat Message Handler (Channels & Private 1-on-1 DMs)
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    if (communityMode === 'dms') {
      const newDm = {
        id: Date.now(),
        sender: 'You',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: chatInput.trim()
      };
      setDmThreads((prev) => ({
        ...prev,
        [activeDmPeerId]: [...(prev[activeDmPeerId] || []), newDm]
      }));
      setChatInput('');

      const peer = COHORT_STUDENTS.find((s) => s.id === activeDmPeerId);
      if (peer) {
        setTimeout(() => {
          setDmThreads((prev) => ({
            ...prev,
            [activeDmPeerId]: [
              ...(prev[activeDmPeerId] || []),
              {
                id: Date.now() + 1,
                sender: peer.name,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                text: `Got it! Let's sync right after Dr. Rostova's 1-minute rotation check-in.`
              }
            ]
          }));
        }, 1100);
      }
      return;
    }

    const newMsg = {
      id: Date.now(),
      user: user ? user.name : 'Guest Student',
      role: user ? 'VERIFIED' : 'STUDENT',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: chatInput.trim()
    };
    setChannelMessages((prev) => ({
      ...prev,
      [activeChannel]: [...(prev[activeChannel] || []), newMsg]
    }));
    setChatInput('');
  };

  // Contact Form Validation
  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!contactForm.name.trim()) errs.name = 'Full name is required.';
    if (!contactForm.email.trim() || !/^\S+@\S+\.\S+$/.test(contactForm.email)) {
      errs.email = 'Enter a valid email address.';
    }
    if (!contactForm.message.trim() || contactForm.message.trim().length < 10) {
      errs.message = 'Please enter at least 10 characters.';
    }
    setContactErrors(errs);
    if (Object.keys(errs).length === 0) {
      setContactSubmitted(true);
      triggerToast('Message sent to the opentude academic team.');
    }
  };

  // Simulated Google OAuth Sign-In
  const handleGoogleLogin = (profile) => {
    setUser(profile);
    setGoogleModalOpen(false);
    triggerToast(`Signed in via Google as ${profile.name}`);
  };

  // Monochrome Theme Tokens (Slate #64748B & Neutral #171717)
  const theme = {
    bg: darkMode ? 'bg-[#0F0F10] text-neutral-100' : 'bg-white text-[#171717]',
    surface: darkMode ? 'bg-[#18181B] border-neutral-800' : 'bg-[#F8FAFC] border-neutral-200',
    card: darkMode ? 'bg-[#141416] border-neutral-800 hover:border-neutral-700' : 'bg-white border-neutral-200 hover:border-[#64748B]',
    sidebar: darkMode ? 'bg-[#121214] border-neutral-800' : 'bg-[#FAFAFA] border-neutral-200',
    mutedText: darkMode ? 'text-neutral-400' : 'text-[#64748B]',
    primaryBtn: darkMode
      ? 'bg-white text-[#171717] hover:bg-neutral-200'
      : 'bg-[#171717] text-white hover:bg-neutral-800',
    secondaryBtn: darkMode
      ? 'bg-neutral-900 text-neutral-200 border-neutral-700 hover:bg-neutral-800'
      : 'bg-white text-[#171717] border-neutral-300 hover:bg-neutral-100'
  };

  const navItems = [
    { id: 'home', label: 'Overview', icon: LayoutGrid },
    { id: 'roadmaps', label: 'AI Roadmaps', icon: Compass, badge: 'WEB' },
    { id: 'doubt-solver', label: 'AI Doubt Solver', icon: Bot, badge: '24/7' },
    { id: 'doubt-forum', label: 'Doubt Forum', icon: MessageSquarePlus, badge: 'Q&A' },
    { id: 'challenges', label: 'Stake Challenges', icon: ShieldCheck, badge: '100%' },
    { id: 'classroom', label: 'Live Classroom', icon: Video, badge: 'LIVE' },
    { id: 'community', label: 'Community & DMs', icon: Hash, badge: 'DM' },
    { id: 'courses', label: 'Courses Catalog', icon: BookOpen },
    { id: 'pricing', label: 'Pricing & FAQ', icon: CreditCard },
    { id: 'contact', label: 'Contact & Support', icon: Mail }
  ];

  const activeFourStudents = COHORT_STUDENTS.slice(rotationBatch * 4, rotationBatch * 4 + 4);

  const filteredDoubtThreads = doubtThreads
    .filter((t) => threadFlairFilter === 'All' || t.flair === threadFlairFilter)
    .filter((t) => {
      if (!threadSearchQuery.trim()) return true;
      const q = threadSearchQuery.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        t.body.toLowerCase().includes(q) ||
        t.flair.toLowerCase().includes(q)
      );
    })
    .filter((t) => {
      if (threadSort === 'unanswered') return !t.lecturerAnswer;
      if (threadSort === 'lecturer') return Boolean(t.lecturerAnswer);
      if (threadSort === 'live') return Boolean(t.lecturerAnswer?.liveSession);
      return true;
    })
    .sort((a, b) => (threadSort === 'hot' ? b.votes - a.votes : 0));

  const activeThread =
    doubtThreads.find((t) => t.id === selectedThreadId) || filteredDoubtThreads[0] || doubtThreads[0];

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row transition-colors duration-300 ${theme.bg}`}>
      {/* Google Fonts & Custom Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          scroll-behavior: smooth;
        }
        h1, h2, h3, .font-display {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
        }
        .font-mono-code {
          font-family: 'JetBrains Mono', monospace;
        }
        @keyframes subtleGridShift {
          0% { background-position: 0px 0px; }
          100% { background-position: 44px 44px; }
        }
        .animate-grid {
          animation: subtleGridShift 18s linear infinite;
        }
      `}</style>

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full shadow-lg border border-[#64748B]/40 bg-[#171717] text-white text-xs sm:text-sm font-medium flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ==================== IN-APP YOUTUBE VIDEO PLAYER MODAL ==================== */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4">
          <div className={`w-full max-w-4xl rounded-2xl border overflow-hidden shadow-2xl ${theme.card}`}>
            <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-1 rounded bg-rose-600 text-white text-[10px] font-mono-code font-bold flex items-center gap-1 shrink-0">
                  <Youtube className="w-3.5 h-3.5" /> IN-APP PLAYER
                </span>
                <h3 className="font-bold text-sm sm:text-base truncate">{activeVideoModal.title}</h3>
              </div>
              <button
                onClick={() => setActiveVideoModal(null)}
                className={`p-1.5 rounded-lg ${theme.mutedText} hover:bg-neutral-500/10 shrink-0`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Embedded YouTube Iframe */}
            <div className="relative aspect-video bg-black">
              <iframe
                className="w-full h-full"
                src={
                  activeVideoModal.embedUrl ||
                  `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
                    activeVideoModal.title
                  )}`
                }
                title={activeVideoModal.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Live Account Watch-Progress Bar & Manual Complete Controls */}
            <div className={`p-4 sm:p-5 space-y-3 ${theme.surface}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-mono-code uppercase text-[#64748B]">
                    Account Progress Sync • {user ? user.name : 'Student Account'}
                  </div>
                  <div className="text-sm font-semibold">
                    Video Watch Progress: {videoWatchProgress[activeVideoModal.id] || 0}%{' '}
                    {(videoWatchProgress[activeVideoModal.id] || 0) >= 100 && '• ✓ Saved to Account'}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadVideo(activeVideoModal)}
                    disabled={downloadingVideoId === activeVideoModal.id}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 ${
                      downloadedVideos.includes(activeVideoModal.id)
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : theme.secondaryBtn
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {downloadingVideoId === activeVideoModal.id
                        ? 'Downloading...'
                        : downloadedVideos.includes(activeVideoModal.id)
                        ? 'Downloaded (Re-download)'
                        : 'Download Video'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSimulatingWatch(!isSimulatingWatch)}
                    className={`px-3 py-2 rounded-xl text-xs font-mono-code border ${theme.secondaryBtn}`}
                  >
                    {isSimulatingWatch ? 'Auto-Tracking: ON' : 'Auto-Tracking: PAUSED'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setVideoWatchProgress((prev) => ({ ...prev, [activeVideoModal.id]: 100 }));
                      setCompletedResourceIds((ids) =>
                        ids.includes(activeVideoModal.id) ? ids : [...ids, activeVideoModal.id]
                      );
                      triggerToast('Lesson marked 100% complete on your account!');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${theme.primaryBtn}`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark Video Completed</span>
                  </button>
                </div>
              </div>

              <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                <div
                  style={{ width: `${videoWatchProgress[activeVideoModal.id] || 0}%` }}
                  className="h-full bg-emerald-500 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== GOOGLE SIGN-IN MODAL ==================== */}
      {googleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${theme.card}`}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#171717] text-white flex items-center justify-center font-bold text-sm">
                  o.
                </div>
                <div>
                  <h3 className="font-semibold text-base">Sign in to opentude</h3>
                  <p className={`text-xs ${theme.mutedText}`}>Continue with your Google account</p>
                </div>
              </div>
              <button
                onClick={() => setGoogleModalOpen(false)}
                className={`p-1.5 rounded-lg ${theme.mutedText} hover:bg-neutral-500/10`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {[
                { name: 'Aarav Patel', email: 'aarav.patel@gmail.com', role: 'Student • CS Cohort #4' },
                { name: 'Dr. Elena Rostova', email: 'elena.rostova@opentude.org', role: 'Verified Lecturer' }
              ].map((acc) => (
                <button
                  key={acc.email}
                  onClick={() => handleGoogleLogin(acc)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${theme.secondaryBtn}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#64748B] text-white flex items-center justify-center font-semibold text-xs">
                      {acc.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{acc.name}</div>
                      <div className={`text-xs ${theme.mutedText}`}>{acc.email}</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-slate-500/15 text-[#64748B]">
                    {acc.role.split('•')[0]}
                  </span>
                </button>
              ))}
            </div>

            <p className={`mt-5 text-[11px] text-center ${theme.mutedText}`}>
              Protected by Google OAuth 2.0 • Instant Stake Escrow & Live Classroom Access
            </p>
          </div>
        </div>
      )}

      {/* ==================== MOBILE TOP HEADER & HAMBURGER ==================== */}
      <header
        className={`lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3.5 border-b backdrop-blur-md ${theme.sidebar}`}
      >
        <button onClick={() => navigateTo('home')} className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#171717] text-white dark:bg-white dark:text-[#171717] flex items-center justify-center font-extrabold text-sm tracking-tighter">
            ot.
          </div>
          <span className="font-display font-bold text-lg tracking-tight">opentude</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle color theme"
            className={`p-2 rounded-lg border ${theme.secondaryBtn}`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open navigation menu"
            className={`p-2 rounded-lg border ${theme.secondaryBtn}`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* ==================== LEFT SIDEBAR NAVIGATION ==================== */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r flex flex-col justify-between transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          theme.sidebar
        } ${mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}
      >
        {/* Brand Identity */}
        <div className="p-5 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => navigateTo('home')} className="flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-xl bg-[#171717] text-white dark:bg-white dark:text-[#171717] flex items-center justify-center font-display font-extrabold text-base tracking-tighter">
                ot.
              </div>
              <div>
                <div className="font-display font-bold text-lg leading-none tracking-tight">opentude</div>
                <div className={`text-[11px] mt-1 ${theme.mutedText}`}>Replaceing the mainstream education.</div>
              </div>
            </button>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-[#64748B]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? darkMode
                        ? 'bg-white text-[#171717] shadow-xs'
                        : 'bg-[#171717] text-white shadow-xs'
                      : `${theme.mutedText} hover:bg-[#64748B]/10`
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-mono-code px-1.5 py-0.5 rounded ${
                        isActive
                          ? darkMode
                            ? 'bg-[#171717] text-white'
                            : 'bg-white text-[#171717]'
                          : 'bg-[#64748B]/20 text-[#64748B]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar: Theme Switcher & Google Auth */}
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2.5">
          {/* Student Account Progress Tracker Widget */}
          <div className={`p-3 rounded-xl border space-y-1.5 ${theme.surface}`}>
            <div className="flex items-center justify-between text-[11px] font-mono-code">
              <span className={theme.mutedText}>ACCOUNT PROGRESS</span>
              <span className="font-bold">{accountCompletionPct}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
              <div
                style={{ width: `${accountCompletionPct}%` }}
                className="h-full bg-[#171717] dark:bg-white transition-all duration-500"
              />
            </div>
            <div className={`text-[10px] font-mono-code ${theme.mutedText}`}>
              {completedResourceIds.length}/{totalRoadmapResources} modules tracked
            </div>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${theme.secondaryBtn}`}
          >
            <span className="flex items-center gap-2">
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{darkMode ? 'Light Monochrome' : 'Dark Monochrome'}</span>
            </span>
            <span className="font-mono-code text-[10px] uppercase text-[#64748B]">
              {darkMode ? 'DARK' : 'LIGHT'}
            </span>
          </button>

          {user ? (
            <div className={`p-3 rounded-xl border flex items-center justify-between ${theme.surface}`}>
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">{user.name}</div>
                <div className={`text-[11px] truncate ${theme.mutedText}`}>{user.role}</div>
              </div>
              <button
                onClick={() => {
                  setUser(null);
                  triggerToast('Signed out.');
                }}
                title="Sign out"
                className={`p-1.5 rounded-lg hover:bg-neutral-500/10 ${theme.mutedText}`}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setGoogleModalOpen(true)}
              className={`w-full flex items-center justify-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all shadow-xs ${theme.primaryBtn}`}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Overlay Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      {/* ==================== MAIN CONTENT AREA ==================== */}
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1">
          {/* ----------------------------------------------------------
              PAGE 1: OVERVIEW / HOME (HERO WITH PARALLAX, STATS,
              TESTIMONIAL CAROUSEL, CORE PILLARS)
             ---------------------------------------------------------- */}
          {activePage === 'home' && (
            <div>
              {/* Hero Section with Animated Monochrome Grid & Depth Parallax */}
              <section className="relative overflow-hidden border-b border-neutral-200 dark:border-neutral-800 py-20 sm:py-28 px-6 sm:px-12">
                {/* Parallax Depth Layer 1: Subtle Radial Monochrome Glow */}
                <div
                  style={{ transform: `translateY(${scrollY * 0.18}px)` }}
                  className="pointer-events-none absolute -top-28 right-10 w-96 h-96 rounded-full bg-[#64748B]/10 blur-3xl"
                />
                {/* Parallax Depth Layer 2: Animated Monochrome Coordinate Grid */}
                <div
                  style={{
                    transform: `translateY(${scrollY * 0.08}px)`,
                    backgroundImage:
                      'linear-gradient(to right, rgba(100,116,139,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.12) 1px, transparent 1px)',
                    backgroundSize: '44px 44px'
                  }}
                  className="pointer-events-none absolute inset-0 animate-grid opacity-70"
                />

                <div className="relative max-w-5xl mx-auto space-y-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#64748B]/30 text-xs font-mono-code text-[#64748B]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI ROADMAPS • UPI STAKE ESCROW • 1-MIN 4-STUDENT LIVE GRID</span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-4xl">
                    Replaceing the mainstream education.
                  </h1>

                  <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${theme.mutedText}`}>
                    Generate AI roadmaps with playable in-app YouTube lessons tracked to your account, lock refundable INR stakes via UPI backed by GitHub or Scribd deliverables, and learn inside intimate 4-student rotating live classes.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button
                      onClick={() => navigateTo('roadmaps')}
                      className={`px-6 py-3.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${theme.primaryBtn}`}
                    >
                      <span>Generate My AI Roadmap</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigateTo('challenges')}
                      className={`px-6 py-3.5 rounded-xl text-sm font-semibold border transition-all ${theme.secondaryBtn}`}
                    >
                      Explore UPI Stake Challenges
                    </button>
                  </div>
                </div>
              </section>

              {/* Animated Statistics Counter Band */}
              <section className={`border-b border-neutral-200 dark:border-neutral-800 py-12 px-6 sm:px-12 ${theme.surface}`}>
                <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
                  <div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold">
                      <AnimatedCounter end={94} suffix="%" />
                    </div>
                    <div className={`text-xs mt-1 font-mono-code uppercase ${theme.mutedText}`}>
                      Staked Course Completion
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold">
                      <AnimatedCounter end={14800} suffix="+" />
                    </div>
                    <div className={`text-xs mt-1 font-mono-code uppercase ${theme.mutedText}`}>
                      AI Roadmaps Built
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold">
                      <AnimatedCounter end={100} suffix="%" />
                    </div>
                    <div className={`text-xs mt-1 font-mono-code uppercase ${theme.mutedText}`}>
                      UPI Stake Refunded
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold">
                      <AnimatedCounter end={60} suffix="s" />
                    </div>
                    <div className={`text-xs mt-1 font-mono-code uppercase ${theme.mutedText}`}>
                      4-Student Live Rotation
                    </div>
                  </div>
                </div>
              </section>

              {/* Four Core Pillars */}
              <section className="max-w-5xl mx-auto py-16 px-6 sm:px-12 space-y-10">
                <div>
                  <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                    System Architecture
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                    Engineered for verifiable mastery, not passive video watching.
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      icon: Compass,
                      title: 'AI Roadmaps + In-App Video Tracking',
                      desc: 'Curated YouTube lectures playable right inside opentude with account watch-progress tracking alongside GitHub, GeeksforGeeks & Scribd tasks.',
                      action: 'Open Roadmaps →',
                      target: 'roadmaps'
                    },
                    {
                      icon: ShieldCheck,
                      title: '100% Money-Back INR Stake Challenges',
                      desc: 'Lock an INR stake via UPI, build concrete deliverables like a Python Qt5 Chromium browser or cited research essay, and get refunded upon mentor approval.',
                      action: 'View Challenges →',
                      target: 'challenges'
                    },
                    {
                      icon: Video,
                      title: '1-Min 4-Student Live Classroom',
                      desc: 'Lecturers hold full audio/video/caption controls while 4 student cameras rotate automatically every 60 seconds.',
                      action: 'Enter Live Studio →',
                      target: 'classroom'
                    },
                    {
                      icon: Hash,
                      title: 'Discord Community, DMs & Doubt Forum',
                      desc: 'Real-time cohort channels, private 1-on-1 peer DMs, 24/7 AI Doubt Solver, and a Reddit-style Q&A archive with lecturer video replies.',
                      action: 'Join Commons →',
                      target: 'community'
                    }
                  ].map((pillar) => {
                    const PIcon = pillar.icon;
                    return (
                      <div
                        key={pillar.title}
                        onClick={() => navigateTo(pillar.target)}
                        className={`p-6 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between space-y-5 ${theme.card}`}
                      >
                        <div className="space-y-3">
                          <div className="w-10 h-10 rounded-xl bg-[#64748B]/15 flex items-center justify-center text-[#64748B]">
                            <PIcon className="w-5 h-5" />
                          </div>
                          <h3 className="font-bold text-lg">{pillar.title}</h3>
                          <p className={`text-sm leading-relaxed ${theme.mutedText}`}>{pillar.desc}</p>
                        </div>
                        <div className="text-xs font-mono-code font-semibold">{pillar.action}</div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Learner Proof Carousel */}
              <section className={`border-t border-neutral-200 dark:border-neutral-800 py-16 px-6 sm:px-12 ${theme.surface}`}>
                <div className="max-w-4xl mx-auto space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                        Verified Outcomes
                      </span>
                      <h2 className="text-2xl font-bold tracking-tight mt-1">Cohort Alumni Stories</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setTestimonialIdx((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1))
                        }
                        aria-label="Previous testimonial"
                        className={`p-2.5 rounded-xl border ${theme.secondaryBtn}`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                        aria-label="Next testimonial"
                        className={`p-2.5 rounded-xl border ${theme.secondaryBtn}`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className={`p-7 sm:p-9 rounded-2xl border relative ${theme.card}`}>
                    <div className="flex items-center justify-between mb-4">
                      <Quote className="w-7 h-7 text-[#64748B]/50" />
                      <span className="text-xs font-mono-code px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        {TESTIMONIALS[testimonialIdx].refunded}
                      </span>
                    </div>
                    <p className="text-base sm:text-lg leading-relaxed font-medium">
                      “{TESTIMONIALS[testimonialIdx].quote}”
                    </p>
                    <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-sm">{TESTIMONIALS[testimonialIdx].name}</div>
                        <div className={`text-xs ${theme.mutedText}`}>{TESTIMONIALS[testimonialIdx].role}</div>
                      </div>
                      <div className="flex gap-1.5">
                        {TESTIMONIALS.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setTestimonialIdx(idx)}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === testimonialIdx ? 'w-6 bg-[#171717] dark:bg-white' : 'w-2 bg-[#64748B]/40'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Built by Team D4U Section */}
              <section className="max-w-5xl mx-auto py-16 px-6 sm:px-12 space-y-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                      Creators &amp; Engineering Collective
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                      Built by Team D4U
                    </h2>
                  </div>
                  <span className="text-xs font-mono-code px-3 py-1 rounded-full border border-[#64748B]/30 text-[#64748B]">
                    TEAM D4U • OPENTUDE CORE
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {TEAM_D4U_MEMBERS.map((member) => (
                    <div
                      key={member.name}
                      className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 transition-all ${theme.card}`}
                    >
                      <div className="space-y-3">
                        <div className="w-10 h-10 rounded-xl bg-[#171717] text-white dark:bg-white dark:text-[#171717] flex items-center justify-center font-mono-code font-bold text-xs">
                          {member.initials}
                        </div>
                        <div>
                          <h3 className="font-bold text-base leading-snug">{member.name}</h3>
                          <div className="text-xs font-mono-code text-[#64748B] mt-0.5">
                            {member.role}
                          </div>
                        </div>
                      </div>
                      <p className={`text-xs leading-relaxed pt-3 border-t border-neutral-200 dark:border-neutral-800 ${theme.mutedText}`}>
                        {member.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ----------------------------------------------------------
              PAGE 2: AI ROADMAPS (PLAYABLE IN-APP YOUTUBE VIDEOS +
              ACCOUNT PROGRESS TRACKER + GITHUB/GFG/SCRIBD RESOURCES)
             ---------------------------------------------------------- */}
          {activePage === 'roadmaps' && (
            <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-6 border-neutral-200 dark:border-neutral-800">
                <div>
                  <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                    Account-Tracked Multi-Source Curriculum
                  </span>
                  <h1 className="text-3xl font-bold tracking-tight mt-1">AI Learning Roadmaps</h1>
                  <p className={`text-sm mt-1 max-w-2xl ${theme.mutedText}`}>
                    Watch curated YouTube lectures directly inside opentude with automatic account watch-progress tracking, paired with GitHub repos, GeeksforGeeks drills, and Scribd study notes.
                  </p>
                </div>

                {/* Live Account Completion Summary Pill */}
                <div className={`px-4 py-3 rounded-2xl border flex items-center gap-4 ${theme.card}`}>
                  <div>
                    <div className="text-[10px] font-mono-code uppercase text-[#64748B]">
                      Saved to {user ? user.name : 'Student Account'}
                    </div>
                    <div className="text-sm font-bold">
                      {completedResourceIds.length} / {totalRoadmapResources} Resources Completed ({accountCompletionPct}%)
                    </div>
                  </div>
                  <div className="w-20 h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                    <div
                      style={{ width: `${accountCompletionPct}%` }}
                      className="h-full bg-emerald-500 transition-all duration-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-8">
                {/* Left AI Configurator (4 cols) */}
                <form onSubmit={handleRoadmapSubmit} className={`lg:col-span-4 p-6 rounded-2xl border space-y-4 h-fit ${theme.card}`}>
                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                      What do you want to master?
                    </label>
                    <input
                      type="text"
                      required
                      value={roadmapTopic}
                      onChange={(e) => setRoadmapTopic(e.target.value)}
                      placeholder="e.g. Python Qt5, Distributed Systems, Rust..."
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                      Your Current Skill Level
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                        <button
                          type="button"
                          key={lvl}
                          onClick={() => setRoadmapLevel(lvl)}
                          className={`py-2 rounded-xl text-xs font-semibold border ${
                            roadmapLevel === lvl ? theme.primaryBtn : theme.secondaryBtn
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                      <span>Weekly Commitment</span>
                      <span className="font-bold text-[#171717] dark:text-white">{roadmapHours} hrs/wk</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="30"
                      value={roadmapHours}
                      onChange={(e) => setRoadmapHours(e.target.value)}
                      className="w-full accent-[#171717] dark:accent-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                      Target Capstone Outcome
                    </label>
                    <textarea
                      rows={2}
                      value={roadmapGoal}
                      onChange={(e) => setRoadmapGoal(e.target.value)}
                      className={`w-full px-3.5 py-2 rounded-xl border text-xs outline-none ${theme.surface}`}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${theme.primaryBtn}`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Regenerate AI Roadmap</span>
                  </button>

                  {generatedRoadmap && (
                    <div className={`p-4 rounded-xl border space-y-2.5 ${theme.surface}`}>
                      <div className="text-[10px] font-mono-code uppercase text-[#64748B]">
                        Turn Roadmap Into a Verified Stake Challenge
                      </div>
                      <div className="text-xs font-semibold">
                        Recommended Stake: ₹{generatedRoadmap.recommendedStake.toLocaleString('en-IN')} (100% Refundable via UPI)
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedStakeCourse(generatedRoadmap.topic);
                          setStakeAmount(generatedRoadmap.recommendedStake);
                          navigateTo('challenges');
                        }}
                        className={`w-full py-2 rounded-xl text-xs font-semibold ${theme.secondaryBtn}`}
                      >
                        Lock ₹{generatedRoadmap.recommendedStake.toLocaleString('en-IN')} Stake on This Track →
                      </button>
                    </div>
                  )}
                </form>

                {/* Right Generated Phases & In-App Video + Web Resources (8 cols) */}
                {generatedRoadmap && (
                  <div className="lg:col-span-8 space-y-5">
                    {/* Platform Filter Pills */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {['All', 'YouTube', 'GitHub', 'GeeksforGeeks', 'Scribd', 'Official Docs'].map((plat) => (
                          <button
                            key={plat}
                            onClick={() => setResourceFilter(plat)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                              resourceFilter === plat ? theme.primaryBtn : theme.secondaryBtn
                            }`}
                          >
                            {plat}
                          </button>
                        ))}
                      </div>
                      <span className="text-xs font-mono-code text-[#64748B]">
                        Est. {generatedRoadmap.estimatedWeeks} Weeks • {generatedRoadmap.level}
                      </span>
                    </div>

                    {generatedRoadmap.phases.map((phase, idx) => {
                      const isOpen = expandedMilestone === idx;
                      const filteredResources = (phase.resources || []).filter(
                        (r) => resourceFilter === 'All' || r.platform === resourceFilter
                      );
                      return (
                        <div key={phase.title} className={`rounded-2xl border overflow-hidden ${theme.card}`}>
                          <button
                            onClick={() => setExpandedMilestone(isOpen ? -1 : idx)}
                            className="w-full p-5 flex items-center justify-between text-left"
                          >
                            <div>
                              <div className="text-[11px] font-mono-code uppercase text-[#64748B]">
                                {phase.week} • {phase.hoursNeeded}
                              </div>
                              <h3 className="font-bold text-base sm:text-lg mt-0.5">{phase.title}</h3>
                            </div>
                            <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                          </button>

                          {isOpen && (
                            <div className="px-5 pb-6 pt-2 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
                              <p className={`text-xs sm:text-sm ${theme.mutedText}`}>{phase.summary}</p>

                              {/* Curated Web Resources with Playable In-App YouTube Player & Account Progress Checkboxes */}
                              <div className="space-y-2.5">
                                <div className="text-[10px] font-mono-code uppercase tracking-wider text-[#64748B]">
                                  Curated {generatedRoadmap.level} Resources (Tracked on Account)
                                </div>

                                {filteredResources.map((res) => {
                                  const isDone = completedResourceIds.includes(res.id);
                                  const watchPct = videoWatchProgress[res.id] || (isDone ? 100 : 0);
                                  const isYouTube = res.platform === 'YouTube';

                                  return (
                                    <div
                                      key={res.id}
                                      className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${theme.surface}`}
                                    >
                                      <div className="flex items-start gap-3 min-w-0 flex-1">
                                        <button
                                          type="button"
                                          onClick={() => toggleResourceCompleted(res.id)}
                                          title="Mark completed on account"
                                          className="mt-0.5 text-[#64748B] hover:text-[#171717] dark:hover:text-white"
                                        >
                                          {isDone ? (
                                            <CheckSquare className="w-4 h-4 text-emerald-500" />
                                          ) : (
                                            <Square className="w-4 h-4" />
                                          )}
                                        </button>

                                        <div className="min-w-0 flex-1">
                                          <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-[#64748B]/15 font-semibold">
                                              {res.platform}
                                            </span>
                                            {isYouTube && (
                                              <span className="text-[10px] font-mono-code text-emerald-600 dark:text-emerald-400">
                                                Watched: {watchPct}%
                                              </span>
                                            )}
                                          </div>
                                          <div
                                            className={`text-xs sm:text-sm font-semibold mt-1 ${
                                              isDone ? 'line-through opacity-70' : ''
                                            }`}
                                          >
                                            {res.title}
                                          </div>
                                          <div className={`text-[11px] ${theme.mutedText}`}>{res.meta}</div>
                                        </div>
                                      </div>

                                      {isYouTube ? (
                                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                                          <button
                                            type="button"
                                            onClick={() => handleDownloadVideo(res)}
                                            disabled={downloadingVideoId === res.id}
                                            title="Download video for offline study"
                                            className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 ${
                                              downloadedVideos.includes(res.id)
                                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                                : theme.secondaryBtn
                                            }`}
                                          >
                                            <Download className="w-3.5 h-3.5" />
                                            <span>
                                              {downloadingVideoId === res.id
                                                ? 'Saving...'
                                                : downloadedVideos.includes(res.id)
                                                ? 'Offline Ready'
                                                : 'Download'}
                                            </span>
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setActiveVideoModal(res);
                                              setIsSimulatingWatch(true);
                                            }}
                                            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${theme.primaryBtn}`}
                                          >
                                            <Play className="w-3.5 h-3.5 fill-current" />
                                            <span>Watch on opentude</span>
                                          </button>
                                        </div>
                                      ) : (
                                        <a
                                          href={res.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          onClick={() => {
                                            if (!isDone) toggleResourceCompleted(res.id);
                                          }}
                                          className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 ${theme.secondaryBtn}`}
                                        >
                                          <span>Open {res.platform}</span>
                                          <ExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------
              PAGE 3: 24/7 AI DOUBT SOLVER
             ---------------------------------------------------------- */}
          {activePage === 'doubt-solver' && (
            <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-6 border-neutral-200 dark:border-neutral-800">
                <div>
                  <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                    Instant Conceptual &amp; Code Debugger
                  </span>
                  <h1 className="text-3xl font-bold tracking-tight mt-1">AI Doubt Solver</h1>
                  <p className={`text-sm mt-1 ${theme.mutedText}`}>
                    Ask any technical question or paste a failing snippet for step-by-step reasoning, complexity analysis, and working reference patterns.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('doubt-forum')}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 ${theme.secondaryBtn}`}
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>Need a Lecturer Video? Ask in Doubt Forum</span>
                </button>
              </div>

              <div className="grid lg:grid-cols-12 gap-8">
                {/* Left Query Form */}
                <form onSubmit={handleSolveDoubt} className={`lg:col-span-5 p-6 rounded-2xl border space-y-4 h-fit ${theme.card}`}>
                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                      Course / Domain Context
                    </label>
                    <select
                      value={solverCourse}
                      onChange={(e) => setSolverCourse(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                    >
                      {INITIAL_COURSES.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                      Explanation Depth
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                        <button
                          type="button"
                          key={lvl}
                          onClick={() => setSolverLevel(lvl)}
                          className={`py-2 rounded-xl text-xs font-semibold border ${
                            solverLevel === lvl ? theme.primaryBtn : theme.secondaryBtn
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                      Your Doubt or Question *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={solverPrompt}
                      onChange={(e) => setSolverPrompt(e.target.value)}
                      placeholder="e.g. Why does Raft require majority quorum, or how do I fix deadlock in Tokio?"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                      Optional Code / Error Trace
                    </label>
                    <textarea
                      rows={3}
                      value={solverCodeSnippet}
                      onChange={(e) => setSolverCodeSnippet(e.target.value)}
                      placeholder="Paste code snippet or stack trace..."
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-mono-code outline-none ${theme.surface}`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSolvingDoubt}
                    className={`w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${theme.primaryBtn}`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isSolvingDoubt ? 'Synthesizing Step-by-Step Answer...' : 'Solve My Doubt'}</span>
                  </button>
                </form>

                {/* Right Step-by-Step AI Resolutions */}
                <div className="lg:col-span-7 space-y-5">
                  {solverHistory.map((item) => (
                    <div key={item.id} className={`p-6 rounded-2xl border space-y-4 ${theme.card}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-mono-code px-2.5 py-0.5 rounded bg-[#64748B]/15 text-[#64748B]">
                          {item.course} • {item.level}
                        </span>
                        <span className={`text-xs font-mono-code ${theme.mutedText}`}>{item.timestamp}</span>
                      </div>

                      <h3 className="font-bold text-lg">{item.question}</h3>
                      <p className={`text-sm leading-relaxed ${theme.mutedText}`}>{item.summary}</p>

                      <div className="space-y-2">
                        <div className="text-xs font-mono-code uppercase text-[#64748B]">Step-by-Step Breakdown</div>
                        {item.steps.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-sm">
                            <span className="font-mono-code text-xs px-1.5 py-0.5 rounded bg-[#64748B]/15 text-[#64748B]">
                              0{idx + 1}
                            </span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>

                      <pre className="p-4 rounded-xl bg-[#121214] text-neutral-200 text-xs font-mono-code overflow-x-auto border border-neutral-800">
                        <code>{item.codeExample}</code>
                      </pre>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-200 dark:border-neutral-800 text-xs">
                        <span className="font-mono-code text-[#64748B]">{item.complexity}</span>
                        <button
                          onClick={() => {
                            setNewDoubtTitle(item.question);
                            setNewDoubtBody(item.summary);
                            setAskModalOpen(true);
                            navigateTo('doubt-forum');
                          }}
                          className="font-semibold underline underline-offset-4"
                        >
                          Escalate to Lecturer Video Q&amp;A →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------
              PAGE 4: REDDIT-INSPIRED STUDENT DOUBT FORUM (SMART
              DUPLICATE REDIRECT + LECTURER VIDEO & LIVE DOUBT SESSIONS)
             ---------------------------------------------------------- */}
          {activePage === 'doubt-forum' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-6 border-neutral-200 dark:border-neutral-800">
                <div>
                  <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                    Peer &amp; Lecturer Thread Archive • Auto-Duplicate Redirect
                  </span>
                  <h1 className="text-3xl font-bold tracking-tight mt-1">Student Doubt Forum</h1>
                  <p className={`text-sm mt-1 ${theme.mutedText}`}>
                    Ask a question—if another student already asked it, opentude redirects you directly to the lecturer’s video explanation and scheduled live doubt room.
                  </p>
                </div>

                <button
                  onClick={() => setAskModalOpen(true)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 ${theme.primaryBtn}`}
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>Ask a Doubt</span>
                </button>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'hot', label: 'Top Voted' },
                    { id: 'lecturer', label: 'Lecturer Video Answered' },
                    { id: 'live', label: 'Live Doubt Room Scheduled' },
                    { id: 'unanswered', label: 'Awaiting Lecturer' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setThreadSort(tab.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                        threadSort === tab.id ? theme.primaryBtn : theme.secondaryBtn
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="text"
                    value={threadSearchQuery}
                    onChange={(e) => setThreadSearchQuery(e.target.value)}
                    placeholder="Search doubts (e.g. Raft, LoRA, tokens)..."
                    className={`w-full pl-8 pr-3 py-2 rounded-xl border text-xs outline-none ${theme.surface}`}
                  />
                </div>
              </div>

              {/* Reddit-Style Two-Column Feed & Thread Detail */}
              <div className="grid lg:grid-cols-12 gap-6">
                {/* Left Thread List (5 cols) */}
                <div className="lg:col-span-5 space-y-3">
                  {filteredDoubtThreads.map((t) => {
                    const isSelected = activeThread?.id === t.id;
                    const isHighlighted = highlightedThreadId === t.id;
                    return (
                      <div
                        key={t.id}
                        onClick={() => setSelectedThreadId(t.id)}
                        className={`p-4 rounded-2xl border cursor-pointer transition-all flex gap-3 ${
                          isHighlighted
                            ? 'ring-2 ring-emerald-500 border-emerald-500'
                            : isSelected
                            ? darkMode
                              ? 'border-white bg-[#18181B]'
                              : 'border-[#171717] bg-[#F8FAFC]'
                            : theme.card
                        }`}
                      >
                        {/* Upvote / Downvote Rail */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="flex flex-col items-center gap-1 pt-0.5"
                        >
                          <button
                            onClick={() => handleVoteThread(t.id, 1)}
                            className={`p-1 rounded ${t.userVote === 1 ? 'text-emerald-500' : theme.mutedText}`}
                          >
                            <ArrowBigUp className="w-5 h-5" />
                          </button>
                          <span className="font-mono-code text-xs font-bold">{t.votes}</span>
                          <button
                            onClick={() => handleVoteThread(t.id, -1)}
                            className={`p-1 rounded ${t.userVote === -1 ? 'text-rose-500' : theme.mutedText}`}
                          >
                            <ArrowBigDown className="w-5 h-5" />
                          </button>
                        </div>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono-code">
                            <span className="px-2 py-0.5 rounded bg-[#64748B]/15 text-[#64748B]">
                              r/{t.flair.replace(/\s+/g, '')}
                            </span>
                            {t.lecturerAnswer && (
                              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold">
                                ✓ Lecturer Video
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-sm leading-snug">{t.title}</h3>
                          <div className={`text-[11px] flex items-center gap-2 ${theme.mutedText}`}>
                            <span>{t.author}</span>
                            <span>•</span>
                            <span>{t.timeAgo}</span>
                            <span>•</span>
                            <span>{t.comments.length} replies</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Right Selected Thread + Lecturer Video & Separate Live Session Card (7 cols) */}
                {activeThread && (
                  <div className={`lg:col-span-7 p-6 rounded-2xl border space-y-6 ${theme.card}`}>
                    <div className="space-y-2 border-b pb-5 border-neutral-200 dark:border-neutral-800">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-[#64748B]">
                        <span>r/{activeThread.flair.replace(/\s+/g, '')}</span>
                        <span>•</span>
                        <span>Posted by {activeThread.author} ({activeThread.authorRole})</span>
                        <span>•</span>
                        <span>{activeThread.timeAgo}</span>
                      </div>
                      <h2 className="text-xl font-bold leading-snug">{activeThread.title}</h2>
                      <p className={`text-sm leading-relaxed ${theme.mutedText}`}>{activeThread.body}</p>
                    </div>

                    {/* Lecturer Video Answer & Separate Live Doubt Session */}
                    {activeThread.lecturerAnswer ? (
                      <div className={`p-5 rounded-2xl border space-y-4 ${theme.surface}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="text-[10px] font-mono-code uppercase text-emerald-600 dark:text-emerald-400 font-bold">
                              Verified Lecturer Video Explanation
                            </div>
                            <div className="font-bold text-sm">
                              {activeThread.lecturerAnswer.lecturer} • {activeThread.lecturerAnswer.credentials}
                            </div>
                          </div>
                          <span className="text-xs font-mono-code px-2.5 py-1 rounded bg-[#64748B]/15">
                            {activeThread.lecturerAnswer.videoDuration}
                          </span>
                        </div>

                        <p className="text-sm leading-relaxed">{activeThread.lecturerAnswer.summary}</p>

                        {/* Interactive Lecturer Video Preview */}
                        <div className="relative rounded-xl overflow-hidden border border-neutral-300 dark:border-neutral-700 bg-black aspect-video">
                          <img
                            src={activeThread.lecturerAnswer.videoThumbnail}
                            alt={activeThread.lecturerAnswer.videoTitle}
                            className="w-full h-full object-cover grayscale opacity-75"
                          />
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white bg-black/40">
                            <div className="flex flex-wrap items-center justify-center gap-2.5">
                              <button
                                onClick={() =>
                                  setPlayingVideoThreadId(
                                    playingVideoThreadId === activeThread.id ? null : activeThread.id
                                  )
                                }
                                className="px-4 py-2.5 rounded-full bg-white text-[#171717] text-xs font-bold flex items-center gap-2 shadow-lg"
                              >
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>
                                  {playingVideoThreadId === activeThread.id
                                    ? 'Playing Whiteboard Walkthrough...'
                                    : `Watch: ${activeThread.lecturerAnswer.videoTitle}`}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDownloadVideo({
                                    id: `thread-vid-${activeThread.id}`,
                                    title: activeThread.lecturerAnswer.videoTitle,
                                    meta: `${activeThread.lecturerAnswer.videoDuration} • ${activeThread.lecturerAnswer.lecturer}`
                                  })
                                }
                                className="px-4 py-2.5 rounded-full bg-black/80 hover:bg-black text-white border border-white/25 text-xs font-bold flex items-center gap-1.5 shadow-lg"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>
                                  {downloadedVideos.includes(`thread-vid-${activeThread.id}`)
                                    ? 'Offline Saved'
                                    : 'Download Video'}
                                </span>
                              </button>
                            </div>
                            {playingVideoThreadId === activeThread.id && (
                              <p className="mt-3 max-w-md text-xs bg-black/80 px-3 py-2 rounded-lg font-mono-code">
                                {activeThread.lecturerAnswer.transcript}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Separate Live Doubt Session Card */}
                        {activeThread.lecturerAnswer.liveSession && (
                          <div className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${theme.card}`}>
                            <div>
                              <div className="text-[10px] font-mono-code uppercase text-[#64748B]">
                                {activeThread.lecturerAnswer.liveSession.status}
                              </div>
                              <div className="font-bold text-xs sm:text-sm">
                                {activeThread.lecturerAnswer.liveSession.title}
                              </div>
                              <div className={`text-xs mt-0.5 ${theme.mutedText}`}>
                                {activeThread.lecturerAnswer.liveSession.schedule} •{' '}
                                {activeThread.lecturerAnswer.liveSession.attendees} students attending
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                setRsvpedSessions((prev) =>
                                  prev.includes(activeThread.id) ? prev : [...prev, activeThread.id]
                                );
                                triggerToast('RSVP confirmed for the separate live doubt room!');
                              }}
                              className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
                                rsvpedSessions.includes(activeThread.id)
                                  ? 'bg-emerald-600 text-white'
                                  : theme.primaryBtn
                              }`}
                            >
                              {rsvpedSessions.includes(activeThread.id) ? '✓ RSVP Confirmed' : 'Join Live Doubt Room'}
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className={`p-4 rounded-xl border text-xs ${theme.surface} ${theme.mutedText}`}>
                        Awaiting lecturer video response. Peers can contribute solutions below in the meantime.
                      </div>
                    )}

                    {/* Nested Peer Discussion */}
                    <div className="space-y-3">
                      <div className="text-xs font-mono-code uppercase text-[#64748B]">
                        Peer Thread Discussion ({activeThread.comments.length})
                      </div>

                      <form
                        onSubmit={(e) => handleAddThreadComment(e, activeThread.id)}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          value={newCommentText}
                          onChange={(e) => setNewCommentText(e.target.value)}
                          placeholder="Add a peer insight or follow-up question..."
                          className={`flex-1 px-3.5 py-2 rounded-xl border text-xs outline-none ${theme.surface}`}
                        />
                        <button
                          type="submit"
                          className={`px-4 py-2 rounded-xl text-xs font-semibold ${theme.primaryBtn}`}
                        >
                          Reply
                        </button>
                      </form>

                      <div className="space-y-3">
                        {activeThread.comments.map((c) => (
                          <div key={c.id} className={`p-3.5 rounded-xl border space-y-2 ${theme.surface}`}>
                            <div className="flex items-center gap-2 text-xs">
                              <span className="font-bold">{c.author}</span>
                              <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[#64748B]/15 text-[#64748B]">
                                {c.role}
                              </span>
                              <span className={`text-[11px] ${theme.mutedText}`}>{c.time}</span>
                            </div>
                            <p className="text-xs leading-relaxed">{c.text}</p>
                            {(c.replies || []).map((rep) => (
                              <div
                                key={rep.id}
                                className="ml-4 pl-3 border-l-2 border-[#64748B]/40 text-xs space-y-1"
                              >
                                <div className="font-semibold">
                                  {rep.author} <span className="font-normal text-[#64748B]">• {rep.time}</span>
                                </div>
                                <p className={theme.mutedText}>{rep.text}</p>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Ask a Doubt Modal with Live Duplicate Question Detection & Auto-Redirect */}
              {askModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4">
                  <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl space-y-4 ${theme.card}`}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg">Ask a Doubt to Lecturers &amp; Cohort</h3>
                      <button onClick={() => setAskModalOpen(false)} className="p-1.5 rounded-lg">
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <form onSubmit={handleCreateDoubtThread} className="space-y-4">
                      <div>
                        <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                          Question Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={newDoubtTitle}
                          onChange={(e) => setNewDoubtTitle(e.target.value)}
                          placeholder="e.g. Why does Raft require majority quorum for leader election?"
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                        />
                      </div>

                      {/* Real-time Duplicate Detection Banner */}
                      {duplicateMatch && (
                        <div className="p-4 rounded-xl border border-amber-500/50 bg-amber-500/10 space-y-2 text-xs">
                          <div className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                            <AlertCircle className="w-4 h-4" />
                            <span>Similar Doubt Already Asked &amp; Answered!</span>
                          </div>
                          <p className="font-semibold">“{duplicateMatch.title}”</p>
                          <button
                            type="button"
                            onClick={() => handleRedirectToExistingThread(duplicateMatch.id)}
                            className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${theme.primaryBtn}`}
                          >
                            Redirect to Lecturer Video &amp; Live Session →
                          </button>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                          Topic Flair
                        </label>
                        <select
                          value={newDoubtFlair}
                          onChange={(e) => setNewDoubtFlair(e.target.value)}
                          className={`w-full px-3.5 py-2 rounded-xl border text-xs outline-none ${theme.surface}`}
                        >
                          <option>Distributed Systems</option>
                          <option>Applied AI &amp; ML</option>
                          <option>Design Systems</option>
                          <option>Rust &amp; Systems</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                          Context &amp; What You Tried *
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={newDoubtBody}
                          onChange={(e) => setNewDoubtBody(e.target.value)}
                          placeholder="Include code context or conceptual bottleneck..."
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                        />
                      </div>

                      <button
                        type="submit"
                        className={`w-full py-3 rounded-xl text-sm font-semibold ${theme.primaryBtn}`}
                      >
                        {duplicateMatch ? 'Open Existing Answered Thread' : 'Publish Doubt Thread'}
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ----------------------------------------------------------
              PAGE 5: STAKE CHALLENGES (100% MONEY-BACK INR + UPI ESCROW +
              CONCRETE DELIVERABLES + GITHUB/SCRIBD MENTOR VERIFICATION)
             ---------------------------------------------------------- */}
          {activePage === 'challenges' && (
            <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 space-y-10">
              <div className="border-b pb-6 border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                  Proof-of-Work Accountability Protocol • INR &amp; UPI Instant Settlement
                </span>
                <h1 className="text-3xl font-bold tracking-tight mt-1">Stake Challenges &amp; Mentor Verification</h1>
                <p className={`text-sm mt-1 max-w-3xl ${theme.mutedText}`}>
                  Commit an accountability stake in Indian Rupees (₹) via UPI. Every challenge assigns a concrete real-world deliverable (e.g., building a Chromium web browser in Python Qt5, or publishing a cited research essay). Upload your code to GitHub or your essay to Scribd—once your mentor inspects and approves your work, 100% of your INR stake is refunded directly to your UPI ID.
                </p>
              </div>

              <div className="grid lg:grid-cols-12 gap-8">
                {/* New Stake Escrow Configurator with Live Deliverable Preview & UPI Payment */}
                <div className={`lg:col-span-5 p-6 rounded-2xl border space-y-5 h-fit ${theme.card}`}>
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-lg">Lock a New INR Stake via UPI</h2>
                    <Lock className="w-4 h-4 text-[#64748B]" />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-2">
                      Choose Preset Track or Enter Custom Skill
                    </label>
                    <select
                      value={selectedStakeCourse}
                      onChange={(e) => {
                        setSelectedStakeCourse(e.target.value);
                        setCustomChallengeTopic('');
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                    >
                      <option value="Python Qt5 Desktop Engineering">Python Qt5 Desktop Engineering</option>
                      <option value="Tech Policy & AI Ethics Essay Track">Tech Policy &amp; AI Ethics Essay Track</option>
                      {INITIAL_COURSES.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-1.5">
                      Or Custom Skill / Essay Topic
                    </label>
                    <input
                      type="text"
                      value={customChallengeTopic}
                      onChange={(e) => setCustomChallengeTopic(e.target.value)}
                      placeholder="e.g. Python Qt5 Chromium Browser, Philosophy Essay..."
                      className={`w-full px-3.5 py-2 rounded-xl border text-xs outline-none ${theme.surface}`}
                    />
                  </div>

                  {/* Assigned Deliverable & Required Proof Platform Preview */}
                  {(() => {
                    const previewTopic = customChallengeTopic.trim() || selectedStakeCourse;
                    const previewBlueprint = getChallengeBlueprint(previewTopic);
                    return (
                      <div className={`p-4 rounded-xl border space-y-2.5 ${theme.surface}`}>
                        <div className="flex items-center justify-between text-[10px] font-mono-code uppercase">
                          <span className="text-[#64748B]">Assigned Mastery Deliverable</span>
                          <span className="px-2 py-0.5 rounded bg-[#171717] text-white dark:bg-white dark:text-[#171717] font-bold">
                            Upload to {previewBlueprint.submissionPlatform}
                          </span>
                        </div>
                        <div className="text-xs font-bold leading-snug">{previewBlueprint.deliverableTitle}</div>
                        <ul className={`space-y-1 text-[11px] ${theme.mutedText}`}>
                          {previewBlueprint.deliverableSpecs.map((sp) => (
                            <li key={sp} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#64748B]" />
                              <span>{sp}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="text-[11px] font-mono-code text-[#64748B] pt-1">
                          Assigned Mentor: {previewBlueprint.mentorName}
                        </div>
                      </div>
                    );
                  })()}

                  <div>
                    <div className="flex justify-between text-xs font-mono-code uppercase text-[#64748B] mb-2">
                      <span>Commitment Stake (INR)</span>
                      <span className="font-bold text-sm text-[#171717] dark:text-white">
                        ₹{stakeAmount.toLocaleString('en-IN')} INR
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[1999, 2999, 4999, 7999].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setStakeAmount(amt)}
                          className={`py-2 rounded-xl text-xs font-mono-code font-semibold border ${
                            stakeAmount === amt ? theme.primaryBtn : theme.secondaryBtn
                          }`}
                        >
                          ₹{amt.toLocaleString('en-IN')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Indian UPI Payment & Auto-Refund Destination */}
                  <div className={`p-4 rounded-xl border space-y-3 ${theme.surface}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono-code uppercase text-[#64748B] font-bold">
                        UPI Payment &amp; 100% Refund Destination
                      </span>
                      <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        ZERO FEE UPI
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {['GPay / UPI ID', 'PhonePe', 'Paytm / BHIM'].map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={() => setUpiApp(app)}
                          className={`py-1.5 px-2 rounded-lg text-[11px] font-mono-code border ${
                            upiApp === app ? theme.primaryBtn : theme.card
                          }`}
                        >
                          {app}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono-code uppercase text-[#64748B] mb-1">
                        Enter Your UPI ID (for Escrow &amp; Instant Refund) *
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okicici / 9876543210@ybl"
                        className={`w-full px-3 py-2 rounded-xl border text-xs font-mono-code outline-none ${theme.card}`}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      handleJoinStake(customChallengeTopic.trim() || selectedStakeCourse, stakeAmount)
                    }
                    className={`w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${theme.primaryBtn}`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Pay ₹{stakeAmount.toLocaleString('en-IN')} via UPI &amp; Start Challenge</span>
                  </button>
                </div>

                {/* Active Stakes Tracker + Mentor Verification & GitHub/Scribd Submission */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-lg">Your Active Challenge Deliverables</h2>
                    <span className="text-xs font-mono-code text-[#64748B]">
                      {activeStakes.length} Active Vault{activeStakes.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  {activeStakes.map((st) => (
                    <div key={st.id} className={`p-6 rounded-2xl border space-y-4 ${theme.card}`}>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-[#64748B]">
                            <span>{st.deadline}</span>
                            <span>•</span>
                            <span>Mentor: {st.mentorName}</span>
                            <span>•</span>
                            <span className="px-2 py-0.5 rounded bg-[#64748B]/15 font-semibold">
                              Proof via {st.submissionPlatform}
                            </span>
                          </div>
                          <h3 className="font-bold text-base">{st.course}</h3>
                          {st.upiId && (
                            <div className="text-[11px] font-mono-code text-[#64748B]">
                              UPI Refund Linked: {st.upiId}
                            </div>
                          )}
                        </div>
                        <span className="font-mono-code text-sm font-bold px-3 py-1 rounded-lg bg-[#64748B]/15">
                          ₹{st.amount.toLocaleString('en-IN')} Stake
                        </span>
                      </div>

                      {/* Concrete Required Capstone Deliverable Box */}
                      <div className={`p-4 rounded-xl border space-y-2 ${theme.surface}`}>
                        <div className="text-[10px] font-mono-code uppercase tracking-wider text-[#64748B]">
                          Required Mastery Deliverable
                        </div>
                        <div className="text-sm font-bold">{st.deliverableTitle}</div>
                        <ul className={`space-y-1 text-xs ${theme.mutedText}`}>
                          {(st.deliverableSpecs || []).map((spec) => (
                            <li key={spec} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#64748B]" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Progress Bar */}
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className={theme.mutedText}>{st.status}</span>
                          <span className="font-mono-code font-semibold">{st.progress}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                          <div
                            style={{ width: `${st.progress}%` }}
                            className="h-full bg-[#171717] dark:bg-white transition-all duration-500"
                          />
                        </div>
                      </div>

                      {/* Platform-Specific Proof Submission Form (GitHub for Code / Scribd for Essays) */}
                      {st.mentorReviewStatus === 'awaiting_submission' && (
                        <div className="pt-2 space-y-3 border-t border-neutral-200 dark:border-neutral-800">
                          <div className="text-xs font-semibold flex items-center gap-2">
                            {st.submissionPlatform === 'GitHub' ? (
                              <Github className="w-4 h-4" />
                            ) : (
                              <FileText className="w-4 h-4" />
                            )}
                            <span>
                              Submit Completed Work via {st.submissionPlatform} for {st.mentorName}’s Inspection
                            </span>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-2.5">
                            <input
                              type="url"
                              value={proofUrls[st.id] || ''}
                              onChange={(e) =>
                                setProofUrls((prev) => ({ ...prev, [st.id]: e.target.value }))
                              }
                              placeholder={st.submissionPlaceholder}
                              className={`px-3.5 py-2 rounded-xl border text-xs font-mono-code outline-none ${theme.surface}`}
                            />
                            <input
                              type="text"
                              value={proofNotes[st.id] || ''}
                              onChange={(e) =>
                                setProofNotes((prev) => ({ ...prev, [st.id]: e.target.value }))
                              }
                              placeholder="Short demo note / commit hash for mentor..."
                              className={`px-3.5 py-2 rounded-xl border text-xs outline-none ${theme.surface}`}
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => handleSubmitChallengeProof(st.id)}
                            className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 ${theme.primaryBtn}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>
                              Submit {st.submissionPlatform} Link &amp; Request Mentor Inspection
                            </span>
                          </button>
                        </div>
                      )}

                      {st.mentorReviewStatus === 'under_review' && (
                        <div className={`p-3.5 rounded-xl border text-xs font-mono-code flex items-center justify-between ${theme.surface}`}>
                          <span>
                            Inspecting {st.submissionUrl} • {st.mentorName} is verifying deliverable...
                          </span>
                          <RefreshCw className="w-4 h-4 animate-spin text-[#64748B]" />
                        </div>
                      )}

                      {st.mentorReviewStatus === 'approved' && (
                        <div className="p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 space-y-1.5 text-xs">
                          <div className="flex items-center justify-between font-bold text-emerald-600 dark:text-emerald-400">
                            <span className="flex items-center gap-1.5">
                              <Award className="w-4 h-4" />
                              <span>
                                Verified by {st.mentorName} • ₹{st.amount.toLocaleString('en-IN')} Refunded via UPI
                              </span>
                            </span>
                            <a
                              href={st.submissionUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline font-mono-code"
                            >
                              View on {st.submissionPlatform} ↗
                            </a>
                          </div>
                          <p className={theme.mutedText}>{st.mentorFeedback}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------
              PAGE 6: LIVE CLASSROOM (1-MINUTE 4-STUDENT ROTATION +
              LECTURER MASTER AUDIO/VIDEO/CAPTION CONTROLS)
             ---------------------------------------------------------- */}
          {activePage === 'classroom' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6">
              {/* Top Live Status & 60-Second Rotation Banner */}
              <div className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-4 ${theme.card}`}>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-600 text-white text-xs font-mono-code font-bold">
                    <Radio className="w-3.5 h-3.5 animate-pulse" /> LIVE
                  </span>
                  <div>
                    <h1 className="font-bold text-base sm:text-lg leading-tight">
                      CS-402: Distributed Consensus &amp; Fault Tolerance
                    </h1>
                    <p className={`text-xs ${theme.mutedText}`}>
                      Lecturer: Dr. Elena Rostova • 4-Student Spotlight Rotation (Every 60s)
                    </p>
                  </div>
                </div>

                {/* 1-Minute Rotation Countdown & Manual Cycle Control */}
                <div className="flex items-center gap-3">
                  <div className={`px-3.5 py-2 rounded-xl border text-xs font-mono-code flex items-center gap-2 ${theme.surface}`}>
                    <span>NEXT 4-STUDENT ROTATION:</span>
                    <span className="font-bold text-sm">{String(secondsLeft).padStart(2, '0')}s</span>
                  </div>
                  <button
                    onClick={() => {
                      setRotationBatch((b) => (b === 0 ? 1 : 0));
                      setSecondsLeft(60);
                    }}
                    title="Rotate 4 students immediately"
                    className={`p-2.5 rounded-xl border ${theme.secondaryBtn}`}
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setRotationPaused(!rotationPaused)}
                    className={`px-3 py-2 rounded-xl border text-xs font-mono-code ${theme.secondaryBtn}`}
                  >
                    {rotationPaused ? 'Resume Timer' : 'Pause Timer'}
                  </button>
                </div>
              </div>

              {/* Main Stage Grid: Lecturer Primary Feed + 4 Rotating Students */}
              <div className="grid lg:grid-cols-12 gap-6">
                {/* Lecturer Feed + Live Captions Overlay (7 cols) */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-[#121214] aspect-video flex items-center justify-center">
                    {lecturerCam ? (
                      <img
                        src="https://picsum.photos/seed/lecturer99/960/540"
                        alt="Dr. Elena Rostova Live Feed"
                        className="w-full h-full object-cover grayscale contrast-110 opacity-90"
                      />
                    ) : (
                      <div className="text-neutral-400 flex flex-col items-center gap-2">
                        <CameraOff className="w-8 h-8" />
                        <span className="text-xs font-mono-code">LECTURER CAMERA PAUSED</span>
                      </div>
                    )}

                    {/* Top-Left Lecturer Badge */}
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-mono-code flex items-center gap-2">
                      <span>DR. ELENA ROSTOVA (HOST)</span>
                      {!lecturerMic && <MicOff className="w-3.5 h-3.5 text-rose-400" />}
                    </div>

                    {/* Real-Time Live Captions Overlay */}
                    {captionsEnabled && (
                      <div className="absolute bottom-3 inset-x-3 sm:inset-x-6 p-3 rounded-xl bg-black/85 backdrop-blur-xs text-white text-xs sm:text-sm font-medium text-center border border-white/10">
                        {liveCaptions[captionIndex]}
                      </div>
                    )}
                  </div>

                  {/* Lecturer Master Control Deck */}
                  <div className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${theme.card}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setLecturerMic(!lecturerMic)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                          lecturerMic ? theme.primaryBtn : 'bg-rose-600 text-white border-rose-600'
                        }`}
                      >
                        {lecturerMic ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                        <span>{lecturerMic ? 'Host Mic On' : 'Host Muted'}</span>
                      </button>

                      <button
                        onClick={() => setLecturerCam(!lecturerCam)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                          lecturerCam ? theme.secondaryBtn : 'bg-rose-600 text-white border-rose-600'
                        }`}
                      >
                        {lecturerCam ? <Camera className="w-3.5 h-3.5" /> : <CameraOff className="w-3.5 h-3.5" />}
                        <span>{lecturerCam ? 'Host Cam On' : 'Host Cam Off'}</span>
                      </button>

                      <button
                        onClick={() => setCaptionsEnabled(!captionsEnabled)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                          captionsEnabled ? theme.primaryBtn : theme.secondaryBtn
                        }`}
                      >
                        <Captions className="w-3.5 h-3.5" />
                        <span>Live Captions: {captionsEnabled ? 'ON' : 'OFF'}</span>
                      </button>
                    </div>

                    <button
                      onClick={muteAllActiveStudents}
                      className={`px-3.5 py-2 rounded-xl text-xs font-mono-code border ${theme.secondaryBtn}`}
                    >
                      Mute Active 4
                    </button>
                  </div>
                </div>

                {/* 4-Student Active Spotlight Grid (5 cols) */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-code uppercase tracking-wider text-[#64748B]">
                      Active Cohort Window ({rotationBatch === 0 ? 'Group A: 1–4' : 'Group B: 5–8'})
                    </span>
                    <button
                      onClick={() => {
                        setCommunityMode('channels');
                        setActiveChannel('live-class-chat');
                        navigateTo('community');
                      }}
                      className="text-xs font-mono-code underline text-[#64748B]"
                    >
                      Open #live-class-chat →
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {activeFourStudents.map((student) => {
                      const override = studentMediaOverrides[student.id] || { mic: true, cam: true };
                      return (
                        <div
                          key={student.id}
                          className="relative rounded-2xl overflow-hidden border border-neutral-300 dark:border-neutral-800 bg-[#18181B] aspect-square flex flex-col justify-between"
                        >
                          {override.cam ? (
                            <img
                              src={student.avatar}
                              alt={student.name}
                              className="absolute inset-0 w-full h-full object-cover grayscale contrast-110"
                            />
                          ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-400">
                              <CameraOff className="w-6 h-6 mb-1" />
                              <span className="text-[10px] font-mono-code">CAM DISABLED BY HOST</span>
                            </div>
                          )}

                          {/* Lecturer Per-Student Audio/Video Override Controls */}
                          <div className="relative z-10 p-2 flex justify-end gap-1.5">
                            <button
                              onClick={() => toggleStudentControl(student.id, 'mic')}
                              title="Lecturer: Toggle student mic"
                              className={`p-1.5 rounded-lg text-white backdrop-blur-xs ${
                                override.mic ? 'bg-black/60 hover:bg-black' : 'bg-rose-600'
                              }`}
                            >
                              {override.mic ? <Mic className="w-3 h-3" /> : <MicOff className="w-3 h-3" />}
                            </button>
                            <button
                              onClick={() => toggleStudentControl(student.id, 'cam')}
                              title="Lecturer: Toggle student camera"
                              className={`p-1.5 rounded-lg text-white backdrop-blur-xs ${
                                override.cam ? 'bg-black/60 hover:bg-black' : 'bg-rose-600'
                              }`}
                            >
                              {override.cam ? <Camera className="w-3 h-3" /> : <CameraOff className="w-3 h-3" />}
                            </button>
                          </div>

                          <div className="relative z-10 p-2.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                            <div className="text-xs font-semibold truncate">{student.name}</div>
                            <div className="text-[10px] font-mono-code text-neutral-300 truncate">{student.role}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <p className={`text-xs leading-relaxed ${theme.mutedText}`}>
                    Every 60 seconds, opentude automatically rotates the 4 visible student feeds so lecturers maintain direct visual presence with the entire cohort without video grid fatigue.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------
              PAGE 7: DISCORD-INSPIRED COMMUNITY HUB + PRIVATE 1-ON-1 DMs
             ---------------------------------------------------------- */}
          {activePage === 'community' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
              <div className={`rounded-2xl border overflow-hidden grid md:grid-cols-12 min-h-[640px] ${theme.card}`}>
                {/* Discord-Style Left Server, Channels & Private Direct Messages Sidebar */}
                <div className={`md:col-span-3 border-r p-4 flex flex-col justify-between ${theme.surface}`}>
                  <div className="space-y-5">
                    <div>
                      <div className="font-bold text-sm tracking-tight flex items-center justify-between">
                        <span>opentude Commons</span>
                        <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                          142 ONLINE
                        </span>
                      </div>
                      <p className={`text-[11px] mt-0.5 ${theme.mutedText}`}>
                        Cohort channels &amp; private 1-on-1 DMs
                      </p>
                    </div>

                    {/* Public Cohort Text Channels */}
                    <div>
                      <div className={`text-[10px] font-mono-code uppercase tracking-wider mb-2 ${theme.mutedText}`}>
                        Cohort Channels
                      </div>
                      <div className="space-y-1">
                        {Object.keys(channelMessages).map((ch) => {
                          const isSelected = communityMode === 'channels' && activeChannel === ch;
                          return (
                            <button
                              key={ch}
                              onClick={() => {
                                setCommunityMode('channels');
                                setActiveChannel(ch);
                              }}
                              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                                isSelected
                                  ? darkMode
                                    ? 'bg-white text-[#171717]'
                                    : 'bg-[#171717] text-white'
                                  : `${theme.mutedText} hover:bg-[#64748B]/10`
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <Hash className="w-3.5 h-3.5" />
                                <span>{ch}</span>
                              </span>
                              {ch === 'live-class-chat' && (
                                <span className="w-2 h-2 rounded-full bg-rose-500" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* PRIVATE DIRECT MESSAGES (1-on-1 Student & Peer DMs) */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-[10px] font-mono-code uppercase tracking-wider ${theme.mutedText}`}>
                          Direct Messages (Private)
                        </span>
                        <Lock className="w-3 h-3 text-[#64748B]" />
                      </div>

                      <div className="space-y-1">
                        {COHORT_STUDENTS.filter((s) => s.id !== 's1').slice(0, 5).map((peer) => {
                          const isDmActive = communityMode === 'dms' && activeDmPeerId === peer.id;
                          const unreadCount = unreadDms[peer.id] || 0;
                          return (
                            <button
                              key={peer.id}
                              onClick={() => {
                                setCommunityMode('dms');
                                setActiveDmPeerId(peer.id);
                                setUnreadDms((prev) => ({ ...prev, [peer.id]: 0 }));
                              }}
                              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                                isDmActive
                                  ? darkMode
                                    ? 'bg-white text-[#171717]'
                                    : 'bg-[#171717] text-white'
                                  : `${theme.mutedText} hover:bg-[#64748B]/10`
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <span className="relative shrink-0">
                                  <img
                                    src={peer.avatar}
                                    alt={peer.name}
                                    className="w-5 h-5 rounded-full object-cover grayscale"
                                  />
                                  <span
                                    className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full ${
                                      peer.online ? 'bg-emerald-500' : 'bg-neutral-400'
                                    }`}
                                  />
                                </span>
                                <span className="truncate">{peer.name}</span>
                              </span>
                              {unreadCount > 0 && (
                                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono-code bg-[#171717] text-white dark:bg-white dark:text-[#171717]">
                                  {unreadCount}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Voice / Study Lounges */}
                    <div>
                      <div className={`text-[10px] font-mono-code uppercase tracking-wider mb-2 ${theme.mutedText}`}>
                        Study Pods (Voice)
                      </div>
                      <div className="space-y-1.5 text-xs">
                        <div className={`p-2 rounded-lg border flex items-center justify-between ${theme.card}`}>
                          <span className="flex items-center gap-2">
                            <Volume2 className="w-3.5 h-3.5 text-[#64748B]" />
                            <span>Deep Work Pomodoro</span>
                          </span>
                          <span className="font-mono-code text-[10px]">18/25</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => navigateTo('classroom')}
                    className={`mt-5 w-full py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 ${theme.secondaryBtn}`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Jump to Live Lecture</span>
                  </button>
                </div>

                {/* Center Real-Time Chat Stream (Switches seamlessly between Channel & Private DM) */}
                <div className="md:col-span-6 flex flex-col justify-between border-r border-neutral-200 dark:border-neutral-800">
                  {communityMode === 'channels' ? (
                    <>
                      <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                        <div className="flex items-center gap-2 font-semibold text-sm">
                          <Hash className="w-4 h-4 text-[#64748B]" />
                          <span>{activeChannel}</span>
                        </div>
                        <span className={`text-xs flex items-center gap-1 ${theme.mutedText}`}>
                          <Pin className="w-3.5 h-3.5" /> Pinned: Capstone rubric v2.4
                        </span>
                      </div>

                      <div className="flex-1 p-5 space-y-4 overflow-y-auto max-h-[470px]">
                        {(channelMessages[activeChannel] || []).map((msg) => (
                          <div key={msg.id} className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm">{msg.user}</span>
                              <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[#64748B]/15 text-[#64748B]">
                                {msg.role}
                              </span>
                              <span className={`text-[11px] font-mono-code ${theme.mutedText}`}>{msg.time}</span>
                            </div>
                            <p className="text-sm leading-relaxed">{msg.text}</p>
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleSendMessage} className="p-4 border-t border-neutral-200 dark:border-neutral-800 flex gap-2">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          placeholder={`Message #${activeChannel} (accessible during live class & 24/7)...`}
                          className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-[#64748B] ${theme.surface}`}
                        />
                        <button
                          type="submit"
                          className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 ${theme.primaryBtn}`}
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </form>
                    </>
                  ) : (
                    (() => {
                      const peer =
                        COHORT_STUDENTS.find((s) => s.id === activeDmPeerId) || COHORT_STUDENTS[1];
                      const messages = dmThreads[activeDmPeerId] || [];
                      return (
                        <>
                          <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={peer.avatar}
                                alt={peer.name}
                                className="w-7 h-7 rounded-full object-cover grayscale"
                              />
                              <div>
                                <div className="font-semibold text-sm flex items-center gap-1.5">
                                  <span>{peer.name}</span>
                                  <span
                                    className={`w-2 h-2 rounded-full ${
                                      peer.online ? 'bg-emerald-500' : 'bg-neutral-400'
                                    }`}
                                  />
                                </div>
                                <div className={`text-[11px] ${theme.mutedText}`}>{peer.role}</div>
                              </div>
                            </div>
                            <span className="text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-[#64748B]/15 text-[#64748B] flex items-center gap-1">
                              <Lock className="w-3 h-3" /> Private 1-on-1 DM
                            </span>
                          </div>

                          <div className="flex-1 p-5 space-y-4 overflow-y-auto max-h-[470px]">
                            {messages.length === 0 ? (
                              <div className={`text-center py-12 text-xs ${theme.mutedText}`}>
                                Start a private peer study conversation with {peer.name}.
                              </div>
                            ) : (
                              messages.map((m) => {
                                const isMe = m.sender === 'You';
                                return (
                                  <div
                                    key={m.id}
                                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                                  >
                                    <div className="flex items-center gap-2 text-[11px] mb-1">
                                      <span className="font-semibold">{m.sender}</span>
                                      <span className={`font-mono-code ${theme.mutedText}`}>{m.time}</span>
                                    </div>
                                    <div
                                      className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm ${
                                        isMe ? theme.primaryBtn : theme.surface
                                      }`}
                                    >
                                      {m.text}
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>

                          <form onSubmit={handleSendMessage} className="p-4 border-t border-neutral-200 dark:border-neutral-800 flex gap-2">
                            <input
                              type="text"
                              value={chatInput}
                              onChange={(e) => setChatInput(e.target.value)}
                              placeholder={`Send a private message to ${peer.name}...`}
                              className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-[#64748B] ${theme.surface}`}
                            />
                            <button
                              type="submit"
                              className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 ${theme.primaryBtn}`}
                            >
                              <Send className="w-4 h-4" />
                            </button>
                          </form>
                        </>
                      );
                    })()
                  )}
                </div>

                {/* Right Cohort Online & Offline Members List (Click any student to Message Privately) */}
                <div className={`md:col-span-3 p-4 space-y-4 ${theme.surface}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono-code uppercase tracking-wider ${theme.mutedText}`}>
                      Cohort Peers — Click to DM
                    </span>
                  </div>

                  <input
                    type="text"
                    value={dmSearchQuery}
                    onChange={(e) => setDmSearchQuery(e.target.value)}
                    placeholder="Filter students..."
                    className={`w-full px-3 py-1.5 rounded-lg border text-xs outline-none ${theme.card}`}
                  />

                  <div className="space-y-2">
                    {COHORT_STUDENTS.filter(
                      (m) =>
                        m.id !== 's1' &&
                        m.name.toLowerCase().includes(dmSearchQuery.toLowerCase())
                    ).map((member) => (
                      <button
                        key={member.id}
                        onClick={() => {
                          setCommunityMode('dms');
                          setActiveDmPeerId(member.id);
                          setUnreadDms((prev) => ({ ...prev, [member.id]: 0 }));
                        }}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-colors hover:bg-[#64748B]/10 ${
                          communityMode === 'dms' && activeDmPeerId === member.id
                            ? 'bg-[#64748B]/15'
                            : ''
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="relative shrink-0">
                            <img
                              src={member.avatar}
                              alt={member.name}
                              className="w-8 h-8 rounded-full object-cover grayscale"
                            />
                            <span
                              className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-[#141416] ${
                                member.online ? 'bg-emerald-500' : 'bg-neutral-400'
                              }`}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-medium truncate">{member.name}</div>
                            <div className={`text-[10px] truncate ${theme.mutedText}`}>{member.status}</div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono-code text-[#64748B] shrink-0">DM</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------
              PAGE 8: COURSES CATALOG
             ---------------------------------------------------------- */}
          {activePage === 'courses' && (
            <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-6 border-neutral-200 dark:border-neutral-800">
                <div>
                  <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                    Live Cohorts
                  </span>
                  <h1 className="text-3xl font-bold tracking-tight mt-1">Courses Catalog</h1>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['All', 'Systems', 'AI & ML', 'Design', 'Finance'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCourseFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        courseFilter === cat ? theme.primaryBtn : theme.secondaryBtn
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {INITIAL_COURSES.filter(
                  (c) => courseFilter === 'All' || c.category === courseFilter
                ).map((course) => (
                  <div key={course.id} className={`rounded-2xl border overflow-hidden flex flex-col justify-between ${theme.card}`}>
                    <div>
                      <div className="relative h-44 bg-neutral-200 dark:bg-neutral-800">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-full object-cover grayscale"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 text-white text-[10px] font-mono-code uppercase">
                          {course.category} • {course.level}
                        </span>
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="flex items-center justify-between text-xs font-mono-code text-[#64748B]">
                          <span>{course.duration}</span>
                          <span>{course.seatsLeft} seats left</span>
                        </div>
                        <h3 className="font-bold text-base leading-snug">{course.title}</h3>
                        <p className={`text-xs leading-relaxed ${theme.mutedText}`}>{course.description}</p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono-code uppercase text-[#64748B]">
                          Refundable UPI Stake
                        </div>
                        <div className="font-mono-code font-bold text-sm">
                          ₹{course.stakeAmount.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <button
                        onClick={() => handleJoinStake(course.title, course.stakeAmount)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${theme.primaryBtn}`}
                      >
                        Stake &amp; Enroll
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------
              PAGE 9: PRICING & FAQ ACCORDION (INR & UPI)
             ---------------------------------------------------------- */}
          {activePage === 'pricing' && (
            <div className="max-w-5xl mx-auto px-6 sm:px-10 py-10 space-y-14">
              <div className="border-b pb-6 border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                  Transparent Indian Rupee Economics
                </span>
                <h1 className="text-3xl font-bold tracking-tight mt-1">Membership &amp; UPI Stake Tiers</h1>
                <p className={`text-sm mt-1 ${theme.mutedText}`}>
                  Learn free with AI roadmaps &amp; in-app YouTube tracking, or commit a 100% refundable INR stake via UPI for mentor-verified deliverables and live cohorts.
                </p>
              </div>

              {/* Pricing Table */}
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    tier: 'Self-Paced Explorer',
                    price: '₹0',
                    sub: 'Forever free',
                    features: [
                      'Unlimited AI Roadmaps + In-App YouTube Player',
                      'Account Video Watch-Progress Sync',
                      '24/7 AI Doubt Solver & Doubt Forum',
                      'Discord Community & Private 1-on-1 DMs'
                    ],
                    cta: 'Start Free',
                    highlighted: false
                  },
                  {
                    tier: 'Staked Cohort Track',
                    price: '₹4,999',
                    sub: '100% Refunded via UPI on Completion',
                    features: [
                      'Full UPI Escrow Guarantee (₹0 net cost)',
                      'Concrete Capstone Deliverable + Mentor Audit',
                      'Live Classes + 1-Min 4-Student Rotation',
                      'Verified Proof-of-Mastery Credential'
                    ],
                    cta: 'Lock Refundable UPI Stake',
                    highlighted: true
                  },
                  {
                    tier: 'Lecturer & Studio Pro',
                    price: '₹1,499',
                    sub: 'Per month • For Educators',
                    features: [
                      'Host Live Rooms with 1-Min 4-Cam Grid',
                      'Master Student Audio/Video/Caption Control',
                      'Inspect GitHub & Scribd Challenge Submissions',
                      'Publish Video Replies in Doubt Forum'
                    ],
                    cta: 'Apply as Lecturer',
                    highlighted: false
                  }
                ].map((plan) => (
                  <div
                    key={plan.tier}
                    className={`p-6 rounded-2xl border flex flex-col justify-between ${
                      plan.highlighted
                        ? darkMode
                          ? 'border-white bg-[#18181B]'
                          : 'border-[#171717] bg-[#FAFAFA] shadow-md'
                        : theme.card
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono-code uppercase text-[#64748B]">{plan.tier}</span>
                        {plan.highlighted && (
                          <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-[#171717] text-white dark:bg-white dark:text-[#171717]">
                            MOST POPULAR
                          </span>
                        )}
                      </div>
                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="font-display text-3xl font-extrabold">{plan.price}</span>
                        <span className={`text-xs ${theme.mutedText}`}>{plan.sub}</span>
                      </div>

                      <ul className="mt-6 space-y-2.5">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-xs sm:text-sm">
                            <Check className="w-4 h-4 text-[#64748B] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => navigateTo(plan.highlighted ? 'challenges' : 'roadmaps')}
                      className={`mt-7 w-full py-2.5 rounded-xl text-xs font-semibold ${
                        plan.highlighted ? theme.primaryBtn : theme.secondaryBtn
                      }`}
                    >
                      {plan.cta}
                    </button>
                  </div>
                ))}
              </div>

              {/* FAQ Accordion Section */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q} className={`rounded-2xl border overflow-hidden ${theme.card}`}>
                        <button
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full p-5 flex items-center justify-between text-left font-semibold text-sm sm:text-base"
                        >
                          <span>{item.q}</span>
                          <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isOpen && (
                          <div className={`px-5 pb-5 text-sm leading-relaxed border-t pt-3 border-neutral-200 dark:border-neutral-800 ${theme.mutedText}`}>
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------
              PAGE 10: CONTACT & SUPPORT (WITH FORM VALIDATION)
             ---------------------------------------------------------- */}
          {activePage === 'contact' && (
            <div className="max-w-3xl mx-auto px-6 sm:px-10 py-10 space-y-8">
              <div className="border-b pb-6 border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-mono-code uppercase tracking-widest text-[#64748B]">
                  Direct Academic Desk
                </span>
                <h1 className="text-3xl font-bold tracking-tight mt-1">Contact &amp; Support</h1>
                <p className={`text-sm mt-1 ${theme.mutedText}`}>
                  Questions about stake escrow verification, lecturer onboarding, or institutional cohorts? Send a direct note.
                </p>
              </div>

              {contactSubmitted ? (
                <div className={`p-8 rounded-2xl border text-center space-y-3 ${theme.card}`}>
                  <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500" />
                  <h2 className="text-xl font-bold">Inquiry Dispatched</h2>
                  <p className={`text-sm ${theme.mutedText}`}>
                    Thank you, {contactForm.name}. Our team will respond to {contactForm.email} shortly.
                  </p>
                  <button
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactForm({ name: '', email: '', role: 'Student', message: '' });
                    }}
                    className={`mt-2 px-4 py-2 rounded-xl text-xs font-semibold ${theme.secondaryBtn}`}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className={`p-6 sm:p-8 rounded-2xl border space-y-5 ${theme.card}`}>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="Jane Doe"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                      />
                      {contactErrors.name && (
                        <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {contactErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="jane@domain.com"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                      />
                      {contactErrors.email && (
                        <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {contactErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-2">
                      I am reaching out as a
                    </label>
                    <select
                      value={contactForm.role}
                      onChange={(e) => setContactForm({ ...contactForm, role: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                    >
                      <option>Student</option>
                      <option>Lecturer / Subject Expert</option>
                      <option>University / Enterprise Partner</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code uppercase text-[#64748B] mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Describe your inquiry..."
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${theme.surface}`}
                    />
                    {contactErrors.message && (
                      <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {contactErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className={`px-6 py-3 rounded-xl text-sm font-semibold ${theme.primaryBtn}`}
                  >
                    Submit Message
                  </button>
                </form>
              )}

              {/* Team D4U Attribution Card */}
              <div className={`p-6 rounded-2xl border space-y-4 ${theme.surface}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono-code uppercase tracking-wider text-[#64748B]">
                      Platform Credits
                    </div>
                    <h2 className="font-bold text-base">Crafted by Team D4U</h2>
                  </div>
                  <span className="text-xs font-mono-code text-[#64748B]">opentude Initiative</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {TEAM_D4U_MEMBERS.map((m) => (
                    <div
                      key={m.name}
                      className={`p-3 rounded-xl border flex items-center justify-between ${theme.card}`}
                    >
                      <span className="font-semibold">{m.name}</span>
                      <span className="font-mono-code text-[11px] text-[#64748B]">{m.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* ==================== MINIMAL ONE-LINE FOOTER ==================== */}
        <footer className={`border-t px-6 sm:px-10 py-5 text-xs ${theme.sidebar} ${theme.mutedText}`}>
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3">
            <div className="text-center lg:text-left">
              © {new Date().getFullYear()} opentude — Replaceing the mainstream education. • Built by{' '}
              <span className="font-semibold text-[#171717] dark:text-white">Team D4U</span> (Kartik P Uranakar, aneesh Tiwari, Pradyuman Puranik, Pratham Bhat)
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 font-mono-code">
              <button onClick={() => navigateTo('roadmaps')} className="hover:underline">
                Roadmaps
              </button>
              <button onClick={() => navigateTo('doubt-forum')} className="hover:underline">
                Doubt Forum
              </button>
              <a href="#github" onClick={(e) => e.preventDefault()} className="hover:underline">
                GitHub
              </a>
              <a href="#x" onClick={(e) => e.preventDefault()} className="hover:underline">
                X / Twitter
              </a>
              <button onClick={() => navigateTo('community')} className="hover:underline">
                Discord Commons
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* ==================== FLOATING QUICK AI DOUBT SOLVER & BACK TO TOP ==================== */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5">
        <button
          onClick={() => setDoubtWidgetOpen(!doubtWidgetOpen)}
          aria-label="Toggle Quick AI Doubt Solver"
          className={`px-3.5 py-3 rounded-xl shadow-lg border text-xs font-semibold flex items-center gap-2 transition-all ${theme.primaryBtn}`}
        >
          <Bot className="w-4 h-4" />
          <span className="hidden sm:inline">AI Doubt Solver</span>
        </button>

        {showBackToTop && (
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className={`p-3 rounded-xl shadow-lg border transition-all ${theme.secondaryBtn}`}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick Floating AI Doubt Solver Drawer */}
      {doubtWidgetOpen && (
        <div className={`fixed bottom-20 right-6 z-50 w-[92vw] max-w-md rounded-2xl border shadow-2xl p-5 space-y-4 ${theme.card}`}>
          <div className="flex items-center justify-between border-b pb-3 border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-[#64748B]" />
              <span className="font-bold text-sm">Quick AI Doubt Solver</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setDoubtWidgetOpen(false);
                  navigateTo('doubt-solver');
                }}
                className="text-[11px] font-mono-code underline text-[#64748B]"
              >
                Full View
              </button>
              <button
                onClick={() => setDoubtWidgetOpen(false)}
                className={`p-1 rounded ${theme.mutedText}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSolveDoubt} className="space-y-3">
            <textarea
              rows={2}
              required
              value={solverPrompt}
              onChange={(e) => setSolverPrompt(e.target.value)}
              placeholder="Ask any conceptual or code doubt right now..."
              className={`w-full px-3 py-2 rounded-xl border text-xs outline-none focus:border-[#64748B] ${theme.surface}`}
            />
            <button
              type="submit"
              disabled={isSolvingDoubt}
              className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isSolvingDoubt ? 'Solving...' : 'Get Instant Step-by-Step Answer'}</span>
            </button>
          </form>

          {solverHistory[0] && (
            <div className={`p-3.5 rounded-xl border text-xs space-y-1.5 max-h-48 overflow-y-auto ${theme.surface}`}>
              <div className="font-semibold">Latest: {solverHistory[0].question}</div>
              <p className={theme.mutedText}>{solverHistory[0].summary}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
