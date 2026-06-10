"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LS_KEY = "roboblocks_classrooms";

interface SavedClassroom {
  id: string;
  name: string;
  createdAt: number;
}

function generateCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export default function ClassroomPage() {
  const router = useRouter();

  const [classrooms, setClassrooms] = useState<SavedClassroom[]>([]);
  const [newName, setNewName] = useState("");
  const [joinCode, setJoinCode] = useState("");

  useEffect(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem(LS_KEY) || "[]",
      ) as SavedClassroom[];

      setClassrooms(data);
    } catch {
      setClassrooms([]);
    }
  }, []);

  const saveClassroom = (room: SavedClassroom) => {
    const updated = [room, ...classrooms.filter((c) => c.id !== room.id)];

    localStorage.setItem(LS_KEY, JSON.stringify(updated));
    setClassrooms(updated);
  };

  const handleCreate = () => {
    if (!newName.trim()) return;

    const room: SavedClassroom = {
      id: generateCode(),
      name: newName.trim(),
      createdAt: Date.now(),
    };

    saveClassroom(room);

    router.push(`/classroom/${room.id}`);
  };

  const handleJoin = () => {
    const code = joinCode.trim().toUpperCase();

    if (code.length < 4) return;

    const room: SavedClassroom = {
      id: code,
      name: `Room ${code}`,
      createdAt: Date.now(),
    };

    saveClassroom(room);

    router.push(`/classroom/${code}`);
  };

  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-sm">
        <Card>
          <CardHeader>
            <CardTitle>Classroom</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <Tabs defaultValue="create">
              <TabsList variant="default" className="grid w-full grid-cols-2">
                <TabsTrigger value="create">Create New</TabsTrigger>

                <TabsTrigger value="join">Join Existing</TabsTrigger>
              </TabsList>

              <TabsContent value="create" className="space-y-4">
                <Input
                  placeholder="Enter classroom name..."
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                />

                <Button
                  className="w-full"
                  disabled={!newName.trim()}
                  onClick={handleCreate}
                >
                  Create Classroom
                </Button>
              </TabsContent>

              <TabsContent value="join" className="space-y-4">
                <Input
                  placeholder="Enter classroom code..."
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  onKeyDown={(e) => e.key === "Enter" && handleJoin()}
                />

                <Button
                  className="w-full"
                  disabled={joinCode.trim().length < 4}
                  onClick={handleJoin}
                >
                  Join Classroom
                </Button>
              </TabsContent>
            </Tabs>

            {classrooms.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-semibold">Recent Classrooms</h3>

                {classrooms.map((room) => (
                  <Card
                    key={room.id}
                    className="cursor-pointer transition hover:bg-muted/50"
                    onClick={() => router.push(`/classroom/${room.id}`)}
                  >
                    <CardContent className="flex items-center justify-between p-4">
                      <div>
                        <p className="font-medium">{room.name}</p>

                        <p className="text-sm text-muted-foreground">
                          Code: {room.id}
                        </p>
                      </div>

                      <span>→</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
