export const ProblemeSection = () => {
    return (
        <section className="w-full h-screen flex flex-col justify-between bg-gray-700 text-white p-2">
            <div className="w-full h-full">
                <h1 className="text-xl">Problem description Here</h1>
            </div>
            <div className="w-full p-2">
                <button className="w-full p-4 font-semibold text-2xl bg-blue-500 text-center rounded-lg cursor-pointer hover:bg-blue-600">
                    Start
                </button>
            </div>
        </section>
    );
};

