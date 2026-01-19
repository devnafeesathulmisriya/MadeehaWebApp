// import { useState, useEffect } from 'react';
// import { Plus, Search, Filter, FileText, Video, Headphones, Download, Share2, Trash2, AlertCircle } from 'lucide-react';
// import { Button } from '../../components/ui/button';
// import { Input } from '../../components/ui/input';
// import { Card } from '../../components/ui/card';
// import { Badge } from '../../components/ui/badge';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
// import { motion, Variants } from 'framer-motion';
// import { useResources } from '../../hooks/useResources';
// import { ResourceFormDialog } from './components/ResourceFormDialog';
// import { useAuth } from '../../contexts/AuthContext';
// import { supabase } from '../../lib/supabaseClient';
// import { formatFileSize } from '../../types/resource';
// import type { Resource } from '../../types/resource';

// export function Resources() {
//   const { profile } = useAuth();
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState<'all' | 'document' | 'video' | 'audio'>('all');
//   const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
//   const [courses, setCourses] = useState<Array<{ id: string; title: string }>>([]);
//   const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

//   const { 
//     resources, 
//     stats, 
//     loading, 
//     error,
//     uploadResource,
//     deleteResource,
//     downloadResource 
//   } = useResources({
//     search: searchQuery,
//     category: selectedCategory,
//     sortBy: 'created_at',
//     sortOrder: 'desc',
//   });

//   // Fetch courses for dropdown
//   useEffect(() => {
//     async function fetchCourses() {
//       const { data } = await supabase
//         .from('courses')
//         .select('id, title')
//         .eq('status', 'published')
//         .order('title');

//       if (data) setCourses(data);
//     }
//     fetchCourses();
//   }, []);

//   const canUpload = profile?.role === 'admin' || profile?.role === 'teacher';

//   const filteredResources = resources.filter(r => 
//     selectedCategory === 'all' || r.category === selectedCategory
//   );

//   const getIcon = (type: string) => {
//     const category = type.toLowerCase();
//     if (category === 'video' || category === 'mp4') return <Video className="w-6 h-6" />;
//     if (category === 'audio' || category === 'mp3') return <Headphones className="w-6 h-6" />;
//     return <FileText className="w-6 h-6" />;
//   };

//   const getColor = (type: string) => {
//     const category = type.toLowerCase();
//     if (category === 'video' || category === 'mp4') return 'from-red-500 to-red-600';
//     if (category === 'audio' || category === 'mp3') return 'from-purple-500 to-purple-600';
//     return 'from-blue-500 to-blue-600';
//   };

//   const handleShare = async (resource: Resource) => {
//     try {
//       await navigator.clipboard.writeText(resource.file_url);
//       alert('Link copied to clipboard!');
//     } catch (err) {
//       console.error('Failed to copy:', err);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (deleteConfirm !== id) {
//       setDeleteConfirm(id);
//       setTimeout(() => setDeleteConfirm(null), 3000);
//       return;
//     }

//     try {
//       await deleteResource(id);
//       setDeleteConfirm(null);
//     } catch (err) {
//       alert('Failed to delete resource');
//     }
//   };

//   const containerVariants: Variants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
//   };

//   const cardVariants: Variants = {
//     hidden: { opacity: 0, y: 20, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { duration: 0.5, ease: 'easeOut' },
//     },
//   };

//   return (
//     <div className="p-6 space-y-6 bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50 min-h-screen">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="flex items-center justify-between"
//       >
//         <div>
//           <h1 className="text-3xl font-bold text-[#333333] mb-2">Resource Library</h1>
//           <p className="text-[#666666]">Manage and share learning materials</p>
//         </div>
//         {canUpload && (
//           <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//             <Button 
//               onClick={() => setIsUploadDialogOpen(true)}
//               className="bg-gradient-to-r from-[#870A5A] to-[#a30d6f] hover:from-[#a30d6f] hover:to-[#870A5A] text-white shadow-lg"
//             >
//               <Plus className="w-4 h-4 mr-2" />
//               Upload Resource
//             </Button>
//           </motion.div>
//         )}
//       </motion.div>

