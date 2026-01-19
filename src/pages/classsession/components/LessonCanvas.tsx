import React, { useState, useRef } from 'react';
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Type, Image as ImageIcon, Trash2, Move } from "lucide-react";
import { TextElement } from '../../../types/classSession';

export function LessonCanvas() {
  const [bgImage, setBgImage] = useState<string | null>(null);
  const [textElements, setTextElements] = useState<TextElement[]>([]);
  const [inputText, setInputText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBgImage(url);
    }
  };

  const addText = () => {
    if (!inputText) return;
    const newText: TextElement = {
      id: Date.now().toString(),
      x: 50,
      y: 50,
      text: inputText,
      color: "#00843D"
    };
    setTextElements([...textElements, newText]);
    setInputText("");
  };

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Toolbar */}
      <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200">
        <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
          <ImageIcon className="w-4 h-4 mr-2" /> Set Background
        </Button>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleImageUpload}
        />

        <div className="w-px h-6 bg-gray-300 mx-2" />

        <Input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type text..."
          className="w-48 h-8"
        />
        <Button size="sm" onClick={addText} className="bg-[#00843D] text-white">
          <Type className="w-4 h-4 mr-2" /> Add Text
        </Button>

        <div className="flex-1" />
        <Button variant="ghost" size="sm" onClick={() => { setBgImage(null); setTextElements([]); }}>
          <Trash2 className="w-4 h-4 text-red-500" /> Clear
        </Button>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 bg-gray-100 rounded-xl overflow-hidden relative border border-gray-300 shadow-inner">
        {bgImage ? (
          <img src={bgImage} alt="Board" className="w-full h-full object-contain select-none" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            Upload an image to start
          </div>
        )}

        {/* Text Layers */}
        {textElements.map((el, index) => (
          <div
            key={el.id}
            className="absolute bg-white/80 backdrop-blur-sm px-3 py-1 rounded border border-[#00843D]/30 shadow-sm cursor-move select-none font-semibold text-lg"
            style={{
              top: `${el.y}%`,
              left: `${el.x}%`,
              color: el.color
            }}
            draggable
            onDragEnd={(e) => {
              // Simple drag logic approximation
              const parent = e.currentTarget.offsetParent as HTMLElement;
              const newY = (e.clientY - parent.getBoundingClientRect().top) / parent.clientHeight * 100;
              const newX = (e.clientX - parent.getBoundingClientRect().left) / parent.clientWidth * 100;

              const updated = [...textElements];
              updated[index] = { ...el, x: newX, y: newY };
              setTextElements(updated);
            }}
          >
            {el.text}
          </div>
        ))}
      </div>
    </div>
  );
}
