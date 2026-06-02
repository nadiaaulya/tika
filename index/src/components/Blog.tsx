import { useState } from 'react';
import { staticArticles, Article } from '../types';
import { BookOpen, Search, User, Clock, Calendar, ArrowRight, FolderOpen, ChevronLeft, ChevronRight, Minimize2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Blog({ searchQuery, setSearchQuery }: { searchQuery: string; setSearchQuery: (q: string) => void }) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Tips' | 'Artikel' | 'Berita'>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);

  const postsPerPage = 2; // Split articles to verify robust pagination functionality

  // Filter and search logic
  const filteredArticles = staticArticles.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination bounds calculated
  const totalPages = Math.ceil(filteredArticles.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredArticles.slice(indexOfFirstPost, indexOfLastPost);

  const selectPage = (number: number) => {
    if (number >= 1 && number <= totalPages) {
      setCurrentPage(number);
    }
  };

  return (
    <section
      id="blog"
      className="py-24 bg-transparent border-t border-slate-100/30 dark:border-slate-850/20 backdrop-blur-md transition-colors duration-300 text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 rounded-full text-xs font-bold uppercase tracking-wider border border-purple-200/50 dark:border-purple-900/30">
            <BookOpen size={14} className="text-purple-600 " />
            <span>Pojok Edukasi & Berita</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Wawasan Komunikasi &{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-650 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Tips Presentasi Hebat
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-semibold max-w-lg mx-auto">
            Pelajari taktik menundukkan demam panggung, membius penonton dengan gerak tubuh, serta berita terpanas seputar prestasi mingguan.
          </p>
        </div>

        {/* Searching & Category Tab Grid */}
        <div className="glass-card p-5 rounded-[2.2rem] gap-6 flex flex-col md:flex-row items-center justify-between mb-12">
          
          {/* Searching Input bar */}
          <div className="relative w-full md:max-w-xs shrink-0">
            <input
              type="text"
              placeholder="Cari artikel atau tips..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1); // Return to first page on typing search query
              }}
              className="w-full text-xs px-4 py-3 pl-10 glass border border-slate-200/50 dark:border-slate-850/50 rounded-2xl focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 font-semibold text-slate-800 dark:text-slate-100"
              id="blog-search-innerinput"
            />
            <Search size={14} className="absolute left-3.5 top-3.5 text-slate-400 dark:text-slate-500" />
          </div>

          {/* Filtering Tab categories */}
          <div className="flex gap-2 flex-wrap items-center">
            {['All', 'Tips', 'Artikel', 'Berita'].map((categoryItem) => (
              <button
                key={categoryItem}
                onClick={() => {
                  setSelectedCategory(categoryItem as any);
                  setCurrentPage(1); // Reload to first page on tab toggle
                }}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                  selectedCategory === categoryItem
                    ? 'bg-blue-600 text-white border-2 border-blue-500 hover:bg-blue-700 shadow-md shadow-blue-500/10'
                    : 'glass text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-350'
                }`}
                id={`blog-tab-${categoryItem}`}
              >
                {categoryItem === 'All' ? 'Semua Artikel' : categoryItem}
              </button>
            ))}
          </div>
        </div>

        {/* Article Cards Grid List */}
        {currentPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12" id="blog-posts-grid">
            {currentPosts.map((post) => (
              <article
                key={post.id}
                className="glass-card p-5 rounded-[2.2rem] border-b-4 border-b-blue-500/40 hover:border-b-blue-600 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
                id={`blog-card-${post.id}`}
              >
                <div>
                  {/* Aspect Thumbnail banner */}
                  <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200/20 relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-full text-[9px] font-black uppercase text-white tracking-widest flex items-center gap-1.5">
                      <FolderOpen size={10} className="text-blue-500" />
                      <span>{post.category}</span>
                    </div>
                  </div>

                  {/* Body text information metadata */}
                  <div className="space-y-3 pt-5">
                    <div className="flex items-center gap-4 text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                      <div className="flex items-center gap-1">
                        <User size={12} />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Card Button footer link */}
                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-850/50 flex justify-start">
                  <button
                    onClick={() => setReadingArticle(post)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer group/btn"
                    id={`btn-read-post-${post.id}`}
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-slate-50 dark:bg-slate-950/20 border border-dashed border-slate-200 dark:border-slate-850 rounded-3xl" id="blog-empty-state">
            <p className="text-xs text-slate-405 dark:text-slate-500 font-semibold mb-2">Tidak ada artikel yang cocok dengan pencarian Anda.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-1.5 bg-blue-100 text-blue-800 hover:bg-blue-600 hover:text-white text-[10px] font-bold rounded-lg transition-colors"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Micro pagination Navigation bars if multiple pages exist */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 pt-4" id="blog-pagination-nav">
            <button
              onClick={() => selectPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`p-2 rounded-xl border transition-colors ${
                currentPage === 1
                  ? 'text-slate-300 dark:text-slate-700 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-850 cursor-not-allowed'
                  : 'text-slate-650 dark:text-slate-400 bg-white dark:bg-slate-950 border-slate-250 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="text-xs font-extrabold font-mono text-slate-505">
              Halaman {currentPage} dari {totalPages}
            </span>

            <button
              onClick={() => selectPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-xl border transition-colors ${
                currentPage === totalPages
                  ? 'text-slate-300 dark:text-slate-700 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-850 cursor-not-allowed'
                  : 'text-slate-650 dark:text-slate-400 bg-white dark:bg-slate-950 border-slate-250 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}

      </div>

      {/* Reading Article panel drawer sidebar/modal sheet */}
      <AnimatePresence>
        {readingArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReadingArticle(null)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-md"
            />

            {/* Modal Sheet panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-card rounded-[2.2rem] p-6 sm:p-8 shadow-2xl z-10 text-left"
              id="blog-reading-panel-modal"
            >
              {/* Header block with cover images */}
              <div className="relative h-56 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 overflow-hidden bg-slate-100 dark:bg-slate-950">
                <img
                  src={readingArticle.image}
                  alt={readingArticle.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Floating control buttons */}
                <button
                  onClick={() => setReadingArticle(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-900/60 hover:bg-slate-900 text-white border border-white/10 rounded-full transition-colors cursor-pointer"
                  aria-label="Close reading view"
                >
                  <Minimize2 size={16} />
                </button>

                <div className="absolute bottom-4 left-6 text-left">
                  <span className="px-2.5 py-0.5 bg-blue-600 rounded-full text-[9px] font-black uppercase text-white tracking-widest">
                    {readingArticle.category}
                  </span>
                  <h4 className="text-lg sm:text-xl font-bold text-white leading-tight mt-1">{readingArticle.title}</h4>
                </div>
              </div>

              {/* Informative profiles row */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-420 dark:text-slate-500 font-bold uppercase tracking-wider pb-4 mb-4 border-b border-slate-100 dark:border-slate-850">
                <div className="flex items-center gap-1">
                  <span className="p-1 rounded-md bg-slate-100 dark:bg-slate-950 text-blue-500 font-black text-[9px]">BY</span>
                  <span className="text-slate-800 dark:text-slate-200">{readingArticle.author}</span>
                </div>
                <div>•</div>
                <div className="flex items-center gap-1">
                  <Calendar size={13} />
                  <span>Diterbitkan: {readingArticle.date}</span>
                </div>
                <div>•</div>
                <div className="flex items-center gap-1">
                  <Clock size={13} />
                  <span>{readingArticle.readTime}</span>
                </div>
              </div>

              {/* MD Parsed Body Details */}
              <div className="prose prose-slate dark:prose-invert max-w-full text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-4">
                {readingArticle.content.split('\n\n').map((para, i) => {
                  if (para.startsWith('1.') || para.startsWith('-')) {
                    // Render simple lists for styling
                    const items = para.split('\n');
                    return (
                      <div key={i} className="pl-4 border-l-2 border-blue-500 space-y-2.5 py-1">
                        {items.map((line, liIdx) => (
                          <p key={liIdx} className="font-semibold leading-relaxed">
                            {line.replace(/^\d+\.\s+\*\*(.*?)\*\*/g, '$1:')}
                          </p>
                        ))}
                      </div>
                    );
                  }
                  return (
                    <p key={i} className="leading-relaxed font-semibold">
                      {para}
                    </p>
                  );
                })}
              </div>

              <div className="pt-8 border-t border-slate-100 dark:border-slate-850/50 mt-8">
                <button
                  onClick={() => setReadingArticle(null)}
                  className="w-full text-center py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl transition-all"
                >
                  Tutup Sesi Bacaan
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
