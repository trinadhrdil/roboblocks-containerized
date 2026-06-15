"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { ArrowRight } from "lucide-react";
import { Field, FieldLabel } from "@/components/ui/field";
import { ButtonGroup } from "@/components/ui/button-group";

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
  const [role, setRole] = useState<"student" | "teacher">("student");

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
    <div className="w-full flex flex-col p-5 justify-center">
      <div className="flex gap-2 mb-20">
        <Button
          variant={role === "student" ? "default" : "outline"}
          onClick={() => setRole("student")}
        >
          Student
        </Button>
        <Button
          variant={role === "teacher" ? "default" : "outline"}
          onClick={() => setRole("teacher")}
        >
          Teacher
        </Button>
      </div>

      {role === "student" && (
        <div className="w-full flex flex-col gap-2 items-center">
          <h1 className="text-3xl font-bold">Join Classroom</h1>
          <p className="text-muted-foreground">
            Enter the code provided by your teacher
          </p>

          <div className="flex gap-2 items-center mt-2">
            <Field>
              <ButtonGroup>
                <Input
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  onKeyDown={(e) => e.key === "Enter" && handleJoin()}
                  id="input-button-group"
                  value={joinCode}
                  placeholder="Enter classroom code..."
                />
                <Button
                  disabled={joinCode.trim().length < 4}
                  onClick={handleJoin}
                >
                  Join
                </Button>
              </ButtonGroup>
            </Field>
          </div>
        </div>
      )}

      {role === "teacher" && (
        <div className="space-y-4 w-96 mx-auto">
          <Tabs defaultValue="create">
            <TabsList variant="default" className="grid w-full grid-cols-2">
              <TabsTrigger value="create">Create New</TabsTrigger>

              <TabsTrigger value="join">Join Existing</TabsTrigger>
            </TabsList>

            <TabsContent value="create" className="space-y-2 mt-2">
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

            <TabsContent value="join" className="space-y-2 mt-2">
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
        </div>
      )}

      {classrooms.length > 0 && (
        <div className="space-y-3 mt-10">
          <h3 className="text-lg font-bold">Recent Classrooms</h3>

          <div className="grid grid-cols-3 gap-4">
            {classrooms.map((room) => (
              <Item
                variant={"muted"}
                key={room.id}
                onClick={() => router.push(`/classroom/${room.id}`)}
              >
                <ItemContent>
                  <ItemTitle>{room.name}</ItemTitle>
                  <ItemDescription>
                    {new Date(room.createdAt).toLocaleDateString()}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Button variant="ghost" size="icon">
                    <ArrowRight />
                  </Button>
                </ItemActions>
              </Item>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
