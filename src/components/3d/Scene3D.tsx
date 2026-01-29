import { Canvas, useLoader } from '@react-three/fiber';
import { Environment, OrbitControls, Stars, Cloud, Sky, Sparkles } from '@react-three/drei';
import { useStore } from '../../store/useStore';
import { useEffect, Suspense } from 'react';
import * as THREE from 'three';

const BeachScene = () => {
  return (
    <group>
      <Sky sunPosition={[100, 20, 100]} turbidity={0.5} rayleigh={0.5} />
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} />
      
      {/* Ocean */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#006994" roughness={0.1} metalness={0.5} />
      </mesh>
      
      {/* Sand */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, 20]}>
        <planeGeometry args={[100, 20]} />
        <meshStandardMaterial color="#F4A460" />
      </mesh>
      
      <Cloud opacity={0.6} speed={0.3} bounds={[20, 2, 2]} segments={20} position={[0, 10, -20]} />
    </group>
  );
};

const DesertScene = () => {
  return (
    <group>
      <Sky sunPosition={[0, 40, -100]} turbidity={1} rayleigh={2} mieCoefficient={0.005} mieDirectionalG={0.8} />
      <ambientLight intensity={0.6} />
      
      {/* Sand Dunes */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[100, 100, 32, 32]} />
        <meshStandardMaterial color="#E6C288" roughness={1} />
      </mesh>
      
      {/* Heat Haze particles */}
      <Sparkles count={500} scale={20} size={5} speed={0.4} opacity={0.5} color="#FFFFE0" position={[0, 5, 0]} />
    </group>
  );
};

const DreamScene = () => {
  return (
    <group>
      <color attach="background" args={['#ffb6c1']} />
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={1} fade speed={2} />
      <Cloud opacity={0.5} speed={0.2} bounds={[10, 2, 1.5]} segments={20} position={[-5, 5, -5]} color="#E6E6FA" />
      <Cloud opacity={0.5} speed={0.2} bounds={[10, 2, 1.5]} segments={20} position={[5, -2, -10]} color="#FFDAB9" />
      
      <mesh position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
         <planeGeometry args={[100, 100]} />
         <meshStandardMaterial color="#FFB6C1" roughness={0.4} metalness={0.6} />
      </mesh>
    </group>
  );
};

const SpaceScene = () => {
  return (
    <group>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <mesh position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
         <planeGeometry args={[100, 100]} />
         <meshStandardMaterial color="#000020" roughness={0.1} metalness={0.8} />
      </mesh>
    </group>
  );
};

const CustomBackground = ({ url }: { url: string }) => {
  const texture = useLoader(THREE.TextureLoader, url);
  return (
    <mesh position={[0, 0, -20]} scale={[1.6, 1, 1]}> 
       <planeGeometry args={[30, 20]} />
       <meshBasicMaterial map={texture} />
    </mesh>
  );
};

const CustomScene = () => {
  const customBackgroundImage = useStore((state) => state.scene.customBackgroundImage);
  
  return (
    <group>
      <ambientLight intensity={1} />
      {customBackgroundImage ? (
        <Suspense fallback={null}>
          <CustomBackground url={customBackgroundImage} />
        </Suspense>
      ) : (
        <mesh position={[0, 0, -10]}>
          <planeGeometry args={[100, 100]} />
          <meshBasicMaterial color="#333" />
        </mesh>
      )}
    </group>
  );
};

export const Scene3D = () => {
  const currentScene = useStore((state) => state.scene.currentScene);
  const lighting = useStore((state) => state.scene.lighting);

  return (
    <div className="w-full h-full absolute top-0 left-0 -z-10">
      <Canvas camera={{ position: [0, 2, 10], fov: 60 }}>
        {currentScene !== 'beach' && currentScene !== 'desert' && <ambientLight intensity={lighting.ambient} />}
        {currentScene !== 'beach' && currentScene !== 'desert' && <directionalLight position={[10, 10, 5]} intensity={lighting.directional} castShadow />}
        
        {currentScene === 'space' && <SpaceScene />}
        {currentScene === 'beach' && <BeachScene />}
        {currentScene === 'desert' && <DesertScene />}
        {currentScene === 'dream' && <DreamScene />}
        {currentScene === 'custom' && <CustomScene />}
        
        {/* Default fallback environment - only for some scenes */}
        {(currentScene === 'space' || currentScene === 'dream') && <Environment preset="night" />}
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          maxPolarAngle={Math.PI / 2 - 0.1} 
          minPolarAngle={Math.PI / 3}
          autoRotate={currentScene !== 'custom'}
          autoRotateSpeed={0.5}
        />
        
        {currentScene === 'space' && <fog attach="fog" args={['#000010', 5, 30]} />}
        {currentScene === 'dream' && <fog attach="fog" args={['#ffb6c1', 5, 30]} />}
      </Canvas>
    </div>
  );
};
