import { useState } from 'react';
import { Search, Filter, Play, BookOpen, Heart, Share2, Clock, Star } from 'lucide-react';

// Mock data for ISL signs
const signCategories = [
  'All', 'Basic', 'ABC', 'Numbers', 'Family', 'Food', 'Colors', 'Animals', 'Actions', 'Feelings'
];

const islSigns = [
  {
    id: 1,
    word: 'Hello',
    category: 'Basic',
    videoUrl: 'https://example.com/hello.mp4',
    thumbnail: 'https://randomuser.me/api/portraits/women/1.jpg',
    difficulty: 'Beginner',
    duration: '3s',
    description: 'A friendly greeting gesture',
    isFavorite: true,
    views: 1240,
    rating: 4.8
  },
  {
    id: 2,
    word: 'Thank You',
    category: 'Basic',
    videoUrl: 'https://example.com/thankyou.mp4',
    thumbnail: 'https://randomuser.me/api/portraits/men/2.jpg',
    difficulty: 'Beginner',
    duration: '2s',
    description: 'Express gratitude and appreciation',
    isFavorite: false,
    views: 980,
    rating: 4.9
  },
  {
    id: 3,
    word: 'A',
    category: 'ABC',
    videoUrl: 'https://example.com/a.mp4',
    thumbnail: 'https://randomuser.me/api/portraits/women/3.jpg',
    difficulty: 'Beginner',
    duration: '2s',
    description: 'Letter A in ISL fingerspelling',
    isFavorite: false,
    views: 2100,
    rating: 4.7
  },
  {
    id: 4,
    word: 'Family',
    category: 'Family',
    videoUrl: 'https://example.com/family.mp4',
    thumbnail: 'https://randomuser.me/api/portraits/men/4.jpg',
    difficulty: 'Intermediate',
    duration: '4s',
    description: 'Sign for family or relatives',
    isFavorite: true,
    views: 756,
    rating: 4.6
  },
  {
    id: 5,
    word: 'Water',
    category: 'Food',
    videoUrl: 'https://example.com/water.mp4',
    thumbnail: 'https://randomuser.me/api/portraits/women/5.jpg',
    difficulty: 'Beginner',
    duration: '3s',
    description: 'Sign for water or drink',
    isFavorite: false,
    views: 1456,
    rating: 4.5
  },
  {
    id: 6,
    word: 'Red',
    category: 'Colors',
    videoUrl: 'https://example.com/red.mp4',
    thumbnail: 'https://randomuser.me/api/portraits/men/6.jpg',
    difficulty: 'Beginner',
    duration: '2s',
    description: 'Color red in ISL',
    isFavorite: false,
    views: 892,
    rating: 4.4
  },
  {
    id: 7,
    word: 'Happy',
    category: 'Feelings',
    videoUrl: 'https://example.com/happy.mp4',
    thumbnail: 'https://randomuser.me/api/portraits/women/7.jpg',
    difficulty: 'Beginner',
    duration: '3s',
    description: 'Express happiness and joy',
    isFavorite: true,
    views: 1678,
    rating: 4.9
  },
  {
    id: 8,
    word: '5',
    category: 'Numbers',
    videoUrl: 'https://example.com/five.mp4',
    thumbnail: 'https://randomuser.me/api/portraits/men/8.jpg',
    difficulty: 'Beginner',
    duration: '2s',
    description: 'Number five in ISL',
    isFavorite: false,
    views: 1234,
    rating: 4.7
  }
];

const popularSigns = [
  { word: 'Hello', views: 1240 },
  { word: 'Thank You', views: 980 },
  { word: 'Please', views: 876 },
  { word: 'Sorry', views: 743 }
];

