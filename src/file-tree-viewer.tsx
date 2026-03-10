import {
  ChevronDownIcon,
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
} from "lucide-react";
// API CALL TO USE
import { readINode } from "./api/read-inode";
import { useEffect, useState } from "react";
import { INode } from "./types/file-types";

export function FileTreeViewer({ node = "root" }: { node: string }) {
  const [data, setData] = useState<INode | null>(null);
  const [showChildren, setShowChildren] = useState<boolean>(false);
  // Here is your API call to use
  // It returns a promise containing the directory based on the directory ID
  console.log(data?.name);

  const handleClick = () => {
    setShowChildren(!showChildren);
  };
  useEffect(() => {
    const fetchData = async () => {
      const data1 = await readINode(node);
      setData(data1);
    };

    fetchData();
  }, []);

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.2)",
        padding: 8,
        paddingLeft: 20,
        borderRadius: 8,
        margin: 4,
        width: 'fit-content'
      }}
    >
      <div
        onClick={handleClick}
        style={{
          cursor: data?.type == "directory" ? "pointer" : "default",
          display: "flex",
        }}
      >
        {data?.type == "directory" ? (
          showChildren ? (
            <FolderOpenIcon />
          ) : (
            <FolderIcon />
          )
        ) : (
          <FileIcon />
        )}
        {data?.name}
      </div>
      {showChildren && data?.type === "directory" && data.children.length && (
        <div>
          {data.children.map((child) => {
            return <FileTreeViewer node={child} />;
          })}
        </div>
      )}
    </div>
  );
}