//       {/* Error Message */}
//       {error && (
//         <motion.div
//           initial={{ opacity: 0, y: -10 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3"
//         >
//           <AlertCircle className="w-5 h-5 text-red-500" />
//           <p className="text-red-700">{error}</p>
//         </motion.div>
//       )}

//       {/* Stats */}
//       <motion.div 
//         variants={containerVariants} 
//         initial="hidden" 
//         animate="visible" 
//         className="grid grid-cols-1 md:grid-cols-4 gap-4"
//       >
//         {[
//           { label: 'Total Resources', value: stats.total_resources.toString() },
//           { label: 'Documents', value: stats.total_documents.toString() },
//           { label: 'Videos', value: stats.total_videos.toString() },
//           { label: 'Audio Files', value: stats.total_audio.toString() },
//         ].map((stat, idx) => (
//           <motion.div key={idx} variants={cardVariants} whileHover={{ y: -5 }} className="rounded-2xl relative overflow-hidden">
//             <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all">
//               <p className="text-sm text-[#666666] font-medium">{stat.label}</p>
//               <motion.p 
//                 initial={{ scale: 0.5, opacity: 0 }} 
//                 animate={{ scale: 1, opacity: 1 }} 
//                 transition={{ delay: 0.2 + idx * 0.1, type: 'spring', stiffness: 200 }} 
//                 className="text-3xl font-bold text-[#333333] mt-2"
//               >
//                 {stat.value}
//               </motion.p>
//               <motion.div 
//                 className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" 
//                 initial={{ x: '-100%' }} 
//                 whileHover={{ x: '100%' }} 
//                 transition={{ duration: 0.8, ease: 'easeInOut' }} 
//               />
//             </Card>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* Search and Filters */}
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }} 
//         animate={{ opacity: 1, y: 0 }} 
//         transition={{ duration: 0.6, delay: 0.3 }}
//       >
//         <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
//           <div className="flex items-center gap-4">
//             <div className="flex-1 relative">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F8E98] pointer-events-none z-10" />
//               <Input 
//                 type="search" 
//                 placeholder="Search resources by name, course, or type..." 
//                 className="pl-10 bg-white/60 backdrop-blur-md border-white/30 focus:border-[#204B62] focus:bg-white/80 transition-all shadow-lg rounded-xl" 
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//             </div>
//             <Button 
//               variant="outline" 
//               className="border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 rounded-xl shadow-lg"
//             >
//               <Filter className="w-4 h-4 mr-2" />
//               Filters
//             </Button>
//           </div>
//         </Card>
//       </motion.div>

//       {/* Tabs */}
//       <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as any)} className="space-y-6">
//         <TabsList className="bg-white/40 backdrop-blur-xl border border-white/20 shadow-lg rounded-xl p-1">
//           <TabsTrigger 
//             value="all" 
//             className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#a30d6f] data-[state=active]:text-white rounded-lg transition-all"
//           >
//             All Resources ({stats.total_resources})
//           </TabsTrigger>
//           <TabsTrigger 
//             value="document" 
//             className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#a30d6f] data-[state=active]:text-white rounded-lg transition-all"
//           >
//             Documents ({stats.total_documents})
//           </TabsTrigger>
//           <TabsTrigger 
//             value="video" 
//             className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#a30d6f] data-[state=active]:text-white rounded-lg transition-all"
//           >
//             Videos ({stats.total_videos})
//           </TabsTrigger>
//           <TabsTrigger 
//             value="audio" 
//             className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#870A5A] data-[state=active]:to-[#a30d6f] data-[state=active]:text-white rounded-lg transition-all"
//           >
//             Audio ({stats.total_audio})
//           </TabsTrigger>
//         </TabsList>

