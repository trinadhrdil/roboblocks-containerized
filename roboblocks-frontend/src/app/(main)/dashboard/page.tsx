"use client";

import {
  deleteProject,
  getProjects,
  saveProject,
} from "@/src/lib/projectStorage";
import { useEditorStore } from "@/src/store/useEditorStore";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { devices } from "@/src/config/devices";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const Dashboard = () => {
  const router = useRouter();
  const loadProject = useEditorStore((s) => s.loadProject);

  const [projects, setProjects] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDevice, setNewDevice] = useState("arduino-uno");

  useEffect(() => {
    setProjects(getProjects());
  }, []);

  const handleCreate = () => {
    if (!newName.trim()) return;

    const project: any = {
      id: crypto.randomUUID(),
      name: newName.trim(),
      deviceId: newDevice,
      workspaceState: {},
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    saveProject(project);
    loadProject(project);
    router.push("/editor");
  };

  const handleOpen = (project: any) => {
    loadProject(project);
    router.push("/editor");
  };

  const handleDelete = (id: string) => {
    deleteProject(id);
    setProjects(getProjects());
  };
  return (
    <div>
      <div className="h-80 flex items-center justify-center border-b mt-10">
        <div className="flex flex-col items-center gap-5">
          <h1 className="text-5xl font-bold text-center">
            Build Microcontroller Programs <br /> Using Visual Blocks
          </h1>

          <Dialog>
            <form>
              <DialogTrigger asChild>
                <Button size="lg">
                  <Plus /> Create New Project
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>New Project</DialogTitle>
                  <DialogDescription>
                    Create a new project to start building your microcontroller
                    program.
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup>
                  <Field>
                    <Label htmlFor="name-1">Project Name</Label>
                    <Input
                      id="name-1"
                      name="name"
                      onChange={(e) => setNewName(e.target.value)}
                    />
                  </Field>
                  <Field>
                    <Label htmlFor="name-1">Device</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.values(devices).map((device) => (
                        <button
                          key={device.id}
                          onClick={() => setNewDevice(device.id)}
                          className={`border rounded-xl p-3 text-sm font-medium transition-all ${
                            newDevice === device.id
                              ? "bg-primary text-white"
                              : "text-muted-foreground hover:border-zinc-600"
                          }`}
                        >
                          {device.name}
                        </button>
                      ))}
                    </div>
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button
                    type="submit"
                    onClick={handleCreate}
                    disabled={!newName.trim()}
                  >
                    Create
                  </Button>
                </DialogFooter>
              </DialogContent>
            </form>
          </Dialog>
        </div>
      </div>

      <div className="p-10">
        <h1 className="text-xl font-bold mb-5">Recent Projects</h1>
        <div className="grid grid-cols-4 gap-4">
          {projects.map((p) => (
            <div
              key={p.id}
              className="border rounded-xl p-5 flex flex-col gap-3"
            >
              <p className="font-semibold text-xl">{p.name}</p>
              <p className="text-sm text-">
                {devices[p.deviceId as keyof typeof devices]?.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {new Date(p.updatedAt).toLocaleDateString()}
              </p>
              <div className="flex items-center gap-2 justify-end">
                <Button onClick={() => handleOpen(p)}>Open</Button>
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}

          {projects.length === 0 && (
            <p className="text-gray-400 col-span-4 text-center mt-20">
              No projects found. Create your first project to get started!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
