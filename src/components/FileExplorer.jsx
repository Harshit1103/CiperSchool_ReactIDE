import React from 'react'

function FileExplorer({files, onSelectFile, onAddFile, onDeleteFile,selectedFileId}) {
  return (
    <div className='file-explorer'>
      <div className='header'>
        <h3>Files</h3>
        <div>
          <button onClick={onAddFile}>➕</button>

          <button onClick={onDeleteFile}>🗑️</button>
        </div>
      </div>
      <ul>
        {files.map((file) => (
          <li
            key={file.id}
            className={selectedFileId === file.id ? "active" : ""}
            onClick={()=> onSelectFile(file.id)}
            > 
            📄 {file.name}
            </li>
        ))}
      </ul>
    </div> 
  );
}

export default FileExplorer;