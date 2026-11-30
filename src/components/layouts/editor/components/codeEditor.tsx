import { Editor } from "@monaco-editor/react";
import type { CodeEditorPropsType } from "../types/codeEditorType";

export const CodeEditor = ({
    language,
    handleLanguageChange,
    templates,
    runHTML,
    handleRun,
    isRunning,
    code,
    setCode,
}: Readonly<CodeEditorPropsType>) => {
    return (
        <section className="w-full h-full p-2 flex flex-col gap-2">
            <div className="w-full h-auto flex justify-between items-center">
                <h2 className="text-lg font-semibold">Text Editor</h2>
                <select
                    value={language}
                    onChange={handleLanguageChange}
                    className="border rounded px-2 py-1 text-sm"
                >
                    {Object.keys(templates).map((lang) => (
                        <option key={lang} value={lang}>
                            {lang}
                        </option>
                    ))}
                </select>
                <button
                    className="px-4 py-1 font-semibold bg-green-500 cursor-pointer text-white rounded mt-2 hover:bg-green-600"
                    onClick={language === "html" ? runHTML : handleRun}
                >
                    {isRunning ? "is runing ..." : "Run"}
                </button>
            </div>
            <Editor
                height="80%"
                language={language}
                value={code}
                onChange={(value) => setCode(value || "")}
                theme="vs-dark"
            />
        </section>
    );
};
