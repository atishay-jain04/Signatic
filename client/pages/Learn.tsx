import { useState } from 'react';
import { Play, Clock, BookOpen, Trophy, ChevronRight, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock data for learning content
const learningCategories = [
  {
    id: 1,
    title: 'Basic Signs',
    description: 'Learn fundamental ISL signs for daily communication',
    lessons: 12,
    duration: '45 min',
    difficulty: 'Beginner',
    progress: 75,
    color: 'bg-emerald-500',
    icon: '👋'
  },
  {
    id: 2,
    title: 'Numbers & Time',
    description: 'Master numbers, dates, and time expressions',
    lessons: 8,
    duration: '30 min',
    difficulty: 'Beginner',
    progress: 40,
    color: 'bg-blue-500',
    icon: '🔢'
  },
  {
    id: 3,
    title: 'Family & People',
    description: 'Signs for family members and relationships',
    lessons: 10,
    duration: '35 min',
    difficulty: 'Intermediate',
    progress: 20,
    color: 'bg-purple-500',
    icon: '👨‍👩‍👧‍👦'
  },
  {
    id: 4,
    title: 'Food & Drinks',
    description: 'Common signs for food items and dining',
    lessons: 15,
    duration: '50 min',
    difficulty: 'Beginner',
    progress: 0,
    color: 'bg-orange-500',
    icon: '🍎'
  }
];

const featuredLessons = [
  {
    id: 1,
    title: 'Hello & Goodbye',
    instructor: 'Sofia Martinez',
    duration: '5 min',
    thumbnail: 'https://randomuser.me/api/portraits/women/1.jpg',
    isNew: true
  },
  {
    id: 2,
    title: 'Thank You',
    instructor: 'Maya Chen',
    duration: '3 min',
    thumbnail: 'https://randomuser.me/api/portraits/women/3.jpg',
    isPopular: true
  },
  {
    id: 3,
    title: 'My Name Is...',
    instructor: 'Ethan Johnson',
    duration: '7 min',
    thumbnail: 'https://randomuser.me/api/portraits/men/2.jpg',
    isNew: false
  }
];

const achievements = [
  { icon: '🏆', title: 'First Sign', description: 'Complete your first lesson' },
  { icon: '⭐', title: 'Week Streak', description: '7 days of learning' },
  { icon: '🎯', title: 'Quick Learner', description: '10 lessons completed' }
];

function CategoryCard({ category }: { category: typeof learningCategories[0] }) {
  return (
    <div className="bg-card border border-border/20 rounded-2xl p-6 hover:border-border/40 transition-all touch-target">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center text-xl`}>
            {category.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white text-lg truncate">{category.title}</h3>
            <p className="text-muted-foreground text-sm">{category.description}</p>
          </div>
        </div>
        <ChevronRight size={20} className="text-muted-foreground flex-shrink-0 ml-2" />
      </div>
      
      <div className="space-y-3">
        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="text-white font-medium">{category.progress}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className={`h-2 ${category.color} rounded-full transition-all duration-300`}
              style={{ width: `${category.progress}%` }}
            />
          </div>
        </div>
        
        {/* Meta info */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <BookOpen size={16} />
              <span>{category.lessons} lessons</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={16} />
              <span>{category.duration}</span>
            </div>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            category.difficulty === 'Beginner' 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-yellow-500/20 text-yellow-400'
          }`}>
            {category.difficulty}
          </span>
        </div>
      </div>
    </div>
  );
}

