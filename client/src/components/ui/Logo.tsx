import caivraLogo from '@assets/D3E7924B-C7E7-4CD9-B79A-BFC108186A90_1764133313301.png';

export function Logo({ className = "w-8 h-8", showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className={`relative ${className} flex-shrink-0`}>
        <img 
          src={caivraLogo} 
          alt="Caivra AI Logo" 
          className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(192,192,192,0.3)]"
        />
      </div>
      {showText && (
        <span className="font-display font-bold text-xl tracking-tight text-foreground">
          Caivra
        </span>
      )}
    </div>
  );
}
