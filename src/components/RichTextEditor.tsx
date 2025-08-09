import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import 'draft-js/dist/Draft.css';

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const getEditorContent = () => {
    return convertToRaw(editorState.getCurrentContent());
  };

  return (
    <div className="border p-4">
      <Editor
        editorState={editorState}
        toolbarClassName="toolbar-class"
        wrapperClassName="wrapper-class"
        editorClassName="border p-2"
        onEditorStateChange={handleEditorChange}
      />
      <button
        className="mt-4 p-2 bg-blue-500 text-white"
        onClick={() => console.log(getEditorContent())}
      >
        Log Content
      </button>
    </div>
  );
};

export default RichTextEditor;