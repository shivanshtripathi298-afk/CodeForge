import { useState } from "react";
import { judge0Service } from "../components/layouts/editor/service/judge0Service";
import {
    CodeEditor,
    CodeOutput,
    ProblemeSection,
} from "../components/layouts/editor/components";
import TSplitPane from "../components/commons/TSplitPane";

export type templateType = Record<string, string>;

const EditorPage = () => {
    const [code, setCode] = useState<string>("<h1>Code Editor</h1>");
    const [output, setOutput] = useState<string>("");
    const [language, setLanguage] = useState<string>("javascript");
    const [isRunning, setIsRunning] = useState(false);

    const templates: templateType = {
        javascript: `console.log("Hello JavaScript!");`,
        typescript: `const greet = (name: string) => console.log("Hello " + name);`,
        python: `print("Hello Python!")`,
        java: `public class Main { public static void main(String[] args) { System.out.println("Hello Java!"); } }`,
        c: `#include <stdio.h>\nint main() { printf("Hello C!\\n"); return 0; }`,
        cpp: `#include <iostream>\nint main() { std::cout << "Hello C++!"; return 0; }`,
        csharp: `using System;\nclass Program { static void Main() { Console.WriteLine("Hello C#!"); } }`,
        go: `package main\nimport "fmt"\nfunc main() { fmt.Println("Hello Go!") }`,
        sql: `SELECT 'Hello SQL';`,
    };

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLang = e.target.value;
        setLanguage(newLang);
        setCode(templates[newLang] || "");
    };

    /**
     * RUN the followind content of code
     */
    const handleRun = async () => {
        setIsRunning(true);
        try {
            const token = await judge0Service.submit(code, language, "");
            const result = await judge0Service.getResult(token);

            if (result.stdout) setOutput(result.stdout);
            else if (result.stderr) setOutput(result.stderr);
            else if (result.compile_output) setOutput(result.compile_output);
        } catch (error) {
            setOutput("Error running code. Please try again.");
            console.log(error);
        }
        setIsRunning(false);
    };

    const runHTML = () => {
        const html = `<!doctype html>
          <html>
            <head>
              <meta charset="utf-8" />
              <meta name="viewport" content="width=device-width,initial-scale=1" />
            </head>
            <body>
              ${code}
            </body>
          </html>`;
        setOutput(html);
    };

    return (
        <>
            <div className="w-full h-screen flex flex-col-reverse lg:flex-row gap-4 bg-black/5">
                <TSplitPane
                    split="vertical"
                    minSize={"20%"}
                    defaultSize={"50%"}
                    resizerClassName="flex flex-col bg-gray-900 transition cursor-col-resize w-1"
                    className="w-full h-auto md:h-screen"
                >
                    {/* Probleme section */}
                    <ProblemeSection />

                    {/* Editor and output */}
                    <div className="h-full">
                        <TSplitPane
                            split="horizontal"
                            minSize={300}
                            maxSize={500}
                            defaultSize={"50%"}
                            resizerClassName="bg-gray-900/50 transition cursor-row-resize h-1"
                            className="h-screen"
                        >
                            {/* block code editor */}
                            <CodeEditor
                                code={code}
                                handleLanguageChange={handleLanguageChange}
                                handleRun={handleRun}
                                isRunning={isRunning}
                                language={language}
                                runHTML={runHTML}
                                setCode={setCode}
                                templates={templates}
                            />

                            {/* block code view */}
                            <CodeOutput output={output} />
                        </TSplitPane>
                    </div>
                </TSplitPane>
            </div>
        </>
    );
};

export default EditorPage;