//         {/* Content */}
//         <TabsContent value={selectedCategory} className="space-y-4">
//           {loading ? (
//             <div className="text-center py-12">
//               <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#870A5A]"></div>
//               <p className="mt-4 text-[#666666]">Loading resources...</p>
//             </div>
//           ) : filteredResources.length === 0 ? (
//             <div className="text-center py-12">
//               <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
//               <p className="text-lg text-[#666666]">No resources found</p>
//               {canUpload && (
//                 <Button
//                   onClick={() => setIsUploadDialogOpen(true)}
//                   className="mt-4 bg-gradient-to-r from-[#870A5A] to-[#a30d6f] text-white"
//                 >
//                   <Plus className="w-4 h-4 mr-2" />
//                   Upload First Resource
//                 </Button>
//               )}
//             </div>
//           ) : (
//             <motion.div 
//               variants={containerVariants} 
//               initial="hidden" 
//               animate="visible" 
//               className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
//             >
//               {filteredResources.map((resource) => (
//                 <motion.div key={resource.id} variants={cardVariants} whileHover={{ y: -5 }}>
//                   <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-shadow rounded-2xl group relative overflow-hidden">
//                     <div className={`w-14 h-14 bg-gradient-to-br ${getColor(resource.category)} rounded-xl flex items-center justify-center text-white flex-shrink-0 mb-4`}>
//                       {getIcon(resource.category)}
//                     </div>
//                     <h3 className="text-[#333333] font-semibold mb-1 truncate" title={resource.title}>
//                       {resource.title}
//                     </h3>
//                     <p className="text-sm text-[#666666] mb-4">{formatFileSize(resource.file_size)}</p>

//                     <div className="space-y-1 mb-4 text-sm">
//                       {resource.course_title && (
//                         <div className="flex justify-between text-[#666666]">
//                           <span>Course</span>
//                           <Badge className="bg-[#6F8E98]/10 text-[#204B62] text-xs">
//                             {resource.course_title}
//                           </Badge>
//                         </div>
//                       )}
//                       <div className="flex justify-between text-[#666666]">
//                         <span>Uploaded by</span>
//                         <span className="text-[#333333]">{resource.uploader_name}</span>
//                       </div>
//                       <div className="flex justify-between text-[#666666]">
//                         <span>Date</span>
//                         <span className="text-[#333333]">
//                           {new Date(resource.created_at).toLocaleDateString()}
//                         </span>
//                       </div>
//                       <div className="flex justify-between text-[#666666]">
//                         <span>Downloads</span>
//                         <span className="text-[#333333]">{resource.downloads}</span>
//                       </div>
//                     </div>

//                     <div className="flex gap-2">
//                       <Button 
//                         onClick={() => downloadResource(resource)}
//                         variant="outline" 
//                         className="flex-1 border-[#870A5A] text-[#870A5A] hover:bg-[#870A5A] hover:text-white"
//                       >
//                         <Download className="w-4 h-4 mr-2" />
//                         Download
//                       </Button>
//                       <Button 
//                         onClick={() => handleShare(resource)}
//                         variant="ghost" 
//                         size="icon" 
//                         className="text-[#204B62]"
//                       >
//                         <Share2 className="w-4 h-4" />
//                       </Button>
//                       {(profile?.id === resource.uploaded_by || profile?.role === 'admin') && (
//                         <Button 
//                           onClick={() => handleDelete(resource.id)}
//                           variant="ghost" 
//                           size="icon" 
//                           className={deleteConfirm === resource.id ? 'text-white bg-red-600' : 'text-red-600'}
//                           title={deleteConfirm === resource.id ? 'Click again to confirm' : 'Delete'}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </Button>
//                       )}
//                     </div>

//                     <motion.div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
//                   </Card>
//                 </motion.div>
//               ))}
//             </motion.div>
//           )}
//         </TabsContent>
//       </Tabs>

//       {/* Upload Dialog */}
//       <ResourceFormDialog
//         open={isUploadDialogOpen}
//         onClose={() => setIsUploadDialogOpen(false)}
//         onSubmit={uploadResource}
//         courses={courses}
//       />
//     </div>
//   );
// }


import { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Filter, FileText, Video, Headphones, Download, Share2, Trash2, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { motion, Variants } from 'framer-motion';
import { useResources } from '../../hooks/useResources';
import { ResourceFormDialog } from './components/ResourceFormDialog';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabaseClient';
import { formatFileSize } from '../../types/resource';
import type { Resource } from '../../types/resource';

export function Resources() {
  const { profile } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'document' | 'video' | 'audio'>('all');
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [courses, setCourses] = useState<Array<{ id: string; title: string }>>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Memoize filters to prevent unnecessary re-renders
  const filters = useMemo(() => ({
    search: searchQuery,
    category: selectedCategory,
    sortBy: 'created_at' as const,
    sortOrder: 'desc' as const,
  }), [searchQuery, selectedCategory]);

  const {
    resources,
    stats,
    loading,
    error,
    uploadResource,
    deleteResource,
    downloadResource
  } = useResources(filters);

  // Fetch courses for dropdown
  useEffect(() => {
    async function fetchCourses() {
      const { data } = await supabase
        .from('courses')
        .select('id, title')
        .eq('status', 'published')
        .order('title');

      if (data) setCourses(data);
    }
    fetchCourses();
  }, []);

  const canUpload = profile?.role === 'admin' || profile?.role === 'teacher';

  const filteredResources = resources.filter(r =>
    selectedCategory === 'all' || r.category === selectedCategory
  );

  const getIcon = (type: string) => {
    const category = type.toLowerCase();
    if (category === 'video' || category === 'mp4') return <Video className="w-6 h-6" />;
    if (category === 'audio' || category === 'mp3') return <Headphones className="w-6 h-6" />;
    return <FileText className="w-6 h-6" />;
  };

  const getColor = (type: string) => {
    const category = type.toLowerCase();
    if (category === 'video' || category === 'mp4') return 'from-[#7E0B0B] to-[#5e0808]'; // Crimson
    if (category === 'audio' || category === 'mp3') return 'from-[#004F24] to-[#003819]'; // Forest Green
    return 'from-[#C2922E] to-[#a07621]'; // Ochre
  };

  const handleShare = async (resource: Resource) => {
    try {
      await navigator.clipboard.writeText(resource.file_url);
      alert('Link copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (deleteConfirm !== id) {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
      return;
    }

    try {
      await deleteResource(id);
      setDeleteConfirm(null);
    } catch (err) {
      alert('Failed to delete resource');
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <div className="p-6 space-y-6 bg-transparent min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-[#333333] mb-2">Resource Library</h1>
          <p className="text-[#666666]">Manage and share learning materials</p>
        </div>
        {canUpload && (
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => setIsUploadDialogOpen(true)}
              className="bg-gradient-to-r from-[#00843D] to-[#00662F] hover:from-[#00662F] hover:to-[#00843D] text-white shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              Upload Resource
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-500" />
          <p className="text-red-700">{error}</p>
        </motion.div>
      )}

      {/* Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Total Resources', value: stats.total_resources.toString() },
          { label: 'Documents', value: stats.total_documents.toString() },
          { label: 'Videos', value: stats.total_videos.toString() },
          { label: 'Audio Files', value: stats.total_audio.toString() },
        ].map((stat, idx) => (
          <motion.div key={idx} variants={cardVariants} whileHover={{ y: -5 }} className="rounded-2xl relative overflow-hidden">
            <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all">
              <p className="text-sm text-[#666666] font-medium">{stat.label}</p>
              <motion.p
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 + idx * 0.1, type: 'spring', stiffness: 200 }}
                className="text-3xl font-bold text-[#333333] mt-2"
              >
                {stat.value}
              </motion.p>
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card className="p-4 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F8E98] pointer-events-none z-10" />
              <Input
                type="search"
                placeholder="Search resources by name, course, or type..."
                className="pl-10 bg-white/60 backdrop-blur-md border-white/30 focus:border-[#C2922E] focus:bg-white/80 transition-all shadow-lg rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              className="border-white/30 bg-white/40 backdrop-blur-md hover:bg-white/60 rounded-xl shadow-lg"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Tabs */}
      <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as any)} className="space-y-6">
        <TabsList className="bg-white/40 backdrop-blur-xl border border-white/20 shadow-lg rounded-xl p-1">
          <TabsTrigger
            value="all"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
          >
            All Resources ({stats.total_resources})
          </TabsTrigger>
          <TabsTrigger
            value="document"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
          >
            Documents ({stats.total_documents})
          </TabsTrigger>
          <TabsTrigger
            value="video"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
          >
            Videos ({stats.total_videos})
          </TabsTrigger>
          <TabsTrigger
            value="audio"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00843D] to-[#00662F] data-[state=active]:text-white rounded-lg transition-all"
          >
            Audio ({stats.total_audio})
          </TabsTrigger>
        </TabsList>

        {/* Content */}
        <TabsContent value={selectedCategory} className="space-y-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#00843D]"></div>
              <p className="mt-4 text-[#666666]">Loading resources...</p>
            </div>
          ) : filteredResources.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-lg text-[#666666]">No resources found</p>
              {canUpload && (
                <Button
                  onClick={() => setIsUploadDialogOpen(true)}
                  className="mt-4 bg-gradient-to-r from-[#00843D] to-[#00662F] text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Upload First Resource
                </Button>
              )}
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredResources.map((resource) => (
                <motion.div key={resource.id} variants={cardVariants} whileHover={{ y: -5 }}>
                  <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-shadow rounded-2xl group relative overflow-hidden">
                    <div className={`w-14 h-14 bg-gradient-to-br ${getColor(resource.category)} rounded-xl flex items-center justify-center text-white flex-shrink-0 mb-4`}>
                      {getIcon(resource.category)}
                    </div>
                    <h3 className="text-[#333333] font-semibold mb-1 truncate" title={resource.title}>
                      {resource.title}
                    </h3>
                    <p className="text-sm text-[#666666] mb-4">{formatFileSize(resource.file_size)}</p>

                    <div className="space-y-1 mb-4 text-sm">
                      {resource.course_title && (
                        <div className="flex justify-between text-[#666666]">
                          <span>Course</span>
                          <Badge className="bg-[#C2922E]/10 text-[#C2922E] text-xs">
                            {resource.course_title}
                          </Badge>
                        </div>
                      )}
                      <div className="flex justify-between text-[#666666]">
                        <span>Uploaded by</span>
                        <span className="text-[#333333]">{resource.uploader_name}</span>
                      </div>
                      <div className="flex justify-between text-[#666666]">
                        <span>Date</span>
                        <span className="text-[#333333]">
                          {new Date(resource.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#666666]">
                        <span>Downloads</span>
                        <span className="text-[#333333]">{resource.downloads}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => downloadResource(resource)}
                        variant="outline"
                        className="flex-1 border-[#00843D] text-[#00843D] hover:bg-[#00843D] hover:text-white"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button
                        onClick={() => handleShare(resource)}
                        variant="ghost"
                        size="icon"
                        className="text-[#C2922E]"
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                      {(profile?.id === resource.uploaded_by || profile?.role === 'admin') && (
                        <Button
                          onClick={() => handleDelete(resource.id)}
                          variant="ghost"
                          size="icon"
                          className={deleteConfirm === resource.id ? 'text-white bg-red-600' : 'text-red-600'}
                          title={deleteConfirm === resource.id ? 'Click again to confirm' : 'Delete'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>

                    <motion.div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </TabsContent>
      </Tabs>

      {/* Upload Dialog */}
      <ResourceFormDialog
        open={isUploadDialogOpen}
        onClose={() => setIsUploadDialogOpen(false)}
        onSubmit={uploadResource}
        courses={courses}
      />
    </div>
  );
}
