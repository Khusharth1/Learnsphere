'use client';

import { Icon } from "@iconify/react";
import { motion, Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { useTheme } from "@/app/components/ThemeProvider";

interface ProfileScreenProps {
  setActiveScreen: (screen: string) => void;
}

const SOUND_KEY = 'learnsphere_sound_enabled_v1';
const AMBIENT_KEY = 'learnsphere_ambient_sound_v1';

export default function ProfileScreen({ setActiveScreen }: ProfileScreenProps) {
  const { theme, toggleTheme } = useTheme();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [ambientEnabled, setAmbientEnabled] = useState<boolean>(false);

  const [feedbackText, setFeedbackText] = useState<string>("");
  const [feedbackRating, setFeedbackRating] = useState<number>(0);
  const [showToast, setShowToast] = useState<string | null>(null);

  useEffect(() => {
    setIsDarkMode(theme === 'dark');
  }, [theme]);

  useEffect(() => {
    try {
      const s = window.localStorage.getItem(SOUND_KEY);
      const a = window.localStorage.getItem(AMBIENT_KEY);
      if (s !== null) setSoundEnabled(s === 'true');
      if (a !== null) setAmbientEnabled(a === 'true');
    } catch {/* noop */}
  }, []);

  useEffect(() => {try {window.localStorage.setItem(SOUND_KEY, String(soundEnabled));} catch {}}, [soundEnabled]);
  useEffect(() => {try {window.localStorage.setItem(AMBIENT_KEY, String(ambientEnabled));} catch {}}, [ambientEnabled]);

  const [userProfile] = useState({
    name: 'Alex Kumar',
    email: 'alex.kumar@email.com',
    joinDate: 'January 2024',
    totalXP: 3200,
    rank: 'Gold',
    totalQuizzes: 45,
    totalWins: 32,
    completedLessons: 78,
    streak: 15,
    achievements: 8
  });

  const stats = [
  { label: 'Total XP', value: userProfile.totalXP.toLocaleString(), icon: 'mdi:star', color: 'text-[#00C853]' },
  { label: 'Quizzes Completed', value: userProfile.totalQuizzes.toString(), icon: 'mdi:quiz', color: 'text-[#40C4FF]' },
  { label: 'Game Wins', value: userProfile.totalWins.toString(), icon: 'mdi:trophy', color: 'text-[#FFD700]' },
  { label: 'Lessons Done', value: userProfile.completedLessons.toString(), icon: 'mdi:book-open', color: 'text-cyan-500' },
  { label: 'Current Streak', value: `${userProfile.streak} days`, icon: 'mdi:fire', color: 'text-orange-500' },
  { label: 'Achievements', value: userProfile.achievements.toString(), icon: 'mdi:medal', color: 'text-pink-500' }];


  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const getRankColor = (rank: string) => {
    switch (rank) {
      case 'Gold':return '#FFD700';
      case 'Silver':return '#C0C0C0';
      case 'Bronze':return '#CD7F32';
      default:return '#6B7280';
    }
  };

  const handleSubmitFeedback = () => {
    if (!feedbackText || feedbackRating === 0) {
      setShowToast('Please add feedback text and a rating.');
      setTimeout(() => setShowToast(null), 2000);
      return;
    }
    try {
      const existing = JSON.parse(window.localStorage.getItem('learnsphere_feedback_v1') ?? '[]') as Array<{text: string;rating: number;date: string;}>;
      existing.push({ text: feedbackText, rating: feedbackRating, date: new Date().toISOString() });
      window.localStorage.setItem('learnsphere_feedback_v1', JSON.stringify(existing));
      setFeedbackText('');
      setFeedbackRating(0);
      setShowToast('🎉 Thanks for your feedback!');
      setTimeout(() => setShowToast(null), 2000);
    } catch {
      setShowToast('🎉 Thanks for your feedback!');
      setTimeout(() => setShowToast(null), 2000);
    }
  };

  const [helpName, setHelpName] = useState('');
  const [helpEmail, setHelpEmail] = useState('');
  const [helpDesc, setHelpDesc] = useState('');

  const handleSendHelp = () => {
    if (!helpName || !helpEmail || !helpDesc) {
      setShowToast('Please fill all help fields.');
      setTimeout(() => setShowToast(null), 1800);
      return;
    }
    try {
      const existing = JSON.parse(window.localStorage.getItem('learnsphere_support_msgs_v1') ?? '[]') as Array<{name: string;email: string;desc: string;date: string;}>;
      existing.push({ name: helpName, email: helpEmail, desc: helpDesc, date: new Date().toISOString() });
      window.localStorage.setItem('learnsphere_support_msgs_v1', JSON.stringify(existing));
    } catch {/* noop */}
    setShowToast('Message sent! We will reach out shortly.');
    setTimeout(() => setShowToast(null), 1800);
    setHelpName('');setHelpEmail('');setHelpDesc('');
  };

  return (
    <motion.div
      className={`flex-1 p-4 md:p-6 space-y-6 overflow-y-auto bg-[var(--bg)] transition-[background-color,color] duration-200`}
      variants={containerVariants}
      initial="hidden"
      animate="visible">

      {/* Header */}
      <motion.div variants={itemVariants}>
        <div data-editor-id="app/components/ProfileScreen.tsx:87:9" className="flex items-center justify-between mb-4">
          <div data-editor-id="app/components/ProfileScreen.tsx:145:11" className="flex items-center space-x-3">
            <button data-editor-id="app/components/ProfileScreen.tsx:88:11"
            onClick={() => setActiveScreen('home')}
            className="p-2 hover:bg-[var(--bg)] rounded-full transition-colors md:hidden">

              <Icon icon="mdi:arrow-left" className="text-xl text-[var(--muted)]" />
            </button>
            <div data-editor-id="app/components/ProfileScreen.tsx:94:11">
              <h1 data-editor-id="app/components/ProfileScreen.tsx:95:13" className="text-2xl md:text-3xl font-semibold text-[var(--text)]">Profile</h1>
              <p data-editor-id="app/components/ProfileScreen.tsx:96:13" className="text-[var(--muted)]">Manage your account and preferences</p>
            </div>
          </div>
          {/* Theme Toggle */}
          <button data-editor-id="app/components/ProfileScreen.tsx:158:11"
          className="px-3 py-2 rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-sm text-sm flex items-center gap-2 text-[var(--text)]"
          onClick={() => {toggleTheme();setIsDarkMode((d) => !d);}}
          aria-label="Toggle theme">
            <Icon icon={isDarkMode ? 'mdi:weather-sunny' : 'mdi:weather-night'} className="text-[var(--muted)]" />
            <span data-editor-id="app/components/ProfileScreen.tsx:163:13">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        className="bg-gradient-to-br from-[var(--primary)]/10 to-[var(--secondary)]/10 rounded-2xl p-6 border border-[var(--border)]"
        variants={itemVariants}>

        <div data-editor-id="app/components/ProfileScreen.tsx:106:9" className="flex items-center space-x-6">
          <div data-editor-id="app/components/ProfileScreen.tsx:107:11" className="relative">
            <img data-editor-id="app/components/ProfileScreen.tsx:108:13"
            src={`https://i.pravatar.cc/80?u=currentUser`}
            alt="Profile"
            className="w-20 h-20 rounded-full border-4 border-[var(--card)] shadow-lg" />

            <div data-editor-id="app/components/ProfileScreen.tsx:113:13"
            className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center border-2 border-[var(--card)]"
            style={{ backgroundColor: getRankColor(userProfile.rank) }}>

              <Icon icon="mdi:crown" className="text-white text-sm" />
            </div>
          </div>
          
          <div data-editor-id="app/components/ProfileScreen.tsx:121:11" className="flex-1">
            <h2 data-editor-id="app/components/ProfileScreen.tsx:122:13" className="text-2xl font-semibold text-[var(--text)]">{userProfile.name}</h2>
            <p data-editor-id="app/components/ProfileScreen.tsx:123:13" className="text-[var(--muted)]">{userProfile.email}</p>
            <div data-editor-id="app/components/ProfileScreen.tsx:124:13" className="flex items-center space-x-4 mt-2">
              <span data-editor-id="app/components/ProfileScreen.tsx:125:15"
              className="px-3 py-1 rounded-full text-sm font-medium border-2"
              style={{
                color: getRankColor(userProfile.rank),
                borderColor: getRankColor(userProfile.rank),
                backgroundColor: `${getRankColor(userProfile.rank)}20`
              }}>

                {userProfile.rank} Rank
              </span>
              <span data-editor-id="app/components/ProfileScreen.tsx:135:15" className="text-sm text-[var(--muted)]">Joined {userProfile.joinDate}</span>
            </div>
          </div>

          <motion.button
            className="p-2 hover:bg-[var(--bg)] rounded-full transition-colors"
            onClick={() => setShowEditModal(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}>

            <Icon icon="mdi:pencil" className="text-[var(--muted)] text-xl" />
          </motion.button>
        </div>
      </motion.div>

      {/* Statistics */}
      <motion.div variants={itemVariants}>
        <h3 data-editor-id="app/components/ProfileScreen.tsx:152:9" className="text-lg font-semibold text-[var(--text)] mb-4">Your Statistics</h3>
        <div data-editor-id="app/components/ProfileScreen.tsx:153:9" className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stats.map((stat) =>
          <motion.div
            key={stat.label}
            className="bg-[var(--card)] rounded-xl p-4 border border-[var(--border)] shadow-sm transition-colors"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}>

              <div data-editor-id="app/components/ProfileScreen.tsx:161:15" className="flex items-center space-x-3">
                <div data-editor-id="app/components/ProfileScreen.tsx:162:17" className={`w-8 h-8 ${stat.color.replace('text-', 'bg-').replace('500', '100')} rounded-lg flex items-center justify-center`}>
                  <Icon icon={stat.icon} className={`${stat.color} text-lg`} />
                </div>
                <div data-editor-id="app/components/ProfileScreen.tsx:165:17">
                  <p data-editor-id="app/components/ProfileScreen.tsx:166:19" className="text-xl font-semibold text-[var(--text)]">{stat.value}</p>
                  <p data-editor-id="app/components/ProfileScreen.tsx:167:19" className="text-sm text-[var(--muted)]">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Settings & Toggles */}
      <motion.div variants={itemVariants}>
        <h3 data-editor-id="app/components/ProfileScreen.tsx:177:9" className="text-lg font-semibold text-[var(--text)] mb-3">Settings</h3>
        <div data-editor-id="app/components/ProfileScreen.tsx:245:9" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div data-editor-id="app/components/ProfileScreen.tsx:246:11" className="bg-[var(--card)] rounded-2xl border border-[var(--border)] shadow-sm p-4">
            <div data-editor-id="app/components/ProfileScreen.tsx:247:13" className="flex items-center justify-between mb-2">
              <span data-editor-id="app/components/ProfileScreen.tsx:248:15" className="text-sm font-medium text-[var(--text)]">Sound Effects on Unlock</span>
              <button data-editor-id="app/components/ProfileScreen.tsx:249:15"
              className={`w-12 h-6 rounded-full ${soundEnabled ? 'bg-[var(--primary)]' : 'bg-[var(--track)]'}`}
              onClick={() => setSoundEnabled((v) => !v)}
              aria-label="Toggle unlock sound">
                <span data-editor-id="app/components/ProfileScreen.tsx:253:17" className={`block w-5 h-5 bg-[var(--card)] rounded-full mt-0.5 transition-transform ${soundEnabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
              </button>
            </div>
            <p data-editor-id="app/components/ProfileScreen.tsx:256:13" className="text-xs text-[var(--muted)]">Plays a short celebratory tone when you unlock chapters.</p>
          </div>

          <div data-editor-id="app/components/ProfileScreen.tsx:259:11" className="bg-[var(--card)] rounded-2xl border border-[var(--border)] shadow-sm p-4">
            <div data-editor-id="app/components/ProfileScreen.tsx:260:13" className="flex items-center justify-between mb-2">
              <span data-editor-id="app/components/ProfileScreen.tsx:261:15" className="text-sm font-medium text-[var(--text)]">Ambient Sound</span>
              <button data-editor-id="app/components/ProfileScreen.tsx:262:15"
              className={`w-12 h-6 rounded-full ${ambientEnabled ? 'bg-[var(--primary)]' : 'bg-[var(--track)]'}`}
              onClick={() => setAmbientEnabled((v) => !v)}
              aria-label="Toggle ambient sound">
                <span data-editor-id="app/components/ProfileScreen.tsx:266:17" className={`block w-5 h-5 bg-[var(--card)] rounded-full mt-0.5 transition-transform ${ambientEnabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
              </button>
            </div>
            <p data-editor-id="app/components/ProfileScreen.tsx:269:13" className="text-xs text-[var(--muted)]">Optional background ambiance while learning.</p>
          </div>
        </div>
      </motion.div>

      {/* Feedback */}
      <motion.div variants={itemVariants}>
        <h3 data-editor-id="app/components/ProfileScreen.tsx:276:9" className="text-lg font-semibold text-[var(--text)] mb-3">📋 Feedback</h3>
        <div data-editor-id="app/components/ProfileScreen.tsx:277:9" className="bg-[var(--card)] rounded-2xl border border-[var(--border)] shadow-sm p-4">
          <label data-editor-id="app/components/ProfileScreen.tsx:278:11" className="block text-sm font-medium text-[var(--text)] mb-1">Your Feedback</label>
          <textarea data-editor-id="app/components/ProfileScreen.tsx:279:11"
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          rows={4}
          placeholder="Tell us what you loved or what we can improve..."
          className="w-full px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent resize-none" />
          <div data-editor-id="app/components/ProfileScreen.tsx:285:11" className="flex items-center justify-between mt-3">
            <div data-editor-id="app/components/ProfileScreen.tsx:286:13" className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) =>
              <button data-editor-id="app/components/ProfileScreen.tsx:288:17" key={n} onClick={() => setFeedbackRating(n)} aria-label={`Rate ${n} stars`}>
                  <Icon icon={n <= feedbackRating ? 'mdi:star' : 'mdi:star-outline'} className={`text-xl ${n <= feedbackRating ? 'text-[var(--gold)]' : 'text-[var(--muted)]'}`} />
                </button>
              )}
            </div>
            <button data-editor-id="app/components/ProfileScreen.tsx:293:13"
            className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white px-4 py-2 rounded-xl text-sm"
            onClick={handleSubmitFeedback}>
              Submit
            </button>
          </div>
          <p data-editor-id="app/components/ProfileScreen.tsx:299:11" className="text-xs text-[var(--muted)] mt-3">Feedback is routed to admin: manangupta1607@gmail.com</p>
        </div>
      </motion.div>

      {/* Help & Support */}
      <motion.div variants={itemVariants}>
        <h3 data-editor-id="app/components/ProfileScreen.tsx:305:9" className="text-lg font-semibold text-[var(--text)] mb-3">🆘 Help & Support</h3>
        <div data-editor-id="app/components/ProfileScreen.tsx:306:9" className="bg-[var(--card)] rounded-2xl border border-[var(--border)] shadow-sm p-4 space-y-3">
          <div data-editor-id="app/components/ProfileScreen.tsx:307:11">
            <label data-editor-id="app/components/ProfileScreen.tsx:308:13" className="block text-sm font-medium text-[var(--text)] mb-1">Full Name</label>
            <input data-editor-id="app/components/ProfileScreen.tsx:309:13" type="text" value={helpName} onChange={(e) => setHelpName(e.target.value)} className="w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent" />
          </div>
          <div data-editor-id="app/components/ProfileScreen.tsx:311:11">
            <label data-editor-id="app/components/ProfileScreen.tsx:312:13" className="block text-sm font-medium text-[var(--text)] mb-1">Email (Gmail)</label>
            <input data-editor-id="app/components/ProfileScreen.tsx:313:13" type="email" value={helpEmail} onChange={(e) => setHelpEmail(e.target.value)} className="w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent" />
          </div>
          <div data-editor-id="app/components/ProfileScreen.tsx:315:11">
            <label data-editor-id="app/components/ProfileScreen.tsx:316:13" className="block text-sm font-medium text-[var(--text)] mb-1">Help Description</label>
            <textarea data-editor-id="app/components/ProfileScreen.tsx:317:13" rows={3} value={helpDesc} onChange={(e) => setHelpDesc(e.target.value)} className="w-full px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent resize-none" />
          </div>

          <div data-editor-id="app/components/ProfileScreen.tsx:320:11" className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div data-editor-id="app/components/ProfileScreen.tsx:321:13" className="bg-[var(--bg)] rounded-xl p-3 text-sm text-[var(--text)] border border-[var(--border)]">
              <p data-editor-id="app/components/ProfileScreen.tsx:322:15">📧 Email: <span data-editor-id="app/components/ProfileScreen.tsx:322:28" className="font-medium">manangupta1607@gmail.com</span></p>
            </div>
            <div data-editor-id="app/components/ProfileScreen.tsx:324:13" className="bg-[var(--bg)] rounded-xl p-3 text-sm text-[var(--text)] border border-[var(--border)]">
              <p data-editor-id="app/components/ProfileScreen.tsx:325:15">☎️ Contact: <span data-editor-id="app/components/ProfileScreen.tsx:325:30" className="font-medium">9460031361</span></p>
            </div>
            <div data-editor-id="app/components/ProfileScreen.tsx:327:13" className="bg-[var(--bg)] rounded-xl p-3 text-sm text-[var(--text)] border border-[var(--border)]">
              <p data-editor-id="app/components/ProfileScreen.tsx:328:15">📍 Address: <span data-editor-id="app/components/ProfileScreen.tsx:328:30" className="font-medium">Barkat Nagar, Tonk Phatak, Jaipur</span></p>
            </div>
          </div>

          <div data-editor-id="app/components/ProfileScreen.tsx:332:11" className="flex items-center justify-end">
            <button data-editor-id="app/components/ProfileScreen.tsx:333:13" className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white px-4 py-2 rounded-xl text-sm" onClick={handleSendHelp}>Send Message</button>
          </div>
        </div>
      </motion.div>

      {/* Floating Support Chat */}
      <motion.button
        className="fixed bottom-24 right-4 md:bottom-8 md:right-8 w-14 h-14 bg-[var(--card)] border border-[var(--border)] rounded-full shadow-lg flex items-center justify-center"
        onClick={() => setActiveScreen('chat')}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat with Support">
        <Icon icon="mdi:chat-processing" className="text-[var(--secondary)] text-2xl" />
      </motion.button>

      {/* Toast */}
      {showToast &&
      <motion.div
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}>
          <div data-editor-id="app/components/ProfileScreen.tsx:354:11" className="bg-[var(--card)] border border-[var(--border)] shadow-md rounded-xl px-4 py-2 text-sm text-[var(--text)]">{showToast}</div>
        </motion.div>
      }

      {/* Edit Profile Modal */}
      {showEditModal &&
      <motion.div
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setShowEditModal(false)}>

          <motion.div
          className="bg-[var(--card)] rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto border border-[var(--border)]"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={(e) => e.stopPropagation()}>

            <div data-editor-id="app/components/ProfileScreen.tsx:243:13" className="flex items-center justify-between mb-6">
              <h3 data-editor-id="app/components/ProfileScreen.tsx:244:15" className="text-xl font-semibold text-[var(--text)]">Edit Profile</h3>
              <button data-editor-id="app/components/ProfileScreen.tsx:245:15"
            onClick={() => setShowEditModal(false)}
            className="p-1 hover:bg-[var(--bg)] rounded-full">

                <Icon icon="mdi:close" className="text-[var(--muted)] text-xl" />
              </button>
            </div>

            <div data-editor-id="app/components/ProfileScreen.tsx:253:13" className="space-y-4">
              <div data-editor-id="app/components/ProfileScreen.tsx:254:15" className="text-center">
                <img data-editor-id="app/components/ProfileScreen.tsx:255:17"
              src={`https://i.pravatar.cc/80?u=currentUser`}
              alt="Profile"
              className="w-20 h-20 rounded-full mx-auto mb-3" />

                <button data-editor-id="app/components/ProfileScreen.tsx:260:17" className="text-[var(--primary)] font-medium text-sm">
                  Change Photo
                </button>
              </div>

              <div data-editor-id="app/components/ProfileScreen.tsx:265:15">
                <label data-editor-id="app/components/ProfileScreen.tsx:266:17" className="block text-sm font-medium text-[var(--text)] mb-1">Name</label>
                <input data-editor-id="app/components/ProfileScreen.tsx:267:17"
              type="text"
              defaultValue={userProfile.name}
              className="w-full px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent" />

              </div>

              <div data-editor-id="app/components/ProfileScreen.tsx:274:15">
                <label data-editor-id="app/components/ProfileScreen.tsx:275:17" className="block text-sm font-medium text-[var(--text)] mb-1">Email</label>
                <input data-editor-id="app/components/ProfileScreen.tsx:276:17"
              type="email"
              defaultValue={userProfile.email}
              className="w-full px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent" />

              </div>

              <div data-editor-id="app/components/ProfileScreen.tsx:283:15">
                <label data-editor-id="app/components/ProfileScreen.tsx:284:17" className="block text-sm font-medium text-[var(--text)] mb-1">Bio</label>
                <textarea data-editor-id="app/components/ProfileScreen.tsx:285:17"
              placeholder="Tell us about yourself..."
              rows={3}
              className="w-full px-3 py-2 border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent resize-none" />

              </div>
            </div>

            <div data-editor-id="app/components/ProfileScreen.tsx:293:13" className="flex space-x-3 mt-6">
              <button data-editor-id="app/components/ProfileScreen.tsx:294:15"
            className="flex-1 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white py-3 rounded-xl font-medium"
            onClick={() => setShowEditModal(false)}>

                Save Changes
              </button>
              <button data-editor-id="app/components/ProfileScreen.tsx:300:15"
            className="flex-1 bg-[var(--bg)] text-[var(--text)] border border-[var(--border)] py-3 rounded-xl font-medium"
            onClick={() => setShowEditModal(false)}>

                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      }
    </motion.div>);

}