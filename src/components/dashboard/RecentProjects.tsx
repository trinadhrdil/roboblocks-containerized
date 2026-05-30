"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";

const RecentProjects = () => {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("projects");
    if (data) setProjects(JSON.parse(data));
  }, []);

  return (
    <div className="px-6 py-4 mb-20">
      <h2 className="text-xl font-semibold mb-5">Recent Projects</h2>

      {projects.length ? (
        <div className="grid grid-cols-5 gap-5">
          {projects.map((project) => (
            <div
              key={project.deviceId}
              className="border group rounded-lg cursor-pointer bg-zinc-900 p-3"
            >
              <h3 className="font-semibold">{project.name}</h3>
              <p className="text-sm text-gray-400">{project.device}</p>
              <p className="text-sm text-gray-400">
                Created on {format(new Date(project.createdAt), "MMM dd, yyyy")}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center text-zinc-400 w-full min-h-40 bg-zinc-900 rounded-lg text-lg">
          No project found
        </div>
      )}
    </div>
  );
};

export default RecentProjects;
