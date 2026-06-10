"use client";

import { useState } from "react";
import {
  ReactFlow,
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Controls,
  Background,
} from "reactflow";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import type { Connection, Edge, NodeChange, EdgeChange } from "reactflow";

import { useCallback } from "react";

import ArduinoUnoNode from "./nodes/ArduinoUnoNode";
import LedNode from "./nodes/LedNode";
import { simulateCircuit } from "./simultor/engine";
import { Button } from "@/components/ui/button";
import { Bug, Pause, Play, Plus } from "lucide-react";
import useCircuitStore from "./store/useCircuitStore";
import Image from "next/image";
import { useClassroomStore } from "../classroom/store/classroomStore";

const nodeTypes = {
  arduino: ArduinoUnoNode,
  led: LedNode,
};

const AVAILABLE_COMPONENTS = [
  { id: 1, type: "led", name: "LED", image: "./LED.svg" },
  { id: 2, type: "arduino", name: "Arduino UNO", image: "./ArduinoUno.svg" },
];

const initialNodes = [
  {
    name: "Arduino Uno",
    image: "./ArduinoUno.svg",
    id: "arduino1",
    type: "arduino",
    position: { x: 100, y: 100 },
    data: {},
  },
  {
    name: "LED",
    image: "./LED.svg",
    id: "led1",
    type: "led",
    position: { x: 600, y: 150 },
    data: {
      isOn: false,
    },
  },
];

const initialEdges: any[] = [];

export default function CircuitCanvas({
  isInCollab = false,
}: {
  isInCollab: boolean;
}) {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState<Edge[]>([]);

  const { isSimulatorRunning, setIsSimulatorRunning } = isInCollab
    ? useClassroomStore()
    : useCircuitStore();

  const onConnect = useCallback((connection: Connection) => {
    setEdges((eds) =>
      addEdge(
        {
          ...connection,
          style: {
            zIndex: 9999,
            strokeWidth: 2,
            stroke: connection.targetHandle === "positive" ? "red" : "gray",
          },
        },
        eds,
      ),
    );
  }, []);

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((nds) => applyNodeChanges(changes, nds as any) as any);
  }, []);

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setEdges((eds) => applyEdgeChanges(changes, eds));
  }, []);

  return (
    <div className="w-full h-[calc(100vh-4rem)]">
      <div className="flex items-center justify-between w-full px-5 py-2">
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button>
                <Plus />
              </Button>
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle className="text-lg">Add Component</PopoverTitle>

                {AVAILABLE_COMPONENTS.map((node) => (
                  <Item key={node.id}>
                    <ItemMedia variant="image">
                      <Image
                        loading="eager"
                        src={node.image}
                        alt={node.name}
                        width={300}
                        height={300}
                      />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{node.name}</ItemTitle>
                    </ItemContent>
                  </Item>
                ))}
              </PopoverHeader>
            </PopoverContent>
          </Popover>
          <Button
            variant={isSimulatorRunning ? "destructive" : "default"}
            onClick={() => {
              const result = simulateCircuit({ nodes, edges });
              console.log(result);

              setIsSimulatorRunning(!isSimulatorRunning);

              setNodes((current) =>
                current.map((node) => {
                  const state = result.componentStates[node.id];
                  if (!state) return node;
                  return {
                    ...node,
                    data: {
                      ...node.data,
                      isOn: isSimulatorRunning ? false : state.on,
                    },
                  };
                }),
              );
            }}
          >
            {isSimulatorRunning ? (
              <>
                <Pause /> Stop Simulation
              </>
            ) : (
              <>
                <Play /> Run Simulation
              </>
            )}
          </Button>
        </div>

        <Button
          variant="destructive"
          onClick={() => {
            console.log(edges);
          }}
        >
          <Bug /> Debug
        </Button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onConnect={onConnect}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        panOnDrag={true}
        zoomOnScroll={true}
        zoomOnPinch={true}
        zoomOnDoubleClick={true}
        style={{ zIndex: 1 }}
        edgesUpdatable={true}
        elevateEdgesOnSelect
        elevateNodesOnSelect={false}
        defaultEdgeOptions={{ type: "straight" }}
        deleteKeyCode={["Backspace", "Delete"]}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
