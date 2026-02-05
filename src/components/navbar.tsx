

export default function Navbar() {
    return (
        <div className="w-screen flex flex-row bg-sky-950 text-white pb-[1em] pt-[1em] justify-center">
            <button className="mr-[1em] ml-[1em] pb-none pl-[0.5vw] pr-[0.5vw] pt-[1vh] rounded-tr-lg rounded-tl-lg hover:rounded-r-xs hover:rounded-tl-xs hover:bg-sky-900 hover:underline hover:decoration-color-white">Home</button>
            <button className="mr-[1em] ml-[1em] pb-none pl-[0.5vw] pr-[0.5vw] pt-[1vh] rounded-tr-lg rounded-tl-lg hover:rounded-r-xs hover:rounded-tl-xs hover:bg-sky-900 hover:underline hover:decoration-color-white">Projects</button>
            <button className="mr-[1em] ml-[1em] pb-none pl-[0.5vw] pr-[0.5vw] pt-[1vh] rounded-tr-lg rounded-tl-lg hover:rounded-r-xs hover:rounded-tl-xs hover:bg-sky-900 hover:underline hover:decoration-color-white">Skills</button>
            <button className="mr-[1em] ml-[1em] pb-none pl-[0.5vw] pr-[0.5vw] pt-[1vh] rounded-tr-lg rounded-tl-lg hover:rounded-r-xs hover:rounded-tl-xs hover:bg-sky-900 hover:underline hover:decoration-color-white">Iniciatives</button>
            <button className="mr-[1em] ml-[1em] pb-none pl-[0.5vw] pr-[0.5vw] pt-[1vh] rounded-tr-lg rounded-tl-lg hover:rounded-r-xs hover:rounded-tl-xs hover:bg-sky-900 hover:underline hover:decoration-color-white">Contacts</button>
        </div>
    );
}
