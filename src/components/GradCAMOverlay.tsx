interface GradCAMOverlayProps {
  baseImage: string;
  heatmap: string | null;
}

export default function GradCAMOverlay({ baseImage, heatmap }: GradCAMOverlayProps) {
  return (
    <div className="relative w-full h-full">
      <img src={baseImage} alt="Crop" className="w-full h-full object-cover" />
      {heatmap && (
        <img
          src={heatmap}
          alt="Disease heatmap"
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-multiply transition-opacity duration-500"
        />
      )}
      {heatmap && (
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
          <div className="flex items-center gap-1 px-2.5 py-1.5 bg-black/60 backdrop-blur-sm rounded-lg">
            <div className="flex h-3 w-16 rounded-sm overflow-hidden">
              <div className="w-1/4 bg-blue-500" />
              <div className="w-1/4 bg-green-500" />
              <div className="w-1/4 bg-yellow-500" />
              <div className="w-1/4 bg-red-500" />
            </div>
            <span className="text-[10px] text-white font-medium ml-1">Disease Probability</span>
          </div>
        </div>
      )}
    </div>
  );
}
