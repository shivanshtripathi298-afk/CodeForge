import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;
const KEY = import.meta.env.VITE_KEY;
const HOST = import.meta.env.VITE_HOST;

console.log(API_URL, KEY, HOST);

export const judge0Service = {
    submit: async (source_code: string, language: string, stdin: string) => {
        const response = await axios.post(
            `${API_URL}/submissions`,
            {
                source_code,
                language_id: languagesMap[language],
                stdin,
            },
            {
                headers: {
                    "X-RapidAPI-Key": KEY,
                    "X-RapidAPI-Host": HOST,
                },
                params: {
                    base64_encoded: false,
                    wait: false,
                },
            }
        );

        return response.data.token;
    },

    getResult: async (token: string) => {
        let status = 1;
        let result = null;

        while (status === 1 || status === 2) {
            result = await axios.get(`${API_URL}/submissions/${token}`, {
                headers: {
                    "X-RapidAPI-Key": KEY,
                    "X-RapidAPI-Host": HOST,
                },
            });

            status = result.data.status.id;
            await new Promise((r) => setTimeout(r, 700));
        }

        return result?.data;
    },
};

// map entre ton langage et l’ID de Judge0
const languagesMap: Record<string, number> = {
    javascript: 63,
    typescript: 74,
    python: 71,
    java: 62,
    c: 50,
    cpp: 54,
    csharp: 51,
    go: 60,
    sql: 82,
};
