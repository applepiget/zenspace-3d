import React, { useRef } from 'react';
import { Scene3D } from './components/3d/Scene3D';
import { TimerDisplay } from './components/ui/TimerDisplay';
import { useStore } from './store/useStore';
import { Settings, Music, Palette, Upload } from 'lucide-react';

function App() {
  const setSceneType = useStore((state) => state.setSceneType);
  const currentScene = useStore((state) => state.scene.currentScene);
  const customBackgroundImage = useStore((state) => state.scene.customBackgroundImage);
  const setCustomBackgroundImage = useStore((state) => state.setCustomBackgroundImage);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const scenes = ['space', 'beach', 'desert', 'dream', 'custom'] as const;

  const handleSceneSwitch = () => {
    const currentIndex = scenes.indexOf(currentScene as any);
    const nextIndex = (currentIndex + 1) % scenes.length;
    const nextScene = scenes[nextIndex];
    
    setSceneType(nextScene);
    
    if (nextScene === 'custom' && !customBackgroundImage) {
      setTimeout(() => fileInputRef.current?.click(), 100);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomBackgroundImage(url);
      setSceneType('custom');
    }
  };

  return (
    <div className="relative w-full h-full bg-black">
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileUpload}
      />
      
      {/* 
          AudioManager and SettingsOverlay are temporarily disabled 
          because their source files were deleted.
      */}
      {/* <AudioManager /> */}
      {/* <SettingsOverlay isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} /> */}
      
      {/* 3D Background - z-0 */}
      <div className="absolute inset-0 z-0">
        <Scene3D />
      </div>
      
      {/* UI Layer - z-50 */}
      <div className="absolute inset-0 z-50 pointer-events-none">
        
        {/* Top Navigation */}
        <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center">
          <div className="text-white font-bold text-xl tracking-wider pointer-events-auto cursor-default select-none">
            ZENSPACE
          </div>
          
          <div className="flex gap-4 pointer-events-auto">
             {/* Scene Switcher */}
             <button 
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-all cursor-pointer active:scale-95 flex items-center justify-center"
              title={`Switch Scene (Current: ${currentScene})`}
              onClick={handleSceneSwitch}
             >
              <Palette size={20} />
            </button>
            
            {/* Upload Button - Only visible in Custom mode */}
            {currentScene === 'custom' && (
              <button 
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-all cursor-pointer active:scale-95 flex items-center justify-center"
                title="Upload Background Image"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={20} />
              </button>
            )}
            
            <button 
              onClick={() => console.log('Settings/Music clicked (Overlay missing)')}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-all cursor-pointer active:scale-95 flex items-center justify-center opacity-50"
              title="Music (Disabled)"
            >
              <Music size={20} />
            </button>
            
            <button 
              onClick={() => console.log('Settings clicked (Overlay missing)')}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-all cursor-pointer active:scale-95 flex items-center justify-center opacity-50"
              title="Settings (Disabled)"
            >
              <Settings size={20} />
            </button>
          </div>
        </div>

        {/* Timer UI - Centered */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           {/* TimerDisplay handles its own pointer-events for controls */}
           <div className="pointer-events-auto">
             <TimerDisplay />
           </div>
        </div>
        
        {/* Footer */}
        <div className="absolute bottom-8 w-full text-center text-white/50 text-sm font-light pointer-events-none">
          "Focus on being productive instead of busy."
        </div>

      </div>
    </div>
  );
}

export default App;
