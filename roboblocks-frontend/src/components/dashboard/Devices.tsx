"use client";

import { devices } from "@/src/config/devices";

const Devices = () => {
  return (
    <div className="px-6 py-4">
      <h2 className="text-xl font-semibold mb-5">Select Device</h2>

      <div className="grid grid-cols-5 gap-5">
        {Object.values(devices).map((device) => (
          <div
            key={device.id}
            className="border group rounded-lg cursor-pointer aspect-square bg-zinc-900 p-3"
          >
            <img
              src={device.preview}
              alt={device.name}
              className="w-full group-hover:scale-105 transition-all p-10 h-full object-contain"
            />
            <h3>{device.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Devices;
