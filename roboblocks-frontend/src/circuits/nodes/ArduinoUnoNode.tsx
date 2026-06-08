import Image from "next/image";
import { Handle, Position } from "reactflow";

export default function ArduinoUnoNode() {
  return (
    <div className="relative" style={{ zIndex: 0 }}>
      <Image
        loading="eager"
        src="./ArduinoUno.svg"
        alt="Arduino Uno"
        width={300}
        style={{ zIndex: 0 }}
        height={200}
      />

      {/* DIGITAL PINS -----------------------------------*/}
      {/* AREF */}
      <Handle
        type="source"
        id="AREF"
        position={Position.Right}
        style={{
          top: 20,
          left: 120,
        }}
      />

      {/* GND */}
      <Handle
        type="source"
        id="GND"
        position={Position.Right}
        style={{
          top: 20,
          left: 129,
        }}
      />

      {/* Pin 13 */}
      <Handle
        type="source"
        id="13"
        position={Position.Right}
        style={{
          top: 20,
          left: 139,
        }}
      />

      {/* Pin 12 */}
      <Handle
        type="source"
        id="12"
        position={Position.Right}
        style={{
          top: 20,
          left: 148,
        }}
      />

      {/* Pin 11 */}
      <Handle
        type="source"
        id="11"
        position={Position.Right}
        style={{
          top: 20,
          left: 157.5,
        }}
      />

      {/* Pin 10 */}
      <Handle
        type="source"
        id="10"
        position={Position.Right}
        style={{
          top: 20,
          left: 167,
        }}
      />

      {/* Pin 9 */}
      <Handle
        type="source"
        id="9"
        position={Position.Right}
        style={{
          top: 20,
          left: 176.5,
        }}
      />

      {/* Pin 8 */}
      <Handle
        type="source"
        id="8"
        position={Position.Right}
        style={{
          top: 20,
          left: 185.5,
        }}
      />

      {/* Pin 7 */}
      <Handle
        type="source"
        id="7"
        position={Position.Right}
        style={{
          top: 20,
          left: 200.5,
        }}
      />

      {/* Pin 6 */}
      <Handle
        type="source"
        id="6"
        position={Position.Right}
        style={{
          top: 20,
          left: 210.5,
        }}
      />

      {/* Pin 5 */}
      <Handle
        type="source"
        id="5"
        position={Position.Right}
        style={{
          top: 20,
          left: 220,
        }}
      />

      {/* Pin 4 */}
      <Handle
        type="source"
        id="4"
        position={Position.Right}
        style={{
          top: 20,
          left: 230,
        }}
      />

      {/* Pin 3 */}
      <Handle
        type="source"
        id="3"
        position={Position.Right}
        style={{
          top: 20,
          left: 239,
        }}
      />

      {/* Pin 2 */}
      <Handle
        type="source"
        id="2"
        position={Position.Right}
        style={{
          top: 20,
          left: 248,
        }}
      />

      {/* Pin 1 */}
      <Handle
        type="source"
        id="1"
        position={Position.Right}
        style={{
          top: 20,
          left: 257,
        }}
      />

      {/* Pin 0 */}
      <Handle
        type="source"
        id="0"
        position={Position.Right}
        style={{
          top: 20,
          left: 267,
        }}
      />

      {/* POWER PINS -----------------------------------*/}
      {/* IOREF */}
      <Handle
        type="source"
        id="IOREF"
        position={Position.Right}
        style={{
          top: 200,
          left: 145,
        }}
      />

      {/* RESET */}
      <Handle
        type="source"
        id="RESET"
        position={Position.Right}
        style={{
          top: 200,
          left: 154,
        }}
      />

      {/* 3V3 */}
      <Handle
        type="source"
        id="3V3"
        position={Position.Right}
        style={{
          top: 200,
          left: 164,
        }}
      />

      {/* 5V */}
      <Handle
        type="source"
        id="5V"
        position={Position.Right}
        style={{
          top: 200,
          left: 173,
        }}
      />

      {/* GND -- 1 */}
      <Handle
        type="source"
        id="GND"
        position={Position.Right}
        style={{
          top: 200,
          left: 182,
        }}
      />

      {/* GND -- 2*/}
      <Handle
        type="source"
        id="GND"
        position={Position.Right}
        style={{
          top: 200,
          left: 192,
        }}
      />

      {/* VIN */}
      <Handle
        type="source"
        id="VIN"
        position={Position.Right}
        style={{
          top: 200,
          left: 201,
        }}
      />

      {/* ANALOG-IN PINS -----------------------------------*/}
      {/* A0 */}
      <Handle
        type="source"
        id="A0"
        position={Position.Right}
        style={{
          top: 200,
          left: 220,
        }}
      />

      {/* A1 */}
      <Handle
        type="source"
        id="A1"
        position={Position.Right}
        style={{
          top: 200,
          left: 230,
        }}
      />

      {/* A2 */}
      <Handle
        type="source"
        id="A2"
        position={Position.Right}
        style={{
          top: 200,
          left: 239,
        }}
      />

      {/* A3 */}
      <Handle
        type="source"
        id="A3"
        position={Position.Right}
        style={{
          top: 200,
          left: 249,
        }}
      />

      {/* A4 */}
      <Handle
        type="source"
        id="A4"
        position={Position.Right}
        style={{
          top: 200,
          left: 258,
        }}
      />

      {/* A5 */}
      <Handle
        type="source"
        id="A5"
        position={Position.Right}
        style={{
          top: 200,
          left: 268,
        }}
      />
    </div>
  );
}
