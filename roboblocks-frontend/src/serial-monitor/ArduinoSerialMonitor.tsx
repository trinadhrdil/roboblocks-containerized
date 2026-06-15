"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { Radio, RadioOff } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const getDeviceName = (vendorId?: number) => {
  switch (vendorId) {
    case 9025:
      return "Arduino";

    case 6790:
      return "CH340 USB Serial";

    case 4292:
      return "Silicon Labs CP210x";

    default:
      return "Unknown Device";
  }
};

export default function ArduinoSerialMonitor() {
  const [logs, setLogs] = useState<any[]>([]);
  const [connected, setConnected] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const [stickToBottom, setStickToBottom] = useState(true);
  const [deviceInfo, setDeviceInfo] = useState<any>(null);

  useEffect(() => {
    if (stickToBottom) {
      logRef.current?.scrollTo({
        top: logRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [logs, stickToBottom]);

  const handleScroll = () => {
    const el = logRef.current;

    if (!el) return;

    const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 10;

    setStickToBottom(isAtBottom);
  };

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

      const info = port.getInfo();

      setDeviceInfo({
        usbVendorId: info.usbVendorId,
        usbProductId: info.usbProductId,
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
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">Serial Monitor</h1>

      <div className="my-3">
        <Button
          size="lg"
          onClick={connected ? disconnectArduino : connectArduino}
        >
          {connected ? (
            <>
              <RadioOff /> Disconnect
            </>
          ) : (
            <>
              <Radio /> Connect
            </>
          )}
        </Button>
      </div>

      <div
        ref={logRef}
        onScroll={handleScroll}
        className="bg-zinc-100 text-zinc-900 h-110 overflow-y-auto p-3 rounded-lg whitespace-pre-wrap"
      >
        {logs.length > 0 ? (
          logs.map((log, index) => (
            <div key={index} className="text-sm">
              {log}
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center w-full h-full">
            <RadioOff className="text-black mb-2" size={50} />
            <h1 className="text-xl text-black font-semibold">
              No Device Connected
            </h1>
            <p className="text-zinc-700">
              Connect your device first to see the logs
            </p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between mt-2">
        <div>
          <p className={`text-sm ${connected ? `text-green-500` : ``}`}>
            Connected Device:{" "}
            {connected ? getDeviceName(deviceInfo?.usbVendorId) : "None"}
          </p>
          <p className={`text-sm ${connected ? `text-green-500` : ``}`}>
            {/* Port: {connected ? port : "None"} */}
          </p>
        </div>
        <FieldGroup className="w-50">
          <FieldLabel htmlFor="switch-share">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>Stick to bottom</FieldTitle>
              </FieldContent>
              <Switch
                disabled={!logs.length}
                id="switch-share"
                checked={stickToBottom}
                onCheckedChange={setStickToBottom}
              />
            </Field>
          </FieldLabel>
        </FieldGroup>
      </div>
    </div>
  );
}
