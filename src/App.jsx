import { useState } from "react";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
} from "@codesandbox/sandpack-react";
import { dracula } from "@codesandbox/sandpack-themes";
import FileExplorer from "./components/FileExplorer";
import "./App.css";

function App() {
  const [files, setFiles] = useState([
    {
      id: 1,
      name: "App.js",
      type: "file",
      content: "export default function App() {\n  return <h1>Hello World!</h1>;\n}",
    },
    {
      id: 2,
      name: "index.js",
      type: "file",
      content: `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(<App />);`,
    },
  ]);

  const [openFiles, setOpenFiles] = useState([1]);
  const [activeFileId, setActiveFileId] = useState(1);

  
  const handleAddFile = () => {
    const newFile = {
      id: Date.now(),
      name: `NewFile${files.length + 1}.js`,
      type: "file",
      content: "// New file",
    };
    setFiles([...files, newFile]);
  };

  
  const handleDeleteFile = () => {
    if (files.length <= 1) {
      return alert("At least one file required!");
    }

    const updatedFiles = files.filter((f) => f.id !== activeFileId);
    setFiles(updatedFiles);

    const updatedOpenFiles = openFiles.filter((id) => id !== activeFileId);
    setOpenFiles(updatedOpenFiles);

    if (updatedOpenFiles.length > 0) {
      setActiveFileId(updatedOpenFiles[updatedOpenFiles.length - 1]);
    } else {
      setActiveFileId(updatedFiles[0]?.id || null);
    }
  };

  
  const handleCodeChange = (newCode) => {
    setFiles((prev) =>
      prev.map((file) =>
        file.id === activeFileId ? { ...file, content: newCode } : file
      )
    );
  };

  
  const handleSelectFile = (id) => {
    if (!openFiles.includes(id)) {
      setOpenFiles([...openFiles, id]);
    }
    setActiveFileId(id);
  };

  
  const handleCloseTab = (id) => {
    const updatedOpenFiles = openFiles.filter((fId) => fId !== id);
    setOpenFiles(updatedOpenFiles);

    if (id === activeFileId && updatedOpenFiles.length > 0) {
      setActiveFileId(updatedOpenFiles[updatedOpenFiles.length - 1]);
    }
  };

  const activeFile = files.find((f) => f.id === activeFileId);

 
  const sandpackFiles = files.reduce((acc, file) => {
    acc[`/${file.name}`] = file.content;
    return acc;
  }, {});

  return (
    <div className="app-container">
      
      <FileExplorer
        files={files}
        selectedFileId={activeFileId}
        onSelectFile={handleSelectFile}
        onAddFile={handleAddFile}
        onDeleteFile={handleDeleteFile}
      />

      
      <div className="editor-container">
        <div className="tabs">
          {openFiles.map((fileId) => {
            const file = files.find((f) => f.id === fileId);
            return (
              <div
                key={fileId}
                className={`tab ${fileId === activeFileId ? "active" : ""}`}
                onClick={() => setActiveFileId(fileId)}
              >
                {file.name}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCloseTab(fileId);
                  }}
                >
                  ❌
                </button>
              </div>
            );
          })}
        </div>

        {activeFile && (
          <SandpackProvider
            template="react"
            theme={dracula}
            files={sandpackFiles}
          >
            <SandpackLayout>
              <SandpackCodeEditor
                showTabs
                showLineNumbers
                wrapContent
                onChange={(code) => handleCodeChange(code)}
              />
              <SandpackPreview />
            </SandpackLayout>
          </SandpackProvider>
        )}
      </div>
    </div>
  );
}

export default App;
