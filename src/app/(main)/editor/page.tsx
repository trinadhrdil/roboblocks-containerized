import CodePanel from "@/src/components/editor/CodePanel";
import Workspace from "@/src/components/editor/Workspace";

const Editor = () => {
  return (
    <div className="flex justify-between border border-white">
      <Workspace />
      <CodePanel />
    </div>
  );
};

export default Editor;
