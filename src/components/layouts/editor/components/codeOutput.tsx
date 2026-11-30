import type { OutputType } from "../types/outputType";

export const CodeOutput = ({ output }: Readonly<OutputType>) => {
    return (
        <section className="w-full h-full  p-2 flex flex-col gap-2 bg-zinc-200">
            <h2 className="text-lg font-semibold">Output</h2>
            <iframe
                title="Output"
                srcDoc={output}
                sandbox="allow-scripts"
                className="w-full h-full border border-gray-300 rounded bg-white"
            />
        </section>
    );
};