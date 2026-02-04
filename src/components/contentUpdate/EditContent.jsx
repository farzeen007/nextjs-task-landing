"use client";
import { updateContent } from "@/app/utils/api";
import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";

export const EditContent = ({ currentData, title, keyPath }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [inputValue, setInputValue] = useState(currentData);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    try {
      setLoading(true);
      const result = await updateContent(keyPath, inputValue.trim());
      alert("Updated Content successfully")
      console.log("Updated:", result);
      setIsEdit(false);
    } catch (err) {
      alert("Failed to edit!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative inline-block">
      <span
        className="cursor-pointer text-gray-600 hover:text-gray-800 inline-flex ml-2"
        onClick={() => setIsEdit(true)}
      >
        <FaEdit size={20} />
      </span>

      {isEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center text-sm">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setIsEdit(false)}
          />
          <div className="relative bg-white w-full max-w-sm rounded-xl p-4 shadow-xl z-10 transform transition-transform duration-200 ease-out scale-100">
            <h2 className="text-lg font-medium mb-3 text-gray-800">{title}</h2>

            <input
              type="text"
              className="border border-gray-300 p-2 w-full rounded-md mb-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter value..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={loading}
            />

            <div className="flex justify-end gap-2">
              <button
                className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition text-sm"
                onClick={() => setIsEdit(false)}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                className="px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-sm flex items-center justify-center"
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
