import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const saveContent = () => {
    const contentState = editorState.getCurrentContent();
    console.log('Saving content:', JSON.stringify(convertToRaw(contentState)));
  };

  return (
    <div className="w-full p-4 border rounded-lg">
      <Toolbar />
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        plugins={[toolbarPlugin]}
        ariaLabel="Rich text editor"
      />
      <button onClick={saveContent} className="mt-4 p-2 bg-blue-500 text-white rounded">Save</button>
    </div>
  );
};

export default RichTextEditor;