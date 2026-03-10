import { FileTreeViewer } from "./file-tree-viewer";
import { FolderTree } from 'lucide-react';

export function App() {
  return (
    <main
      className="min-h-screen"
      style={{
        backgroundImage: `
    radial-gradient(at 40% 20%, hsla(28,100%,74%,1) 0px, transparent 50%),
    radial-gradient(at 80% 0%, hsla(189,100%,56%,1) 0px, transparent 50%),
    radial-gradient(at 0% 50%, hsla(355,100%,93%,1) 0px, transparent 50%),
    radial-gradient(at 80% 50%, hsla(340,100%,76%,1) 0px, transparent 50%),
    radial-gradient(at 0% 100%, hsla(22,100%,77%,1) 0px, transparent 50%),
    radial-gradient(at 80% 100%, hsla(242,100%,70%,1) 0px, transparent 50%),
    radial-gradient(at 0% 0%, hsla(343,100%,76%,1) 0px, transparent 50%)`,
      }}
    >
      <div
        style={{
          position: "fixed",
          top: "25%",
          bottom: "25%",
          left: "25%",
          right: "25%",
          borderRadius: 8,
          background: "rgba(255,255,255,0.2)",
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.5)",
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
            padding: 8,
            display: 'flex'
          }}
        >
          <FolderTree style={{marginRight: 10}}/> File Tree
        </div>
        <div
          style={{
            overflow: "scroll",
            scrollbarWidth: "none",
            padding: 8,
            borderBottomRightRadius: 8,
            borderBottomLeftRadius: 8,
            flexGrow: 1
          }}
        >
          <FileTreeViewer node="root" />
        </div>
      </div>
    </main>
  );
}