function SignCard({ sign, onToggleFavorite }: { sign: typeof islSigns[0], onToggleFavorite: (id: number) => void }) {
  return (
    <div className="bg-card border border-border/20 rounded-2xl overflow-hidden hover:border-border/40 transition-all">
      {/* Video thumbnail */}
      <div className="relative aspect-video bg-gray-800">
        <img 
          src={sign.thumbnail} 
          alt={sign.word}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-all touch-target">
            <Play size={20} className="text-white ml-1" />
          </div>
        </div>
        
        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
          {sign.duration}
        </div>
        
        {/* Difficulty badge */}
        <div className={`absolute top-2 left-2 text-xs font-bold px-2 py-1 rounded-full ${
          sign.difficulty === 'Beginner' 
            ? 'bg-green-500/80 text-white' 
            : 'bg-yellow-500/80 text-white'
        }`}>
          {sign.difficulty}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white text-lg truncate">{sign.word}</h3>
            <p className="text-cyan-scan text-sm font-medium">{sign.category}</p>
          </div>
          <button 
            onClick={() => onToggleFavorite(sign.id)}
            className="ml-2 p-2 rounded-full hover:bg-gray-700/50 transition-all touch-target"
          >
            <Heart 
              size={18} 
              className={sign.isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'} 
            />
          </button>
        </div>
        
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{sign.description}</p>
        
        {/* Stats and actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Star size={12} className="text-yellow-400 fill-current" />
              <span>{sign.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Play size={12} />
              <span>{sign.views.toLocaleString()}</span>
            </div>
          </div>
          
          <button className="p-2 rounded-full hover:bg-gray-700/50 transition-all touch-target">
            <Share2 size={16} className="text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
}

function CategoryChip({ category, isActive, onClick }: { category: string, isActive: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all touch-target min-w-0 flex-shrink-0 ${
        isActive
          ? 'bg-cyan-scan text-black'
          : 'bg-gray-800 text-muted-foreground hover:text-white hover:bg-gray-700'
      }`}
    >
      {category}
    </button>
  );
}

export default function HandSign() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [signs, setSigns] = useState(islSigns);
  const [showFilters, setShowFilters] = useState(false);

  const filteredSigns = signs.filter(sign => {
    const matchesCategory = selectedCategory === 'All' || sign.category === selectedCategory;
    const matchesSearch = sign.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sign.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleToggleFavorite = (id: number) => {
    setSigns(prev => prev.map(sign => 
      sign.id === id ? { ...sign, isFavorite: !sign.isFavorite } : sign
    ));
  };

  return (
    <div className="min-h-screen-dynamic bg-background text-foreground pb-28">
      {/* Header */}
      <div className="px-4 sm:px-6 md:px-8 py-6 sm:py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">ISL Signs</h1>
            <p className="text-muted-foreground">Explore Indian Sign Language dictionary</p>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all touch-target"
            >
              <Filter size={18} className="text-white" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search signs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-muted-foreground focus:border-cyan-scan focus:outline-none transition-colors"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-card border border-border/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-cyan-scan mb-1">{islSigns.length}</div>
            <div className="text-sm text-muted-foreground">Total Signs</div>
          </div>
          <div className="bg-card border border-border/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-emerald-400 mb-1">{signs.filter(s => s.isFavorite).length}</div>
            <div className="text-sm text-muted-foreground">Favorites</div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex space-x-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {signCategories.map((category) => (
              <CategoryChip
                key={category}
                category={category}
                isActive={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              />
            ))}
          </div>
        </div>

        {/* Popular Signs */}
        {selectedCategory === 'All' && searchQuery === '' && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-white mb-4">Popular This Week</h2>
            <div className="bg-card border border-border/20 rounded-2xl p-4">
              <div className="space-y-3">
                {popularSigns.map((sign, index) => (
                  <div key={sign.word} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-cyan-scan/20 rounded-full flex items-center justify-center">
                        <span className="text-cyan-scan font-bold text-sm">{index + 1}</span>
                      </div>
                      <span className="text-white font-medium">{sign.word}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Play size={12} />
                      <span>{sign.views.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Signs Grid */}
      <div className="px-4 sm:px-6 md:px-8">
        {filteredSigns.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white">
                {selectedCategory === 'All' ? 'All Signs' : `${selectedCategory} Signs`}
              </h2>
              <span className="text-sm text-muted-foreground">
                {filteredSigns.length} result{filteredSigns.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSigns.map((sign) => (
                <SignCard
                  key={sign.id}
                  sign={sign}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No signs found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>

      {/* Learning tip */}
      <div className="px-4 sm:px-6 md:px-8 mt-8">
        <div className="bg-gradient-to-r from-cyan-scan/20 to-blue-500/20 rounded-2xl p-6 border border-cyan-scan/30">
          <div className="flex items-start space-x-4">
            <div className="text-3xl">💡</div>
            <div>
              <h3 className="font-bold text-white text-lg mb-2">Learning Tip</h3>
              <p className="text-cyan-scan/80 text-sm">
                Practice each sign slowly at first, focusing on hand shape and movement. 
                Repetition is key to muscle memory!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
