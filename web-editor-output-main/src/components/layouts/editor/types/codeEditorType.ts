import type { ChangeEvent } from "react";

export type templateType = Record<string, string>

export type CodeEditorPropsType = {
    language: string;
    handleLanguageChange: (e: ChangeEvent<HTMLSelectElement>) => void;
    templates: templateType;
    runHTML: () => void;
    handleRun: () => void;
    isRunning: boolean;
    code: string;
    setCode: (value: string) => void;
};
