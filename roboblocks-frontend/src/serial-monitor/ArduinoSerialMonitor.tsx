"use client";

import { useState, useRef, useEffect } from "react";

export default function ArduinoSerialMonitor() {
  const [logs, setLogs] = useState<any[]>([]);
  const [connected, setConnected] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({
      top: logRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [logs]);

  const portRef = useRef<any>(null);
  const readerRef = useRef<any>(null);
  const writerRef = useRef<any>(null);

  const addLog = (message: any) => {
    setLogs((prev) => [...prev, message]);
  };

  const connectArduino = async () => {
    try {
      const port = await (navigator as any).serial.requestPort();

      await port.open({
        baudRate: 9600,
      });

      portRef.current = port;

      const reader = port.readable.getReader();
      readerRef.current = reader;

      const encoder = new TextEncoderStream();
      encoder.readable.pipeTo(port.writable);

      writerRef.current = encoder.writable.getWriter();

      setConnected(true);

      addLog("Connected to Arduino");

      readData();
    } catch (error: any) {
      console.error(error);
      addLog(error.message);
    }
  };

  const readData = async () => {
    console.log("READ LOOP STARTED");

    const decoder = new TextDecoder();

    try {
      while (true) {
        const { value, done } = await readerRef.current.read();

        if (done) {
          console.log("DONE");
          break;
        }

        if (value) {
          const text = decoder.decode(value);

          addLog(text);
        }
      }
    } catch (err) {
      console.error("READ ERROR:", err);
    }
  };
  const sendCommand = async (command: string) => {
    if (!writerRef.current) return;

    await writerRef.current.write(command + "\n");

    addLog(`Sent: ${command}`);
  };

  const disconnectArduino = async () => {
    try {
      if (readerRef.current) {
        await readerRef.current.cancel();
      }

      if (writerRef.current) {
        writerRef.current.releaseLock();
      }

      if (portRef.current) {
        await portRef.current.close();
      }

      setConnected(false);

      addLog("Disconnected");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>Arduino Serial Monitor</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <button onClick={connectArduino}>Connect</button>

        <button disabled={!connected} onClick={disconnectArduino}>
          Disconnect
        </button>

        <button disabled={!connected} onClick={() => sendCommand("LED_ON")}>
          LED ON
        </button>

        <button disabled={!connected} onClick={() => sendCommand("LED_OFF")}>
          LED OFF
        </button>
      </div>

      <div
        ref={logRef}
        style={{
          background: "#000",
          color: "#00ff00",
          height: "400px",
          overflowY: "auto",
          padding: "10px",
          borderRadius: "10px",
          whiteSpace: "pre-wrap",
        }}
      >
        {logs.map((log, index) => (
          <div key={index}>{log}</div>
        ))}
      </div>
    </div>
  );
}
