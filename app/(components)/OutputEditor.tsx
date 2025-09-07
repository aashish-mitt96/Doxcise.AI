"use client"

import React, { useEffect } from "react"
import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"

interface OutputEditorProps {
  content: string;
}

const OutputEditor = ({ content }: OutputEditorProps) => {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
    editable: false,
    immediatelyRender: false,
  });

  useEffect(() => {
    if (editor) {
      // Use plain text to preserve exact spacing/line breaks
      editor.commands.setContent(
        `<pre><code>${content.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>`
      );
    }
  }, [content, editor]);

  return (
    <div className="editor-wrapper border rounded-xl p-4 bg-gray-50 shadow-lg overflow-auto">
      <EditorContent editor={editor} className="prose max-w-none" />
      <style jsx global>{`
        .ProseMirror {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.95rem;
          line-height: 1.6;
          white-space: pre-wrap; /* keep line breaks */
          word-break: break-word;
          background: #0a192f;
          padding: 1rem;
          border-radius: 0.75rem;
        }
        .ProseMirror p {
          margin: 0; /* no extra margins */
        }
      `}</style>
    </div>
  );
};

export default OutputEditor;
