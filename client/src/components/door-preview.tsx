import { useEffect, useRef } from "react";

interface DoorPreviewProps {
  width?: number;
  height?: number;
  thickness?: number;
  panelType?: string;
  hasGlass?: boolean;
  ralCode?: string;
  openingType?: string;
  hinges?: { type: string; quantity: number };
  handle?: { type: string };
  className?: string;
}

export function DoorPreview({
  width = 900,
  height = 2100,
  thickness = 50,
  panelType = "solid",
  hasGlass = false,
  ralCode = "#9016",
  openingType = "single_leaf",
  hinges,
  handle,
  className = ""
}: DoorPreviewProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  // Normalize RAL code to hex color
  const getDoorColor = (ral: string): string => {
    const ralColors: Record<string, string> = {
      "9016": "#F1F0EA", // Traffic white
      "7035": "#CBD0CC", // Light grey
      "9006": "#A1A1A0", // White aluminium
      "9010": "#F7F9EF", // Pure white
      "3000": "#A72920", // Flame red
      "5010": "#004F7C", // Gentian blue
      "6005": "#114232", // Moss green
      "8017": "#442F29", // Chocolate brown
    };
    
    // If it's already a hex color, use it
    if (ral.startsWith("#")) return ral;
    
    // Otherwise try to match RAL code
    return ralColors[ral] || "#9CA3AF";
  };

  const doorColor = getDoorColor(ralCode);
  
  // Calculate proportions for SVG (scale to fit 400px viewport)
  const scale = 350 / height;
  const svgWidth = width * scale;
  const svgHeight = height * scale;
  const svgThickness = Math.max(thickness * scale, 3);

  useEffect(() => {
    // Smooth transition when values change
    if (svgRef.current) {
      svgRef.current.style.transition = "all 150ms ease-out";
    }
  }, [width, height, doorColor, panelType, hasGlass]);

  return (
    <div className={`flex items-center justify-center p-8 bg-muted/30 rounded-lg ${className}`}>
      <svg
        ref={svgRef}
        width={svgWidth}
        height={svgHeight}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Door Frame */}
        <rect
          x="0"
          y="0"
          width={svgWidth}
          height={svgHeight}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="2"
          rx="2"
        />
        
        {/* Door Panel */}
        <rect
          x={svgThickness / 2}
          y={svgThickness / 2}
          width={svgWidth - svgThickness}
          height={svgHeight - svgThickness}
          fill={doorColor}
          stroke="hsl(var(--foreground))"
          strokeWidth="1.5"
          rx="2"
        />

        {/* Glass Panel (if applicable) */}
        {hasGlass && panelType !== "solid" && (
          <g>
            <rect
              x={svgWidth * 0.25}
              y={svgHeight * 0.15}
              width={svgWidth * 0.5}
              height={svgHeight * 0.4}
              fill="#E0F2FE"
              fillOpacity="0.6"
              stroke="hsl(var(--foreground))"
              strokeWidth="1"
              rx="1"
            />
            {/* Glass reflection effect */}
            <rect
              x={svgWidth * 0.27}
              y={svgHeight * 0.17}
              width={svgWidth * 0.15}
              height={svgHeight * 0.15}
              fill="white"
              fillOpacity="0.3"
              rx="1"
            />
          </g>
        )}

        {/* Hinges */}
        {hinges && (
          <g>
            {[...Array(hinges.quantity || 3)].map((_, i) => {
              const spacing = svgHeight / (hinges.quantity + 1);
              const y = spacing * (i + 1);
              return (
                <g key={i}>
                  <rect
                    x={svgThickness / 2 - 4}
                    y={y - 15}
                    width="8"
                    height="30"
                    fill="hsl(var(--foreground))"
                    rx="1"
                  />
                  <circle
                    cx={svgThickness / 2}
                    cy={y}
                    r="3"
                    fill="hsl(var(--muted-foreground))"
                  />
                </g>
              );
            })}
          </g>
        )}

        {/* Handle */}
        {handle && (
          <g>
            <rect
              x={svgWidth - svgThickness / 2 - 25}
              y={svgHeight / 2 - 40}
              width="20"
              height="80"
              fill="hsl(var(--foreground))"
              rx="10"
            />
            <circle
              cx={svgWidth - svgThickness / 2 - 15}
              cy={svgHeight / 2}
              r="8"
              fill="hsl(var(--muted-foreground))"
            />
          </g>
        )}

        {/* Double Leaf Indicator */}
        {openingType === "double_leaf" && (
          <line
            x1={svgWidth / 2}
            y1={svgThickness / 2}
            x2={svgWidth / 2}
            y2={svgHeight - svgThickness / 2}
            stroke="hsl(var(--foreground))"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        )}

        {/* Dimension Annotations */}
        <g className="text-xs font-mono">
          {/* Width dimension */}
          <line
            x1="0"
            y1={svgHeight + 20}
            x2={svgWidth}
            y2={svgHeight + 20}
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            markerStart="url(#arrowStart)"
            markerEnd="url(#arrowEnd)"
          />
          <text
            x={svgWidth / 2}
            y={svgHeight + 35}
            textAnchor="middle"
            fill="hsl(var(--primary))"
            fontSize="12"
            fontWeight="600"
          >
            {width} mm
          </text>

          {/* Height dimension */}
          <line
            x1={svgWidth + 20}
            y1="0"
            x2={svgWidth + 20}
            y2={svgHeight}
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            markerStart="url(#arrowStart)"
            markerEnd="url(#arrowEnd)"
          />
          <text
            x={svgWidth + 35}
            y={svgHeight / 2}
            textAnchor="middle"
            fill="hsl(var(--primary))"
            fontSize="12"
            fontWeight="600"
            transform={`rotate(90 ${svgWidth + 35} ${svgHeight / 2})`}
          >
            {height} mm
          </text>
        </g>

        {/* Arrow markers for dimensions */}
        <defs>
          <marker
            id="arrowStart"
            markerWidth="10"
            markerHeight="10"
            refX="5"
            refY="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 5 L 5 2.5 L 5 7.5 Z" fill="hsl(var(--primary))" />
          </marker>
          <marker
            id="arrowEnd"
            markerWidth="10"
            markerHeight="10"
            refX="5"
            refY="5"
            orient="auto"
          >
            <path d="M 10 5 L 5 2.5 L 5 7.5 Z" fill="hsl(var(--primary))" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}
