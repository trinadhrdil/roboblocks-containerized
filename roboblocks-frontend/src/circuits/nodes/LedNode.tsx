import Image from "next/image";
import { Handle, Position } from "reactflow";

interface Props {
  data: {
    isOn?: boolean;
  };
}

export default function LedNode({ data }: Props) {
  return (
    <div className="relative">
      <Image
        loading="eager"
        src="./LED.svg"
        alt="LED"
        width={50}
        style={{
          zIndex: 0,
          ...(data.isOn && {
            filter: "brightness(3)",
            textShadow: "0 0 20px rgba(0, 0, 0, 1)",
          }),
        }}
        height={50}
      />

      <Handle
        type="target"
        id="negative"
        position={Position.Left}
        style={{
          top: 45,
          left: 17,
          background: "black",
        }}
      />

      <Handle
        type="target"
        id="positive"
        position={Position.Left}
        style={{
          top: 49,
          left: 27,
          background: "red",
        }}
      />
    </div>
  );
}
