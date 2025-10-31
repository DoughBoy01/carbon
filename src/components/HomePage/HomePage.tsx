import { NavigationMenu } from '../Navigation/NavigationMenu';
import { FloatingDock } from '../Navigation/FloatingDock';
import { Scene } from '../Scene/Scene';
import { HomeContent } from './HomeContent';

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#04292A] text-white relative overflow-hidden">
      <NavigationMenu />
      <div className="absolute inset-0 z-10">
        <Scene />
      </div>
      
      <div className="relative z-20 container mx-auto px-4 pt-24 pb-12">
        <HomeContent />
      </div>
      <FloatingDock />
    </div>
  );
}