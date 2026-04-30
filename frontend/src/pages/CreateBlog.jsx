import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useState } from "react";

const MenuBar = ({ editor }) => {
  if (!editor) return null;

  const btnClass = (isActive) =>
    `p-2 rounded-md transition-colors ${isActive ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100"}`;

  return (
    <div className="flex flex-wrap gap-2 mb-4 p-2 border-b border-gray-100 sticky top-0 bg-white z-10">
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={btnClass(editor.isActive("bold"))}
      >
        <span className="font-bold">B</span>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={btnClass(editor.isActive("italic"))}
      >
        <span className="italic">I</span>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={btnClass(editor.isActive("heading", { level: 2 }))}
      >
        H2
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={btnClass(editor.isActive("bulletList"))}
      >
        • List
      </button>
    </div>
  );
};

export default function CreateBlog() {
  const [title, setTitle] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        // 1. Set your placeholder text here
        placeholder: "Start writing your story...",
      }),
    ],
    content: "", // 2. Keep this empty so the placeholder shows up
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose lg:prose-lg xl:prose-2xl focus:outline-none min-h-[400px]",
      },
    },
  });

  const handlePublish = () => {
    const htmlContent = editor.getHTML(); // Use this to save to your database
    console.log({ title, content: htmlContent });
    // Add your API call here
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10">
        <button className="text-gray-400 hover:text-black transition-colors">
          Draft
        </button>
        <button
          onClick={handlePublish}
          className="bg-black text-white px-6 py-2 rounded-full font-medium hover:bg-gray-800 transition-all"
        >
          Publish
        </button>
      </div>

      {/* Title Input */}
      <input
        type="text"
        placeholder="Title"
        className="w-full text-5xl font-bold border-none outline-none mb-6 placeholder:text-gray-200"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Rich Text Editor */}
      <div className="relative">
        <MenuBar editor={editor} />
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
