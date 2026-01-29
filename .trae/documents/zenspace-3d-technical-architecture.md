# ZenSpace 3D - 沉浸式3D专注空间技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[React前端应用]
    B --> C[React Three Fiber 3D引擎]
    B --> D[UI界面层]
    B --> J[音频处理层]
    C --> E[3D场景组件]
    C --> F[视频纹理背景]
    D --> G[专注计时器]
    D --> H[控制面板]
    D --> I[设置界面]
    J --> K[本地音频播放器]
    J --> L[白噪音生成器]
    J --> M[音频文件上传]
    B --> N[文件处理模块]
    N --> O[音频文件上传]
    N --> P[视频文件上传]
    N --> Q[3D模型上传]

    subgraph "前端层"
        B
        C
        D
        J
        N
    end

    subgraph "3D渲染层"
        E
        F
    end

    subgraph "UI交互层"
        G
        H
        I
    end

    subgraph "音频处理层"
        K
        L
        M
    end

    subgraph "文件处理层"
        O
        P
        Q
    end
```

## 2. 技术描述

- **前端框架**: React@18 + TypeScript + Vite
- **3D引擎**: React Three Fiber (R3F) + Three.js + @react-three/drei
- **状态管理**: Zustand
- **样式方案**: Tailwind CSS
- **动画库**: Framer Motion
- **音频处理**: Web Audio API + HTML5 Audio
- **视频处理**: HTML5 Video + VideoTexture
- **文件处理**: FileReader API + Blob URL
- **初始化工具**: vite-init
- **后端**: 无（纯前端应用）

### 音频系统限制说明
- **流媒体服务集成限制**: 由于CORS和版权限制，无法直接集成网易云音乐/QQ音乐API
- **解决方案**: 
  - 本地音频播放器（用户上传MP3文件）
  - 白噪音生成器（程序生成自然声音）
  - 嵌入网页播放器（通过iframe嵌入音乐平台网页版，功能受限）

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 主页面，显示3D专注空间和计时器 |
| /settings | 设置页面，配置专注时间、场景选择等 |

## 4. 核心功能实现

### 4.1 3D场景系统
```typescript
// 场景状态管理
interface SceneState {
  currentScene: 'forest' | 'beach' | 'space' | 'mountain';
  lighting: {
    ambient: number;
    directional: number;
  };
  particles: boolean;
}

// 3D场景组件结构
interface Scene3DProps {
  sceneType: string;
  onSceneLoad: () => void;
}
```

### 4.2 专注计时器系统
```typescript
// 计时器状态
interface TimerState {
  mode: 'focus' | 'short-break' | 'long-break';
  duration: number;
  timeLeft: number;
  isRunning: boolean;
  completedSessions: number;
  currentTheme: TimerTheme;
}

// 计时器主题
interface TimerTheme {
  id: string;
  name: string;
  type: 'digital' | 'floating-3d' | 'progress-ring' | 'progress-bar' | 'minimal';
  style: {
    color: string;
    fontSize: number;
    position: 'center' | 'top' | 'bottom' | 'floating';
  };
}

// 计时器配置
interface TimerConfig {
  focusDuration: number; // 自定义专注时长（分钟）
  shortBreakDuration: number; // 自定义短休息时长
  longBreakDuration: number; // 自定义长休息时长
  sessionsUntilLongBreak: number; // 长休息间隔
  themes: TimerTheme[];
  presets: TimerPreset[];
}

// 计时器预设
interface TimerPreset {
  id: string;
  name: string;
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  sessionsUntilLongBreak: number;
}
```

### 4.3 音频系统
```typescript
// 音频状态管理
interface AudioState {
  audioSource: 'local' | 'white-noise' | 'embed' | 'none';
  localFiles: AudioFile[];
  whiteNoiseType: 'rain' | 'fire' | 'fan' | 'ocean' | 'forest';
  embedUrl: string; // 嵌入播放器URL（如网易云/QQ音乐网页版）
  volume: number; // 音量0-1
  isPlaying: boolean;
  fadeInOut: boolean;
}

interface AudioFile {
  id: string;
  name: string;
  url: string; // blob URL或file URL
  duration: number;
}

// 音频控制器
class AudioController {
  private audioContext: AudioContext;
  private gainNode: GainNode;
  private whiteNoiseNode: AudioBufferSourceNode | null;
  private localAudioElement: HTMLAudioElement | null;
  
  playLocalAudio(file: AudioFile): void;
  playWhiteNoise(type: string): void;
  stopSound(): void;
  setVolume(volume: number): void;
  fadeOut(): Promise<void>;
  loadAudioFile(file: File): Promise<AudioFile>;
}

