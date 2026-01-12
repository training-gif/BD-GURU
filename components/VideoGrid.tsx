
import React from 'react';
import { TrainingVideo } from '../types';
import { Play } from 'lucide-react';

interface VideoGridProps {
  videos: TrainingVideo[];
  onVideoSelect: (video: TrainingVideo) => void;
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos, onVideoSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {videos.map((video) => (
        <div 
          key={video.id} 
          className="group bg-brand rounded-[32px] shadow-2xl border-2 border-white/20 overflow-hidden hover:scale-[1.02] hover:border-white transition-all duration-500 cursor-pointer"
          onClick={() => onVideoSelect(video)}
        >
          <div className="relative aspect-video">
            <img 
              src={video.thumbnail} 
              alt={video.title} 
              className="w-full h-full object-cover grayscale brightness-125 contrast-125 opacity-40 group-hover:opacity-60 transition-opacity duration-700"
            />
            <div className="absolute inset-0 bg-brand/40 group-hover:bg-brand/20 transition-colors flex items-center justify-center">
              <div className="w-20 h-20 bg-white text-brand rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.3)] opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-500">
                <Play className="w-10 h-10 fill-current ml-1" />
              </div>
            </div>
            <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md text-white text-[10px] px-3 py-1.5 rounded-full font-black border border-white/20 tracking-widest">
              {video.duration}
            </div>
          </div>
          <div className="p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-4 py-1 bg-white text-brand text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg">
                {video.category}
              </span>
            </div>
            <h3 className="font-black text-white group-hover:tracking-tight transition-all line-clamp-1 text-2xl uppercase tracking-tighter">
              {video.title}
            </h3>
            <p className="text-sm text-white/80 line-clamp-2 mt-3 leading-relaxed font-bold">
              {video.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoGrid;