function FeaturedLessonCard({ lesson }: { lesson: typeof featuredLessons[0] }) {
  return (
    <div className="bg-card border border-border/20 rounded-2xl p-4 hover:border-border/40 transition-all touch-target min-w-0 flex-shrink-0 w-64">
      <div className="relative mb-4">
        <div className="w-full h-32 bg-gray-800 rounded-lg overflow-hidden relative">
          <img 
            src={lesson.thumbnail} 
            alt={lesson.instructor}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
              <Play size={20} className="text-white ml-1" />
            </div>
          </div>
        </div>
        {lesson.isNew && (
          <div className="absolute top-2 left-2 bg-cyan-scan text-black text-xs font-bold px-2 py-1 rounded-full">
            NEW
          </div>
        )}
        {lesson.isPopular && (
          <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            POPULAR
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <h4 className="font-bold text-white text-sm truncate">{lesson.title}</h4>
        <p className="text-muted-foreground text-xs">by {lesson.instructor}</p>
        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
          <Clock size={12} />
          <span>{lesson.duration}</span>
        </div>
      </div>
    </div>
  );
}

export default function Learn() {
  const [activeTab, setActiveTab] = useState<'categories' | 'featured' | 'achievements'>('categories');

  return (
    <div className="min-h-screen-dynamic bg-background text-foreground pb-28">
      {/* Header */}
      <div className="px-4 sm:px-6 md:px-8 py-6 sm:py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Learn ISL</h1>
            <p className="text-muted-foreground">Master Indian Sign Language step by step</p>
          </div>
          <Link to="/profile" className="w-10 h-10 sm:w-12 sm:h-12 bg-profile-blue rounded-full flex items-center justify-center touch-target overflow-hidden">
            <img 
              src="https://randomuser.me/api/portraits/men/5.jpg"
              alt="Profile"
              className="w-full h-full object-cover rounded-full"
            />
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-card border border-border/20 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-cyan-scan mb-1">24</div>
            <div className="text-xs text-muted-foreground">Lessons</div>
          </div>
          <div className="bg-card border border-border/20 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-emerald-400 mb-1">7</div>
            <div className="text-xs text-muted-foreground">Day Streak</div>
          </div>
          <div className="bg-card border border-border/20 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-purple-400 mb-1">85%</div>
            <div className="text-xs text-muted-foreground">Progress</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-800/50 rounded-xl p-1 mb-6">
          <button
            onClick={() => setActiveTab('categories')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all touch-target ${
              activeTab === 'categories'
                ? 'bg-cyan-scan text-black'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            Categories
          </button>
          <button
            onClick={() => setActiveTab('featured')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all touch-target ${
              activeTab === 'featured'
                ? 'bg-cyan-scan text-black'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            Featured
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all touch-target ${
              activeTab === 'achievements'
                ? 'bg-cyan-scan text-black'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            Achievements
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 md:px-8">
        {activeTab === 'categories' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4">Learning Categories</h2>
            {learningCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}

        {activeTab === 'featured' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">Featured Lessons</h2>
            <div className="flex space-x-4 overflow-x-auto pb-4 -mx-4 px-4">
              {featuredLessons.map((lesson) => (
                <FeaturedLessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
            
            {/* Continue Learning Section */}
            <div className="bg-gradient-to-r from-cyan-scan/20 to-blue-500/20 rounded-2xl p-6 border border-cyan-scan/30">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-lg mb-2">Continue Learning</h3>
                  <p className="text-cyan-scan/80 text-sm mb-4">You're 3 lessons away from completing Basic Signs!</p>
                  <button className="bg-cyan-scan text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-cyan-scan/90 transition-all touch-target">
                    Resume Lesson
                  </button>
                </div>
                <div className="text-4xl">📚</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">Your Achievements</h2>
            
            {/* Achievement Cards */}
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="bg-card border border-border/20 rounded-2xl p-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-white text-lg">{achievement.title}</h3>
                      <p className="text-muted-foreground text-sm">{achievement.description}</p>
                    </div>
                    <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                      <Star size={16} className="text-white fill-current" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Community Section */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
              <div className="text-center">
                <div className="text-4xl mb-4">🌟</div>
                <h3 className="font-bold text-white text-lg mb-2">Join the Community</h3>
                <p className="text-muted-foreground text-sm mb-4">Connect with other ISL learners and practice together</p>
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground mb-4">
                  <Users size={16} />
                  <span>2,847 active learners</span>
                </div>
                <button className="bg-purple-500 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-purple-600 transition-all touch-target">
                  Join Community
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