// 白噪音生成器
class WhiteNoiseGenerator {
  private audioContext: AudioContext;
  
  generateRain(): AudioBuffer;
  generateFire(): AudioBuffer;
  generateFan(): AudioBuffer;
  generateOcean(): AudioBuffer;
  generateForest(): AudioBuffer;
}
```

## 5. 组件架构

### 5.1 3D场景组件
```mermaid
graph TD
    A[Scene3D] --> B[Environment]
    A --> C[Lighting]
    A --> D[Particles]
    A --> E[3D Models]
    
    B --> B1[Skybox]
    B --> B2[Terrain]
    B --> B3[Fog]
    
    C --> C1[AmbientLight]
    C --> C2[DirectionalLight]
    
    D --> D1[FloatingParticles]
    D --> D2[Fireflies]
    
    E --> E1[Rocks]
    E --> E2[Trees]
    E --> E3[Water]
```

### 5.2 UI组件结构
```mermaid
graph TD
    A[App] --> B[Canvas3D]
    A --> C[UIOverlay]
    
    C --> D[TimerDisplay]
    C --> E[ControlPanel]
    C --> F[SettingsButton]
    
    D --> D1[TimeDisplay]
    D --> D2[ProgressRing]
    D --> D3[SessionCounter]
    
    E --> E1[PlayPauseButton]
    E --> E2[SoundToggle]
    E --> E3[SceneSelector]
    E --> E4[ResetButton]
```

## 6. 数据模型

### 6.1 应用状态模型
```typescript
// 全局应用状态
interface AppState {
  timer: TimerState;
  scene: SceneState;
  audio: AudioState;
  settings: SettingsState;
  visual: VisualState;
}

// 用户设置
interface SettingsState {
  focusDuration: number;
  breakDuration: number;
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
  soundEnabled: boolean;
  soundVolume: number;
  theme: 'light' | 'dark' | 'auto';
}

// 视觉状态
interface VisualState {
  mode: '3d-scene' | 'live-wallpaper' | 'upload-3d';
  current3DScene: string;
  wallpaperVideo: VideoFile | null;
  uploaded3DModel: Model3D | null;
  backgroundColor: string;
  particleIntensity: number;
}

interface VideoFile {
  id: string;
  name: string;
  url: string; // blob URL
  duration: number;
  loop: boolean;
}

interface Model3D {
  id: string;
  name: string;
  url: string; // glb file URL
  scale: number;
  position: [number, number, number];
}
```

## 7. 性能优化策略

### 7.1 3D渲染优化
- 使用低多边形模型减少面数
- 实施LOD（细节层次）系统
- 使用实例化渲染重复对象
- 启用视锥体剔除
- 纹理压缩和mipmap

### 7.2 内存管理
- 音频资源的懒加载
- 3D模型的动态加载/卸载
- 粒子系统的池化
- 定时器的事件清理

## 8. MVP开发路线图

### 阶段1: 基础架构 (第1-2周)
- [ ] 项目初始化和基础配置
- [ ] React Three Fiber场景搭建
- [ ] 基础UI界面开发
- [ ] 状态管理集成

### 阶段2: 核心功能 (第3-4周)
- [ ] 专注计时器实现（支持自定义时长）
- [ ] 多种计时器主题（数字、3D浮动、进度环）
- [ ] 基础3D场景（森林环境）
- [ ] 本地音频播放器（支持MP3上传）
- [ ] 白噪音生成器（雨声、火焰等）
- [ ] 播放/暂停控制

### 阶段3: 增强体验 (第5-6周)
- [ ] 多场景切换（海滩、太空、山景）
- [ ] 动态壁纸模式（支持视频背景上传）
- [ ] 计时器预设保存功能
- [ ] 3D模型上传功能（实验性）
- [ ] 粒子效果系统
- [ ] 设置面板开发

### 阶段4: 优化和发布 (第7-8周)
- [ ] 性能优化和测试
- [ ] 移动端适配
- [ ] 部署配置
- [ ] 用户反馈收集和改进

## 9. 部署方案

### 9.1 静态部署
- 使用Vite构建生产版本
- 部署到Vercel/Netlify
- CDN加速静态资源

### 9.2 性能监控
- 集成Web Vitals监控
- 3D渲染性能指标
- 用户交互分析

## 10. 扩展功能（未来版本）

- 多人协作专注空间
- AI个性化场景生成
- 成就系统和统计报告
- 与日历应用集成
- 白噪音混合器（高级版）
- 冥想引导功能
- 音乐流媒体服务集成（版权允许情况下）
- 场景分享和社区功能